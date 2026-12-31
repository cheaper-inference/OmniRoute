/**
 * quotaAutoPing.ts — opt-in quota window warm-up.
 *
 * A connection's Codex "session" quota window resets on a rolling 5h basis but
 * only starts counting down once a request lands inside it — an idle window
 * just keeps sliding forward. That means the FIRST real request after a long
 * idle period pays for the whole warm-up latency. This scheduler watches each
 * opted-in connection's reported `resetAt` and, once it slides forward (i.e.
 * the window rolled while nobody was using it), fires one tiny non-billed-model
 * request through the real Codex executor to nudge the window "live" again.
 *
 * Antigravity reports a fixed Gemini reset time. A tick can observe that time
 * directly or catch up just after the provider reports the next window.
 * Both providers require explicit opt-in per OAuth connection because every
 * ping consumes quota.
 *
 * All external effects are behind an injectable `deps` object and the tick
 * loop takes an injectable `now()` clock, so tests are fully deterministic —
 * no real timers, no real DB, no real network.
 */

import { logger } from "@omniroute/open-sse/utils/logger.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import type { BaseExecutor, ExecuteInput } from "@omniroute/open-sse/executors/base";
import type { AntigravityExecuteInput } from "@omniroute/open-sse/executors/antigravity.ts";
import { splitCodexReasoningSuffix } from "@omniroute/open-sse/executors/codex/reasoningSuffix.ts";
import { isDiscoverableAntigravityModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { cooldownUntilMs } from "@omniroute/open-sse/services/accountFallback.ts";
import { getAntigravityQuotaFamily } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { isModelSelectable } from "@omniroute/open-sse/services/modelLifecycle.ts";
import { getCodexUsage } from "@omniroute/open-sse/services/usage/codex.ts";
import { throttleQuotaFetch } from "@omniroute/open-sse/services/quotaFetchThrottle.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { getSettings, resolveProxyForConnection } from "@/lib/db/settings";
import { getProviderConnections, updateProviderConnection } from "@/lib/db/providers";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import { refreshAndUpdateCredentialsWithResolver } from "@/lib/usage/providerLimits/credentialRefresh";
import { compareStringsByCodeUnit } from "@/shared/utils/compareStringsByCodeUnit";
import { getCircuitBreaker } from "@/shared/utils/circuitBreaker";
import { isBannedTestStatus } from "@/shared/utils/parkedStatus";
import {
  ANTIGRAVITY_AUTO_PING_MODEL,
  QUOTA_AUTO_PING_PROVIDER_IDS,
  QUOTA_AUTOPING_FAILURE_COOLDOWN_MS,
  QUOTA_AUTOPING_FAR_RESET_SKIP_MS,
  QUOTA_AUTOPING_PROVIDERS,
  QUOTA_AUTOPING_REFRESH_AHEAD_MS,
  QUOTA_AUTOPING_TICK_INTERVAL_MS,
  type QuotaAutoPingProvider,
  type QuotaAutoPingProviderConfig,
} from "@/shared/constants/quotaAutoPing";
import { readCodexPingOutcome } from "./quotaAutoPingOutcome";

const log = logger("QuotaAutoPing");

type JsonRecord = Record<string, unknown>;

/** Provider config plus the ping model resolved for this tick (#11905). */
type ResolvedQuotaAutoPingProviderConfig = QuotaAutoPingProviderConfig & { pingModel: string };
type ResolvedCodexPingConfig = typeof QUOTA_AUTOPING_PROVIDERS.codex & { pingModel: string };

export interface QuotaAutoPingConnection {
  id: string;
  provider: string;
  authType?: string;
  isActive?: boolean | null;
  testStatus?: string | null;
  projectId?: string | null;
  accessToken?: string;
  refreshToken?: string;
  tokenExpiresAt?: string | null;
  expiresAt?: string | null;
  providerSpecificData?: JsonRecord;
  rateLimitedUntil?: string | null;
  lastPingAt?: string | null;
  lastPingedResetKey?: string | null;
  email?: string | null;
}

export interface QuotaAutoPingDeps {
  getSettings: () => Promise<JsonRecord>;
  getProviderConnections: (filter: JsonRecord) => Promise<QuotaAutoPingConnection[]>;
  updateProviderConnection: (id: string, data: JsonRecord) => Promise<unknown>;
  refreshAndUpdateCredentials: (
    connection: QuotaAutoPingConnection
  ) => Promise<{ connection: QuotaAutoPingConnection }>;
  getCodexUsage: (accessToken?: string, providerSpecificData?: JsonRecord) => Promise<JsonRecord>;
  getAntigravityUsage: (connection: QuotaAutoPingConnection) => Promise<JsonRecord>;
  /**
   * #11904: the #6009/#6058 gate that spaces genuine upstream quota fetches. Every
   * other Codex quota read is behind it; this scheduler's read has to be too, since
   * it runs unattended once a minute per connection.
   */
  throttleQuotaFetch: () => Promise<void>;
  resolveProxyForConnection: (connectionId: string) => Promise<{ proxy?: unknown } | null>;
  runWithProxyContext: <T>(proxyConfig: unknown, callback: () => Promise<T>) => Promise<T>;
  getExecutor: (provider: QuotaAutoPingProvider) => Promise<BaseExecutor>;
  canExecuteProvider: (provider: string) => boolean;
  isConnectionUnavailableToAuxiliaryActivity: (connectionId: string) => Promise<boolean>;
  /**
   * #11905: which model the tiny ping is sent as. Resolved from the live provider
   * catalog + lifecycle registry every tick (see resolveQuotaAutoPingModel) instead
   * of a pinned id, so a vendor shutdown pauses the ping with a diagnostic rather
   * than turning the scheduler into a retry loop against a dead model.
   */
  resolvePingModel: (provider: QuotaAutoPingProvider, nowMs: number) => Promise<string | null>;
}

export interface QuotaAutoPingState {
  running: boolean;
  resetCache: Record<string, string>;
  failureCache: Record<string, number>;
  antigravityAttempts: Record<string, string>;
  /** Last resolved ping model per provider (`null` = nothing selectable); logs on change only. */
  pingModelCache: Record<string, string | null>;
}

export function createQuotaAutoPingState(): QuotaAutoPingState {
  return {
    running: false,
    resetCache: {},
    failureCache: {},
    antigravityAttempts: {},
    pingModelCache: {},
  };
}

const executorPromises: Partial<Record<QuotaAutoPingProvider, Promise<BaseExecutor>>> = {};

const loadExecutor = {
  codex: () =>
    import("@omniroute/open-sse/executors/codex.ts").then(
      ({ CodexExecutor }) => new CodexExecutor()
    ),
  antigravity: () =>
    import("@omniroute/open-sse/executors/antigravity.ts").then(
      ({ AntigravityExecutor }) => new AntigravityExecutor()
    ),
};

async function loadQuotaAutoPingExecutor(provider: string): Promise<BaseExecutor> {
  if (provider !== "codex" && provider !== "antigravity") {
    throw new Error(`Quota auto-ping does not support provider "${provider}"`);
  }

  try {
    return await (executorPromises[provider] ??= loadExecutor[provider]());
  } catch (error) {
    delete executorPromises[provider];
    throw error;
  }
}

/**
 * Pick the model the Codex ping is sent as (#11905).
 *
 * Walks the provider's catalog in registry order (the same "first entry is the
 * default" rule as getDefaultModel) and returns the first id that is a base model
 * — the ping sets `reasoning.effort` itself, so `-low`/`-max` variants are
 * redundant — and that the lifecycle gate would let through on the request path
 * (`checkLifecycle` in chatCore uses the same provider-scoped isModelSelectable).
 * Returns null when nothing in the catalog is selectable; the caller logs and
 * pauses instead of sending.
 */
export async function resolveQuotaAutoPingModel(
  provider: QuotaAutoPingProvider,
  asOf: Date | number | string = Date.now()
): Promise<string | null> {
  // Lazy for the same reason loadQuotaAutoPingExecutor is: this module sits on the
  // instrumentation boot path and the model registry is a large import graph (#12074).
  const { getProviderModels } = await import("@omniroute/open-sse/config/providerModels.ts");
  const models = getProviderModels(provider);
  if (provider === "antigravity") {
    return models.some((model) => model.id === ANTIGRAVITY_AUTO_PING_MODEL) &&
      isModelSelectable(provider, ANTIGRAVITY_AUTO_PING_MODEL, { asOf })
      ? ANTIGRAVITY_AUTO_PING_MODEL
      : null;
  }
  for (const model of models) {
    if (splitCodexReasoningSuffix(model.id).effort !== null) continue;
    if (!isModelSelectable(provider, model.id, { asOf })) continue;
    return model.id;
  }
  return null;
}

export function createDefaultQuotaAutoPingDeps(): QuotaAutoPingDeps {
  return {
    getSettings,
    // DB rows are untyped records; the scheduler only reads the QuotaAutoPingConnection fields.
    getProviderConnections:
      getProviderConnections as unknown as QuotaAutoPingDeps["getProviderConnections"],
    updateProviderConnection,
    refreshAndUpdateCredentials: async (connection) =>
      refreshAndUpdateCredentialsWithResolver(connection, loadQuotaAutoPingExecutor),
    getCodexUsage,
    getAntigravityUsage: async (connection) => {
      const { getAntigravityUsage } =
        await import("@omniroute/open-sse/services/usage/antigravity.ts");
      return getAntigravityUsage(
        "antigravity",
        connection.accessToken,
        connection.providerSpecificData,
        connection.projectId ?? undefined,
        connection.id,
        { accountEmail: connection.email ?? undefined }
      );
    },
    throttleQuotaFetch,
    resolveProxyForConnection,
    runWithProxyContext,
    getExecutor: loadQuotaAutoPingExecutor,
    canExecuteProvider: (provider) => getCircuitBreaker(provider).canExecute(),
    isConnectionUnavailableToAuxiliaryActivity,
    resolvePingModel: resolveQuotaAutoPingModel,
  };
}

function cacheKey(provider: string, connectionId: string): string {
  return `${provider}:${connectionId}`;
}

export function normalizeResetKey(resetAt: string): string {
  const ms = new Date(resetAt).getTime();
  if (!Number.isFinite(ms)) return resetAt;
  // Round to the minute so a few seconds of clock jitter between reads never
  // registers as "a different window" (mirrors 9router parity).
  return new Date(Math.floor(ms / 60000) * 60000).toISOString();
}

function getResetDriftMs(previousResetAt: string, nextResetAt: string): number {
  const previousMs = new Date(previousResetAt).getTime();
  const nextMs = new Date(nextResetAt).getTime();
  if (!Number.isFinite(previousMs) || !Number.isFinite(nextMs)) return 0;
  return nextMs - previousMs;
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

export function isQuotaExhausted(quota: JsonRecord | undefined): boolean {
  if (!quota || quota.unlimited === true) return false;
  const remaining = toFiniteNumber(quota.remaining);
  if (remaining !== null) return remaining <= 0;
  const remainingPercentage = toFiniteNumber(quota.remainingPercentage);
  if (remainingPercentage !== null) return remainingPercentage <= 0;
  const used = toFiniteNumber(quota.used);
  const total = toFiniteNumber(quota.total);
  return total !== null && total > 0 && used !== null && used >= total;
}

export function hasExhaustedBlockingQuota(quotas: JsonRecord, sessionKey: string): boolean {
  return Object.entries(quotas).some(([name, quota]) => {
    if (name === sessionKey) return false;
    if (String(name).toLowerCase().includes("session")) return false;
    return isQuotaExhausted(quota as JsonRecord);
  });
}

function wasPingedRecently(
  connection: QuotaAutoPingConnection,
  intervalMs: number,
  nowMs: number
): boolean {
  if (!intervalMs || !connection.lastPingAt) return false;
  const lastPingAtMs = new Date(connection.lastPingAt).getTime();
  return Number.isFinite(lastPingAtMs) && nowMs - lastPingAtMs < intervalMs;
}

function shouldSkipAfterFailure(state: QuotaAutoPingState, key: string, nowMs: number): boolean {
  const failedAt = state.failureCache[key];
  return Boolean(failedAt) && nowMs - failedAt < QUOTA_AUTOPING_FAILURE_COOLDOWN_MS;
}

function isRateLimited(connection: QuotaAutoPingConnection, nowMs: number): boolean {
  if (!connection.rateLimitedUntil) return false;
  const untilMs = cooldownUntilMs(connection.rateLimitedUntil);
  return Number.isFinite(untilMs) && untilMs > nowMs;
}

function buildCodexPingBody(providerConfig: ResolvedCodexPingConfig): JsonRecord {
  return {
    model: providerConfig.pingModel,
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: providerConfig.pingText }],
      },
    ],
    instructions: providerConfig.pingInstructions,
    reasoning: providerConfig.pingReasoningEffort
      ? { effort: providerConfig.pingReasoningEffort, summary: "auto" }
      : undefined,
    store: false,
    stream: true,
  };
}

