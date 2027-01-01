---
title: "OmniRoute Auto-Combo Engine"
version: 3.8.55
lastUpdated: 2026-11-17
---

# OmniRoute Auto-Combo Engine

> **For Users**: Looking for a quick start? See the [Auto-Combo User Guide](../getting-started/AUTO-COMBO-GUIDE.md) for simple explanations and examples.

<!-- -->

> Self-managing model chains with adaptive scoring + zero-config auto-routing

## Zero-Config Auto-Routing (`auto/` prefix)

No combo creation is required. Use `auto` or an `auto/` variant directly in your client.

### Quick Examples

| Model ID            | Behavior                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Eligible provider models, LKGP strategy and balanced weights                                                                           |
| `auto/coding`       | Quality-first weights for coding tasks                                                                                                 |
| `auto/fast`         | Favors lower latency and healthy providers                                                                                             |
| `auto/cheap`        | Cost-saver weights: scores the models of the last known good provider; price weighs most, but it is not a strict cheapest-first sort   |
| `auto/subscription` | Plan-included quota only, verified live; an empty pool returns HTTP 503, never a billed fallback                                       |
| `auto/thrifty`      | subscription → keyless → free → cheap → premium, one rung at a time; can bill                                                          |
| `auto/offline`      | Favors quota availability and provider health (`offline-friendly` pack); not offline inference — requests still go to remote providers |
| `auto/smart`        | Quality-first weights with a 10% exploration rate                                                                                      |
| `auto/lkgp`         | Explicit LKGP, with the same weights as default `auto`                                                                                 |
| `auto/chaos`        | Parallel panel with one model per provider, up to five by default, returning one answer                                                |

The weight variants retain LKGP stickiness, so `fast` and `cheap` express preferences rather
than guaranteeing the lowest latency or price on every request. Within the last known good
provider, only the routes that weigh price most score the models; the others use the first one in
the pool. `auto/chaos` makes multiple
upstream calls. `auto/thrifty` may use paid capacity; returning to plan quota depends on
renewed eligibility and the connection cooldown, not just the reset time. See
[Subscription-first routing](./SUBSCRIPTION_LADDER.md).

Claude Code has its own order on plain `auto`: Claude Sonnet gets up to two tries, the second on
another account if there is one, and then the request goes on in the usual order, starting with
another provider if one fits the request. A Sonnet model that is too small for the request, or not
known to read its images, does not go first. A conversation keeps the same Sonnet model while it
answers. Picking a **Default Auto Variant** other than "Last Known Good Provider" (Settings →
Routing) turns this off, but that default applies to plain `auto` from every client. Other clients
and the `auto/…` routes keep their order. When the Vision Bridge moves an image request to a vision
model, that still comes first.

### Category × Tier Composition (`auto/<category>:<tier>`)

