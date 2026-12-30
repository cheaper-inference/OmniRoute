/**
 * Session stickiness for prompt-cache integrity — Fase 3 #5
 *
 * Problem: multi-turn conversations routed to different connections on each
 * request lose the provider's prompt-cache, inflating token cost 5-10× (known
 * effect in dario/clewdr). This module pins a session to the same connection
 * while that connection stays usable — no terminal status, no exhausted quota window.
 *
 * Design
 * ──────
 * • Key: the request's explicit session identity (x-session-id and friends), namespaced by
 *   Combo identity → first 16 hex chars. Without one, the first user message is hashed, which
 *   is stable as the conversation grows but cannot tell two sessions with the same opening apart.
 * • Release gate: a live pin is released only by a real failure — a terminal account
 *   status, an exhausted quota window, or a cooldown still in force. Utilisation is not a
 *   release condition: a busy account is not a broken one, and dropping the pin there cost
 *   the conversation its cache without any failure. Utilisation still informs ordering and
 *   admission for NEW sessions, which is where spreading belongs.
 * • Fail-open: any error (no body, no messages, hash failure, health lookup
 *   failure) falls back to the normal target ordering without throwing.
 * • Storage: in-memory Map with a TTL (15 min, aligned with sessionManager.ts).
 *   Cap MAX_ENTRIES (20k) so one 15-minute TTL window survives a busy deployment; oldest
 *   entry evicted when the cap is exceeded.
 * • Terminal-status gate (#6692): the connection's testStatus/rateLimitedUntil is resolved via
 *   the same dynamic-import-with-injectable-override seam (fail-open on lookup
 *   errors) and gates the pin together with the quota check.
 *   For tests the fetcher is injected via __setStickinessConnectionFetcherForTests.
 * • Quota-exhaustion gate (#7387): testStatus/rateLimitedUntil alone still
 *   miss a connection whose 5h/weekly quota window is depleted but that
 *   hasn't (yet) received a hard failure severe enough to flip either field —
 *   exactly what a quota-preflight/dashboard-detected depletion looks like
 *   before any upstream 429 lands for this run. isAccountQuotaExhausted()
 *   (src/domain/quotaCache.ts) is the authoritative per-window signal the rest
 *   of the credential-selection pipeline already gates on (auth.ts,
 *   sessionAffinityPin.ts); it now also releases the combo-level sticky pin.
 *   For tests the checker is injected via __setStickinessQuotaCheckerForTests.
 *
 * No barrel import — consistent with the other combo/* helpers.
 *
 * Part of: Group B — Quota Sharing Engine (Fase 3, point #5).
 */

import { PARKED_WITH_QUOTA_EXCEPT_DEACTIVATED as TERMINAL_STICKY_STATUSES } from "../../utils/parkedStatus.ts";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import type { ResolvedComboTarget } from "./types.ts";

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * TTL matching the sessionManager.ts SESSION_TTL_MS default (15 min). Fixed here:
 * OMNIROUTE_SESSION_TTL_MIN only changes the sessionManager map, not combo bindings.
 */
const TTL_MS = 15 * 60 * 1000;

/** Cap to prevent unbounded memory growth. */
/**
 * Hard cap on live bindings. Keys are per session, so the cap has to outlast one TTL window at
 * the busiest realistic rate: 15 minutes at 300 new sessions/minute is 4500 entries, and a
 * smaller cap evicts active conversations mid-flight and loses their cache locality.
 */
const MAX_ENTRIES = 20_000;

// ─── Types ────────────────────────────────────────────────────────────────────

interface StickyEntry {
  /** Unique per successful binding write, including writes to the same account. */
  revision: number;
  connectionId: string;
  modelStr?: string;
  createdAt: number;
  lastUsedAt: number;
  /** Combo identity that owns this binding (matches `scopeMessageHash` namespace). */
  namespace?: string;
  /**
   * Combo step that owns the binding, with the per-account suffix removed. One account can serve
   * several steps of the same combo with the same model, so the step is what distinguishes them.
   */
  stepKey?: string;
}

/** The step a target belongs to: its execution key without the `@<connection>` expansion suffix. */
export function stepKeyOf(
  executionKey: string | null | undefined,
  connectionId: string | null | undefined
): string | null {
  if (!executionKey) return null;
  const suffix = connectionId ? `@${connectionId}` : "";
  return suffix && executionKey.endsWith(suffix)
    ? executionKey.slice(0, -suffix.length)
    : executionKey;
}

