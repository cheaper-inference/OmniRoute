---
title: "Resilience Guide"
version: 3.8.52
lastUpdated: 2026-10-18
---

# Resilience Guide

OmniRoute has three distinct but related resilience mechanisms. Each has a different scope and purpose. Keep them separate when debugging routing behavior.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard precedence for resilience toggles.** The opt-in
> resilience toggles seeded from the environment — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`,
> `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`,
> `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` —
> only supply the _default_ (`DEFAULT_RESILIENCE_SETTINGS`,
> `src/lib/resilience/settings.ts`). A boolean persisted in `resilienceSettings`
> (Dashboard → **Settings → Resilience** / `PATCH /api/resilience`, stored in
> `key_value`) wins over the env value: normalization (`toBoolean`,
> `src/lib/resilience/settings/normalize.ts`) keeps the stored boolean whenever
> one exists. Setting such an env var to `true` on a deployment where the
> dashboard already saved `false` therefore changes nothing — flip the toggle
> in **Settings → Resilience** (or clear the stored field) instead.

## 1. Provider Circuit Breaker

**Scope:** entire provider (e.g., `glm`, `openai`, `anthropic`).

**Purpose:** stop sending traffic to a provider that is repeatedly failing at the upstream/service level.

**Implementation:**

- Core class: `src/shared/utils/circuitBreaker.ts`
- Wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Reset API: `POST /api/resilience/reset`
- Wrappers: `open-sse/services/accountFallback.ts`
- DB table: `domain_circuit_breakers`

**States:**

- `CLOSED` — normal traffic allowed
- `DEGRADED` — traffic still allowed, but elevated provider failures are being tracked; returns to `CLOSED` on enough successes, on a valid connection test, or after the longest `OPEN` hold for the last failure kind (its `cooldownByKind` value, else `resetTimeout`, × `maxBackoffMultiplier`, at least one cooldown) without a new failure
- `OPEN` — provider temporarily blocked; combo routing skips it
- `HALF_OPEN` — reset timeout elapsed; probe request allowed

**Configurable defaults (`open-sse/config/constants.ts`, exposed in Dashboard → Settings → Resilience):**

| Class   | Degraded at | Opens at    | Reset timeout |
| ------- | ----------- | ----------- | ------------- |
| OAuth   | 5 failures  | 8 failures  | 60s           |
| API-key | 7 failures  | 12 failures | 30s           |

`degradationThreshold` controls when a provider enters `DEGRADED`; `failureThreshold` controls when it opens and is skipped. `PROVIDER_PROFILES.local` (2 failures / 15s) is defined in `open-sse/config/constants.ts` but **not wired yet**: `getProviderCategory()` returns only `oauth` or `apikey`, so local providers use the OAuth or API-key profile.

**Trip codes:** only provider-level statuses `[408, 500, 502, 503, 504]`. Do NOT trip for account-level errors (most 401/403/429 — those belong to cooldown or lockout).

**Lazy recovery:** when `OPEN` expires, `getStatus()`, `canExecute()`, `getRetryAfterMs()` refresh state to `HALF_OPEN`. The same reads (and the next failure) decay a stale `DEGRADED` back to `CLOSED`. No background timer needed.

---

### Opt-in global Provider Cooldown (window gate)

A fourth, **opt-in** layer (`PROVIDER_COOLDOWN_ENABLED`, default **off**) keeps a
cross-request memory of failing providers in
`open-sse/services/providerCooldownTracker.ts`, consulted by combo target
resolution so consecutive combo requests stop re-walking a provider that just
failed. Provider-level entries honor the `PROVIDER_PROFILES` window gate:

| Profile | trips after (`providerFailureThreshold`) | inside (`providerFailureWindowMs`) | cools for (`providerCooldownMs`) |
| ------- | ---------------------------------------: | ---------------------------------: | -------------------------------: |
| OAuth   |                                     `10` |                            `15min` |                           `5min` |
| API key |                                     `15` |                            `30min` |                          `10min` |

Below the threshold the provider is **not** considered cooling; a success clears
the window. Connection-level entries (`provider:connectionId`) keep the
exponential `minRetryCooldownMs → maxRetryCooldownMs` backoff instead. Overrides:
`OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`.
Regression guard: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Connection Cooldown

**Scope:** single provider connection/account/key.

**Purpose:** skip one bad key while other connections for the same provider keep serving.

**Implementation:**

- Mark unavailable: `src/sse/services/auth.ts::markAccountUnavailable()`
- Selection: `getProviderCredentials*` in same file
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Settings: `src/lib/resilience/settings.ts`

**Fields per connection:**

- `rateLimitedUntil` — timestamp until cooldown expires
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponential backoff counter

**Default cooldowns:**

- OAuth base: 5s
- API-key base: 3s
- API-key 429: prefers upstream `Retry-After`/reset headers/parseable reset text
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Per-provider retry delay.** The provider detail page has a **Retry delay** select (Auto,
15s up to 1h). It saves `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds`
(1–21600, through `PATCH /api/resilience`). When a rate-limit error carries no upstream retry
hint, that value replaces the scaled backoff for the provider and resets `backoffLevel` to 0
(`open-sse/services/rotationConfig.ts::overrideFor`). Precedence for a rate-limited error, highest
first: upstream retry hint, then per-connection `providerSpecificData.rotationOverrides.rateLimitResetSeconds`,
then the per-provider retry delay, then env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, then the
scaled backoff. Auto removes the field. It only affects the rate-limit reason, never terminal states.

**Internal `Retry-After` ceiling per provider.** An optional
`resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (integer,
1–2592000, `PATCH /api/resilience`, empty by default) bounds a NEW internal wait that comes from
the upstream `Retry-After` header: the connection/model cooldown in `checkFallbackError()`, the
internal wait read by the streaming and non-streaming error paths (`internalRetryAfterMs`), the
key-health pause and the Codex rotation cooldown.
It resolves into the effective profile as `retryAfterHeaderMaxMs`
(`open-sse/services/upstreamRetryAfter.ts`). Rules:

- Only waits created after the setting is saved are capped; cooldowns already stored expire at their original time.
- With the ceiling set, `Retry-After` is read strictly: positive whole seconds or a future HTTP date. `60junk`, `-1`, `0`, `1.5` and expired dates are discarded, and a valid `X-RateLimit-Reset` then still applies with its original duration (it is never capped).
- Explicit rule cooldowns, the daily (TPD), weekly and session quota paths, body/`RetryInfo` hints and the synthetic gateway restatement keep their own deadlines.
- The `Retry-After` sent back to clients is not capped by this setting, with or without a value, in streaming and non-streaming errors alike: it stays as upstream sent it, subject only to `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- A provider with no value keeps the previous behavior exactly. There is no feature flag.

**Anti-thundering-herd guard:** prevents concurrent failures from over-extending cooldown or double-incrementing `backoffLevel`.

**Concurrency-limit 429s do not climb the backoff ladder.** A `429` whose body reports a
concurrency limit ("too many concurrent requests", "concurrency limit", "parallel request
limit", GLM `并发数过高`) means the account is healthy but busy.
`checkFallbackError()` returns reason `concurrency_limited`: fail over to the next
connection now, cool this one for a fixed `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) or the
upstream retry hint, keep `backoffLevel` unchanged, and set `skipProviderBreaker`.
An explicit quota body still wins, so a body that also matches a quota pattern stays a quota
verdict. Detection: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`;
verdict: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (the
breaker's `FailureKind`) is unchanged and still reads `rate_limit` for these bodies.

**Stream content stalls do not cool the account.** When the content-stall watchdog
(`open-sse/utils/streamHandler.ts`) gives up on a stream that sent no model output in
time, `markAccountUnavailable()` records the error on the connection but sets no
cooldown: the stall belongs to that request, most often a long reasoning turn with no
output yet. Operators can opt back in with `resilienceSettings.streamStallCooldown.enabled`
(default `false`).

**Opt-in latency signal for `p2c` account selection.** Each dispatched attempt records its
time-to-first-byte and outcome per connection (and per connection + model) in an in-memory
rolling window: the last 20 samples within 15 minutes
(`open-sse/services/connectionLatencyTracker.ts`, recorded from `safeLogEvents()` in
`src/sse/handlers/chatHelpers.ts`). When `resilienceSettings.p2cLatency.weight` is above `0`
(range 0-20, default `0` = off), `compareP2CConnections()` in `src/sse/services/auth.ts` adds
up to `weight` points to each candidate of the pair. Half of that comes from latency as a ratio to
the faster candidate (twice as slow takes the full half) and half from the rolling error rate.
The term applies only when both candidates have at least 3 samples, so new accounts are not
penalized, and its ceiling stays below the quota-blocked and quota-exhausted penalties. That
rule means a slow account keeps winning ties against one that has never been tried, so the
untried one never gets its first samples. `p2cLatency.oneSidedFloorMs` (range 0-600000, default
`0` = off) opts into a one-sided comparison: when only one candidate has 3 samples, it takes the
latency penalty if its average TTFB is above the floor, measured against the floor (twice the
floor takes the full half), plus its error-rate half. The untried candidate is never penalized. It
adds no circuit of its own: failing accounts are still handled by the cooldown, lockout and
breaker layers. Set it with `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, or
`{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` to add the one-sided floor.