OpenRouter-style suffixes separate **what kind of route** (category) from **how to optimize it** (tier), so you can compose them freely (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categories**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` keep vision-capable models; `reasoning` keeps reasoning/thinking models. `coding` and `chat` do not add a capability filter. Non-chat categories select quality-first weights before any tier override.
- **Tiers** (pick the scoring weights / pool filter): `fast` (ship-fast) · `cheap` (alias `floor`, cost-saver) · `reliable` (circuit-breaker health + latency stability) · `free` / `pro` (filter the pool by model tier via `classifyTier` — free-tier vs. premium). `subscription` and `thrifty` apply the connection-based [subscription ladder](./SUBSCRIPTION_LADDER.md).

| Example                | Resolves to                                                   |
| ---------------------- | ------------------------------------------------------------- |
| `auto/coding:fast`     | eligible pool, low-latency weights                            |
| `auto/coding:cheap`    | eligible pool, cost-saver weights (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | reasoning/thinking models only, premium tier                  |
| `auto/vision`          | vision-capable models with quality-first weights              |
| `auto/multimodal:free` | multimodal-capable models, free tier only                     |

Any valid `auto/<category>[:<tier>]` resolves on demand; a curated subset is advertised in
`/v1/models` and the dashboard (`AUTO_SUFFIX_VARIANTS` in
`open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtering is **fail-closed by
default**: if no eligible models match, the route is
[refused with HTTP 503](#when-an-auto-route-is-refused-http-503). The filter is
`narrowPoolByCategoryTier` in `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` restores the legacy category/tier fallback
to the full pool when the filter matches nothing; this can discard the requested tier or
capability constraint. Model-family filters never use that fallback, subscription-only
routing still requires verified plan-included capacity, and a route closed by an operator
setting or by an account exclusion of the API key stays closed.

### Model Families and Tiers

`auto/<family>` keeps only the models of one family, from any connected provider. The exception is
`auto/zai`, which keeps the models of the z.ai provider. The families are `MODEL_FAMILIES` in
`open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` and the dashboard list each family that
a connected account can serve.

Some families are one line of a wider family:

| Wider family  | Keeps              | One line of it                                                   |
| ------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`    | every GPT model    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | every Gemini model | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

The Claude families (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` and
`auto/claude-fable`) do not share models.

A family takes the same tiers as a category. The route then keeps the models that match both parts:

| Example                     | Resolves to                                             |
| --------------------------- | ------------------------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol models, only on accounts whose plan covers them |
| `auto/claude-opus:cheap`    | Claude Opus models, cost-saver weights                  |
| `auto/gpt:free`             | GPT models, free tier only                              |

Any valid `auto/<family>:<tier>` resolves on demand, but only the bare families are listed. Without
a tier, a family uses the default weights. When no connected model fits, the route is
[refused with HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Live model intelligence:** auto-routing fitness is informed by live **Arena ELO** rankings + **models.dev** tier data when the `ARENA_ELO_SYNC_ENABLED` flag is on (falls back to the static fitness map otherwise).

**How to use:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**What happens:**

1. OmniRoute detects `auto/` prefix in `src/sse/handlers/chat.ts`
2. Queries all **active provider connections** from the database
3. Applies credential, model-visibility and eligibility filters
4. Builds logical provider/model candidates from available models, keeping eligible account allowlists for dispatch
5. Builds a **virtual combo** in-memory (not stored in DB)
6. Routes using the selected variant's weight profile + LKGP strategy

Known tool-call-only models (ScaleDown Toolcall and Toolcall Fast on OpenRouter, ScaleDown Toolcall
on Kilo Code) are excluded from automatically discovered candidates, including catalog fallback: they
cannot produce a final text answer. Direct model requests and explicitly configured combo targets
remain available.

**Key properties:**

- ✅ **Always-on:** No toggle, no combo creation, no configuration needed
- ✅ **Dynamic:** Reflects current connected providers automatically
- ✅ **Session stickiness:** LKGP ensures last successful provider is prioritized
- ✅ **Multi-account aware:** Logical provider/model candidates retain eligible account allowlists
- ✅ **No saved combo required:** The virtual configuration stays in memory; normal routing metrics and runtime state can still persist

### When an `auto` route is refused (HTTP 503)

Some `auto` routes are **closed**: when nobody can serve them, OmniRoute answers HTTP 503
instead of filling the route from the rest of the active catalog. The request reaches no
provider, and the global fallback model does not answer for it either. An empty route is
closed when:

- it filters by model family (`auto/glm`), by capability (`auto/vision`) or by the
  `free`/`pro` tier (`auto/coding:free`), or it is `auto/subscription`;
- an operator setting decides who may serve: `freeAccessPolicy: "strict"` always does, and
  `hidePaidModels`, a model visibility list and `excludeTosAvoid` do when they skip a model of a
  connected account, even one that is paused or that `auto` leaves out;
- the API key excludes an account on that channel (see the next section).

Any other empty route still expands to the active connections.

When only a missing quota reading leaves a closed route empty, the request first asks for the
quota, renewing the account's expired sign-in if it has to. It waits up to 2.5 seconds, then
checks the route again before it is refused.

A route closed only by a setting or by the key, with no filter of its own, also waits for a locked
model to come back, up to 90 seconds by default, but only for the locks a
[combo waits for](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). The lock left by a
429 from a provider without per-model limits in OmniRoute (OpenAI or Mistral, for example) is not
one of them. For such a lock, and for a paused account, the refusal is immediate and carries the
time left.

The message gives the reason without naming accounts. The reason looks only at the accounts the
key can use:

| Reason                                                        | What helps                                                                                              |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| The remaining quota is not known yet                          | Try again shortly; if it goes on, sign in to the account again                                          |
| The matching accounts are paused                              | Try again when the pause ends                                                                           |
| The matching accounts have no quota left                      | Try again after the reset                                                                               |
| The connected accounts belong to providers marked ToS "avoid" | Turn on "Include providers marked ToS: avoid in auto" on the Combos page, or request the model directly |
| The current routing settings, or the key, leave nobody        | Change them, or connect another account                                                                 |
| No connected provider matches                                 | Connect one, or use a different route                                                                   |

When the wait is known, the answer carries `Retry-After`. `x-should-retry: false` tells the
client not to repeat the request, because the wait is unknown or longer than 60 seconds. A
streaming request that waited may already have its connection open: it receives the same reason
as an error event, without these headers.

A model alias of an `auto` route gets the same refusal, the same wait for the quota and the same
excluded accounts. It may be refused at once where the route itself would wait for a locked model.

A step of a stored combo is not refused: when its route is empty the next step answers, and if no
step can, the global fallback model still may. A plain `auto` step waits for the quota first; an
`auto/…` step does not. The accounts the key excluded from a route stay out of it also as a step,
and as the global fallback model.

### Per-key candidate control (#7819, Level 1+2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = the suffix after `auto/`, or
the literal `auto` for the base channel) is a **read-only** endpoint that lists an
`auto/*` channel's current candidate pool decorated with live reachability, reusing
the existing resilience reads (never raw breaker `state`):

- provider circuit breaker — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- connection cooldown — `rateLimitedUntil` / `testStatus` on the resolved
  `provider_connections` row (the `unavailable` status can outlast the pause by about a minute,
  while routes already use the account)
- model lockout — `isModelLocked(provider, connectionId, model)`

Each candidate also carries this API key's `excluded` flag. Exclusions are stored
per-API-key (`auto_candidate_overrides` table, migration `128`) — OmniRoute is
single-tenant with no `users` table, so `apiKeyId` is the closest real per-caller
identity — and enforced at the candidate-pool chokepoint in
`open-sse/services/autoCombo/virtualFactory.ts` via the pure, unit-tested
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`).
The filter is **fail-open**: an unset apiKeyId/channel or a DB lookup failure both
leave the pool unfiltered, so an operator with no overrides configured sees routing
byte-identical to before this feature. Once a key does exclude an account on a channel, an
empty pool stays empty there: the request is
[refused](#when-an-auto-route-is-refused-http-503) instead of reaching the excluded account.

**Deferred to a follow-up issue:** per-candidate weights + explicit ordering (Level 3
— feeds into the existing weighted/priority strategy paths) and pinning a specific
`combo.ts` strategy per `auto/*` channel (Level 4). See the #7819 plan for the open
question on whether overrides should stay per-API-key or become global given the
single-tenant model.

**Behind the scenes:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Implementation files:**

| File                                                      | Purpose                                   |
| --------------------------------------------------------- | ----------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefix parser (`parseAutoPrefix`)         |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Creates virtual `AutoComboConfig` objects |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Test hook for mocking provider registry   |
| `src/sse/handlers/chat.ts`                                | Integration: auto prefix short-circuit    |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` system entry      |

## Account preferences for saved Auto combos

The Intelligent Auto editor offers an optional **Account preferences** section.
Each connection can be Preferred, Normal (the default), Reserve, or Excluded.
Multiple connections can share a tier. Auto selects within the first eligible
tier, retaining its scoring/router behavior there; failed attempts fall through
to the remaining concrete accounts, preferred before normal before reserve.
Excluded connections are never used by this combo.

The setting is stored as `config.accountPreferences`, keyed by connection ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

An omitted or empty map retains existing routing. Preferences do not enable
disabled connections, grant API-key access, restore quota-blocked candidates, or
bypass budget checks. Each attempt is restricted to its concrete connection, so
account fallback cannot jump tiers behind the combo router. Existing session
affinity may retain an eligible account; excluding the account bound to a native
turn stops that turn instead of silently changing accounts.

Configured preferences use the account-aware Auto path: unbound context-cache,
smart-pipeline, chaos and shadow shortcuts are not dispatched. Speculative hedging
is disabled for these requests so reserve accounts cannot race preferred ones. Other combo
strategies do not interpret this setting. Changing a combo away from Auto keeps
the saved preferences for a later switch back.

## Combo Names That Match a Real Model Id

A combo whose `name` is identical to a bare model id (e.g. a combo named
`gpt-5.5`) is an **intentional, supported pattern**, not a bug: it is the
mechanism for per-model-id provider fallback documented in
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Because combo
resolution is checked before bare-model-id resolution
(`getComboForModel()` in `src/sse/services/model.ts`), a request for the bare
id `gpt-5.5` is routed through the combo's targets (e.g.
`acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) instead of straight to
a single provider — this reuses the combo-before-rewrite precedence built for
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) and is
regression-tested by `tests/unit/responses-combo-resolution-3227.test.ts` and
`tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Creating or renaming a combo to a name that shadows a real model id is
**never rejected** — doing so would break this documented workflow. Instead
(#8530), `POST /api/combos` and `PUT /api/combos/[id]` attach a non-blocking
`warning` field to the response when the (new) name collides with a real
model id:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

At boot, `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) also logs a one-line `[STARTUP]` warning
enumerating every existing combo that shadows a model id, so operators who
hit this by accident (rather than intentionally, per #6940) have a signal.
The detection helper lives in `src/lib/combos/modelNameCollision.ts`.

## Calling a Custom Combo From a Client

Persisted combos (Settings → Combos) are only used when the client sends the combo's **exact name** in the `model` field — there is no fuzzy or partial matching of the combo name, and no `auto/` prefix involved. Resolution order (`getComboForModel()` in `src/sse/services/model.ts`):

1. exact combo-name match (`model: "my-combo"`),
2. `combo/<name>` prefix (`model: "combo/my-combo"`),
3. model→combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Two common pitfalls:

- **`auto` does not use your combos.** `auto`/`auto/*` builds its own zero-config candidate pool and only consults persisted combos if a combo is literally named `auto` (not recommended). To route through a combo, send its exact name — not `auto`.
- **`openrouter/auto` is a real paid OpenRouter product** ("Auto Best Available"), not an OmniRoute alias. It is the single static model entry of the OpenRouter registry (`open-sse/config/providers/registry/openrouter/index.ts`) and is billed separately. Use Settings → Routing → Hide paid models to exclude it from `auto` pools.

See [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) and [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) for the original confusion this documents.

### Confirmed-overload fallback for priority chat combos

Set `config.fallbackOnlyOnConfirmedOverload` to `true` on a priority combo with exactly two
explicit `kind: "model"` steps. The setting is off by default and changes nothing on other
combos. It applies when calling that top-level chat combo directly, not to expanded nested
combo references, other endpoint routes, or global combo defaults.

The second step is eligible only after a structured `provider_overloaded` rejection from
OpenAI-compatible JSON or an SSE error before output. HTTP status alone, missing credentials,
policy and budget errors, and errors after content, reasoning or a tool call do not qualify.
A short bounded probe treats unknown formats as ineligible. This combo has no global fallback or
speculative dispatch. Both legs still run the normal authorization, connection selection and
request policy checks, so a rate-limited account hands over to the next account of the same model.
A confirmed overload ends its leg at once, without trying the other accounts. The second model
gets the original messages, without a universal handoff note or summary.

### Pick a combo from the prompt

With `PROMPT_TAG_ROUTING_ENABLED` on (it is off by default), a `[tag]` at the start of a user message names the combo that answers. The client keeps one model selected, and the person switches combos while typing:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

This request goes to the `audit-pro` combo, and the provider receives `review the patch`.

- The tag is the combo name, with or without `combo/`. Upper and lower case count only when two combos have the same name otherwise.
- The newest tag holds until another one is typed. The client has to send the whole conversation, as agent clients do.
- A tag that names no combo is plain text: `[see the docs]` stays in the prompt. So does the name of an inactive combo, of a combo with no chat models, or of one the API key may not use.
- The request has to ask for a combo or an `auto` route. A concrete model always wins, also when a model→combo mapping sends it to a combo.
- A pinned API key, `X-Route-Model`, a pre-request hook, task or web-search routing and a reasoning rule keep their choice.
- A message that is only a tag still picks the combo, but keeps its text, because some providers refuse an empty message.

Anyone who can write the prompt can pick any combo the API key may use. Limit the combos of the key when other people write the prompts.

## How It Works (Persisted Auto-Combos)

The Auto-Combo Engine dynamically scores provider/model candidates using **16 declared
factors** (defined in `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). The default
weights sum to `1.0`; custom weights are renormalized by `normalizeScoringWeights()`. Three
factors have zero weight by default: `cacheAffinity`, `resetWindowAffinity` and `reliability`.
Mode packs give `reliability` a weight of `0.03`, or `0.04` in `reliability-first`; `quality`
carries `0.03` by default and in `quality-first`, and `0.02` in the other packs.
`cacheAffinity` also gates prompt-cache deduplication outside the weighted score.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Source: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerate via `npm run docs:render-diagrams`). The filename is historical; the source and rendered diagram show all 16 factors declared in `DEFAULT_WEIGHTS`.

| Factor                | Default Weight | Description                                                                                                                                                                                    |
| :-------------------- | :------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429         | Remaining quota / rate-limit headroom [0..1]                                                                                                                                                   |
| `health`              | 0.1605         | Health score from circuit breaker (CLOSED=1.0, HALF_OPEN=0.5, OPEN=0.0)                                                                                                                        |
| `costInv`             | 0.1429         | Inverse **blended** cost (60% input + 40% output token price, normalized) — cheaper = higher score                                                                                             |
| `latencyInv`          | 0.1143         | Inverse p95 latency normalized to pool — faster = higher score                                                                                                                                 |
| `taskFit`             | 0.0762         | Task-type fitness (coding, review, planning, analysis, debugging, docs)                                                                                                                        |
| `stability`           | 0.0476         | Variance-based stability from latency standard deviation — a candidate whose response time swings scores lower                                                                                 |
| `tierPriority`        | 0.0476         | Account-tier priority — Ultra=1.0, Pro=0.67, Standard=0.33, Free=0.0                                                                                                                           |
| `tierAffinity`        | 0.0476         | Affinity between the candidate's tier and the manifest-recommended tier                                                                                                                        |
| `specificityMatch`    | 0.0476         | Match between request specificity (manifest hint) and model tier                                                                                                                               |
| `contextAffinity`     | 0.0476         | Affinity between the request's context-window need and the model's context window                                                                                                              |
| `sessionAvailability` | 0.0476         | OAuth session availability of the candidate connection for this session (`getOAuthSessionAvailability()`; non-OAuth connections score 1.0)                                                     |
| `connectionDensity`   | 0.0476         | Spreads load across connections of the same provider (anti-concentration)                                                                                                                      |
| `cacheAffinity`       | 0.00           | Rendezvous-hash affinity toward the connection likeliest to already hold this request's prompt-cache prefix (`open-sse/services/combo/promptCacheAffinity.ts`); disabled by default (#8008)    |
| `resetWindowAffinity` | 0.00           | Bias toward connections whose quota reset window is favorable (disabled by default)                                                                                                            |
| `quality`             | 0.03           | Feedback-driven output-quality signal from the routing-event quality tracker; candidates without observations receive a neutral 0.5                                                            |
| `reliability`         | 0.00           | Observed success share, `1 - failureRate`, from 24h of usage history behind a ten-sample floor (real-time metrics otherwise); candidates with no observations read as 1.0. Disabled by default |

For a priced model with a `long_context` tier, Auto uses the request's estimated
input size to choose the rates before computing this blend. As in usage accounting,
the threshold is based on the full prompt, not only uncached tokens. The price
remains an estimate: cache hits and output length are not known before dispatch.

The in-memory `quality` tracker (`open-sse/services/routing/quality.ts`) is empty
after a cold restart, so every candidate scores a neutral `0.5` until the
first observations land.

> **Unreadable quota (#15347).** When a provider has a quota fetcher but it returns nothing
> readable (failed fetch, missing credentials, message-only usage, or a malformed snapshot with no
> parseable `windows` and no finite `percentUsed`, including `percentUsed: null`), the candidate
> scores `0` on the `quota` axis and its final score is multiplied by
> `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`), the same soft-penalty
> pattern as the connection-status penalty. A failed usage read is evidence about the telemetry,
> not the provider, so it ranks strictly below any real reading, including a confirmed 100%-used
> one, but is never hard-blocked or evicted. A provider with no cap reports `unlimited: true` and
> scores as full quota; a provider with no registered quota fetcher has no telemetry source at all
> and keeps the default of `100`.

**Sum:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` as declared in `DEFAULT_WEIGHTS`; user-configured weights are renormalized into a distribution by `normalizeScoringWeights()` before scoring.

## Mode Packs

6 pre-defined weight profiles in `open-sse/services/autoCombo/modePacks.ts`. Each pack replaces the default weights outright to bias selection toward one goal. Every pack already sums to `1.0` (`0.9999` as printed at four decimals), so `normalizeScoringWeights()` has nothing meaningful to correct when a pack is active — the values below are, to rounding, the ones the scorer applies.

| Factor                | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

Notes:

- **Packs carry `quality` and `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) and replace the weight map wholesale (`weights = pack`, not a merge). `DEFAULT_WEIGHTS` carries `quality 0.03 / reliability 0`; selecting `balanced`/`default` keeps those defaults, selecting a pack uses the pack's values above. On a cold pool (no observations yet, so `quality 0.5` and `reliability 1`) these two factors add `+0.04` under a generic pack (`0.03 + 0.01`), `+0.045` under `quality-first` and `+0.05` under `reliability-first`.
- `tierAffinity`, `specificityMatch` and `resetWindowAffinity` are explicitly `0` in every pack.
- Each pack's emphasis at a glance:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (low-latency, healthy connections)
  - **cost-saver** → costInv 0.3324 (cheapest tokens win)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03, the highest of any pack (best model for the task, consistent)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (max headroom regardless of speed/cost)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04, the highest of any pack (fewest surprises)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (the weight pack `auto/chaos` assigns to its panel members; the parallel fan-out does not read these weights, and this is not a fault-injection profile, see [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out))

### Per-Request Controls (headers) — #6023 / #6024 / #6025 / #3470

An `auto` combo can be steered **per request** via three headers, without mutating the
combo's stored config. These apply only to the `auto` strategy and only for the request
that carries them; the combo's saved `modePack`/`budgetCap`/`budgetFallback` are used
when the header is absent.

| Header                        | Accepts                                                                                                                                                                                 | Effect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | a preset alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) or a raw pack name (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Overrides the scoring weights for this request. `balanced`/`default` force the default weights (no pack). Unknown values are ignored (config preserved).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Budget`          | a positive number (max USD per request)                                                                                                                                                 | Hard cost ceiling: candidates whose estimated cost exceeds it are filtered before selection. What happens when **every** candidate exceeds it is controlled by `X-OmniRoute-Budget-Fallback` below.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (default, aliases: `cheapest-viable`, `soft`) or `strict` (aliases: `block`, `hard`)                                                                                         | `cheapest`: falls back to the globally cheapest candidate even though it still exceeds the cap (legacy behavior). `strict`: refuses to select — the request fails fast with `HTTP 402` instead of silently overspending. Unknown values are ignored.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Effort`          | `auto` (other values reserved)                                                                                                                                                          | On OpenAI Chat Completions targets, the gateway resolves `auto` to `low`, `medium` or `high` from the last user message, context length and tool results from before the current turn. It ignores events after the last user message to keep the effort stable in a tool loop. Explicit client controls take precedence. A `reasoning` object containing only a boolean `exclude` controls visibility, so each combo target can still apply its effort. The gateway preserves `exclude` and adds `reasoning.effort` on targets that accept that object. The header has no effect on Claude or Gemini targets (see `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). For example, with `reasoning: {"exclude": true}`, a `-medium` primary and a `-xhigh` fallback both request hidden reasoning but use different effort levels. Sending `reasoning: {"exclude": true, "effort": "low"}` keeps `low` on both attempts. The visibility flag alone never opts a request into adaptive effort. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Resolution is a pure function (`open-sse/services/autoCombo/requestControls.ts`); the
resolved values feed the engine's existing `config.modePack` / `config.budgetCap` /
`config.budgetFallback` inputs. A combo's stored `config.budgetFallback` ("strict" |
"cheapest") sets the persistent policy; the header overrides it for a single request.

For a soft budget, the same set of eligible models is used for the initial choice and retries,
regardless of router strategy. If at least one model fits, a failed attempt does not fall through
to models whose estimated cost exceeds the ceiling. If none of the initial candidates fit,
only the lowest-estimate model(s) remain in the initial retry order. An otherwise eligible
same-family recovery can still use a sibling that is not listed in the combo, but only
with a known estimate within the ceiling (or no higher than the lowest estimate when the
soft fallback applies). With a strict budget, recovery must also have a known estimate
within the ceiling.

## All Routing Strategies

OmniRoute's combo engine supports **22 routing strategies** (declared in `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). The Auto Combo engine itself is exposed under the `auto` strategy; the others are available for persisted combos.

| Strategy            | Description                                                                                                                                                                                                                                                                                                                             |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | First-target ordered list with explicit priority                                                                                                                                                                                                                                                                                        |
| `weighted`          | Proportional random draw per request by target weight; the other targets become fallbacks (see below)                                                                                                                                                                                                                                   |
| `round-robin`       | Cycle through targets in order, in sticky batches (3 successes per target by default; see below)                                                                                                                                                                                                                                        |
| `context-relay`     | Priority order plus a handoff summary when the conversation moves to another account                                                                                                                                                                                                                                                    |
| `fill-first`        | Fill each target's quota before moving to next                                                                                                                                                                                                                                                                                          |
| `p2c`               | Sample two targets and prefer the healthier, faster one                                                                                                                                                                                                                                                                                 |
| `random`            | Fresh Fisher-Yates shuffle per request; consecutive requests can start on the same target                                                                                                                                                                                                                                               |
| `least-used`        | Pick the target with the fewest recorded requests in this combo (per model + account)                                                                                                                                                                                                                                                   |
| `cost-optimized`    | Try the lowest catalog input-token price first; unknown prices go last (not the final request cost)                                                                                                                                                                                                                                     |
| `reset-aware` ⭐    | Score leftover session and weekly quota plus reset urgency; near-ties rotate                                                                                                                                                                                                                                                            |
| `reset-window`      | Prefer targets whose quota window resets soonest                                                                                                                                                                                                                                                                                        |
| `expiry-first`      | Spend the account whose quota would otherwise expire unused first — the highest leftover with the nearest reset deadline goes first                                                                                                                                                                                                     |
| `headroom`          | Pick the target with the most remaining quota headroom                                                                                                                                                                                                                                                                                  |
| `quota-weighted`    | Distribute requests by quota availability and in-flight load; preserve session affinity                                                                                                                                                                                                                                                 |
| `strict-random`     | Shuffled deck per combo: every target is used once before reshuffling; the last of one cycle never starts the next                                                                                                                                                                                                                      |
| `auto`              | Use Auto Combo scoring (16-factor) — **recommended**                                                                                                                                                                                                                                                                                    |
| `lkgp`              | Last-Known-Good Path (pins to the last successful provider, then falls back to rules)                                                                                                                                                                                                                                                   |
| `context-optimized` | Try the largest known context window first (resolved model-capability limits)                                                                                                                                                                                                                                                           |
| `cache-optimized`   | Prefer the eligible connection likely to hold the prompt prefix in cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                      |
| `fusion` 🧬         | Fan out to a panel of models in parallel, then synthesize one answer via a judge (see below)                                                                                                                                                                                                                                            |
| `pipeline`          | Run targets sequentially, threading each step's output into the next step's input; only the final answer is returned (#6396)                                                                                                                                                                                                            |
| `jev`               | User-ranked preference list; Jev admits which entries run for this request. Winner first, the rest keep your order. Paid: called only when `COMBO_JEV_STRATEGY_ENABLED` is on (default off); each call sends a bounded excerpt, or the search query or page URL, to api.typesafe.ai. Falls back to your order when unavailable (#15276) |

⭐ = New in v3.8.0 · 🧬 = New in v3.8.36

The `jev` strategy makes paid TypeSafe calls only when `COMBO_JEV_STRATEGY_ENABLED` is enabled.
A stored TypeSafe key alone does not enable it. With the flag off, the combo keeps the
operator's order without making that call (`open-sse/services/combo/jevAsk.ts`). When OmniRoute
finds no user text to send, the combo also keeps that order without a call. It reads only
`messages`, `input` and `prompt`, so this covers a rerank, an embeddings request whose `input` is
a list, an image in a conversation with no text, and a search or a page fetch in a combo that
chose `jev` only for chat.

A combo can also choose `jev` for its `search` or `web-fetch` route. That route sends the search
query or the page URL to api.typesafe.ai, never the results or the page text. The URL goes without
its userinfo, its fragment and the query parameters that are not on the allowlist in
`open-sse/services/combo/jevWebCapabilities.ts`; its path is sent as it is. The provider that Jev
picks runs first, and every other target stays in your order as fallback.

### Priority order and request compatibility

`priority` starts with the order saved in the combo. That is the baseline, not a promise
that the first configured target will be attempted for every request.

For example, a short request can keep the saved order, while a long request can try a
lower-ranked model first. If the request is estimated to exceed a target's known context
limit and multiple candidates remain, the compatibility filter can promote targets that
appear to fit. The estimate can include both the input and the requested output budget.
The promoted targets keep their saved order, and the targets with an undersized or unknown
context window follow them, also in saved order. An undersized or unknown context window is
not, by itself, a hard exclusion. One case still reorders the fitting targets: when the
estimate is above a manual context override but no more than five times it, the fitting
targets with a stored override go first, then that manual-override target, then the
fitting targets whose limit comes only from the catalog. A stored override may come from
automatic model discovery as well as an operator edit.

The combo option `demoteZeroOutputHeadroom`, off by default, lets the requested output change
the order too. With it on, when a request asks for reasoning and a reasoning target's known
output ceiling equals `max_tokens`, the later targets with a known larger ceiling are tried
before it, because reasoning can use the whole budget before the answer starts. Turn it on
in the combo's advanced settings ("Try models with more output room first") or set it in the
combo's `config`. The global combo defaults and the provider overrides refuse it.

The option only changes the order. It never raises the client's `max_tokens`, so by itself it
sends the same value to the target with the larger ceiling
(`open-sse/services/reasoningTokenBuffer.ts`). The larger ceiling is used in two cases:

- An OpenAI-format request goes to a Claude-format target with a numeric thinking budget. The
  translator adds that budget to `max_tokens`, up to the target's ceiling
  (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` is set above the requested value. OmniRoute then raises
  `max_tokens` to that floor, up to the target's ceiling.

Five things limit the change:

- A target set to advance only on quota exhaustion keeps its place, and no later target
  moves ahead of it.
- In a `weighted` combo, a target whose step has weight `0` never moves ahead. It stays a
  fallback.
- A target with an unknown context window never passes one that is known to fit.
- No target moves from one context group to another. When the request is estimated to exceed
  a target's known context limit, the fitting targets with a stored context override form a
  group that stays ahead of the catalog-only ones, even with no output room left. `priority`
  and `auto` split the groups only when the estimate is above a manual context override but no
  more than five times it (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` keeps the saved order.

The option has no effect in `round-robin`, `jev`, `fusion` and `pipeline` combos. It also does
not reorder the entries of a combo that runs a nested combo with `nestedComboMode: "execute"`;
the nested combo follows its own setting. In strategies such as `cost-optimized`, `least-used`
and `random`, prompt-cache affinity runs later and can reorder the targets again. In
`context-relay` that happens only when the client sends a `prompt_cache_key`, at the top level
or in `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separately, if `evalRouting` is enabled, eligible recent evaluation results can reorder
targets before the compatibility filter runs.

When investigating a change in order, compare the attempted targets for the actual request
with the saved list. Check for eval-driven routing as well as the targets' context windows
and overrides.
The `Trying model N/M` log gives the position in the request's attempt order, not the
configured slot. The MCP tool `omniroute_simulate_route` reports a fallback tree from the configured list.
It accepts a token estimate for cost calculation, not a request body, and does not run
the live request compatibility filter. A short probe or the simulation can therefore show
a different order than a long request.

### `weighted` semantics

`weighted` is a **proportional random draw per request**
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), not an equalizer:

- Each request draws **one** step with probability `weight / totalWeight`; the remaining steps
  are ordered by descending weight as the fallback chain for that request.
- A step whose weight is `0` (or missing) is **never drawn** while any other step has a
  weight > 0 — it can only serve as a fallback after the drawn step fails. Only when **all**
  weights are 0 does selection become uniform.
- Steps whose targets are all unavailable — provider circuit breaker `OPEN`, connection
  cooldown, model lockout — are removed from the draw before it happens
  (`open-sse/services/combo/targetResolution.ts`), so a single healthy step can temporarily
  win every request.
- `stickyWeightedLimit` (combo config, default `1` = off) pins the drawn step for that many
  consecutive successes before re-drawing.

For strict rotation use `round-robin`; equal weights on `weighted` give statistical — not
strict — balance.

### Agentic pipeline mode

A `pipeline` combo with at least two models can opt into planner/executor routing with
`config.agenticOrchestration.enabled`. The first target owns planning and final answers;
the second target emits client-native tool calls. OmniRoute detects tool-result
continuations from the request protocol, asks the planner whether another tool round is
needed, and dynamically makes either the executor or planner the client-facing final
step.

Optional `config.agenticOrchestration.contextCompaction` applies a separate payload
budget before each planner or executor dispatch. Enable it explicitly:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

These are serialized JSON character budgets selected by the operator, not token
context windows or guaranteed upstream limits. Exact model IDs override the default.
Above the threshold, compaction removes identical tool definitions, trims oversized
tool evidence with a digest, and removes old complete history groups toward the target
ratio. It retains system/developer instructions, the latest user request, the last
tool round including parallel calls/results, and Gemini's leading routing instruction.
Top-level instructions and tool settings are preserved. An omission marker records
removed history; this is deterministic trimming, not a semantic summary. If the pinned
context still exceeds the budget, the request returns 413 before contacting the model.
With compaction disabled or below the threshold the request passes through unchanged.

On tool-result continuations, OmniRoute also stops execution when two consecutive
completed rounds repeat the same tool calls with unchanged results, or when every
explicitly marked result in two consecutive rounds failed. Changed results permit
repeated calls (for example, polling). The guard resets on a fresh user request,
groups parallel calls into one round, and supports Anthropic, Chat Completions,
Responses and Gemini histories. The planner receives the reason and owns the final
answer even if it requests another tool round.

Additional models after the second target are ordered executor backups. A failed
HTTP response or transport exception advances to the next executor, carrying the
same planner decision and native tools but that executor's own step prompt and
resolved connection. The first successful response is returned unchanged, including
SSE streaming; failures after a successful stream starts cannot be retried here.
If all executors fail, the last failure is returned. Client aborts stop dispatch.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

The executor may emit multiple independent calls in one response. Dependent calls are
handled in later client tool-result turns, with the planner reviewing every result.
`maxToolRounds` defaults to `8` and accepts `1`–`32`; once reached, the planner must
produce the best available final answer. Internal planner decisions are buffered, while
the selected client-facing response preserves the original streaming preference.

### `round-robin` sticky batch and account expansion

Round-robin is batched, not one-request-per-step:

- `stickyRoundRobinLimit` (combo config, then `comboStickyRoundRobinLimit`, then
  `settings.stickyRoundRobinLimit`, default **3**) keeps the same target for that many
  consecutive successes before rotating. Set the combo override to `1` for one-request
  rotation. The combo editor shows the effective value and which layer it came from.
- `connectionAwareExpansion` (combo config, then settings, default **false**) expands
  each provider-level step into per-account targets before rotation. Group-B strategies
  (priority, weighted, round-robin, random, p2c, least-used, cost-optimized, lkgp,
  fill-first, strict-random, context-optimized, cache-optimized, context-relay, fusion,
  pipeline, jev) keep a provider-level view until this is on. The combo editor exposes
  inherit / on / off; inherit uses the global default (off).
- Prompt-cache locality routing (`promptCacheAffinityEnabled`, default **true**) reorders
  pinned connections so matching cache keys stay on one account. It takes precedence over
  round-robin and weighted rotation across pinned per-account steps. Turn it off under
  Settings → Combo defaults if you need strict rotation. There is no per-combo override.

For multi-account rotation on one model, prefer **one dynamic-account step** (empty
`connectionId`, whole pool) with sticky limit `1`, not three pinned `connectionId`s.
Pinned steps plus affinity collapse onto the same account even while the RR counter
advances.

### Reasoning holdback (opt-in)

By default a combo commits a streaming target the moment its first event carries reasoning.
A target that reasons for a while and is then cut has already committed the stream, so the
combo cannot fail over cleanly. The holdback closes that gap for combos that ask for it:

- It needs the feature flag `COMBO_REASONING_HOLDBACK_ENABLED` (default **off**) and
  `retainReasoningBeforeAnswer: true` in the combo's **own** config. Settings → Combo
  defaults never grant it.
- Scope: a streaming, single-choice Chat Completions request with a plain-text history (no
  tools, tool results or media), no bound session or pinned model, and sequential dispatch
  (no hedging, no protected priority target). Anything else keeps today's behavior. It runs
  inside the per-target first-output gate, so it also needs a per-target timeout above `0`: with
  the timeout disabled the holdback is not applied (the reasoning streams as usual) and the
  runner logs a warning that names the target.
- While the target sends only reasoning, role events or comments, the stream is held. The
  first answer token, tool call, refusal, finish reason or unrecognized frame commits it and
  every held byte reaches the client once, in order. At most **64 KiB** is held, and the
  target's remaining first-output budget still applies.
- If the target is cut, times out or exceeds the cap while reasoning, the combo moves to the
  next target. The same happens when the turn closes on the output limit (`finish_reason`
  `length`, or a raw `max_tokens`) after reasoning only: nothing of that target reaches the
  client, and when no later target answers the combo returns its aggregated `502` error.
  Only a cut or timeout leaves a draft; overflow and the output limit never forward one. The draft
  is forwarded only to a target whose provider is listed in the combo's
  `reasoningCheckpointProviders`, quoted as untrusted JSON data in a leading system message
  with credential-shaped strings redacted. A target that is not listed, or a request that
  could call tools, gets the original body. Signed, encrypted or hidden reasoning is never
  part of a draft.
- The draft lives in memory for the request only. It is never logged, and the dispatch that
  forwards it is handled like a no-log request: no call log, pipeline capture or retained
  request payload keeps the body that carries it (usage counters and outcomes are still recorded).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Resuming a cut stream (opt-in)

The holdback above handles a cut during reasoning. A cut after part of the answer reached the
client is a different case: the combo can resume it at the next target.

- It needs the feature flag `COMBO_STREAM_CHECKPOINT_ENABLED` (default **off**),
  `resumeStreamFromCheckpoint: true` in the combo's **own** config and a non-empty
  `reasoningCheckpointProviders`; only a later target of a listed provider can take over. It
  does not need `retainReasoningBeforeAnswer`.
- Scope is the same as the holdback (streaming, single-choice Chat Completions, plain-text
  history, no bound session or pinned model, sequential dispatch).
- One replacement per cut, admitted by the normal gates, using one slot of
  `maxGlobalAttempts`. It must echo an exact anchor from the delivered text; the client then
  receives only what follows. Without a matching anchor, or on any failure, the client keeps its
  prefix and gets the original failure.

Details, limits and precedence over the same-target continuation:
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusion Strategy

`fusion` is the one strategy that does **not** pick a single target. It fans the prompt
out to **every panel model in parallel**, then a configurable **judge model** synthesizes
a single final answer from all panel responses. Ported from upstream `decolua/9router`
(OpenRouter's Fusion design); implementation in `open-sse/services/fusion.ts`.

How it works:

0. **Tool-bearing bypass** — a request that carries a non-empty `tools` array with
   `tool_choice` not explicitly `"none"` skips the panel entirely: it routes directly to
   a single model (the configured judge, or `panel[0]`) with `tools`/`tool_choice`
   passed through unmodified. Panel members have no tool access and the judge's
   synthesis directive discourages tool-call emission, so agentic/tool-calling clients
   get a real tool-call decision instead of synthesized prose (#6771).
1. **Fan-out** (non-tool-bearing requests only) — the prompt is sent to every panel
   model at once, forced non-streaming with tools stripped (the judge needs complete
   prose to synthesize).
2. **Quorum-grace collection** — as soon as `minPanel` answers arrive, a short grace
   timer starts for the stragglers, then fusion proceeds with whatever was collected.
   This caps the slowest model's penalty on wall time, bounded by a hard timeout.
3. **Judge synthesis** — panel answers are anonymized (`Source 1`, `Source 2`, … — so
   the judge weighs substance, not model brand) and handed to the judge, which analyzes
   consensus / contradictions / partial coverage / unique insights / blind spots, then
   writes **one** authoritative answer. The judge call keeps the client's original
   `stream` flag + tools, so streaming and downstream tool use still work.
4. **Graceful degradation** — 0 panel answers → `503`; exactly 1 survivor → that answer
   is returned directly (nothing to fuse); a single-model panel answers directly.

A panel member may also be a `combo-ref` step (`{kind: "combo-ref", comboName: "..."}`) referencing
another combo — it resolves as **one black-box panel voice** (a full recursive dispatch into the
referenced combo, not a fan-out of that combo's own targets), with the same depth/cycle protection
every other combo-ref-consuming strategy already uses (#6764).

### Configuration

Configured on the combo's `config` blob (no schema migration — it reuses the existing
`combos` table):

| Field                                    | Type     | Default           | Purpose                                                                                 |
| :--------------------------------------- | :------- | :---------------- | :-------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | first panel model | Model that synthesizes the final answer                                                 |
| `config.fusionTuning.minPanel`           | `number` | `2`               | Successful answers required before the grace timer starts (clamped to `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | How long to wait for laggards once quorum is reached                                    |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | Absolute cap so one hung model can't stall the request                                  |

Defaults live in `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Example

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Then call it like any combo: `{"model":"fusion-panel","messages":[...]}`.

## Virtual Auto-Combo Factory

The Auto Combo engine doesn't require pre-defined combos. Instead, `open-sse/services/autoCombo/virtualFactory.ts` builds candidates on-the-fly:

1. Pulls `getProviderConnections({ isActive: true })` (all enabled connections)
2. Filters to those with valid credentials (API key or non-expired OAuth token via `hasUsableOAuthToken()`)
3. Cross-references with `getProviderRegistry()` for model availability + pricing
4. For each tuple `(provider, model, connection)`, builds a `VirtualAutoComboCandidate`
5. Picks `connection.defaultModel` (or the registry's first model) as the dispatch target
6. Scores each candidate using the 16-factor `scorePool()` and the variant's weight pack
7. Returns the resulting in-memory `AutoComboConfig` for `handleComboChat()` — never persisted to DB

This means **adding a new provider with `auto/*` enabled automatically expands the candidate pool** — no manual combo editing needed. The virtual combo is rebuilt per request, so newly-added or newly-healthy connections are picked up immediately.

The candidate builder reuses decoded synced and custom catalog rows only when the current SQLite value is unchanged. It does not cache the candidate pool, so catalog edits and removals are reflected on the next build.

## Self-Healing

- **Temporary exclusion**: Score < 0.2 → excluded for 5 min (progressive backoff, max 30 min)
- **Circuit breaker awareness**: OPEN → auto-excluded; HALF_OPEN → probe requests
- **Incident mode**: >50% OPEN → disable exploration, maximize stability
- **Cooldown recovery**: After exclusion, first request is a "probe" with reduced timeout

## Bandit Exploration

5% of requests (configurable) are routed to random providers for exploration. Disabled in incident mode.

A conversation that already has a usable account takes no part in random draws: neither exploration nor the rotation between close scores moves it, because a move costs the upstream prompt cache. It stays on the model it opened on even when a cheaper one is available: the price advantage of another model does not count towards moving it, and a higher price still counts against that model. It changes model when another candidate's score is at least 0.1 higher without that advantage (for example, both were measured and the other one is much faster), when its model is above the request budget, or when its account is paused, out of quota or outside the API key's list. A model with no measured latency is scored with an assumed one; when either side of that comparison is assumed, the other model counts as no faster than the one in use. New conversations still take part, and so does every request when `disableSessionStickiness` is on. This applies to the `rules` and `score` routers.

## API

There is **no dedicated `POST /api/combos/auto` endpoint** — Auto-Combo is consumed in two ways:

1. **Zero-config (recommended):** Send any chat completion request with `model: "auto"` or `model: "auto/<variant>"`. The virtual factory builds the combo per request — no persistence, no API calls needed.

2. **Persisted combo with `strategy: "auto"`:** Create a regular combo via `POST /api/combos` and set `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. The same scoring engine is used; the combo is stored in `combos` and reusable by ID.

For discovery, `GET /api/combos/auto` lists every variant with its resolved candidate pool plus `context_length` / `max_output_tokens` — the MAX across the candidate pool's windows. Clients (e.g. the opencode plugin) must advertise these values instead of `0`: a zero context disables opencode's auto-compaction entirely, letting sessions grow until the gateway's history purge destroys context. MAX is safe to advertise because the auto-combo context pre-filter routes oversized requests to large-window candidates.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Auto router strategies

Persisted `strategy: "auto"` combos can set `config.routerStrategy` (or legacy
`config.auto.routerStrategy`) to one of:

- `rules` — default weighted scoring
- `score` — selects the highest configured weighted score. Exact ties preserve configured
  candidate order; the existing `explorationRate` samples from the full ranked pool. A
  conversation in progress stays on its model unless another scores at least 0.1 higher without
  counting a lower price.
- `cost` / `eco` — cheapest healthy provider
- `latency` / `fast` — lowest p95 latency with reliability penalty
- `sla-aware` / `sla` — prefer candidates that satisfy p95 latency, error-rate, and optional
  cost SLOs
- `lkgp` — last known good provider first
- `nadir` — ask [Nadir](https://getnadir.com)'s decision API which model in the pool the
  prompt needs; opt-in, fail-open to `rules`
- `decision` — ask a configured decider (TypeSafe System One, your own decision URL, or one
  of the combo's own models) which model in the pool fits the request; behind the
  default-off `COMBO_DECISION_ROUTER_ENABLED` flag, fail-open to `rules`

### Router strategies in detail

The auto-combo engine exposes 7 pluggable **RouterStrategy** implementations that
you can swap via `config.routerStrategy` (or the legacy `config.auto.routerStrategy`).
Each strategy picks one provider from the candidate pool, given a `RoutingContext`
(task type, tool/vision hints, token estimate, optional SLA policy, optional
last-known-good provider).

#### 1. `rules` (default) — 16-factor weighted scoring

Wraps the existing scoring engine. Filters out `OPEN` circuit-breaker
candidates, then runs `scorePool()` with the current task type and `getTaskFitness()`,
picking the top-scoring provider.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**When to use**: Default. Use when you want a balanced trade-off across all signals.

**Alias**: `rules` (no alias)

---

#### 2. `cost` / `eco` — cheapest healthy provider

Sorts the candidate pool by `costPer1MTokens` (ascending) and picks the cheapest.
Filters out `OPEN` candidates first.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**When to use**: Cost-sensitive workloads, batch processing, or background jobs.

**Aliases**: `cost`, `eco`

---

#### 3. `latency` / `fast` — lowest p95 latency with reliability penalty

Sorts by `p95LatencyMs + (errorRate * 1000)`. The error-rate penalty ensures
unreliable providers are ranked lower even if their nominal latency is low.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**When to use**: Latency-sensitive workloads like real-time chat, autocomplete, or
interactive coding assistants.

**Aliases**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO compliance

Scores each candidate by how well it satisfies the configured SLO policy:

| Factor          | Weight | Formula                                           |
| --------------- | ------ | ------------------------------------------------- |
| Latency score   | 35%    | `threshold / max(value, ε)`                       |
| Error score     | 35%    | `threshold / max(value, ε)`                       |
| Health score    | 15%    | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| Cost score      | 10%    | `threshold / max(value, ε)` or inverse normalized |
| Stability score | 5%     | inverse normalized latency stddev                 |

When `hardConstraints: true`, candidates are sorted primarily by **violation score**
(how far they exceed any SLO), then by composite score. Otherwise it's just
the composite score.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA fields** (set on the combo config):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**When to use**: Production workloads with strict latency, error-rate, or cost budgets.

**Aliases**: `sla-aware`, `sla`

---

#### 5. `lkgp` — last known good provider first

Tries the **last known good provider** (if set) first, then falls back to the
`rules` strategy. Useful for session stickiness — the same provider handles
follow-up requests in a conversation.

When price has the largest weight (the `cost-saver` pack, or custom weights that do the same), it
scores the models of that provider and picks the best one. Speed counts only once every one of those
models has a measured latency. A conversation stays on its current model unless another one clearly
wins. With any other weights, it picks the first model in the pool.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**When to use**: Multi-turn conversations where you want the same provider to handle
follow-up requests (e.g., for caching, context continuity, or pricing consistency).

**Alias**: `lkgp` (no alias)

---

#### 6. `nadir` — prompt-aware model choice via Nadir

Every strategy above ranks the candidates by their own telemetry; none of them reads
the request. `nadir` sends the last user turn plus the pool's model ids to
[Nadir](https://getnadir.com)'s decision API (`POST /v1/bucket`) and routes to the model
Nadir selects from that menu (`simple` → the cheapest capable model, `complex` → the
frontier one). The connection serving that model is still picked by `rules`, so quota,
health and cost keep deciding which account.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` and `OMNIROUTE_NADIR_BASE_URL` are env fallbacks for the two
strings. `baseUrl` is only needed for a self-hosted Nadir (a trailing `/v1` is tolerated).
Keyless calls land on Nadir's anonymous tier, which is rate-limited per IP. With a key
([create one](https://app.getnadir.com/dashboard/api-keys)), each decision is
logged to your Nadir dashboard and counts as a Nadir request: the first 50 a month are
free, then each draws a per-request fee from a prepaid balance
([current price](https://getnadir.com/pricing)). On an empty balance Nadir answers
HTTP 402, the log line carries its `balance_empty` reason, and the combo routes with
`rules` until you top up. Full setup and verification:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

What leaves the box: the last user message's text (first 16k characters), the candidate
model ids and a `source: "omniroute"` channel tag. No system prompt, history, tools or
headers.

Failure behavior is fail-open: a timeout (default 2000 ms), a non-2xx, an unreachable
host, a malformed response or a selection outside the pool resolves to the `rules`
decision and the reason is prefixed `NadirStrategy: fallback (…)`. After a failed call the
strategy skips the network for 30 s, so an outage costs one timeout per 30 s rather than
one per request; after a 401, 402 or 403 (bad key or empty balance) it waits 5 minutes. Routing events report `strategy: "nadir"` only when Nadir actually made
the choice.

**When to use**: mixed-difficulty traffic on a pool that spans model tiers (a small, a mid
and a frontier model), where always-frontier is the cost you want to cut.

**Alias**: `nadir` (no alias)

---

#### 7. `decision` — pluggable decider picks the model

`decision` asks a **decider** which model in the pool fits the request, then narrows the
pool to that model and lets `rules` pick the connection (quota, health and cost still
choose the account). The decider is set in the combo's decision block — `config.decision`
when the router knobs sit at the top of `config` (what the dashboard writes), or
`config.auto.decision` next to `config.auto.routerStrategy`:

| `decider`     | Who answers                                                                                                         | Needs                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), default model `jev-latest`                       | a `typesafe` connection or the env key |
| `http`        | your own decider at `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) or `"openai-chat"` (chat completions) | `baseUrl` + `model`; key optional      |
| `combo-model` | one of your provider models, called in process like the fusion judge                                                | `model` as `provider/model` (no combo) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Fields (validated by a strict schema on save and again at request time):

- `decider` — `systemone`, `http` or `combo-model`.
- `model` — TypeSafe model, the decision model at your URL, or the `provider/model` of a
  combo-model call (up to 200 characters).
- `baseUrl` — `http` only: an `http(s)` URL up to 500 characters, without credentials,
  query or fragment. A URL pointing at this OmniRoute (loopback + `PORT`) is refused.
- `wire` — `http` only: `systemone` (default) or `openai-chat`.
- `connectionId` — the stored connection whose key is used (only inside the calling API
  key's allowed connections). Without it, `systemone` reads a `typesafe` connection and
  every network decider falls back to `OMNIROUTE_DECISION_API_KEY`. There is no `apiKey`
  field: a key is never stored in a combo.
- `timeoutMs` — integer, 100–5000, default 2000.
- `minConfidence` — 0–1; a lower-confidence answer falls back to `rules` (a decider that
  reports no confidence counts as 0).
- `descriptions` — up to 50 entries (key up to 300, text up to 1000 characters), keyed by
  model id or `provider/model`; unset entries get a generated cost-rank description.

**Flag.** `COMBO_DECISION_ROUTER_ENABLED` (default `false`) gates every decider. While it is
off, a `decision` combo reads no credential, makes no call and routes with `rules`; the log
says `fallback (disabled)`. A stored key alone never turns it on. Combos without a decision
block are not affected at all.

**What leaves the box.** Only the text of the last user message (up to 8000 characters;
chat/Claude `messages` or Responses `input`) and the menu of model ids with their
descriptions. Never the system prompt, Responses `instructions`, tools, history, headers or
account data. Network calls go through the provider outbound guard with no retries, no
redirects and a 64 KB response cap. The `combo-model` call is non-streaming, tool-free,
`temperature: 0`, with a 256-token budget; a decision started inside a decision call is
refused.

**Failure behavior** is fail-open: any failure resolves to the `rules` decision, and the
reason reads `decision(<decider>): fallback (<reason>)`, with `<reason>` one of
`disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`,
`invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`,
`low_confidence`, `single_option` or `no_user_text`. After a timeout, HTTP error or network
error the endpoint is skipped for 30 s. A successful pick reads
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. No URL,
key, prompt or upstream body reaches the log.

The combo builder shows these fields when the router strategy is `decision`, with the
generated descriptions as placeholders and a **Test decision** button that calls
`POST /api/combos/decision-preview` once with the unsaved settings (same flag).

**When to use**: mixed-difficulty traffic where you want the tier picked per request by a
classifier you choose, not by Nadir specifically.

**Alias**: `decision` (no alias)

---

### Custom router strategies

You can register your own `RouterStrategy` implementation via the public API:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Then use it:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Router strategy selection guide

| Use case          | Strategy    | Reason                               |
| ----------------- | ----------- | ------------------------------------ |
| Balanced workload | `rules`     | Default — considers all factors      |
| Minimize cost     | `cost`      | Always picks cheapest                |
| Minimize latency  | `latency`   | Picks fastest reliable provider      |
| Strict SLOs       | `sla-aware` | Filters by p95/error/cost thresholds |
| Multi-turn chat   | `lkgp`      | Session stickiness                   |
| Mixed difficulty  | `nadir`     | Picks the model tier per prompt      |
| Own classifier    | `decision`  | Your decider picks the model         |

SLA-aware fields:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Task Fitness

30+ models scored across 6 task types (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Supports wildcard patterns (e.g., `*-coder` → high coding score).

## Auto Variants Recap

`AutoVariant` in `autoPrefix.ts` declares **7 values** (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`). Together with bare `auto` (handled by `parseAutoPrefix()` as
`variant: undefined`) and the two flat tier overlays `auto/subscription` and `auto/thrifty`
(`FLAT_TIER_OVERLAY_IDS` in `builtinCatalog.ts`), there are **10 flat model IDs**:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

Beyond those, the `auto/<category>[:<tier>]` and [`auto/<family>[:<tier>]`](#model-families-and-tiers)
compositions and the `auto/best-*` / `auto/pro-*` aliases in `builtinCatalog.ts` also resolve.

## How tiers fit Auto-Combo

The 16-factor scoring function (`open-sse/services/autoCombo/scoring.ts`) treats tier
membership as two signals: `tierPriority` (0.0476) and `tierAffinity` (0.0476). See the
canonical [scoring factor table](#how-it-works-persisted-auto-combos) above for the full
`DEFAULT_WEIGHTS` set — the per-pack overrides (ship-fast/cost-saver/quality-first/
offline-friendly) are listed in the "Weight profiles per pack" table.

Tier alone does **not** force Tier 1 first — if Tier 1 latency is bad or
cost-vs-quality is suboptimal, Tier 2 wins. To force tier ordering, use combo
strategy `priority` and arrange providers by tier.

To strongly favor Tier 1 (subscription), increase `tierPriority` weight:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

See [`docs/guides/TIERS.md`](../guides/TIERS.md) for tier definitions and provider classification.

## Testing & Coverage

### Deterministic routing-decision matrix (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` proves the routing **decision** of the public
strategies it covers end-to-end through the real combo pipeline with a mocked upstream.
Coverage includes:

- 18 of the 22 public `ROUTING_STRATEGY_VALUES` strategies (ordered, weighted, cost, context,
  fusion, …); `quota-weighted`, `cache-optimized`, `pipeline` and `jev` are not exercised by
  the matrix and rely on their own unit tests.
- `quota-share` (internal) end-to-end: DRR fairness + saturation deprioritization via the
  real `selectQuotaShareTarget` seam (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`).
- `context-relay` universal-handoff coverage across every target count.

This suite runs in CI (`test:integration` job) with `--test-concurrency=1` and
`--test-force-exit` so it is deterministic and does not require live credentials.

### Gated live smoke (NOT in CI — real providers)

| Command                                | What it does                                                                   |
| :------------------------------------- | :----------------------------------------------------------------------------- |
| `npm run test:combo:live`              | In-process real routing with `RUN_COMBO_LIVE=1`; snapshots a live OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP calls against a live OmniRoute server (set `COMBO_LIVE_BASE_URL`)         |
| `npm run test:combo:live:vps:failover` | Same, with deliberate failover scenarios                                       |

These smoke tests exercise the real wire path (combo → provider → completion). They are
intentionally excluded from CI because they require live credentials and VPS access.

---

## Files

| File                                                      | Purpose                                                                                                   |
| :-------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-factor scoring function, `DEFAULT_WEIGHTS`, pool norm                                                  |
| `open-sse/services/autoCombo/taskFitness.ts`              | Model × task fitness lookup                                                                               |
| `open-sse/services/autoCombo/engine.ts`                   | Selection logic, bandit, budget cap                                                                       |
| `open-sse/services/autoCombo/selfHealing.ts`              | Exclusion, probes, incident mode                                                                          |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 weight profiles (ship-fast, cost-saver, quality-first, offline-friendly, reliability-first, chaos-mode) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefix parser + 6 variants                                                                        |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Builds in-memory `AutoComboConfig` from live connections                                                  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Test hook for mocking provider registry                                                                   |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategies)                                                                 |
| `src/sse/handlers/chat.ts`                                | Integration: auto-prefix short-circuit                                                                    |