// ─── Connection terminal-status gate (#6692) ─────────────────────────────────

/** Minimal connection health shape the terminal-status gate needs. */
export interface StickyConnectionHealth {
  testStatus?: string | null;
  rateLimitedUntil?: string | null;
}

/**
 * Injectable connection-health fetcher seam (for unit tests).
 * Returns StickyConnectionHealth or undefined when unknown/lookup failed.
 */
export type ConnectionHealthFetcher = (
  connectionId: string,
  provider: string
) => Promise<StickyConnectionHealth | undefined>;

/** Overrides the default connection-health fetcher for tests; null = use production fetcher. */
let _connectionFetcherOverride: ConnectionHealthFetcher | null = null;

/** Test-only: inject the connection-health fetcher; pass null to restore default. */
export function __setStickinessConnectionFetcherForTests(
  fetcher: ConnectionHealthFetcher | null
): void {
  _connectionFetcherOverride = fetcher;
}

/**
 * A provider-level target names a provider and a model, not an account, so it can never equal a
 * pinned connection id. Prefer the pinned account on that target instead of rewriting it into a
 * concrete connection target: rewriting pins the request to a single account and removes the
 * sibling accounts the combo needs for failover.
 */
function findProviderLevelTarget(
  targets: ResolvedComboTarget[],
  connectionId: string,
  modelStr: string | null,
  stepKey: string | null
): number {
  return targets.findIndex((target) => {
    if (target.connectionId) return false;
    if (modelStr && target.modelStr !== modelStr) return false;
    // Two steps can share one model across providers; the step is what identifies the owner.
    if (stepKey && target.executionKey !== stepKey) return false;
    if (target.allowedConnectionIds && !target.allowedConnectionIds.includes(connectionId)) {
      return false;
    }
    return true;
  });
}

/**
 * Resolve the sticky-bound connection's health by fetching its provider_connections
 * row. Uses a dynamic import so this leaf has
 * no static dependency on src/lib/db. Fail-open (undefined) on any error.
 */
async function resolveConnectionHealth(
  connectionId: string,
  provider: string
): Promise<StickyConnectionHealth | undefined> {
  if (_connectionFetcherOverride) return _connectionFetcherOverride(connectionId, provider);

  try {
    const mod = await import("../providerConnectionPool.ts");
    const getCachedProviderPoolConnections = mod.getCachedProviderPoolConnections as (
      filter: Record<string, unknown>
    ) => Promise<StickyConnectionHealth[]>;
    const connections = (await getCachedProviderPoolConnections({
      provider,
      isActive: true,
    })) as Array<StickyConnectionHealth & { id?: string }>;
    return connections.find((c) => c.id === connectionId);
  } catch {
    return undefined;
  }
}

/**
 * Pure: is the sticky-bound connection durably unhealthy right now? Fail-open
 * (false) when the connection is unknown — an unresolved lookup must never drop
 * a healthy pin.
 */
export function isStickyConnectionTerminallyUnhealthy(
  conn: StickyConnectionHealth | undefined,
  now: number
): boolean {
  if (!conn) return false;
  const status = typeof conn.testStatus === "string" ? conn.testStatus : "";
  if (TERMINAL_STICKY_STATUSES.has(status)) return true;
  const rl = conn.rateLimitedUntil ? new Date(String(conn.rateLimitedUntil)).getTime() : 0;
  return Number.isFinite(rl) && rl > now;
}

// ─── Per-window quota-exhaustion gate (#7387) ────────────────────────────────

/**
 * Injectable quota-exhaustion checker seam (for unit tests that don't want to
 * hydrate the real in-memory quota cache).
 */
export type QuotaExhaustionChecker = (connectionId: string) => boolean;

let _quotaExhaustionOverride: QuotaExhaustionChecker | null = null;

/** Test-only: inject the quota-exhaustion checker; pass null to restore default. */
export function __setStickinessQuotaCheckerForTests(checker: QuotaExhaustionChecker | null): void {
  _quotaExhaustionOverride = checker;
}