**Reasoning frames restart the content-stall budget.** A reasoning model can think for
minutes before its first visible token: Claude streams `thinking_delta` frames whose
thinking text may be empty, and the Responses API streams one reasoning item after
another. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) recognises
these frames, and the watchdog restarts its budget on each one instead of cancelling the
turn. They are still not model output, so a turn that ends with reasoning only is still
reported as empty, and a turn that stops reasoning and only sends heartbeats still trips
the watchdog.

Kiro's binary `reasoningContentEvent` frames with a non-empty signature preserve this
reasoning activity through the executor as an empty `reasoning_content` delta. The signature is
not forwarded. Metadata, incomplete frames and empty signatures do not restart the
content budget; the independent active-stream timeout and client cancellation still
apply (`open-sse/executors/kiro/reasoning.ts`).

**Terminal states (NOT cooldowns):**

- `banned` — set by banned-keyword / account-ban detection (see [BAN_DETECTION](../security/BAN_DETECTION.md)). Upstream per-request refusals (`request_rejected`, e.g. Anthropic OAuth 403 "Request not allowed") never set it: they are counted per connection and model and take that model out of rotation with a growing cooldown capped at `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), or cool the connection when no model is known — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transitions to terminal after bounded retries — `EXPIRED_RETRY_MAX = 3` with exponential backoff — so transient OAuth errors can self-heal before the account is permanently deactivated)
- `credits_exhausted`

These persist until credentials change or an operator resets them. Do not overwrite terminal states with transient cooldown state.

**Lazy recovery:** when `rateLimitedUntil` is past, connection becomes eligible again. On successful use, `clearAccountError()` clears all error fields.

### Per-connection cooling opt-out (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` keeps a connection routable through
every transient failure. The error is still recorded (`lastError`, `errorCode`), but:

- persisted cooling never sticks: `buildMergedConnectionUpdate()` in
  `src/lib/db/providers.ts` drops a future `rateLimitedUntil`, a transient
  `testStatus` (`unavailable` / `rate_limited`) and `backoffLevel` through
  `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`),
  whichever writer produced them; `setConnectionRateLimitUntil()` is a no-op;
- enabling the flag clears what was already persisted, and
  `clearCoolingForOptedOutConnections()` sweeps such rows at startup;
