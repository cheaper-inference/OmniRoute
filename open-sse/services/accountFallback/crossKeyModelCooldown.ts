/**
 * open-sse/services/accountFallback/crossKeyModelCooldown.ts
 *
 * Opt-in cross-key model cooldown (off by default).
 *
 * A provider with several API keys can return the same transient server error
 * (502/503/504) from every key for one model. Per-connection lockouts do not stop
 * the request loop from rotating through every remaining key for that model,
 * multiplying one upstream outage into N attempts. This guard watches distinct
 * connection ids failing the same `(provider, model)` with a qualifying status
 * inside a rolling window and, once the threshold is reached, cools that model
 * across ALL connections for the provider until the cooldown expires. Sibling
 * models on the same provider stay routable.
 *
 * Invariants:
 *  - off unless OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED is exactly "true";
 *  - requires >= threshold DISTINCT connection ids on the same provider+model;
 *    one key failing repeatedly never trips it;
 *  - 429 is never counted or configured in (rate limits are per-key/quota and
 *    switching keys is the intended recovery);
 *  - scope is strictly `(provider, model)`; no quota-family collapsing;
 *  - state is bounded and stale timestamps/entries are pruned on read and write.
 *
 * The caller supplies timestamps (`now`) where useful so tests stay deterministic.
 */

// open-sse must not import src/ (boundary ratchet). accountFallback.ts already resolves
// provider ids for every other lock, so it registers the same resolver here on load.
let resolveProviderIdForCooldown: (provider: string) => string = (provider) => provider;

/** Set the alias → canonical provider id resolver; accountFallback.ts registers it. */
export function registerCrossKeyModelCooldownProviderResolver(
  resolver: (provider: string) => string
): void {
  resolveProviderIdForCooldown = resolver;
}

export const DEFAULT_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD = 2;
export const DEFAULT_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS = 120_000;
export const DEFAULT_CROSS_KEY_MODEL_COOLDOWN_MS = 45_000;
export const DEFAULT_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES: ReadonlyArray<number> = [502, 503, 504];
export const CROSS_KEY_MODEL_COOLDOWN_STATE_LIMIT = 1000;
export const CROSS_KEY_MODEL_COOLDOWN_REASON = "cross_key_model_cooldown";

export interface CrossKeyModelCooldownSettings {
  enabled: boolean;
  distinctKeyThreshold: number;
  windowMs: number;
  cooldownMs: number;
  statusCodes: ReadonlySet<number>;
  /** Canonical provider ids this guard applies to; null means all providers. */
  providers: ReadonlySet<string> | null;
}

export interface CrossKeyModelFailureInput {
  provider?: string | null;
  connectionId?: string | null;
  model?: string | null;
  status?: number | null;
  now?: number;
}

export interface CrossKeyModelFailureResult {
  counted: boolean;
  distinctKeys: number;
  cooldownTriggered: boolean;
  until: number | null;
}

export interface CrossKeyModelCooldownInfo {
  reason: typeof CROSS_KEY_MODEL_COOLDOWN_REASON;
  remainingMs: number;
  lockedAt: string;
  failureCount: number;
  lastError?: string;
  errorCode: number;
  distinctKeys: number;
  until: number;
}

interface TrackedCooldown {
  until: number;
  lockedAt: number;
  distinctKeys: number;
  statusCode: number;
}

interface TrackedModel {
  failures: Map<string, number>;
  cooldown?: TrackedCooldown;
}

interface CrossKeyCooldownState {
  entries: Map<string, TrackedModel>;
}

const STATE_SYMBOL = Symbol.for("omniroute.crossKeyModelCooldowns");
const globalState = globalThis as unknown as Record<symbol, CrossKeyCooldownState | undefined>;
const state: CrossKeyCooldownState = (globalState[STATE_SYMBOL] ??= { entries: new Map() });

function readPositiveInteger(raw: string | undefined, fallback: number, min: number): number {
  if (raw === undefined) return fallback;
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return fallback;
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < min) return fallback;
  return parsed;
}