/**
 * Is the sticky-bound connection's per-window (5h/weekly) quota exhausted?
 *
 * `isStickyConnectionTerminallyUnhealthy` above only looks at testStatus/
 * rateLimitedUntil (#6692) — it misses a connection whose quota window is
 * fully depleted (per src/domain/quotaCache.ts::isAccountQuotaExhausted, the
 * same authoritative per-window signal src/sse/services/auth.ts and
 * sessionAffinityPin.ts already gate on) but that hasn't yet received a hard
 * failure severe enough to flip testStatus or set rateLimitedUntil. Without
 * this check the combo-level sticky pin re-promotes the depleted account on
 * every request, defeating whatever strategy picked a healthy one. (#7387)
 *
 * Dynamic import (mirroring resolveConnectionHealth above)
 * so this open-sse/ leaf keeps no static edge into src/domain/. Fail-open
 * (false) on any lookup error — an unresolved check must never drop a
 * healthy pin.
 */
async function isStickyConnectionQuotaExhausted(connectionId: string): Promise<boolean> {
  if (_quotaExhaustionOverride) return _quotaExhaustionOverride(connectionId);

  try {
    const mod = await import("../../../src/domain/quotaCache");
    return Boolean(mod.isAccountQuotaExhausted(connectionId));
  } catch {
    return false;
  }
}

// ─── In-memory store ─────────────────────────────────────────────────────────

/** messageHash → sticky entry */
const stickyMap = new Map<string, StickyEntry>();
let nextBindingRevision = 0;

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * #7270: Normalize a request body's user turns into a `{role, content}[]` view for
 * stickiness-key derivation, covering both wire formats:
 *   - Chat Completions (`/v1/chat/completions`) → turns live in `.messages`.
 *   - OpenAI Responses API (`/v1/responses`) → turns live in `.input`, which may be a
 *     plain string OR an array of message items; `.messages` is never populated. Array
 *     items may themselves be bare strings (shorthand for a user message) — the same
 *     shape `responsesInputNormalization.ts`'s `normalizeCodexResponsesInputItem`
 *     already special-cases — so those are mapped to `{role: "user", content: item}`.
 * Combo target ordering runs BEFORE per-target format translation, so without this
 * the Responses-API key resolved to null and stickiness silently no-oped for the
 * entire surface (round-robin/random/strict-random all re-ordered every turn).
 * `.messages` takes precedence when present (Chat Completions), then `.input`.
 * Returns null when neither carrier yields turns (fail-open, same as deriveMessageHash).
 */
export function normalizeStickinessMessages(
  body: { messages?: unknown; input?: unknown } | null | undefined
): Array<{ role?: string; content?: unknown }> | null {
  if (!body || typeof body !== "object") return null;
  const { messages, input } = body as { messages?: unknown; input?: unknown };
  if (Array.isArray(messages) && messages.length > 0) {
    return messages as Array<{ role?: string; content?: unknown }>;
  }
  if (typeof input === "string" && input.length > 0) {
    return [{ role: "user", content: input }];
  }
  if (Array.isArray(input) && input.length > 0) {
    return input.map((item) =>
      typeof item === "string" ? { role: "user", content: item } : item
    ) as Array<{ role?: string; content?: unknown }>;
  }
  return null;
}

/**
 * Derive a stable 16-hex-char session key from the first user message content.
 * Returns null when the message cannot be extracted (fail-open).
 */
export function deriveMessageHash(
  messages: Array<{ role?: string; content?: unknown }> | null | undefined
): string | null {
  if (!Array.isArray(messages) || messages.length === 0) return null;
  const first = messages.find((m) => m?.role === "user");
  if (!first) return null;

  let text: string;
  if (typeof first.content === "string") {
    text = first.content;
  } else if (Array.isArray(first.content)) {
    // Multi-part content: collect all text parts
    text = first.content
      .filter((p): p is { type: string; text: string } => p != null && typeof p === "object")
      .map((p) => (typeof p.text === "string" ? p.text : ""))
      .join("");
  } else {
    return null;
  }

  if (!text) return null;

  return opaqueTokenFingerprint(text, { length: 16 });
}

/**
 * Keep one conversation's prompt-cache affinity local to the Combo that learned
 * it. Without this namespace, two different Combos receiving the same first
 * user message share a binding and can silently reorder each other's targets.
 * The unscoped form remains available for direct callers and backwards-compatible
 * unit seams; production dispatchers always provide their Combo name.
 */