export async function sendCodexPing(
  connection: QuotaAutoPingConnection,
  providerConfig: ResolvedCodexPingConfig,
  deps: QuotaAutoPingDeps,
  signal?: AbortSignal
): Promise<boolean> {
  const response = await executePing("codex", deps, {
    model: providerConfig.pingModel,
    stream: true,
    signal,
    credentials: {
      accessToken: connection.accessToken,
      connectionId: connection.id,
      providerSpecificData: connection.providerSpecificData,
    },
    log: null,
    body: buildCodexPingBody(providerConfig),
  });
  if (!response) return false;
  // Codex only starts the 5h window after the streaming response completes, and it
  // reports many failures inside a 200 stream — only `response.completed` counts.
  return (await readCodexPingOutcome(response)) === "completed";
}

async function executePing(
  provider: QuotaAutoPingProvider,
  deps: QuotaAutoPingDeps,
  input: ExecuteInput
): Promise<Response | null> {
  const executor = await deps.getExecutor(provider);
  const result = await executor.execute(input);
  const response = result instanceof Response ? result : result.response;
  if (response?.ok) return response;
  await response?.body?.cancel?.().catch(() => undefined);
  return null;
}

async function sendAntigravityPing(
  connection: QuotaAutoPingConnection,
  providerConfig: ResolvedQuotaAutoPingProviderConfig,
  deps: QuotaAutoPingDeps
): Promise<boolean> {
  const input: AntigravityExecuteInput = {
    model: providerConfig.pingModel,
    stream: true,
    signal: AbortSignal.timeout(60_000),
    quotaAutoPing: true,
    credentials: {
      accessToken: connection.accessToken,
      connectionId: connection.id,
      projectId: connection.projectId,
      providerSpecificData: connection.providerSpecificData,
    },
    body: {
      model: providerConfig.pingModel,
      request: {
        contents: [{ role: "user", parts: [{ text: providerConfig.pingText }] }],
        generationConfig: { maxOutputTokens: 1 },
      },
    },
  };
  const response = await executePing("antigravity", deps, input);
  if (!response?.body) return false;
  await response.body.pipeTo(new WritableStream(), { signal: input.signal });
  return true;
}