function parseStatusCodes(raw: string | undefined): ReadonlySet<number> {
  const codes = new Set<number>();
  if (raw && raw.trim()) {
    for (const part of raw.split(",")) {
      const code = Number(part.trim());
      // Transient server errors only; 429 is never accepted even if configured.
      if (!Number.isInteger(code) || code < 500 || code > 599 || code === 429) continue;
      codes.add(code);
    }
  }
  if (codes.size === 0) {
    for (const code of DEFAULT_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES) codes.add(code);
  }
  return codes;
}

function canonicalProviderId(provider: string): string {
  return resolveProviderIdForCooldown(provider.trim().toLowerCase()).trim().toLowerCase();
}

function parseProviderFilter(raw: string | undefined): ReadonlySet<string> | null {
  if (!raw || !raw.trim()) return null;
  const providers = new Set<string>();
  for (const part of raw.split(",")) {
    if (!part.trim()) continue;
    providers.add(canonicalProviderId(part));
  }
  return providers.size > 0 ? providers : null;
}

function buildKey(canonicalProvider: string, model: string): string {
  return `${canonicalProvider}\u0000${model.trim().toLowerCase()}`;
}

function pruneFailureTimestamps(tracked: TrackedModel, windowMs: number, now: number): void {
  for (const [connectionId, failedAt] of tracked.failures) {
    if (now - failedAt > windowMs) tracked.failures.delete(connectionId);
  }
}

function pruneEntry(key: string, tracked: TrackedModel, windowMs: number, now: number): boolean {
  pruneFailureTimestamps(tracked, windowMs, now);
  if (tracked.cooldown && tracked.cooldown.until <= now) tracked.cooldown = undefined;
  if (tracked.failures.size === 0 && !tracked.cooldown) {
    state.entries.delete(key);
    return false;
  }
  return true;
}

function pruneAllEntries(windowMs: number, now: number): void {
  for (const [key, tracked] of state.entries) pruneEntry(key, tracked, windowMs, now);
}

function evictOldestEntry(): void {
  const oldest = state.entries.keys().next();
  if (!oldest.done) state.entries.delete(oldest.value);
}

/** Parse current env configuration; invalid values fall back to the documented defaults. */
export function resolveCrossKeyModelCooldownSettings(): CrossKeyModelCooldownSettings {
  return {
    enabled: process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED === "true",
    distinctKeyThreshold: readPositiveInteger(
      process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD,
      DEFAULT_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD,
      2
    ),
    windowMs: readPositiveInteger(
      process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS,
      DEFAULT_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS,
      1
    ),
    cooldownMs: readPositiveInteger(
      process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS,
      DEFAULT_CROSS_KEY_MODEL_COOLDOWN_MS,
      1
    ),
    statusCodes: parseStatusCodes(process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES),
    providers: parseProviderFilter(process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS),
  };
}

/**
 * Record one failed connection for a `(provider, model)` if the status qualifies.
 * Trips a cross-key cooldown when the number of DISTINCT connection ids in the
 * failure window reaches the configured threshold; the failure window is consumed
 * so a single key failing after expiry cannot immediately re-trip the cooldown.
 */