function scopeMessageHash(messageHash: string, namespace?: string): string {
  if (!namespace) return messageHash;
  return opaqueTokenFingerprint(`${namespace}\0${messageHash}`, { length: 16 });
}

/**
 * `extractSessionAffinityKey` falls back to `input:sha256:<hash of the first input>` when a
 * request carries no session header. That value is content-derived, so two independent
 * conversations with the same opening message produce the same string — the same collision
 * the message fingerprint already has. Treat it as "no session identity" instead of hashing
 * it a second time, so content-only clients keep exactly one key shape.
 */
const CONTENT_DERIVED_SESSION_KEY_PREFIX = "input:sha256:";

export function isContentDerivedSessionKey(sessionKey: string | null | undefined): boolean {
  return (
    typeof sessionKey === "string" && sessionKey.startsWith(CONTENT_DERIVED_SESSION_KEY_PREFIX)
  );
}

/**
 * Base sticky key, before the combo namespace.
 *
 * An explicit client session identity wins: the same opening message in two independent
 * sessions must not share a pin. The first-message fingerprint stays the fallback for
 * requests that carry no session id (#6692 behaviour for those clients is unchanged).
 */
export function deriveStickyBaseKey(
  messages: Array<{ role?: string; content?: unknown }> | null | undefined,
  sessionKey?: string | null
): string | null {
  const explicit = typeof sessionKey === "string" ? sessionKey.trim() : "";
  if (explicit && !isContentDerivedSessionKey(explicit)) {
    return opaqueTokenFingerprint(explicit, { length: 16 });
  }
  return deriveMessageHash(messages);
}

function scopedPinNamespace(namespace?: string, callerScope?: string | null): string | undefined {
  return callerScope ? `${namespace ?? ""}\0${callerScope}` : namespace;
}

/** Evict expired entries and enforce the hard cap. */
function evict(): void {
  const now = Date.now();
  for (const [key, entry] of stickyMap) {
    if (now - entry.lastUsedAt > TTL_MS) stickyMap.delete(key);
  }
  // Hard cap: remove oldest by lastUsedAt
  while (stickyMap.size > MAX_ENTRIES) {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;
    for (const [key, entry] of stickyMap) {
      if (entry.lastUsedAt < oldestTime) {
        oldestTime = entry.lastUsedAt;
        oldestKey = key;
      }
    }
    if (oldestKey === null) break;
    stickyMap.delete(oldestKey);
  }
}

/** Record (or refresh) a sticky binding after a successful request. */
export function recordStickyBinding(
  messageHash: string,
  connectionId: string,
  namespace?: string,
  modelStr?: string,
  stepKey?: string | null
): void {
  const existing = stickyMap.get(messageHash);
  if (existing) {
    existing.revision = ++nextBindingRevision;
    existing.connectionId = connectionId;
    existing.modelStr = modelStr;
    existing.lastUsedAt = Date.now();
    if (namespace) existing.namespace = namespace;
    if (stepKey) existing.stepKey = stepKey;
  } else {
    evict();
    stickyMap.set(messageHash, {
      revision: ++nextBindingRevision,
      connectionId,
      ...(modelStr ? { modelStr } : {}),
      createdAt: Date.now(),
      lastUsedAt: Date.now(),
      ...(namespace ? { namespace } : {}),
      ...(stepKey ? { stepKey } : {}),
    });
  }
}

/**
 * Record the successful attempt's sticky binding: the account that actually served, the model
 * it served, and the combo that owns the pin. Binding the declared connection instead left
 * provider-level targets (which declare no account) without any binding to read back, and it
 * disagreed with the release path, which already used the served connection.
 */
export function recordSuccessfulComboStickyBinding(
  context: {
    sticky: { messageHash: string | null };
    combo: { name: string };
  },
  declaredConnectionId: string | null | undefined,
  effectiveConnectionId: string,
  modelStr: string,
  stepKey?: string | null
): void {
  const { messageHash } = context.sticky;
  if (!messageHash) return;
  // The pin must name the account that served the request: a provider-level target declares
  // no account, and a declared account is not necessarily the one that answered. Recording
  // the declared id left every shorthand combo without a usable binding.
  const served = effectiveConnectionId || declaredConnectionId;
  if (!served) return;
  recordStickyBinding(messageHash, served, context.combo.name, modelStr, stepKey ?? null);
}