function readQuotaResetAt(quota: JsonRecord | undefined): string | undefined {
  const resetAt = quota?.resetAt;
  return typeof resetAt === "string" && Number.isFinite(Date.parse(resetAt)) ? resetAt : undefined;
}

function selectAntigravitySessionQuota(
  quotas: JsonRecord,
  pingModel: string
): JsonRecord | undefined {
  const aggregate = quotas[QUOTA_AUTOPING_PROVIDERS.antigravity.quotaKey] as JsonRecord | undefined;
  if (readQuotaResetAt(aggregate)) return aggregate;

  const flashFamily = pingModel.replace(/-low$/, "");
  for (const name of [pingModel, `${flashFamily}-medium`, `${flashFamily}-high`]) {
    const quota = quotas[name] as JsonRecord | undefined;
    if (readQuotaResetAt(quota)) return quota;
  }
  const fallback = Object.keys(quotas)
    .sort(compareStringsByCodeUnit)
    .find((name) => {
      const quota = quotas[name] as JsonRecord | undefined;
      return (
        name.startsWith("gemini-") &&
        getAntigravityQuotaFamily(name) === "gemini" &&
        isDiscoverableAntigravityModelId(name) &&
        readQuotaResetAt(quota) &&
        !isQuotaExhausted(quota)
      );
    });
  return fallback ? (quotas[fallback] as JsonRecord) : undefined;
}