function trimmedOrEmpty(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * The tracking key, connection and status of a failure that qualifies for the guard,
 * or null when the guard is off, the status does not qualify, an identifier is missing
 * or the provider is filtered out.
 */
function qualifyingFailure(
  input: CrossKeyModelFailureInput,
  settings: CrossKeyModelCooldownSettings
): { key: string; connectionId: string; status: number } | null {
  const status = Number(input.status);
  if (!settings.enabled || status === 429 || !settings.statusCodes.has(status)) return null;
  const provider = trimmedOrEmpty(input.provider);
  const connectionId = trimmedOrEmpty(input.connectionId);
  const model = trimmedOrEmpty(input.model);
  if (!provider || !connectionId || !model) return null;
  const canonicalProvider = canonicalProviderId(provider);
  if (settings.providers && !settings.providers.has(canonicalProvider)) return null;
  return { key: buildKey(canonicalProvider, model), connectionId, status };
}

function getOrCreateTrackedModel(key: string): TrackedModel {
  let tracked = state.entries.get(key);
  if (!tracked) {
    if (state.entries.size >= CROSS_KEY_MODEL_COOLDOWN_STATE_LIMIT) evictOldestEntry();
    tracked = { failures: new Map() };
    state.entries.set(key, tracked);
  }
  return tracked;
}

export function recordCrossKeyModelFailure(
  input: CrossKeyModelFailureInput
): CrossKeyModelFailureResult {
  const settings = resolveCrossKeyModelCooldownSettings();
  const failure = qualifyingFailure(input, settings);
  if (!failure) return { counted: false, distinctKeys: 0, cooldownTriggered: false, until: null };

  const now = input.now ?? Date.now();
  pruneAllEntries(settings.windowMs, now);
  const tracked = getOrCreateTrackedModel(failure.key);

  tracked.failures.set(failure.connectionId, now);
  const distinctKeys = tracked.failures.size;
  if (distinctKeys < settings.distinctKeyThreshold) {
    return {
      counted: true,
      distinctKeys,
      cooldownTriggered: false,
      until: tracked.cooldown?.until ?? null,
    };
  }

  const existingUntil =
    tracked.cooldown && tracked.cooldown.until > now ? tracked.cooldown.until : 0;
  const until = Math.max(existingUntil, now + settings.cooldownMs);
  tracked.cooldown = { until, lockedAt: now, distinctKeys, statusCode: failure.status };
  tracked.failures.clear();
  return { counted: true, distinctKeys, cooldownTriggered: true, until };
}

/** Active cross-key cooldown for `(provider, model)`, or null when disabled/expired/absent. */
export function getCrossKeyModelCooldownInfo(
  provider: string | null | undefined,
  model: string | null | undefined,
  now: number = Date.now()
): CrossKeyModelCooldownInfo | null {
  const settings = resolveCrossKeyModelCooldownSettings();
  if (!settings.enabled) return null;
  const providerText = typeof provider === "string" ? provider.trim() : "";
  const modelText = typeof model === "string" ? model.trim() : "";
  if (!providerText || !modelText) return null;

  const canonicalProvider = canonicalProviderId(providerText);
  if (settings.providers && !settings.providers.has(canonicalProvider)) return null;

  const key = buildKey(canonicalProvider, modelText);
  const tracked = state.entries.get(key);
  if (!tracked) return null;
  if (!pruneEntry(key, tracked, settings.windowMs, now)) return null;

  const cooldown = tracked.cooldown;
  if (!cooldown || cooldown.until <= now) return null;
  return {
    reason: CROSS_KEY_MODEL_COOLDOWN_REASON,
    remainingMs: cooldown.until - now,
    lockedAt: new Date(cooldown.lockedAt).toISOString(),
    failureCount: cooldown.distinctKeys,
    errorCode: cooldown.statusCode,
    distinctKeys: cooldown.distinctKeys,
    until: cooldown.until,
  };
}

export function isCrossKeyModelCoolingDown(
  provider: string | null | undefined,
  model: string | null | undefined,
  now: number = Date.now()
): boolean {
  return getCrossKeyModelCooldownInfo(provider, model, now) !== null;
}

/** Clear any tracked failures/cooldown for this `(provider, model)` (success or manual clear). */
export function clearCrossKeyModelCooldown(
  provider: string | null | undefined,
  model: string | null | undefined
): boolean {
  const providerText = typeof provider === "string" ? provider.trim() : "";
  const modelText = typeof model === "string" ? model.trim() : "";
  if (!providerText || !modelText) return false;
  return state.entries.delete(buildKey(canonicalProviderId(providerText), modelText));
}

/** Clear the tracked failures/cooldowns of every model of one provider. */
export function clearProviderCrossKeyModelCooldowns(provider: string): void {
  const prefix = buildKey(canonicalProviderId(provider), "");
  for (const key of state.entries.keys()) {
    if (key.startsWith(prefix)) state.entries.delete(key);
  }
}

/** Test / global reset helper: drop all tracked cross-key cooldown state. */
export function resetCrossKeyModelCooldowns(): void {
  state.entries.clear();
}

/** @internal Test observability for the bounded state map. */
export function getTrackedCrossKeyModelCooldownCount(): number {
  return state.entries.size;
}