/** Remove a binding (e.g. after the connection is confirmed unhealthy). */
export function clearStickyBinding(messageHash: string): void {
  stickyMap.delete(messageHash);
}

/**
 * Evict every in-memory sticky binding owned by a combo.
 *
 * Stale pins survive combo edits: `updateCombo` clears the persisted
 * `session_model_history` rows, but the process-global sticky map is only
 * bounded by TTL (15 min) — a binding recorded before the operator disabled
 * stickiness or reordered models keeps promoting the old connection to
 * position 0 for the remainder of the TTL window, silently defeating the
 * combo's declared priority order (#XXXX). Combo writes call this so a
 * config/model change takes effect immediately instead of after TTL expiry.
 */
export function clearStickyBindingsForCombo(namespace: string): void {
  if (!namespace) return;
  for (const [key, entry] of stickyMap) {
    if (entry.namespace === namespace) stickyMap.delete(key);
  }
}

/** Read-only peek at the whole binding, so a failure can be checked against account AND model. */
export function peekStickyBinding(messageHash: string): {
  connectionId: string;
  modelStr: string | null;
  stepKey: string | null;
} | null {
  const entry = stickyMap.get(messageHash);
  return entry
    ? {
        connectionId: entry.connectionId,
        modelStr: entry.modelStr ?? null,
        stepKey: entry.stepKey ?? null,
      }
    : null;
}

/**
 * #6692: release a session-stickiness pin the moment its bound connection is
 * the one that just failed. applySessionStickiness() only re-checks health on
 * the NEXT turn (lazily) — without this, a terminal/quality-rejected
 * connection stays pinned until that lazy recheck fires, and a masked
 * daily-cap 200-body rejection never trips the lazy recheck's DB-backed
 * testStatus gate at all (the connection row itself isn't marked unhealthy).
 * Exported for the two failure branches in handleComboChat + handleRoundRobinCombo.
 * peekStickyBinding guards against clearing an unrelated pin when the
 * failing target does not match the currently bound account and step/model.
 */
export function releaseStickyPinOnFailure(
  messageHash: string | null | undefined,
  failedConnectionId: string | null | undefined,
  failedModelStr?: string | null,
  failedStepKey?: string | null
): void {
  if (!messageHash || !failedConnectionId) return;
  const bound = peekStickyBinding(messageHash);
  if (!bound || bound.connectionId !== failedConnectionId) return;
  // One account can serve several steps of the same combo, sometimes with the same model. A
  // failure on another step says nothing about the step this conversation is pinned to.
  if (bound.stepKey && failedStepKey && bound.stepKey !== failedStepKey) return;
  if (!bound.stepKey && bound.modelStr && failedModelStr && bound.modelStr !== failedModelStr)
    return;
  clearStickyBinding(messageHash);
}

/**
 * Read the request's combo-scoped sticky binding without refreshing its TTL or
 * clearing a live binding whose target has not been expanded into the current
 * pool. An expired entry is evicted on read so peek-heavy callers (the Jev
 * preview paths) keep the store self-cleaning even when no writer runs.
 */
export function peekSessionStickinessBinding(
  messages: Array<{ role?: string; content?: unknown }> | null | undefined,
  namespace?: string,
  sessionKey?: string | null,
  callerScope?: string | null
): {
  messageHash: string | null;
  connectionId: string | null;
  modelStr: string | null;
  stepKey: string | null;
} {
  const rawMessageHash = deriveStickyBaseKey(messages, sessionKey);
  if (!rawMessageHash)
    return { messageHash: null, connectionId: null, modelStr: null, stepKey: null };
  const messageHash = scopeMessageHash(rawMessageHash, scopedPinNamespace(namespace, callerScope));
  const entry = stickyMap.get(messageHash);
  if (!entry) return { messageHash, connectionId: null, modelStr: null, stepKey: null };
  if (Date.now() - entry.lastUsedAt > TTL_MS) {
    stickyMap.delete(messageHash);
    return { messageHash, connectionId: null, modelStr: null, stepKey: null };
  }
  return {
    messageHash,
    connectionId: entry.connectionId,
    modelStr: entry.modelStr ?? null,
    stepKey: entry.stepKey ?? null,
  };
}

/** Reset the entire store (for testing). */
export function clearAllStickyBindings(): void {
  stickyMap.clear();
}