function getDueReset(
  provider: QuotaAutoPingProvider,
  cachedReset: string | undefined,
  resetAt: string,
  nowMs: number
): string | undefined {
  if (provider === "codex") {
    const drift = cachedReset ? getResetDriftMs(cachedReset, resetAt) : 0;
    return drift >= QUOTA_AUTOPING_PROVIDERS.codex.resetAtDriftMs ? resetAt : undefined;
  }

  // Limit catch-up to the reset boundary. Old telemetry on startup or after
  // re-enabling an account must not trigger a ping outside the new window.
  const isDue = (time: string) => {
    const age = nowMs - Date.parse(time);
    return age >= 0 && age <= QUOTA_AUTOPING_REFRESH_AHEAD_MS;
  };
  if (isDue(resetAt)) return resetAt;
  if (cachedReset && Date.parse(resetAt) > nowMs && isDue(cachedReset)) return cachedReset;
}

/**
 * Cheap pre-fetch guards — none of these require a network call. Extracted so
 * `pingConnection` reads as a single linear flow instead of a wall of `if`s.
 */
async function isPingCandidateBlocked(
  connection: QuotaAutoPingConnection,
  provider: QuotaAutoPingProvider,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  key: string,
  cachedReset: string | undefined,
  nowMs: number
): Promise<boolean> {
  if (!deps.canExecuteProvider(provider)) return true; // provider circuit breaker OPEN
  if (await deps.isConnectionUnavailableToAuxiliaryActivity(connection.id)) return true;
  if (isRateLimited(connection, nowMs)) return true; // connection cooldown active
  if (shouldSkipAfterFailure(state, key, nowMs)) return true;

  // Codex resetAt slides while idle. Antigravity can wait until its fixed window is near.
  return Boolean(
    provider === "antigravity" &&
    cachedReset &&
    nowMs < new Date(cachedReset).getTime() - QUOTA_AUTOPING_REFRESH_AHEAD_MS
  );
}