- model lockouts (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`,
  `isModelLocked`), Codex child (codex/spark) cooldowns, the connection-scoped
  circuit breaker, the combo per-connection cooldown tracker, the account
  semaphore block and the rate-limit manager's upstream pauses all read
  `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Terminal states (`banned`, `expired`, `credits_exhausted`, `deactivated`) still take
the connection out, and so does the Claude "block extra usage" spend guard
(`lastErrorSource: "extra_usage"`), which is operator policy rather than cooling.
Provider-wide mechanisms (provider circuit breaker, provider cooldown window) are
unaffected.

### Claude OAuth usage wall: lower-priority lane + session-limit reset

**Scope:** one Claude subscription (OAuth) connection. Both features are **opt-in per
connection** (Edit connection → Claude section → `lowPriorityMode` / `autoLimitReset` in
`providerSpecificData`, both default off) and mirror Claude Code's `/low-priority` and
`/limit-reset` commands (wire contract captured from Claude Code 2.1.263).

**Implementation:**

- State machine + response classification: `open-sse/services/claudeLowPriority.ts`
- Reset status/claim client: `open-sse/services/claudeLimitReset.ts`
- Executor hook (header injection + same-account retry): `open-sse/executors/base.ts::execute()`
- Opt-in persistence: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Trigger:** the 5-hour usage wall — a `429` whose headers carry
`anthropic-ratelimit-unified-status: rejected` and, when the account is eligible,
`anthropic-ratelimit-unified-slow-offer: treatment`. Nothing is sent before that first wall
429; a burst 429 without unified headers goes through the normal cooldown path.

**Lower-priority lane** (`lowPriorityMode`):

- On the wall 429 the executor accepts the offer and immediately retries the **same**
  account with `anthropic-usage-limit: slow`; the lane stays active until the announced
  `anthropic-ratelimit-unified-reset` (+60s grace) and every request in that window carries
  the header. The intercepted 429 never reaches `handleChatCore`, so the connection is
  **not** put in cooldown and is not rotated away.
- `anthropic-ratelimit-unified-slow-status` on later responses: `active` / `not_needed`
  keep the lane; `slot_busy` (429) or a `529` wait the server's
  `anthropic-ratelimit-unified-slow-retry-after` (default 20s, clamp 5–600s, ±30% jitter)
  and retry, bounded by `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp
  1 min–6 h) — past that the lane ends and a 10-minute cool-off blocks re-acceptance. The
  wait is additionally capped by what is left of the request's own upstream-start timeout
  (`resolveFetchStartTimeout`, 10 min by default) minus a 5 s margin: without that cap the
  20-minute default max-wait would outlive the request and the sleep would be aborted
  mid-wait, surfacing a `TimeoutError` instead of the graceful `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, a 5h-window rollover, or
  `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (which ends it as
  `extra_usage` on any status, since paid overage now covers the wall) end the lane; the
  response then flows to the normal cooldown path. `budget_exhausted` is remembered until
  the announced budget reset (≤ 8 days).
- The wall check runs after the executor's own 400-driven intra-attempt retries (context
  editing, thinking/effort clamps, param auto-learn), so a wall 429 that only surfaces on
  one of those retries is still intercepted instead of reaching the cooldown path.
- State is in-memory per connection (a restart costs one extra wall 429 to re-accept).

**Session-limit reset** (`autoLimitReset`, tried before the lane when both are on):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide`
  block; when `arm: "reset"` and `available: true`,
  `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` with
  `{ "program": "juniper_tide" }` (organization UUID from
  `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → the request is retried at full speed (no slow header).
  `already_used` / `not_offered` memoise `next_available_at` (default one week); any
  failure backs off 15 minutes. The reset is once a week and still counts toward the
  weekly limit.

Regression guards: `tests/unit/claude-low-priority-mode.test.ts`,
`tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Auto-apply banked resets

**Scope:** Codex and Claude subscription (OAuth) connections. **Opt-in**: the
`bankedResetAutoApply` setting is off and in `dry-run` mode by default
(Settings → AI → Auto-apply banked resets).

**Purpose:** spend banked resets on their own when an account hits a usage wall, instead of
waiting for an operator to press "Redeem" on the Provider Limits page.

| Credit type (`creditTypes`) | What is redeemed                          | Where it runs                                                   |
| --------------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| `codexCredits`              | Codex reset credits                       | background job, every 60 s                                      |
| `claudeCredits`             | Claude banked grants (`GRANT` credits)    | background job, every 60 s                                      |
| `claudeSessionReset`        | Claude weekly session-limit reset (above) | request path, through the same policy as the per-account toggle |

**Implementation:**

- Pure decision (one rule set for both paths): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Background job: `src/lib/services/bankedResetAutoApply.ts` (started in `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, registered through
  `setClaudeLimitResetPolicy()` in `open-sse/services/claudeLimitReset.ts`
- History, caps and webhook: `src/lib/usage/bankedResetAudit.ts`
- History API: `GET /api/settings/banked-reset-auto/history?limit=50` (management auth)

**Decision order** (the first failing rule is the recorded reason):

1. Feature off, credit type off, or account out of scope (`accountScope` `all` / `selected`
   plus the per-account `connections` map).
2. Outside the optional UTC schedule (`startHourUtc` > `endHourUtc` crosses midnight).
3. Caps over the last 24 h: `maxPerAccountPerDay` (1), `maxPerDay` (3), and
   `minSpacingMinutes` (30) between any two redemptions.
4. Trigger: a walled `session` or `weekly` window (read from
   `getQuotaWindowStatus().reachedThreshold`, not `isAccountQuotaExhausted()`, which only
   reports an account with every window spent), or a credit expiring within
   `expiringCreditHours` (24) on an account that has used at least
   `expiringCreditMinUsedPercent` (50).
5. Natural-reset guard: skip when the walled 5-hour window resets within
   `sessionResetGuardMinutes` (90), or the walled weekly window within
   `weeklyResetGuardHours` (12).
6. Weekly floor: skip a 5-hour reset when weekly remaining is below `weeklyFloorPercent` (10).
7. `last-resort` mode: skip while another in-scope account of the same provider has at least
   `poolHeadroomPercent` (10) left in both windows. Expiring-credit triggers bypass this.
8. `dry-run` records a row and redeems nothing; `last-resort` and `eager` redeem.

Missing quota data never unlocks a redemption: an unknown reset time or weekly usage skips.

**Claude session reset:** with the feature off, or `claudeSessionReset` off, the per-account
`autoLimitReset` toggle decides exactly as before. With both on, the feature replaces the
per-account toggles: an in-scope account may claim only when the policy allows it, and in
`dry-run` mode no claim is made.

**Safety:** the job redeems at most one credit per tick, decides before listing credits (a
skipped account is never listed), uses idempotency keys
`auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, and backs an account off for 1 h after a
failed listing or redemption. Every redemption, failure and dry-run decision is written to
`audit_log` (`action: "bankedReset.redeem"`, no tokens or credit ids); the caps are counted
from those rows, so they survive restarts. Successful redemptions also fire the
`provider.reset_redeemed` webhook.

Regression guards: `tests/unit/banked-reset-policy.test.ts`,
`tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`,
`tests/unit/banked-reset-history-route.test.ts`.

### Session affinity (#7274)

**Scope:** one client session (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` header) pinned to one connection, for **any** provider.

**Purpose:** keep a multi-turn agent (Claude Code, aider, custom agents) on the same account across requests, reducing cross-account context loss and repeated cold-start 429s on providers with per-account session state.

**Implementation:**

- TTL resolution: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- New pins: `fill-first`, `priority` and `cost-optimized` pin a new session to the first eligible account in priority order (skipping accounts at their concurrency cap), so lower priorities stay failover-only. `expiry-first` with `expiryFirstOrder: "deadline"` pins it to the account whose quota resets first. The other account strategies, and `expiry-first` in its default `rate` order, pin it to the least recently used account (`startsNewSessionsOnLru()`).
- Header extraction (generic, any provider): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Persisted pin table: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setting: `sessionAffinityTtlMs` (global TTL in ms, `0` disables) — `src/lib/db/settings.ts`. Renamed from the Codex-only `codexSessionAffinityTtlMs` by migration `124_generic_session_affinity_ttl.sql`, which carries over any previously-configured Codex TTL as the new default.

Before #7274, `resolveSessionAffinityTtlMs()` hard-bailed to `0` for every provider except `codex`, so the TTL setting (and the session headers) had no effect anywhere else even though the pinning mechanism and header extraction were already provider-agnostic. The fix removed that early-return; the TTL now applies uniformly to every provider once set globally above `0`.

The three session-affinity headers are never forwarded upstream — executors build their own upstream headers from scratch rather than passing client headers through, so this stays an internal correlation id only.

### Failover after a revoked credential (`revokedCredentialFailover`)

**Scope:** one client request (every target of a combo request shares it). Opt-in; absent or `any-account` keeps the default failover.

**Purpose:** when an account answers with a revocation-class 401 (`token_invalidated`, `token_revoked`, a rejected refresh token, a deactivated account), the default router replays the request on the next account. For OAuth seats that share one upstream workspace (for example several ChatGPT Business/Team seats), that replays a conversation that started on the revoked seat on a sibling seat of the same workspace. Operators who would rather surface the 401 can limit or turn off that failover.

- Setting: `revokedCredentialFailover: { mode, providers }` — `mode` is `any-account` (default), `other-workspace` (skip accounts with the same `providerSpecificData.workspaceId`, the value Codex sends as `chatgpt-account-id`) or `none` (no other account of the provider; the client gets the 401). `providers` overrides `mode` per provider id. Schema: `src/shared/validation/settingsSchemas.ts`; resolution: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Enforcement: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classifier and request-scoped guard), wired into `handleSingleModelChat` in `src/sse/handlers/chat.ts`. A combo target the guard blocks is answered locally with `revoked_credential_failover_blocked`, a request-scoped code, so the account it never dialed is not cooled down.
- Only the in-request failover changes. The revoked account is still marked by `markAccountUnavailable` and the refresh path as before, and a later request is routed normally. Accounts without a workspace id are never treated as sharing one; use `none` when that is too permissive.

Regression guard: `tests/unit/revoked-credential-failover.test.ts`.

### Exclusive managed session connection leases

**Scope:** one active managed HTTP client/session owns one eligible OmniRoute connection.

**Purpose:** provide durable exclusive connection ownership for clients that need a hard routing
fence across requests. This differs from session affinity, which is a soft continuity preference:
an exclusive lease persists lifecycle state in SQLite, enforces global active-owner and
active-connection uniqueness, and rejects a stale generation before provider dispatch.

The feature is opt-in per API key. A managed key must have the `lease:exclusive` scope and an
explicit non-empty `allowedConnections` list. Any HTTP client can use the lifecycle endpoint; no
client name, user-agent, provider, OAuth method, or model is required. The lease owns a connection,
not a model, so a model change retains the binding while the connection remains ordinarily
eligible. Normal model, quota, health, cooldown, and allowlist rules remain authoritative and may
transition the same generation to another free eligible connection.

The lifecycle is `POST /api/v1/session-leases` with JSON actions `acquire`, `renew`, and `release`.
Managed inference requests present the opaque `X-OmniRoute-Lease-Owner` value and exact
`X-OmniRoute-Lease-Generation`. The owner uses `vlo_` followed by 43 base64url characters; only
its SHA-256 hash is stored. Every final dispatch fence also binds the authenticated API key ID and
active connection ID. Lease control headers are removed from logs, retained request snapshots, and
upstream executor headers.

If ordinary routing has eligible managed candidates but every free candidate is occupied by a
foreign active lease, OmniRoute returns HTTP `429`, lease-capacity-unavailable code, a
waiting-for-capacity state, and a bounded `Retry-After` derived from the earliest relevant expiry.
Ordinary empty eligibility is not lease contention and keeps its existing routing error semantics.

Related mechanisms remain separate:

- OAuth session occupancy is process-local soft distribution for OAuth accounts.
- Account semaphores grant request-concurrency permits and end when a request completes.
- Exclusive managed session leases are durable lifecycle ownership with a generation fence.

---

## 3. Model Lockout

**Scope:** provider + connection + model triple.

**Key scope by status:** the failing status decides which key a lockout writes
to (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — a quota or entitlement signal — lock the **quota family**:
  for codex the whole `codex` / `spark` scope (every `gpt-5*` model of the
  connection), for other providers `getQuotaScopedModelForProvider()`.
- `404` locks the bare model (`getModelLockKey()` narrows `not_found`).
- Any other status — `5xx` transport/server failures and OmniRoute's own
  synthesized `502` from quality validation — locks the **exact**
  provider/connection/model tuple only. A bad stream on one model is not evidence
  about the account's quota; before this rule one empty response on
  `codex/gpt-5.6-luna` removed every `gpt-5*` model of that connection from
  routing for 2–30 min (escalating) while its quota was untouched.
- A caller's explicit `scope` option always wins (Antigravity passes `"exact"`).

**Purpose:** avoid disabling a whole connection when only one model is unavailable or quota-limited.

**Examples:**

- Per-model quota providers returning 429
- Local providers returning 404 for one missing model
- Provider-specific mode/model permission failures (e.g., Grok modes)

**Implementation:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Cooldowns Dashboard (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Lists active lockouts with: provider, connection, model, reason, expiresAt. Operators can manually re-enable a model from the card.

**REST API:**

- `GET /api/resilience/model-cooldowns` — list active lockouts
- `DELETE /api/resilience/model-cooldowns` — manual re-enable. Body: `{provider, connection, model}`. Auth: management.

### Cooldown Manager

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

One page for every connection that is out of routing for a transient reason, instead of
opening each provider page. It lists connection cooldowns, model lockouts and terminal
states, clears them per connection, for a selection, or for all connections of a provider,
and edits the most-tuned cooldown rules: `streamStallCooldown.enabled` and the OAuth / API-key
`connectionCooldown` base cooldown and maximum backoff steps (saved through
`PATCH /api/resilience`). Terminal states (`banned`, `expired`, `credits_exhausted`) are
listed but never cleared here.

The **Error cooldown rules** card on the same page edits the operator error rules
(`settings.providerErrorRules`) and the per-provider catch-all defaults
(`settings.providerErrorDefaults`) through `PATCH /api/settings` — see "Operator-declared
rules" under §7 for how they match. Durations are Default (no explicit cooldown), 30 min,
1 h, 5 h, 24 h, or a custom 1 to 43,200 minutes (30 days).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — connections with status, remaining cooldown,
  backoff level, last error type and model lockouts (no credentials)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` or
  `{all: true, provider?}`; returns `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Lockout settings UI + success-decay recovery (v3.8.23)

Model lockout went from always-on hardcoded behavior to a fully configurable,
opt-in feature with its own settings card and a self-healing recovery path.

**Settings card:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
This is **distinct** from the read-only `ModelCooldownsCard` above (which only
_lists_ active lockouts) — the new card _configures the parameters_. Defaults
live in `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Setting                 | Default                          | Meaning                                                        |
| ----------------------- | -------------------------------- | -------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout is **off by default**.           |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Upstream statuses that count as a model-scoped failure.        |
| `baseCooldownMs`        | `120_000` (120 s)                | Initial lockout duration for the first failure.                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Cap on the escalated cooldown.                                 |
| `maxBackoffSteps`       | `10`                             | Max exponential-backoff escalation steps.                      |
| `useExponentialBackoff` | `true`                           | Whether repeated failures escalate the cooldown exponentially. |

Settings persist through the normal settings store and validate via the
resilience settings schema; the card clamps `baseCooldownMs`/`maxCooldownMs`
(with `maxCooldownMs ≥ baseCooldownMs`) and `maxBackoffSteps`.

**Success-decay recovery:** recovery is **not** purely timer expiry. A healthy
response walks the model's failure count back down so a model that recovered
mid-window stops escalating (and clears) before its timer would. On a successful
combo target, `open-sse/services/combo.ts` calls `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), which **halves** the stored
`failureCount` (`Math.floor(failureCount / 2)`); when it reaches `0` the lockout
entry is deleted entirely. The counterpart `recordModelLockoutFailure()`
increments the count (and escalates the cooldown) on failures within the
escalation window. This success-decay is in addition to plain timer expiry —
either path can re-enable a model.

### Cross-Key Model Cooldown (opt-in, off by default)

**Scope:** provider + model, across every connection/key of that provider.

**Purpose:** stop a single transient upstream outage from being multiplied by the
size of the key pool. When several distinct keys of a provider answer the same
model with a transient server error, rotating through the remaining keys just
burns every attempt on the same failure. Once the guard trips it cools the model
on ALL keys for a short period so routing advances to a sibling model or target
immediately; other models on the same provider stay eligible.

**Implementation:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts`
(state/pruning/config), recorded from `markAccountUnavailable()` in
`src/sse/services/auth.ts`, consulted by `isModelLocked()` /
`getModelLockoutInfo()` / `scanTransientModelLock()` in
`open-sse/services/accountFallback.ts`, and cleared by `clearModelLock()`,
`decayModelFailureCount()` (healthy response) and `clearAllModelLockouts()`.
`scanTransientModelLock()` and the combo cooldown helper classify the reason
`cross_key_model_cooldown` as transient for short combo retry waits.

**Invariants:**

- Off unless `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (default `false`).
- Trips only after >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (default `2`)
  **distinct** `connectionId`s fail the same `(provider, model)` with a qualifying
  status within `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (default `120000`).
- One key failing repeatedly never trips it; the failure window resets when the
  cooldown trips.
- `429` is never counted, even if listed; only transient 5xx codes are accepted
  (default `502,503,504`).
- Cooldown duration is `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (default `45000`);
  expiry is lazy and stale failures/entries are pruned on read and write, with a
  bounded map so state cannot leak memory.
- Optional provider filter: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS`
  (comma-separated canonical ids, unset = all providers).

Regression guard: `tests/unit/cross-key-model-cooldown.test.ts`.

**State:** lockouts are held **in-memory** (per-process `Map`s of
`ModelLockoutEntry` keyed by `provider:connectionId:model`, exact-scope locks by
`provider:connectionId:exact:model`), not persisted to
the DB — they are lost on restart. The _settings_ are persisted; the active
lockout _state_ is ephemeral.

---

## 4. Quota-Share Concurrency Control (v3.8.36)

Subscription accounts (GLM, MiniMax, etc.) often accept only ~1–3 concurrent
requests; exceeding that triggers 429s and cooldowns. This is acute under
**quota-share** (`qtSd/…`) combos, where several API keys share one upstream
account. Three layers keep a shared account from being flooded.

### Per-connection concurrency cap (`max_concurrent`)

Each provider connection can declare a `max_concurrent` ceiling
(`provider_connections.max_concurrent`, set in the connection modal / API / DB).
Leave it empty for no limit. This is the single knob that drives the serialization
layer below — set it to the account's real concurrency (e.g. GLM ~1, MiniMax ~2).

In a combo with an ordered strategy, a target whose connections are all at their cap is
passed over while another target can serve the request. When a step names no connection, the
provider's account strategy chooses among the connections that still have a slot. When none can, or when the combo has
a single target, a step that names no connection waits for a slot. A step that names its
connection, or that the strategy expands into one target per connection, does not wait
unless its provider has its own account queue: when every step is skipped this way, the
answer is `429 concurrency_limited`. With `queueDepth` above `0` on the combo, both kinds of
step wait up to `queueTimeoutMs` for a slot before the combo moves on.

### Per-model concurrency caps (`modelConcurrency`)

A connection can additionally declare exact per-model concurrency ceilings
inside its `rateLimitOverrides` map:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Set it in the connection modal (**Rate limit overrides → Per-model
concurrency caps**, one `model=cap` per line) or via
`PATCH /api/providers/[id]` with the same JSON shape. Key semantics:

- **Connection-wide vs model-specific:** `maxConcurrent` remains the shared
  connection-wide ceiling. When both apply, both gates are acquired
  atomically in the same composite gate
  (`global → provider → account → model`); the effective behavior is the
  stricter applicable limit.
- **Exact model-key match:** the key is the model string passed to the
  executor after routing resolution — normally the bare upstream model id
  (`glm-5`), not a client-side `provider/model` alias (`zai/glm-5` does not
  match `glm-5`). Values are positive-integer concurrent-request ceilings.
- **Local queueing, no discovery:** excess requests queue locally with the
  existing queue/timeout semantics (typed `SEMAPHORE_TIMEOUT` /
  `SEMAPHORE_QUEUE_FULL` admission errors). OmniRoute does not discover or
  infer upstream policy — it enforces the exact ceilings the operator
  configured. A saturated model gate never disables the provider and never
  creates a permanent model lockout; upstream 429/cooldown/fallback behavior
  remains the error backstop.
- **Per-connection, per-process scope:** caps are per database connection
  and held in-memory, so two connections reusing the same upstream API key
  do not coordinate with each other.
- **Unconfigured means unchanged:** omitting the map (or leaving the
  dashboard field blank) adds no model gate. Example configuration without
  asserting any universal provider limit:

```text
glm-5=1
glm-4.7=3
```

### Per-connection daily request cap (`rpd`)

`rateLimitOverrides.rpd` caps how many chat requests a connection sends per day. Set it
in the connection modal (**Rate limit overrides → RPD**) or through the API; `0` or a
blank field means no cap:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Reset:** `rolling` (default) counts the last 24 hours; `fixed` starts a new day at
  `rpdResetTime` (UTC, default `00:00`).
- **Window:** `rpdWindowHours` (1–24, default 24) shortens the period the cap covers. Rolling
  counts that many hours back. Fixed counts windows of that length from `rpdResetTime` and
  starts over there every day: `5` from `00:00` resets at 05, 10, 15, 20 and 00 h.
- **What counts:** every chat attempt handed to the provider, failed ones and dashboard model
  tests included. A request the local queue refuses gives its slot back.
- **At the cap:** the connection gets `rate_limited_until` = its next reset, and the request
  goes to another account or combo target. With none left, the client gets a rate-limit
  error. It is a local refusal: no breaker failure, no model lockout.
- **Changing the cap** lifts the pause the old one wrote and keeps the count. A longer
  cooldown set by the provider is never shortened or lifted.
- **Restart:** counts are kept in `key_value` (namespace `rpdCounters`), written within 15
  seconds and on shutdown.

### Quota-share request serialization

When a quota-share dispatch targets a connection that declares a positive
`max_concurrent`, concurrent requests to that **account** are serialized through a
per-connection semaphore (key `qsconn:<connectionId>`): excess requests **wait in
the queue** instead of flooding the account. It is **fail-open** — a saturated
queue or timeout proceeds without a slot rather than ever rejecting a dispatchable
request. Toggle in **Settings → Resilience → Quota-share per-connection
concurrency** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, default
on). Without a `max_concurrent` cap the behavior is unchanged.

> The quota-share routing gate (`selectQuotaShareTarget`, DRR + P2C) is itself
> fail-open and only _deprioritizes_ an at-cap connection — with a
> single-connection pool it cannot hard-limit, so this semaphore is what actually
> contains the flood.

### Combo cooldown-aware retry

For every combo strategy except round-robin, fusion and pipeline (when enabled), a
request that would crystallize a 429 for a SHORT transient cooldown waits it out and
re-dispatches instead of returning the 429 — this covers Gemini-class TPM/RPM windows (~60s retry-after)
on multi-model combos, e.g. both targets of a 2-model combo hitting a per-model
rate limit. Bounded by `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`,
`budgetMs`) in **Settings → Resilience**; `COMBO_COOLDOWN_WAIT_*` env vars set the
defaults until a value is saved there. It never waits on `quota_exhausted`
(locked until midnight) or auth/not-found reasons. With `comboTimeoutMs` set, a
wait that cannot finish before that deadline does not start (#18998): the combo
answers at once with its terminal response instead of a `COMBO_TIMEOUT` 504.

A target whose lock ran out while a slower target was still refusing is already free, so
the combo starts an extra round at once instead of waiting for the slower one. The extra
round does not count toward `maxAttempts`, but its calls count toward `maxGlobalAttempts`.
If it fails, the next wait is for the targets that were still locked when it started, and
that wait counts. There is no extra round when no wait is allowed, or when `comboTimeoutMs`
leaves less time than the last round took.

Round-robin still uses this wait for a native-Codex turn pinned to one connection.

A combo can opt out with `config.comboCooldownWaitEnabled: false`. Only literal
`false` disables these shared combo waits (post-dispatch cooldown and pre-dispatch
circuit-open/model-lock waits) and their wait-budget timeout-floor extension.
Missing or `true` preserves the global policy; `true` cannot enable globally
disabled waiting. An explicit `targetTimeoutMs` still wins. This opt-out does not
change the separate native-Codex turn-pin pre-dispatch wait.

The same gate covers the pre-dispatch case (#16319): when every target of a
combo is skipped before any attempt is made because its model sits in a short
transient lockout, the zero-attempt path waits the lock out under the same
ceilings and re-dispatches, instead of answering a hint-less
`503 ALL_TARGETS_SKIPPED`. When no wait is allowed (ceiling, attempt or budget
exhausted, or the feature off), the terminal response upgrades to
`429 rate_limit_error` carrying `retry_after` / `reset_at` from the earliest
transient lock expiry; quota, auth and not-found locks keep the hint-less 503.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Request Queue Admission Control (v3.8.49 · issue #6593)

**Scope**: the local per-provider+connection rate-limit queue (`open-sse/services/rateLimitManager.ts`,
backed by Bottleneck), one layer below the three mechanisms above.

**`maxWaitMs` bounds queue wait; `executionMaxWaitMs` bounds execution.**
The two are deliberately separate, and neither feeds the other.

`resilienceSettings.requestQueue.maxWaitMs` is the **queue-wait budget**: it
covers waiting for a provider slot and then sitting QUEUED, and its timer is
cleared the moment the job leaves QUEUED and starts executing
(`rateLimitManager.ts`, `wrappedFn`). A request that exceeds it never reaches
the upstream. Default 30000ms, supplied by `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
in `src/lib/resilience/settings.ts` and pinned by
`tests/unit/ratelimit-admission-control-6593.test.ts`, so a change to it turns
that test red rather than leaving this paragraph quietly stale.

`resilienceSettings.requestQueue.executionMaxWaitMs` is what Bottleneck
receives as the job `expiration`, whose timer starts only after dispatch. It is
a backstop for executors without an upstream timeout of their own, and it is
raised to the executor's own fetch-start timeout when that is longer, so it
cannot cut off a healthy in-flight response. Default 600000ms (10 min).

Feeding the queue budget into `expiration` is what used to kill non-incremental
gateways mid-flight — they legitimately run for minutes before first bytes —
and it is why an expiration is surfaced as `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) while the queue budget carries the
queue-timeout code. Override either via `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) or the dashboard
(**Settings → Resilience**). Both are clamped to 1ms–24h when normalised.

**Precedence, for both:** the env var only supplies the _default_. A value
persisted in `resilienceSettings.requestQueue` (dashboard / API patch, stored
in `key_value`) wins over it, and a per-connection
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` wins over that. Setting
the env var on a deployment that already has a persisted value therefore
changes nothing — clear or update the persisted setting instead.

Queue residence is bounded by `maxWaitMs`; `maxQueueDepth` below bounds how
many callers may be queued at once.

**Body-stated retries: pacing vs lockout.** A 429 body can name its own wait
(Gemini `RetryInfo.retryDelay`, "retry after Ns" text), which
`updateFromResponseBody` reads. A wait that fits the connection's `maxWaitMs`
is pacing: the limiter empties its reservoir for that long and queued calls
dispatch when it refills. A wait longer than `maxWaitMs` is not something the
queue can sit out — Gemini answers an exhausted daily quota with
`retryDelay: "86399s"`. The relayed `Retry-After` on the rebuilt 429 (#16528)
already makes the fallback engine lock the model for that window, but pausing
the limiter for it too would still stall any call that reaches the key early
(after a resilience reset, for instance) for the whole `maxWaitMs`. When such a wait comes from a typed Google `RetryInfo`
detail (the `google_rpc_retry_info` provenance) and the key's limiter is
already scoped to the model (see `getLimiterKey`), the 429 becomes a model
lockout on that connection instead (`lockModelForLongBodyRetry` in
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, capped at 24h), and the
limiter is left unpaused. Account selection skips on that lock via
`isModelLocked()`, and so does the combo pre-dispatch gate for targets pinned to
the connection. On antigravity, whose limiter is per quota family, the lock is
on the exact model, like its other quota locks. The name the client asked for
is locked too when an alias resolved it to that model, because those checks use
the requested name; it is locked exactly (`lockExactModel`), so an alias that
crosses an antigravity quota family or a codex scope never locks its own. A
prose hint, an untyped `retryDelay`, or a
limiter shared by the whole connection keeps the pause. When the limiter the
429 path just rebuilt does pause, a caller whose remaining queue time ends
before the pause does is turned away at once with the queue-timeout code
(`checkLimiterPause`) rather than waiting that time out; the recorded end is
anchored before the limiter is built, where Bottleneck starts its refresh
clock, and any later change to the reservoir forgets it. Covered by
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` and
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opt-in admission cap (new).** `resilienceSettings.requestQueue.maxQueueDepth`
bounds how many requests may sit queued (not yet dispatched) for one
provider+connection at once. When the queue already holds `maxQueueDepth`
requests, a new request is fast-rejected with a typed
`code: "RATE_LIMIT_QUEUE_FULL"` error **before** it ever reaches `limiter.schedule()`
— so the rejection is cheap and happens ahead of any downstream
prompt-compression / translation work for that request. Default `0` =
disabled, preserving the existing unbounded-queue behavior; bounded 0–100000.
Override via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) or
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

The admission check itself is a pure function
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) so
it is unit-testable without a real Bottleneck limiter.

> The RFC that opened #6593 also proposed a `bypassCompressionOnRateLimit`
> flag. This repo's `open-sse/services/compression/` pipeline is
> prompt/context compression on the outbound LLM request (`chatCore.ts`,
> around the `resolveCompressionSettings`/`selectCompressionStrategy` block),
> not HTTP response compression on synthesized 429 bodies — there is no
> matching code path for a literal bypass flag. That prompt-compression step
> also currently runs _before_ `withRateLimit()` in the request pipeline, so
> reordering to skip it on a queue-full rejection is a separate, larger
> change than this issue's scope; it was intentionally **not** implemented
> here and is left as a follow-up if the CPU-saving win is worth the
> reordering risk.

### Rate-Limit Auto-Enable Safety Net & Connection Protection (`rateLimitProtection`)

**Auto-enable safety net** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, default `true`):
By default, OmniRoute automatically enables rate-limit queue protection for all active API-key provider connections (`getProviderCategory(provider) === "apikey"`). This ensures incoming requests to rate-sensitive upstream API keys are queued and throttled through Bottleneck rather than bursting into upstream 429 errors. The safety net can be overridden via the `RATE_LIMIT_AUTO_ENABLE` environment variable (`false`/`0`/`off` disables, `true`/`1`/`on` forces on), which takes precedence over the persisted dashboard setting (**Settings → Resilience** / `PATCH /api/resilience`).

**Semantics of per-connection `rateLimitProtection`:**
Per-connection rate-limit protection is tracked via the `rateLimitProtection` boolean field on provider connections (persisted as `rate_limit_protection` in SQLite):

- **Explicit on (`rateLimitProtection === true`)**: Rate-limit protection is explicitly enabled for this connection, regardless of provider category or whether the auto-enable safety net is turned on.
- **Explicit off (`rateLimitProtection === false`)**: Disables explicit protection, but **does not** opt an active API-key connection out of the global auto-enable safety net. In `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` and `undefined` are equivalent: only `rateLimitProtection === true` is treated as an explicit override. If `rateLimitProtection` is `false` (or unset), an active API-key connection still matches the auto-enable condition and remains rate-limit protected.
- **No per-connection opt-out**: An operator cannot currently express "this single active API-key connection must run without rate-limit queue protection" while keeping auto-enable active for others. To completely run API-key connections without rate-limit queues, the safety net must be turned off globally (`RATE_LIMIT_AUTO_ENABLE=false` or `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Supported write paths:**

- **`POST /api/rate-limits`**: The supported management write path to toggle `rateLimitProtection` for a connection (`{ connectionId: string, enabled: boolean }`). Calling this with `enabled: true` turns explicit protection on; calling this with `enabled: false` removes explicit protection (though active API-key connections remain covered under the global safety net if auto-enable is on).
- **`PUT /api/providers/[id]`**: Deliberately does **not** accept or flip `rateLimitProtection` (#11278). Updating provider connection metadata via `PUT /api/providers/[id]` will never change the persisted rate-limit protection state.

---

## 6. Slow-stream throughput watchdog (#9709)

The optional `resilienceSettings.streamRecovery.throughputWatchdog` guard detects
an upstream that is still sending chunks but producing assistant output below the
configured useful-output rate. It is deliberately distinct from the idle timeout:
heartbeats and metadata reset neither timer and do not count as progress. It is also
distinct from the hard attempt deadline (#9153), which remains an absolute safety
ceiling regardless of output quality.

The watchdog requires a warm-up period followed by a complete rolling window before
it can abort. It counts text deltas from Chat Completions and Responses API output
events (a conservative UTF-8 byte proxy), ignores usage-only and empty events, and
suspends judgement while tool-call or reasoning events are in flight. It is disabled
by default and can be enabled with `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true`
(that env value only seeds the default — a saved
`resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean wins;
see the env-vs-dashboard precedence note at the top of this guide); the
window, warm-up, minimum rate, and minimum measurable output are bounded by the
normal resilience-settings normalization layer.

When enabled, a watchdog abort is applied only to the active upstream attempt. Before
any client-visible bytes, the existing same-account early-recovery path may reopen
the attempt. After commit, the stream is never blindly replayed; only the existing
safe mid-stream continuation contract can stitch a suffix. Finalization remains
single-shot, so usage accounting and semaphore release are not duplicated.

---

## 7. Upstream Status Restatement (misstated quota errors)

**Scope:** one upstream gateway that reports temporary quota exhaustion with the wrong HTTP status.

**Purpose:** correct a misleading status BEFORE classification, so downstream consumers (fallback engine, combo aggregation, the client-facing response) see the true retryable nature of the failure.

Some gateways signal TEMPORARY quota exhaustion with a non-retryable HTTP
status. `agentrouter.org` returns `403` (sometimes `400`) with a Chinese body
(`用户额度不足` / `额度不足`) instead of the standard `429`. Clients like Claude
Code treat `403` as permanent and abort the session, and without correction
the fallback engine would classify it as `AUTH_ERROR` instead of a quota
event.

**Implementation:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — a
  per-provider list of rules (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`),
  matched via `applyStatusRestatement()`.
- Call site: the `providerFailure:` block in `open-sse/handlers/chatCore.ts`
  (around line 3654), right after `parseUpstreamError()` parses an upstream
  response with an error HTTP status (`!providerResponse.ok`), and before any
  classification runs, so every downstream consumer sees the corrected
  status. Errors embedded inside a `200` SSE stream follow a separate,
  later stream-parsing path and are **not** covered by this hook today — a
  known limitation, not yet needed for agentrouter's misstatus (which
  surfaces as an error HTTP status).
- Retry eligibility: `429` is in `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), so a restated error
  carries a real retry window instead of surfacing as a dead `403`.
- The synthetic `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  is only what the restated response tells the **client**; it is not itself
  the connection's internal cooldown/lockout duration — that is governed
  separately by whichever mechanism actually handles the restated error
  (Connection Cooldown's escalating backoff, §2, base `3s` for API-key
  providers; or Model Lockout, §3, for per-model-quota providers like
  agentrouter). The router can become eligible to retry internally sooner
  than the 60s window it advertises to the client — intentional headroom,
  not a bug.

Permanent errors (agentrouter's `无权访问模型` — no access to this model) are
NEVER restated: `excludeMarkers` vetoes the rule even when `textMarkers` hit,
so the error keeps its original status and nothing retries it forever. The
matching provider classification rule
(`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) is
consulted by `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_before_ the generic apikey-category `FORBIDDEN` early-return, gated on
`honorsRuleLockScope(provider)` (#10334 — currently agentrouter-exclusive via
the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in
`providerErrorRules.ts`). The rule's declared 6h cooldown flows through as
`fallbackResult.baseCooldownMs`, but it still feeds the pre-existing
per-model-quota lockout path (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, unchanged by #10334 except for the cooldown
source): it is clamped down to the operator's `mlSettings.maxCooldownMs`
(default `1_800_000ms` / 30min), like every other model lockout, and the
_persisted lockout reason_ stays the pre-existing hardcoded `"forbidden"`,
not the rule's `"auth_error"` — only the cooldown duration is honored
end-to-end, not the reason string. The connection itself stays active;
sibling models on the same connection are unaffected.

Restated quota errors (`额度不足`) reach a provider rule in production
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, no declared cooldown of its own — the persistence layer's
scaled backoff default applies). Since #10334, `scope` on
`ProviderErrorRuleMatch` IS consumed end-to-end, but **only** for providers in
the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist (`providerErrorRules.ts` —
today only `"agentrouter"`, gated via `honorsRuleLockScope()`). For every
other provider `scope` remains informational, exactly as before #10334.
`checkFallbackError` surfaces the matched rule's scope as
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) is the shared guard that confirms a
`ruleScope` is genuinely safe to honor as a connection-wide, self-recovering
signal (scope `"connection"`, reason `quota_exhausted`, never `permanent`,
never `creditsExhausted` — a defense against a future rule pairing scope
`"connection"` with a permanent account state). Two consumers call it:

- **Persistence** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  instead of falling into the passthrough-provider **per-model** lockout
  branch (agentrouter is `passthroughModels: true` → `hasPerModelQuota()`
  returns `true`), it applies a **temporary connection cooldown** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, never a terminal status
  (`credits_exhausted`/`banned`/`expired`) — so the connection self-recovers
  once the cooldown lapses instead of requiring a manual credential reset.
  Skipped for connections with `disableCooling: true` (#2997): that opt-out
  also skips the per-model lockout, so the connection stays routable (see
  "Per-connection cooling opt-out" below).
- **Same-request combo routing** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): the same guard marks the
  connection into the in-memory `exhaustedConnections` set, keyed
  `${provider}:${connectionId}`. This only skips a remaining SAME-REQUEST
  target that _itself already carries that exact `connectionId`_ on its own
  target object (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`,
  `if (provider && connectionId)` before the `exhaustedConnections` lookup) — a plain
  model-list combo, where sibling targets carry no pinned `connectionId` of
  their own and one is only resolved per-dispatch from the response's
  `X-OmniRoute-Selected-Connection-Id` header, never hits that key match. For
  that common case, the real protection against a remaining leg reusing the
  just-exhausted account is NOT this Set — it is the persistence layer above
  (the connection's `rateLimitedUntil` is now in the future) combined with
  this same guard suppressing `transientRateLimitedProviders` for the
  failure (see "Two-stage design" and the code comment on the
  `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with
  that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for
  the provider's remaining legs, so credential selection's `rateLimitedUntil`
  filter (`src/sse/services/auth.ts:1238`) is honored normally and a
  remaining leg either picks a different, still-eligible agentrouter
  connection or fails with no credentials available — it does not force its
  way back onto the connection this branch just cooled down.

### Two-stage design: status restatement, then classification

Status restatement (`upstreamStatusRestatement.ts`) and provider
classification rules (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) are separate registries that both key on provider id
and text markers, but they run in different places and serve different
purposes: restatement rewrites the HTTP status early in `chatCore.ts`;
classification rules pick the fallback `reason` and lock `scope`
(`model` / `provider` / `connection`) inside `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Classification rules only see full error **text** (needed to match body
markers like `额度不足`) for providers listed in the `FULL_TEXT_RULE_PROVIDERS`
allowlist in `providerErrorRules.ts` — currently only `"agentrouter"`. For
every other **built-in catalog** provider, `checkFallbackError` hands
`getProviderErrorRuleMatch` only the structured error (`{code, type}`), which
is enough for header/status/code-based rules but blind to body-text markers.
The helper `resolveRuleMatchBody()` performs this selection: full error text
for allowlisted providers, the structured error otherwise. Adding a
**built-in** provider to `FULL_TEXT_RULE_PROVIDERS` is an explicit per-provider
opt-in — it exists so that the default path for every provider not on the
list stays byte-for-byte unchanged.

A rule's `scope` (`model` / `provider` / `connection`) is a separate opt-in
from `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` only surfaces it as
`fallbackResult.ruleScope`, and downstream consumers only honor it as
anything other than an informational label, for providers in the
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in the same file (gated via `honorsRuleLockScope()` — today only `"agentrouter"`). See "Restated quota
errors" above for what a `scope: "connection"` match actually does once a
provider is on that allowlist.

**#11104 — operator-declared rules bypass both allowlists.** An operator can
declare a per-provider rule at runtime via `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
without editing this file. Gating an operator rule behind
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — allowlists
meant to protect the **default** behavior of built-in catalog rules — would
make the settings mechanism inert for every provider except the ones already
listed there, since declaring the rule is already the operator's explicit
opt-in. `resolveRuleMatchBody()` and `honorsRuleLockScope()` both check
`hasOperatorRuleForProvider()` first: a provider with an operator rule gets
the raw error text and has its declared `scope` honored, regardless of
whether it also appears in either allowlist.

**Operator-declared rules** (`OperatorProviderErrorRule`): each rule has an
optional `status` and an optional `match` (a plain, case-insensitive substring
of the error text, never a RegExp, so it cannot cause ReDoS), and must set at
least one of the two. When both are set they are AND-ed; an omitted field
matches anything, so `{match: "insufficient_quota"}` matches any status that
carries that code. The first matching rule wins. `cooldownMs` accepts up to
30 days; at most 50 rules in total.

**Catch-all defaults** (`settings.providerErrorDefaults`, opt-in, set through
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
with `cooldownMs` from 1 minute to 30 days. A default applies only when no
operator rule and no built-in catalog rule matched, and only to 402, 403, 408,
429 and 5xx errors. Request-shape errors (400, 404, 409, 413, 422) and bare
401s keep their own handling. With no explicit `reason`, the reason comes from
the status, the same way `classifyError` does it. Declaring a default counts as
an operator rule for `hasOperatorRuleForProvider()`, so its `scope` (default
`"connection"`) is honored. The effective cooldown of a default is the longer
of its `cooldownMs` and the provider's own retry hint (`Retry-After`,
`x-ratelimit-reset` or a reset hint in the body, the same hint the engine
honors when the connection-cooldown setting "use upstream retry hints" is on),
so a default can stretch a short upstream hint but never cut a real reset
short. An explicit operator rule keeps its exact `cooldownMs`. Neither a rule nor a default bypasses the
connection-cooldown guards in `markAccountUnavailable`: an active, longer
cooldown is never shortened and a terminal status is never overwritten. The
built-in text detectors that run earlier in `checkFallbackError` (credits
exhausted, daily quota, account deactivated) still take precedence for their
own phrases.

**Known gap — `providerRuleRegistry` is never consulted for HTTP 400.**
`checkFallbackError`'s `BAD_REQUEST` branch classifies status 400 entirely
through its own pattern arrays (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, etc. in `accountFallback.ts`) and returns before
the `configuredRule`/`getProviderErrorRuleMatch` branch above it is reached.
A built-in catalog rule (or an operator rule) with `status: 400` is
syntactically valid but will never fire. No existing rule targets 400 today,
so nothing in production is affected — but a future 400 rule needs this
branch touched first, which is a larger change than adding a rule (it
reclassifies 400 for every provider already relying on the pattern-array
behavior) and is out of scope for a single-provider rule addition.

### Adding a new quota-misstating gateway

1. Register one rule array in `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Keep `textMarkers`
   provider-specific; never reuse generic English phrases that collide with
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Optionally register classification rules in
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) to pick
   the right lock scope (`connection` for account-wide quota, `model` for
   per-model errors). This step only takes effect in production for
   providers whose rules need the full error text (body markers): add the
   provider id to `FULL_TEXT_RULE_PROVIDERS` in the same file — otherwise
   `checkFallbackError` only ever hands the rule the structured
   `{code, type}` error and a body-text rule will never match live traffic.
   Rules that match purely on `status`/`headers` (like Opencode's or
   Minimax's) do not need this opt-in. Separately, if the rule declares
   `scope: "connection"` and the intent is an actual connection-wide cooldown
   plus same-request combo skip (not just an informational label), add the
   provider id to `HONORS_RULE_LOCK_SCOPE_PROVIDERS` in the same file — this
   is what gates `isAgentrouterConnectionQuotaScope()`-style consumption in
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) and
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); without it, `scope`
   still flows through `fallbackResult.ruleScope` but nothing acts on it.
3. Add unit tests mirroring `tests/unit/upstream-status-restatement.test.ts`
   and `tests/unit/agentrouter-error-rules.test.ts` (including the
   not-permanent / not-creditsExhausted guards, and — if the provider needs
   the allowlist — a test asserting `resolveRuleMatchBody()` returns the
   full text only for that provider).

No changes to `chatCore.ts`, `classifyError`, or combo are needed.

#### Egress-bucketed lock (#10880)

Providers in `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode family) are treated
as IP-bucketed upstream (the opencode free tier is IP-bucketed, not
account-bucketed — see #9611): a status-429 classified `quota_exhausted`
**or** `rate_limit_exceeded` cools down every allowlisted-family connection
whose last known egress IP matches the failing connection's, before the
rotation can try them
— avoiding N-1 guaranteed-failed upstream calls (same shape as #10460/#10525).
`rate_limit_exceeded` is included deliberately: on the `markAccountUnavailable`
path the opencode-specific rules never match (no headers/body handed to
`checkFallbackError`, opencode not in `FULL_TEXT_RULE_PROVIDERS`), so a 429
whose body carries the subscription-quota text ("monthly usage limit
reached") is classified `quota_exhausted` by the quota-text fallback
(`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h cooldown) before
the `status_429` rule is ever reached — while a quota-text-free 429 (plain
rate limiting) classifies via the `status_429` rule as `rate_limit_exceeded`
and still cools the IP family down. For an allowlisted provider an IP-bucketed
rate limit is the same signal as an exhausted quota. Honest limits:

- **Best-effort**: the lock resolves the connection's last known `egress_ip`
  from `proxy_logs` (24h window, synchronous, no cache). Cold cache (egress
  IP never probed) or no row → the failing connection is still cooled by the
  branch (recorded like today), only no sibling is locked.
- **Never terminal**: the cooldown is a renewing quota window
  (`testStatus: "unavailable"`); a permanent state is never derived from an
  IP-level signal. `disableCooling` connections skip the branch entirely.
- **Lock granularity changes for the allowlisted family**: this is a scope
  change, not only a sibling optimization. opencode is a `passthroughModels`
  provider, so before this branch a 429 produced a per-MODEL lockout; it now
  produces a connection cooldown — including for an operator running a single
  connection with no sibling at all. That is the granularity the opencode rule
  table already declares correct (`scope: "connection"`,
  `providerErrorRules.ts`), never honored so far because opencode is not in
  `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. The branch writes the failing
  connection's cooldown + `backoffLevel` itself, mirroring the
  connection-scoped agentrouter branch, and returns — the per-model block and
  the generic path below are never reached.
- **Combo included**: like the agentrouter branch, the scope deliberately
  ignores the `persistUnavailableState`/`isCombo` downgrade a combo caller
  applies to a 429. A per-model lockout is not a weaker form of this scope, it
  is the wrong unit: it says nothing about the exhausted IP, so the combo
  rotation would keep burning one guaranteed-failed call per sibling.
- **Sibling safety**: a sibling already terminal (banned/credits_exhausted)
  or already in a longer cooldown is never overwritten.
- **Exclusive allowlist**: widening `EGRESS_BUCKETED_LOCK_PROVIDERS` is an
  explicit owner decision; no generic wiring (pattern #10334/#10419). The
  sibling query binds that same allowlist rather than repeating it as a SQL
  literal, so widening it stays a one-line change.
- **Egress IP rotation, both directions**: the lookup window (24h) is far
  wider than the egress-IP cache TTL (5 min), so "last known IP" is history,
  not current state. If a connection's proxy rotated within the window the
  lock may **miss** a genuinely shared IP (the recorded IP is the new,
  unexhausted one) — and symmetrically it may **cool a sibling that has since
  rotated away** from the exhausted IP. The second case costs that sibling one
  cooldown window; both are accepted best-effort limits of a history-based
  lookup.
- **Cost**: two bounded scans of `proxy_logs` (window-filtered via
  `idx_pl_timestamp`), only at 429 frequency. No new index (migration 134
  YAGNI). Measured on a real-traffic DB copy of moderate size; a
  high-throughput instance holds proportionally more rows in the same window.

---

## Other Resilience Features

- **22 routing strategies** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, least-used, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, jev) — see [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Reset-aware routing** (v3.8.0) — prioritizes connections by quota reset time.
- **Background mode degradation** — a Responses API request that goes through Chat Completions loses `background: true` and completes synchronously, with a warning in the log. Providers that use the Responses API directly do not support it yet: see [Troubleshooting](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamic tool limit detection** — backs off providers when tool count limits hit.
- **Emergency fallback** — controlled by `OMNIROUTE_EMERGENCY_FALLBACK`; operators can override it from the Feature Flags page without a restart. Combo targets and automated probes (the dashboard account test, the combo live test, assessments) never take it, so a test reports the tested account's own error.

---

## When OmniRoute itself is unreachable

The provider circuit breaker, connection cooldown, and model lockout all run inside the
gateway. If the client cannot reach the gateway, it gets a connection error. OmniRoute cannot
intercept that failure. The client decides whether to retry and what message to show.

OmniRoute fails fast and ships no automatic client-side fallback. Sending requests straight to a
provider while the gateway is down would skip budgets, key policies, guardrails and request
logs, and would bill the user's own provider account without notice. To use a client without
OmniRoute, switch it explicitly:

- `omniroute config disconnect claude` (or `codex`) points the client back to its own provider.
  It works with the gateway stopped: it edits only the client's configuration file and reuses
  the backups in `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (or `codex`) points the client back to OmniRoute with the
  settings saved while it was connected.

- `GET /api/health` checks liveness without authentication.
- `GET /api/health/ping` checks readiness, including whether the database responds.
- `GET /api/monitoring/health` gives authenticated callers a deeper health overview.
- `omniroute launch <tool>` probes `/api/monitoring/health` before starting the client. It can
  start a local gateway automatically. With `--no-start`, an unreachable gateway results in
  `GatewayUnreachable` and exit code `69`.

To disconnect a client from OmniRoute, follow [Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Debugging

- Weighted combo answers `503 all_targets_cooling_down` (`Retry-After` set, `diagnostics.excluded` lists every target with `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → the pool is configured and connected, every target is just excluded by a resilience timer; the `[COMBO] Weighted selection: every target excluded before dispatch — …` warning names the reasons and remaining seconds. A `404 no_executable_targets` from the same combo means no resilience timer was involved (nothing to run, or every account failed the availability probe). Built in `open-sse/services/combo/pinRecovery.ts` from the exclusions collected in `targetResolution.ts`.
- All keys for a provider skipped → check both circuit breaker state AND each connection's `rateLimitedUntil`/`testStatus`.
- Provider permanently excluded after reset window → code reading raw `state` instead of `getStatus()`/`canExecute()`.
- One key fails, others should work → prefer connection cooldown over circuit breaker.
- Only one model fails → prefer model lockout over connection cooldown.
- State should self-recover but doesn't → check for future timestamp + read path that refreshes expired state. Permanent statuses require manual changes.

---

## Confirmed model unavailability

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` is off by default and can be enabled without a restart.
It applies to persisted, single-key OpenAI connections and compatible connections with a
verifiable upstream chat-completions or Responses endpoint. An explicit HTTP 404 must identify
the exact model sent to the upstream. Two independent requests within 24 hours confirm absence
for that connection, revision, endpoint and model. Confirmation expires 30 days after the
second observation. A successful response accepted for the same scope clears it, and credential
or endpoint changes give the updated connection a fresh revision. Probes can still check the
model, and their failures do not contribute to confirmation.

Routing skips confirmed targets and can still select another connection or combo target.
If no target remains eligible because of confirmed absence, direct chat returns
`404 model_not_found`. The expiry never supplies a client-facing `Retry-After`.
Catalog visibility and ordinary cooldowns are managed separately.

## Runtime state — agent quick reference

> Moved verbatim from `AGENTS.md` → "Resilience Runtime State" (PR #12743) so the agent
> guide stays under the 40k context budget. It is the condensed, agent-facing view of the
> sections above; the numbered sections remain the full reference.

OmniRoute has three related but distinct temporary-failure mechanisms. Keep their
scope separate when debugging routing behavior. See the
[3-layer resilience diagram](../diagrams/exported/resilience-3layers.svg)
(source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd))
for an at-a-glance map.

### Provider Circuit Breaker

**Scope**: whole provider, e.g. `glm`, `openai`, `anthropic`.

**Purpose**: stop sending traffic to a provider that is repeatedly failing at the
upstream/service level, so one unhealthy provider does not slow down every request.

**Implementation**:

- Core class: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtime status API: `src/app/api/monitoring/health/route.ts`
- Shared wrappers: `open-sse/services/accountFallback.ts`
- Persisted state table: `domain_circuit_breakers`

**States** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normal traffic is allowed.
- `DEGRADED`: early-warning band — failures crossed the degradation threshold but not the
  breaker threshold yet; traffic still flows, dashboards show the warning. A valid connection
  test or a quiet window with no new failure returns it to `CLOSED`
  (`docs/architecture/RESILIENCE_GUIDE.md` has the window).
- `OPEN`: provider is temporarily blocked; callers get a provider-circuit-open response
  or combo routing skips to another target.
- `HALF_OPEN`: reset timeout has elapsed; allow a probe request. Success closes the
  breaker, failure opens it again.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via
`DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` →
`getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). The whole-provider
breaker runs on `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profile | degrades at | opens at (`circuitBreakerThreshold`) | reset (`circuitBreakerReset`) |
| ------- | ----------: | -----------------------------------: | ----------------------------: |
| OAuth   |         `5` |                                  `8` |                         `60s` |
| API key |         `7` |                                 `12` |                         `30s` |

A `local` profile (`2` failures / `15s`) also exists in `PROVIDER_PROFILES`, but it is not
wired into the breaker: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) only
accepts `oauth` or `apikey`, and `getProviderCategory()`
(`open-sse/config/providerRegistry.ts`) returns one of those two (unregistered providers get
`apikey`).

`PROVIDER_PROFILES` also defines `providerFailureThreshold` (10/15/2),
`providerFailureWindowMs` (15/30/5 min) and `providerCooldownMs` (5/10/1 min) — OAuth/API
key/local, where the local values are inert for the same reason as above: these power the
**window gate of the opt-in global Provider Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, default
off) — a provider-level entry in `open-sse/services/providerCooldownTracker.ts` only counts as
cooling after `providerFailureThreshold` failures inside `providerFailureWindowMs`, and then
cools for `providerCooldownMs`. They are NOT the live breaker's thresholds — do not tune them
expecting breaker behavior. Every default is overridable through the
`OMNIROUTE_PROVIDER_BREAKER_*` and `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; the
runtime-accurate reference table lives in `docs/architecture/RESILIENCE_GUIDE.md`.

Only provider-level failure statuses should trip the provider breaker:

```ts
(408, 500, 502, 503, 504);
```

Do not trip the whole-provider breaker for normal account/key/model errors like most
`401`, `403`, or `429` cases. Those usually belong to connection cooldown or model
lockout. A generic API-key provider `403` should be recoverable unless it is classified
as a terminal provider/account error.

The breaker uses lazy recovery, not a background timer. When `OPEN` expires, reads such
as `getStatus()`, `canExecute()`, and `getRetryAfterMs()` refresh the state to
`HALF_OPEN`, so dashboards and combo candidate builders do not keep excluding an
expired provider forever.

### Connection Cooldown

**Scope**: one provider connection/account/key.

**Purpose**: temporarily skip one bad key/account while allowing other connections for
the same provider to continue serving requests.

**Implementation**:

- Write/update path: `src/sse/services/auth.ts::markAccountUnavailable()`
- Account selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cooldown calculation: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Settings: `src/lib/resilience/settings.ts`

Important fields on provider connections:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

During account selection, a connection is skipped while:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns are also lazy: when `rateLimitedUntil` is in the past, the connection becomes
eligible again. On successful use, `clearAccountError()` clears `testStatus`,
`rateLimitedUntil`, error fields, and `backoffLevel`.

Default connection cooldown behavior:

- OAuth base cooldown: `5s`.
- API-key base cooldown: `3s`.
- API-key `429` should prefer upstream retry hints (`Retry-After`, reset headers, or
  parseable reset text) when available.
- Repeated recoverable failures use exponential backoff:

```ts
baseCooldownMs * 2 ** failureIndex;
```

The anti-thundering-herd guard prevents concurrent failures on the same connection from
repeatedly extending the cooldown or double-incrementing `backoffLevel`.

Terminal states are not cooldowns. `banned`, `expired` (which becomes terminal only after N bounded retries via `EXPIRED_RETRY_MAX`), and `credits_exhausted` are
intended to stay unavailable until credentials/settings change or an operator resets
them. Do not overwrite terminal states with transient cooldown state.

### Model Lockout

**Scope**: provider + connection + model.

**Purpose**: avoid disabling a whole connection when only one model is unavailable or
quota-limited for that connection.

Examples:

- Per-model quota providers returning `429`.
- Local providers returning `404` for one missing model.
- Provider-specific mode/model permission failures such as selected Grok modes.

Model lockout lives in `open-sse/services/accountFallback.ts` and lets the same
connection continue serving other models.

### Debugging Guidance

- If all keys for a provider are skipped, inspect both provider breaker state and each
  connection's `rateLimitedUntil`/`testStatus`.
- If a provider appears permanently excluded after the reset window, check whether code
  is reading raw `state` instead of using `getStatus()`/`canExecute()`.
- If one provider key fails but others should work, prefer connection cooldown over
  provider breaker.
- If only one model fails, prefer model lockout over connection cooldown.
- If a state should self-recover, it should have a future timestamp/reset timeout and a
  read path that refreshes expired state. Permanent statuses require manual credential
  or config changes.

---

## TLS Fingerprinting & Stealth

Provider-specific stealth (JA3/JA4, CCH, obfuscation) is separately documented — see `docs/security/STEALTH_GUIDE.md` (git; not compiled into `/docs`).

---

## Resilience testing (Phase 8 · Block C)

Beyond unit tests for resilience logic, three tests exercise the runtime under
real stress/failure conditions (all integration/nightly — none block PRs):

| Test        | What                                                                                                                                                                          | Run                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Fake-upstream node injects real latency/reset/timeout/503; validates that the circuit breaker opens/recovers and `checkFallbackError` classifies 503 as recoverable fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 streams per `createSSEStream` under `--expose-gc`; fails if the heap grows beyond the ceiling (OOM guard #3069).                                                         | `npm run test:heap`                      |
| k6 soak     | Sustained load against `/api/monitoring/health`; p95/error thresholds.                                                                                                        | `k6 run tests/load/k6-soak.js` (nightly) |

Orchestrated by `.github/workflows/nightly-resilience.yml` (cron + dispatch). In the
default `test:integration`, chaos and heap self-skip (without `RUN_CHAOS_INT`/`--expose-gc`).

---

## See Also

- [Architecture Guide](./ARCHITECTURE.md) — System architecture and internals
- [User Guide](../guides/USER_GUIDE.md) — Providers, combos, CLI integration
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — 16-factor scoring, mode packs