/**
 * #6168: resolve the session-stickiness opt-out for a combo request.
 *
 * Precedence (mirrors the `stickyRoundRobinLimit` resolution in combo.ts):
 *   per-combo `config.disableSessionStickiness` (boolean) →
 *   global `settings.disableSessionStickiness` (boolean) →
 *   default `false`.
 *
 * Default `false` preserves the #3825 prompt-cache/504 fix — only an explicit
 * `true` at either level disables stickiness.
 */
export function resolveDisableSessionStickiness(
  config: Record<string, unknown> | null | undefined,
  settings: Record<string, unknown> | null | undefined
): boolean {
  const perCombo = config?.disableSessionStickiness;
  if (typeof perCombo === "boolean") return perCombo;
  return settings?.disableSessionStickiness === true;
}

// ─── Core: apply stickiness to an ordered target list ────────────────────────

export interface ApplyStickinessResult {
  /** Reordered targets (sticky first when applicable). */
  targets: ResolvedComboTarget[];
  /** The message hash derived from the request (null = no stickiness possible). */
  messageHash: string | null;
  /** Whether a sticky connection was successfully applied. */
  stuck: boolean;
}

/**
 * #15241: when the caller needs to preserve the combo's declared first target,
 * a sticky binding pointing at a mid-list connection must not silently become
 * runtime try-slot #1. The binding's hygiene gates below still run; only the
 * promotion is barred.
 */
export interface ApplyStickinessOptions {
  respectDeclaredOrder?: boolean;
  /**
   * Request session identity (`relayOptions.occupancySessionKey`). An explicit session id
   * scopes the pin to one conversation, so two sessions with the same opening message keep
   * separate bindings. Content-derived keys are ignored (see deriveStickyBaseKey).
   */
  sessionKey?: string | null;
  /**
   * The strategy promised a different model for this turn (a deck). Honour that promise: the pin
   * may reorder accounts of the chosen model but must not drag the previous model back.
   */
  respectModelDeck?: boolean;
  /**
   * Caller scope (API key id). A first-message fingerprint is shared by anyone whose opening text
   * matches, so folding the caller in keeps one key from reading or extending another's pin.
   */
  callerScope?: string | null;
}

/**
 * #22553: the conversation continues on this account, so fresh-session admission must not
 * treat it as new. Only admission-aware targets are marked.
 */
function markStickyContinuation(target: ResolvedComboTarget, preferredForStickiness = false): void {
  if (
    preferredForStickiness ||
    target.expandedConnection === true ||
    target.pinnedSessionAdmission === true
  )
    target.stickyConnection = true;
}

export function canApplySessionStickiness(targets: ResolvedComboTarget[]): boolean {
  if (targets[0]?.pinnedSessionAdmission === true) return true;
  if (targets.length > 1) return true;
  // A one-step shorthand combo names a provider, not an account: its single target is
  // provider-level (no connectionId) and stickiness is the only thing that can bind the
  // account that served it. A sole concrete target has nothing to reorder.
  return Boolean(targets[0] && !targets[0].connectionId);
}

/**
 * Attempt to promote the sticky connection to the front of `orderedTargets`.
 *
 * Algorithm:
 * 1. Derive the message hash from the first user message.
 * 2. Look up the sticky binding for that hash.
 * 3. If found, fetch saturation AND connection health for that connection.
 * 4. If the connection is not durably unhealthy (#6692: terminal testStatus, rate limit still in
 *    force, or its quota window exhausted) → move the matching target to index 0. Otherwise →
 *    clear the binding (rebind on next success).
 * 5. On any error → fall through unchanged (fail-open).
 *
 * Utilisation is not consulted: it neither promotes nor releases a pin.
 *
 * @param orderedTargets  Targets already ordered by the combo strategy.
 * @param messages        Request body.messages.
 * @param namespace       Combo identity that owns this sticky binding.
 * @param options         #15241 — `respectDeclaredOrder` bars a mid-list promotion
 *                        for strategies whose first target is operator-declared.
 * @returns               Result with (possibly reordered) targets.
 */
/**
 * Is the pinned account unusable right now? Terminal status, a cooldown still in force, or an
 * exhausted quota window. Utilisation is deliberately absent: a busy account is not a broken one.
 */