/** Post-fetch decision — everything we know once usage has been read. */
function shouldSendPing(
  provider: QuotaAutoPingProvider,
  providerConfig: QuotaAutoPingProviderConfig,
  quotas: JsonRecord,
  quota: JsonRecord | undefined,
  resetAt: string,
  current: QuotaAutoPingConnection,
  resetKey: string,
  nowMs: number
): boolean {
  // #13601: warming a window whose reset is days away has no benefit — the
  // window cannot roll soon, so the ping can only fail (quota-hammering).
  const resetAtMs = new Date(resetAt).getTime();
  if (Number.isFinite(resetAtMs) && resetAtMs - nowMs > QUOTA_AUTOPING_FAR_RESET_SKIP_MS) {
    return false;
  }
  const blockingQuotaExhausted =
    provider === "codex"
      ? hasExhaustedBlockingQuota(quotas, providerConfig.quotaKey)
      : isQuotaExhausted(quotas.gemini_weekly as JsonRecord | undefined);
  if (blockingQuotaExhausted || isQuotaExhausted(quota)) return false;
  if (wasPingedRecently(current, providerConfig.minPingIntervalMs, nowMs)) return false;
  if (current.lastPingedResetKey === resetKey) return false;
  return true;
}

async function refreshConnectionForPing(
  connection: QuotaAutoPingConnection,
  provider: QuotaAutoPingProvider,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  key: string,
  nowMs: number
): Promise<QuotaAutoPingConnection | null> {
  try {
    const refreshed = await deps.refreshAndUpdateCredentials(connection);
    return refreshed.connection;
  } catch (err) {
    state.failureCache[key] = nowMs;
    log.warn(`${provider}:${connection.id}: credential refresh failed`, {
      error: sanitizeErrorMessage((err as Error)?.message ?? String(err)),
    });
    return null;
  }
}