async function isPinnedAccountUnusable(connectionId: string, provider: string): Promise<boolean> {
  const [connHealth, quotaExhausted] = await Promise.all([
    resolveConnectionHealth(connectionId, provider),
    isStickyConnectionQuotaExhausted(connectionId),
  ]);
  return isStickyConnectionTerminallyUnhealthy(connHealth, Date.now()) || quotaExhausted;
}

/** A strategy-selected model is authoritative. On a model switch, the existing account may
 * follow to that model, but never move the previous model ahead of the selected one. */
function pinForChosenModel(chosen: ResolvedComboTarget, existing: StickyEntry): StickyEntry | null {
  if (existing.modelStr === chosen.modelStr) return existing;
  // With a provider-level step we can only carry the preference across models of the same
  // provider. Explicit account targets also have to match the stored account in locatePinnedTarget.
  const previousProvider = existing.modelStr?.split("/", 1)[0];
  const chosenProvider = chosen.modelStr.split("/", 1)[0];
  if (previousProvider !== chosenProvider && chosen.connectionId !== existing.connectionId) {
    return null;
  }
  return {
    ...existing,
    modelStr: chosen.modelStr,
    stepKey: stepKeyOf(chosen.executionKey, chosen.connectionId) ?? undefined,
  };
}

/**
 * Move the pinned target to the head, unless the operator declared the head (#15241) — in that case
 * the pin stays recorded for the next turn and the order is untouched.
 */
function promotePinnedHead(
  targets: ResolvedComboTarget[],
  index: number,
  options: ApplyStickinessOptions | undefined
): { targets: ResolvedComboTarget[]; stuck: boolean } {
  if (options?.respectDeclaredOrder && index > 0) {
    const first = targets[0];
    const pinned = targets[index];
    if (
      stepKeyOf(first.executionKey, first.connectionId) !==
      stepKeyOf(pinned.executionKey, pinned.connectionId)
    ) {
      return { targets, stuck: false };
    }
  }
  return {
    targets: [targets[index], ...targets.slice(0, index), ...targets.slice(index + 1)],
    stuck: true,
  };
}

/**
 * Resolve the sticky key for this request, or null when the request carries nothing that can own
 * a pin. A provider-level combo has no account of its own, so only a real session identity may
 * pin it; an `input:sha256:` fingerprint is content, not identity.
 */
function resolvePinKey(
  orderedTargets: ResolvedComboTarget[],
  messages: Array<{ role?: string; content?: unknown }> | null | undefined,
  namespace: string | undefined,
  options: ApplyStickinessOptions | undefined
): string | null {
  const requested = options?.sessionKey ?? null;
  const sessionKey = requested && !isContentDerivedSessionKey(requested) ? requested : null;
  const namesItsOwnAccount = orderedTargets.some((target) => target.connectionId);
  if (!sessionKey && !namesItsOwnAccount) return null;
  const rawMessageHash = deriveStickyBaseKey(messages, sessionKey);
  if (!rawMessageHash) return null;
  // Fold the caller into the namespace so a first-message fingerprint cannot cross callers: two API
  // keys that open with the same text must not read or extend each other's pin.
  return scopeMessageHash(rawMessageHash, scopedPinNamespace(namespace, options?.callerScope));
}

/**
 * Read the live binding for this key: backfill the owning namespace (so combo-scoped eviction can
 * find bindings recorded before that field existed) and drop an expired entry.
 */
function loadLiveBinding(messageHash: string, namespace: string | undefined): StickyEntry | null {
  const entry = stickyMap.get(messageHash);
  if (!entry) return null;
  if (namespace && entry.namespace !== namespace) entry.namespace = namespace;
  if (Date.now() - entry.lastUsedAt > TTL_MS) {
    stickyMap.delete(messageHash);
    return null;
  }
  return entry;
}

/**
 * Locate the pinned target. A provider-level target names no account, so it can never match by id;
 * it carries the pinned account as a preference instead and keeps its siblings as failover.
 */
function locatePinnedTarget(
  orderedTargets: ResolvedComboTarget[],
  existing: StickyEntry
): { targets: ResolvedComboTarget[]; index: number; preferenceOnly: boolean } | null {
  const matchesPin = (target: ResolvedComboTarget): boolean =>
    target.connectionId === existing.connectionId &&
    (!existing.modelStr || target.modelStr === existing.modelStr) &&
    (!existing.stepKey || stepKeyOf(target.executionKey, target.connectionId) === existing.stepKey);

  const exact = orderedTargets.findIndex(matchesPin);
  if (exact !== -1) return { targets: orderedTargets, index: exact, preferenceOnly: false };

  const providerIdx = findProviderLevelTarget(
    orderedTargets,
    existing.connectionId,
    existing.modelStr ?? null,
    existing.stepKey ?? null
  );
  if (providerIdx === -1) return null;
  return {
    targets: orderedTargets.map((target, index) =>
      index === providerIdx
        ? { ...target, stickyPreferredConnectionId: existing.connectionId }
        : target
    ),
    index: providerIdx,
    preferenceOnly: true,
  };
}

/**
 * The target already serving this conversation, when its account can still take the next turn.
 * Read-only: releasing an unusable pin stays with `applySessionStickiness`. Fail-open (null).
 */
export async function findHeldTarget(
  targets: ResolvedComboTarget[],
  messages: Array<{ role?: string; content?: unknown }> | null | undefined,
  namespace: string,
  options: Pick<ApplyStickinessOptions, "sessionKey" | "callerScope">
): Promise<ResolvedComboTarget | null> {
  try {
    const messageHash = resolvePinKey(targets, messages, namespace, options);
    const existing = messageHash ? loadLiveBinding(messageHash, namespace) : null;
    const located = existing ? locatePinnedTarget(targets, existing) : null;
    if (!existing || !located) return null;
    const target = located.targets[located.index];
    return (await isPinnedAccountUnusable(existing.connectionId, target.provider)) ? null : target;
  } catch {
    return null;
  }
}

export async function applySessionStickiness(
  orderedTargets: ResolvedComboTarget[],
  messages: Array<{ role?: string; content?: unknown }> | null | undefined,
  namespace?: string,
  options?: ApplyStickinessOptions
): Promise<ApplyStickinessResult> {
  const noOp: ApplyStickinessResult = { targets: orderedTargets, messageHash: null, stuck: false };
  const keep = (messageHash: string): ApplyStickinessResult => ({
    targets: orderedTargets,
    messageHash,
    stuck: false,
  });

  try {
    if (!canApplySessionStickiness(orderedTargets)) return noOp;

    const messageHash = resolvePinKey(orderedTargets, messages, namespace, options);
    if (!messageHash) return noOp;

    const existing = loadLiveBinding(messageHash, namespace);
    if (!existing) return keep(messageHash);

    const pin = options?.respectModelDeck
      ? pinForChosenModel(orderedTargets[0], existing)
      : existing;
    if (!pin) return keep(messageHash);

    const located = locatePinnedTarget(orderedTargets, pin);
    // The candidate set cannot express this pin (model switched, scope narrowed, account expanded
    // away). Keep the binding for its TTL instead of deleting it: a transient shape change must not
    // cost the conversation its cache locality.
    if (!located) return keep(messageHash);

    const { targets: workingTargets, index: stickyIdx, preferenceOnly } = located;
    const stickyTarget = workingTargets[stickyIdx];
    const checkedConnectionId = pin.connectionId;
    const checkedRevision = existing.revision;
    const unusable = await isPinnedAccountUnusable(checkedConnectionId, stickyTarget.provider);
    // A successful concurrent turn may write the same account or return to it after another
    // account. Neither outcome of an earlier health check owns that newer binding.
    if (stickyMap.get(messageHash)?.revision !== checkedRevision) return keep(messageHash);
    if (unusable) {
      clearStickyBinding(messageHash);
      return keep(messageHash);
    }

    // The key is caller-scoped above (session id and/or API key id), so this continuation belongs
    // to one caller and may lift it above the new-session ceiling.
    markStickyContinuation(stickyTarget, preferenceOnly);
    const promoted = promotePinnedHead(workingTargets, stickyIdx, options);
    // The operator's declared head wins the order, but the pinned account still travels with its
    // target: dropping it here would lose the preference the provider-level pin exists for.
    if (!promoted.stuck) return { targets: promoted.targets, messageHash, stuck: false };

    existing.lastUsedAt = Date.now();
    return { targets: promoted.targets, messageHash, stuck: true };
  } catch {
    // Completely unexpected error — fail-open
    return noOp;
  }
}