async function pingConnection(
  connection: QuotaAutoPingConnection,
  provider: QuotaAutoPingProvider,
  providerConfig: ResolvedQuotaAutoPingProviderConfig,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  nowMs: number
): Promise<void> {
  const key = cacheKey(provider, connection.id);
  const cachedReset = state.resetCache[key];
  if (await isPingCandidateBlocked(connection, provider, deps, state, key, cachedReset, nowMs)) {
    return;
  }

  const proxyInfo = await deps.resolveProxyForConnection(connection.id);
  await deps.runWithProxyContext(proxyInfo?.proxy ?? null, async () => {
    const current = await refreshConnectionForPing(connection, provider, deps, state, key, nowMs);
    if (!current || current.isActive === false) return;

    // Pace this the same way every other quota fetcher does. Placed after the skip
    // checks above so a connection that never reaches the network does not consume a
    // slot and delay the ones that do.
    await deps.throttleQuotaFetch();
    const usage =
      provider === "codex"
        ? await deps.getCodexUsage(current.accessToken, current.providerSpecificData)
        : await deps.getAntigravityUsage(current);
    const quotas = (usage.quotas as JsonRecord) || {};
    const quota =
      provider === "codex"
        ? (quotas[providerConfig.quotaKey] as JsonRecord | undefined)
        : selectAntigravitySessionQuota(quotas, providerConfig.pingModel);
    const resetAt = readQuotaResetAt(quota);
    if (!resetAt) return;
    state.resetCache[key] = resetAt;

    const dueReset = getDueReset(provider, cachedReset, resetAt, nowMs);
    if (!dueReset) return;
    const resetKey = normalizeResetKey(dueReset);
    if (
      !shouldSendPing(provider, providerConfig, quotas, quota, resetAt, current, resetKey, nowMs)
    ) {
      return;
    }

    await dispatchDuePing(current, provider, providerConfig, deps, state, key, resetKey, nowMs);
  });
}

async function dispatchDuePing(
  connection: QuotaAutoPingConnection,
  provider: QuotaAutoPingProvider,
  config: ResolvedQuotaAutoPingProviderConfig,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  key: string,
  resetKey: string,
  nowMs: number
): Promise<void> {
  if (provider === "antigravity") {
    // Transport failures can occur after upstream consumed the request. Keep one
    // attempt per reset even if the response or the subsequent DB write fails.
    if (state.antigravityAttempts[key] === resetKey) return;
    state.antigravityAttempts[key] = resetKey;
  }

  const ok =
    provider === "codex"
      ? await sendCodexPing(
          connection,
          { ...QUOTA_AUTOPING_PROVIDERS.codex, pingModel: config.pingModel },
          deps
        )
      : await sendAntigravityPing(connection, config, deps);
  if (!ok) {
    state.failureCache[key] = nowMs;
    log.warn(`${key}: ping failed`, { resetAt: resetKey });
    return;
  }

  delete state.failureCache[key];
  await deps.updateProviderConnection(connection.id, {
    lastPingedResetKey: resetKey,
    lastPingAt: new Date(nowMs).toISOString(),
  });
  log.info(`${key}: ping sent`, { resetAt: resetKey, model: config.pingModel });
}

/**
 * Resolve this tick's ping model and log only when the answer changes, so a
 * catalog with nothing selectable produces one actionable warning rather than one
 * per tick, and a model swap after an upgrade is visible in the log.
 */
async function resolveProviderPingModel(
  provider: QuotaAutoPingProvider,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  nowMs: number
): Promise<string | null> {
  const pingModel = await deps.resolvePingModel(provider, nowMs);
  if (state.pingModelCache[provider] !== pingModel) {
    state.pingModelCache[provider] = pingModel;
    if (pingModel) {
      log.info(`${provider}: ping model resolved`, { model: pingModel });
    } else {
      log.warn(
        `${provider}: no selectable ping model in the ${provider} catalog — auto-ping paused ` +
          "until the model registry or lifecycle data lists a live model (#11905)"
      );
    }
  }
  return pingModel;
}

function getEnabledConnectionIds(
  settings: JsonRecord,
  providerConfig: QuotaAutoPingProviderConfig
): Record<string, boolean> {
  return (
    ((settings[providerConfig.settingsKey] as JsonRecord | undefined)?.connections as
      Record<string, boolean> | undefined) || {}
  );
}

async function pingProviderConnections(
  provider: QuotaAutoPingProvider,
  providerConfig: ResolvedQuotaAutoPingProviderConfig,
  enabledMap: Record<string, boolean>,
  deps: QuotaAutoPingDeps,
  state: QuotaAutoPingState,
  nowMs: number
): Promise<void> {
  const connections = await deps.getProviderConnections({ provider, isActive: true });
  const targets = connections.filter(
    (conn) =>
      conn.isActive !== false &&
      !isBannedTestStatus(conn.testStatus) &&
      conn.authType === "oauth" &&
      enabledMap[conn.id] === true
  );
  for (const connection of targets) {
    try {
      await pingConnection(connection, provider, providerConfig, deps, state, nowMs);
    } catch (err) {
      state.failureCache[cacheKey(provider, connection.id)] = nowMs;
      log.warn(`${provider}:${connection.id}: tick error`, {
        error: sanitizeErrorMessage((err as Error)?.message ?? String(err)),
      });
    }
  }
}

/**
 * Run one scheduler tick: for every provider with at least one opted-in
 * connection, ping the connections whose quota window just rolled over.
 * Safe to call concurrently — re-entrant calls while already `running` are a
 * no-op, matching the reference scheduler's guard.
 */
export async function runQuotaAutoPingTick(
  deps: QuotaAutoPingDeps = createDefaultQuotaAutoPingDeps(),
  state: QuotaAutoPingState = createQuotaAutoPingState(),
  now: () => number = Date.now
): Promise<void> {
  if (state.running) return;
  state.running = true;
  const nowMs = now();
  try {
    const settings = await deps.getSettings();
    for (const provider of QUOTA_AUTO_PING_PROVIDER_IDS) {
      const providerConfig = QUOTA_AUTOPING_PROVIDERS[provider];
      const enabledMap = getEnabledConnectionIds(settings, providerConfig);
      if (!Object.values(enabledMap).includes(true)) continue;
      const pingModel = await resolveProviderPingModel(provider, deps, state, nowMs);
      if (!pingModel) continue;
      await pingProviderConnections(
        provider,
        { ...providerConfig, pingModel },
        enabledMap,
        deps,
        state,
        nowMs
      );
    }
  } catch (err) {
    log.warn("tick error", { error: sanitizeErrorMessage((err as Error)?.message ?? String(err)) });
  } finally {
    state.running = false;
  }
}

let schedulerInterval: ReturnType<typeof setInterval> | null = null;
const schedulerState = createQuotaAutoPingState();

/** Start the in-process scheduler. Idempotent — a second call is a no-op. */
export function startQuotaAutoPing(): void {
  if (schedulerInterval) return;
  log.info("scheduler started");
  runQuotaAutoPingTick(createDefaultQuotaAutoPingDeps(), schedulerState).catch(() => undefined);
  schedulerInterval = setInterval(() => {
    runQuotaAutoPingTick(createDefaultQuotaAutoPingDeps(), schedulerState).catch(() => undefined);
  }, QUOTA_AUTOPING_TICK_INTERVAL_MS);
  schedulerInterval.unref?.();
}

/** Stop the in-process scheduler. Idempotent — a second call is a no-op. */
export function stopQuotaAutoPing(): void {
  if (!schedulerInterval) return;
  clearInterval(schedulerInterval);
  schedulerInterval = null;
  log.info("scheduler stopped");
}
