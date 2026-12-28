/**
 * Node.js-only instrumentation logic.
 *
 * Separated from instrumentation.ts so that Turbopack's Edge bundler
 * does not trace into Node.js-only modules (fs, path, os, better-sqlite3, etc.)
 * and emit spurious "not supported in Edge Runtime" warnings.
 */

import { markServerReady, markServerStarting } from "@/lib/serverLifecycle";
import { isBackgroundServicesDisabled } from "@/lib/env/backgroundServices";
import { isNextBuildPhase } from "@/lib/buildPhase";
import { isStoreEdition } from "@/lib/env/storeEdition";
import { normalizeBootError } from "@/lib/instrumentationBootError";
import { isHeadless, skipInHeadless } from "@/lib/system/headless";

function getRandomBytes(byteLength: number): Uint8Array {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  return bytes;
}

function toBase64(bytes: Uint8Array): string {
  return btoa(String.fromCodePoint(...bytes));
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Rename a Node process title so OmniRoute is identifiable in `ps`/`htop`
 * instead of the generic Next.js standalone server name.
 *
 * Only rewrites titles that start with "next-server", preserving any
 * trailing suffix (e.g. " (v16.2.9)"). Every other title — including one
 * that has already been renamed, or one that merely contains
 * "next-server" elsewhere — passes through unchanged. Empty/undefined-safe.
 */
export function renameProcessTitle(currentTitle: string): string {
  if (!currentTitle) return currentTitle;
  if (!currentTitle.startsWith("next-server")) return currentTitle;
  return `omniroute${currentTitle.slice("next-server".length)}`;
}

// `normalizeBootError` now lives in `@/lib/instrumentationBootError` (imported
// above) — shared, dependency-free, and reused by `src/instrumentation.ts`'s
// outermost boot boundary (#10171) so both boot-failure logging sites agree
// on the same normalization instead of maintaining two copies of the same
// one-liner. Re-exported here so existing callers/tests importing it from
// this module keep working unchanged.
export { normalizeBootError };

// Matches sql.js's raw `throw "Database closed"` (and similarly-worded
// variants) thrown when a query runs against an already-closed WASM handle —
// typically a stale globalThis-cached adapter left over by a prior
// close/reload racing with this boot (#6560).
const TRANSIENT_DB_CLOSED_RE = /database\s*(connection\s*)?(is\s*)?closed/i;

/**
 * Initialize the SQLite singleton for boot, tolerating one transient
 * "database closed" failure (#6560) by retrying once — the driverFactory
 * cache-eviction fix (`preInitSqlJs`) makes the retry create a fresh adapter
 * instead of reusing the dead one. Any other failure (or a second consecutive
 * "database closed") is re-thrown as a real `Error` via `normalizeBootError`
 * so it can never crash instrumentation with a masking TypeError — the caller
 * (`registerNodejs`) still surfaces it as a real boot failure.
 *
 * `ensureDbInitializedFn` is only for tests to inject a fake without
 * module-mocking (`node:test` does not support `mock.module` reliably here).
 */
export async function ensureDbReadyForBoot(
  ensureDbInitializedFn?: () => Promise<void>
): Promise<void> {
  const ensureDbInitialized =
    ensureDbInitializedFn ?? (await import("@/lib/db/core")).ensureDbInitialized;

  try {
    await ensureDbInitialized();
  } catch (err: unknown) {
    const normalized = normalizeBootError(err);
    if (!TRANSIENT_DB_CLOSED_RE.test(normalized.message)) {
      // Fatal, non-transient boot-time DB init failure (e.g. the entire
      // better-sqlite3 -> node:sqlite -> sql.js driver cascade failed, as on
      // Termux/Android when no SQLite driver is usable). This runs BEFORE
      // initConsoleInterceptor() is wired up, so this is the only chance to
      // get the real root cause into stdout/app.log — without it, the
      // process keeps its HTTP listener up while every DB-touching route
      // 500s forever with a permanently empty log (#7773).
      console.error("[STARTUP] Fatal: Database driver initialization failed:", normalized.message);
      throw normalized;
    }
    console.warn(
      "[STARTUP] Database was closed by a prior reload/shutdown — retrying with a fresh connection (#6560):",
      normalized.message
    );
    try {
      await ensureDbInitialized();
    } catch (retryErr: unknown) {
      const normalizedRetryErr = normalizeBootError(retryErr);
      console.error(
        "[STARTUP] Fatal: Database driver initialization failed after retry:",
        normalizedRetryErr.message
      );
      throw normalizedRetryErr;
    }
  }
}

export { isBackgroundServicesDisabled };

/**
 * The batch rate-limit E2E server needs the batch polling worker, but must not
 * enable the broad collection of production background schedulers just to get
 * it. This is deliberately narrower than the normal startup path: it is only
 * available to the development custom server under the existing explicit E2E
 * open-bootstrap mode, with a second test-harness-only opt-in.
 */
export function shouldStartE2EBatchProcessor(env: NodeJS.ProcessEnv = process.env): boolean {
  return (
    isBackgroundServicesDisabled(env) &&
    env.NODE_ENV === "development" &&
    env.OMNIROUTE_E2E_BOOTSTRAP_MODE === "open" &&
    env.OMNIROUTE_E2E_ENABLE_BATCH_PROCESSOR === "1"
  );
}

async function startBatchProcessor(): Promise<void> {
  const { initBatchProcessor } = await import("@omniroute/open-sse/services/batchProcessor");
  initBatchProcessor();
  console.log("[STARTUP] Batch processor started");
}

async function ensureSecrets(): Promise<void> {
  let getPersistedSecret = (_key: string): string | null => null;
  let persistSecret = (_key: string, _value: string): void => {};

  try {
    ({ getPersistedSecret, persistSecret } = await import("@/lib/db/secrets"));
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(
      "[STARTUP] Secret persistence unavailable; falling back to process-local secrets:",
      msg
    );
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.trim() === "") {
    const persisted = getPersistedSecret("jwtSecret");
    if (persisted) {
      process.env.JWT_SECRET = persisted;
      console.log("[STARTUP] JWT_SECRET restored from persistent store");
    } else {
      const generated = toBase64(getRandomBytes(48));
      process.env.JWT_SECRET = generated;
      persistSecret("jwtSecret", generated);
      console.log("[STARTUP] JWT_SECRET auto-generated and persisted (random 64-char secret)");
    }
  }

  if (!process.env.API_KEY_SECRET || process.env.API_KEY_SECRET.trim() === "") {
    const persisted = getPersistedSecret("apiKeySecret");
    if (persisted) {
      process.env.API_KEY_SECRET = persisted;
    } else {
      const generated = toHex(getRandomBytes(32));
      process.env.API_KEY_SECRET = generated;
      persistSecret("apiKeySecret", generated);
      console.log(
        "[STARTUP] API_KEY_SECRET auto-generated and persisted (random 64-char hex secret)"
      );
    }
  }
}

/**
 * Build and cache the default /v1/models base at startup so callers with new
 * API keys can reuse it. The internal warmup skips request authentication
 * and works on password-protected installs. The OpenRouter disk cache is
 * also warmed when an active OpenRouter connection exists.
 *
 * Called without awaiting it at startup; failures are non-fatal.
 */
export async function warmModelCatalogCache(): Promise<void> {
  try {
    const { warmUnifiedModelsCatalogBase } = await import("@/app/api/v1/models/catalog");
    await warmUnifiedModelsCatalogBase({ refreshAiHorde: !isStoreEdition() });
    console.log("[STARTUP] Model catalog cache warmed");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Model catalog warmup failed (non-fatal):", msg);
  }
  try {
    const [{ getProviderConnections }, { getOpenRouterCatalog }] = await Promise.all([
      import("@/lib/db/providers"),
      import("@/lib/catalog/openrouterCatalog"),
    ]);
    const openrouterConnections = await getProviderConnections({
      provider: "openrouter",
      isActive: true,
    });
    if (openrouterConnections.length > 0) {
      await getOpenRouterCatalog();
      console.log("[STARTUP] OpenRouter model catalog cache warmed");
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] OpenRouter catalog warmup failed (non-fatal):", msg);
  }
}

/**
 * #8530: enumerate existing combos whose name shadows a real model id and
 * log a startup warning. Never rejects/throws — #6940 documents a combo
 * named after a bare model id as the supported mechanism for per-model
 * provider fallback, so a collision here is expected in some deployments;
 * this only gives operators who hit it accidentally a signal.
 *
 * Exported (rather than left inline in registerNodejs()) so it can be unit
 * tested directly without exercising the rest of the startup sequence.
 */
export async function scanComboModelNameCollisionsAtBoot(): Promise<void> {
  try {
    const [{ getCombos }, { scanCombosForModelCollisions }] = await Promise.all([
      import("@/lib/db/combos"),
      import("@/lib/combos/modelNameCollision"),
    ]);
    const collisions = scanCombosForModelCollisions(await getCombos());
    if (collisions.length > 0) {
      console.warn(
        `[STARTUP] ${collisions.length} combo(s) share a name with a real model id (#8530) — ` +
          "intentional per #6940 bare-model-id fallback, but confirm each is expected: " +
          collisions.map((c) => `${c.comboName}→${c.providerId}/${c.modelId}`).join(", ")
      );
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not scan combos for model-name collisions (non-fatal):", msg);
  }
}

/**
 * #9654 U7: fold a dashboard DB toggle for the adaptive virtual-lanes flag into
 * the process-global admission runtime's env at boot. Env-wins: no-op when the
 * operator's OMNIROUTE_CHAT_VIRTUAL_LANES env var is set (the lazy runtime
 * already reads process.env correctly). The runtime reads env only at
 * construction, so this must run before the first request touches it — hence
 * awaited here, after ensureDbReadyForBoot(). Non-fatal.
 *
 * Exported (rather than inline in registerNodejs()) so it can be unit tested
 * directly without exercising the rest of the startup sequence.
 */
export async function warmAdaptiveVirtualLanesIntoRuntime(): Promise<void> {
  try {
    const { warmAdaptiveVirtualLanesIntoRuntime: warm } =
      await import("@/lib/admissionVirtualLanes");
    const materialized = await warm();
    if (materialized) {
      console.log(
        "[STARTUP] Adaptive virtual lanes flag materialized from dashboard override (#9654)"
      );
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not warm adaptive virtual lanes flag (non-fatal):", msg);
  }
}

/**
 * Register bespoke + generic quota fetchers once at Node.js boot. The legacy
 * `src/sse/handlers/chat.ts` path registered these at module load, but the
 * Next.js App Router production entry (`registerNodejs`) never did, leaving
 * `quotaFetcherRegistry` empty for generic providers (antigravity, claude,
 * etc.) and causing reset-aware scoring to fall back to the 0.5 dead score.
 *
 * Each registration call is idempotent; bespoke fetchers are registered first
 * so the generic registrar skips providers that already have a dedicated
 * fetcher.
 */
export async function registerQuotaFetchers(): Promise<void> {
  // Explicit call after the import resolves. A module-load side effect invokes
  // registerQuotaFetcher while webpack is still binding that async export and
  // throws "(0 , e.Zd) is not a function", caching an empty HTTP 500 on chat.
  const { registerQuotaTrackersBatch } =
    await import("@omniroute/open-sse/services/quotaTrackersBatch.ts");
  registerQuotaTrackersBatch();

  const [
    { registerCodexQuotaFetcher },
    { registerBailianCodingPlanQuotaFetcher },
    { registerQwenTokenPlanQuotaFetcher },
    { registerCrofUsageFetcher },
    { registerDeepseekQuotaFetcher },
    { registerMoonshotQuotaFetcher, registerMoonshotFetchersForNodes },
    { registerSensenovaQuotaFetcher, registerSensenovaFetchersForNodes },
    { registerOpenrouterQuotaFetcher },
    { registerOpencodeQuotaFetcher },
    { registerGrokWebQuotaFetcher },
    { registerGoogleAiUltraQuotaFetcher },
    { registerGenericQuotaFetchers },
  ] = await Promise.all([
    import("@omniroute/open-sse/services/codexQuotaFetcher"),
    import("@omniroute/open-sse/services/bailianQuotaFetcher"),
    import("@omniroute/open-sse/services/qwenTokenPlanQuotaFetcher"),
    import("@omniroute/open-sse/services/crofUsageFetcher"),
    import("@omniroute/open-sse/services/deepseekQuotaFetcher"),
    import("@omniroute/open-sse/services/moonshotQuotaFetcher"),
    import("@omniroute/open-sse/services/sensenovaQuotaFetcher"),
    import("@omniroute/open-sse/services/openrouterQuotaFetcher"),
    import("@omniroute/open-sse/services/opencodeQuotaFetcher"),
    import("@omniroute/open-sse/services/grokQuotaFetcher"),
    import("@/lib/usage/googleAiUltraQuotaFetcher"),
    import("@omniroute/open-sse/services/genericQuotaFetcher"),
  ]);

  registerCodexQuotaFetcher();
  registerBailianCodingPlanQuotaFetcher();
  registerQwenTokenPlanQuotaFetcher();
  registerCrofUsageFetcher();
  registerDeepseekQuotaFetcher();
  registerMoonshotQuotaFetcher();
  registerSensenovaQuotaFetcher();
  try {
    const { getProviderNodes } = await import("@/lib/db/providers");
    const nodes = await getProviderNodes();
    const nodeList = (Array.isArray(nodes) ? nodes : []).map((node) => ({
      id: typeof node.id === "string" ? node.id : null,
      prefix: typeof node.prefix === "string" ? node.prefix : null,
      baseUrl: typeof node.baseUrl === "string" ? node.baseUrl : null,
    }));
    registerMoonshotFetchersForNodes(nodeList);
    registerSensenovaFetchersForNodes(nodeList);
  } catch (error) {
    console.warn("[STARTUP] Custom-node quota fetcher scan skipped:", error);
  }
  registerOpenrouterQuotaFetcher();
  registerOpencodeQuotaFetcher();
  registerGrokWebQuotaFetcher();
  registerGoogleAiUltraQuotaFetcher();
  registerGenericQuotaFetchers();

  console.log("[STARTUP] Quota fetchers registered");
}

/**
 * One optional boot subsystem: a feature that is NOT part of the proxy engine
 * (`/v1/*` routing, auth, quota-aware selection, token refresh) and can be
 * skipped without breaking inference. Each `start` handles its own failure
 * (non-fatal, logged) exactly like the inline inits it replaced.
 */
export interface OptionalBootSubsystem {
  name: string;
  start: () => Promise<unknown>;
}

/**
 * Optional subsystems started (in parallel) at the end of `registerNodejs()`,
 * inside the background-services block. Headless mode (`OMNIROUTE_HEADLESS=1`,
 * see src/lib/system/headless.ts) skips the whole table. Proxy-engine
 * background work — token auto-refresh, connection-cooldown recovery,
 * context-window reconcile, the memory subsystems (cross-cutting: `/v1`
 * injects and queries memory) and the backup schedule — stays inline in
 * `registerNodejs()` and runs in both modes.
 */
export const OPTIONAL_BOOT_SUBSYSTEMS: ReadonlyArray<OptionalBootSubsystem> = [
  {
    name: "embedded-services",
    start: () =>
      import("@/lib/services/bootstrap")
        .then(async (m) => {
          await m.bootstrapEmbeddedServices();
          console.log("[STARTUP] Embedded services bootstrap complete");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Embedded services bootstrap failed (non-fatal):", msg);
        }),
  },
  {
    name: "embed-ws-proxy",
    start: () =>
      import("@/lib/services/embedWsProxy")
        .then((m) => m.initEmbedWsProxy())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Embed WS proxy failed to start (non-fatal):", msg);
        }),
  },
  // Conductor bridge (PRD Conductor RF1): mirrors OmniConductor hub tasks into the
  // A2A TaskManager via the hub SSE. Opt-in — self-gated on CONDUCTOR_HUB_URL.
  {
    name: "conductor-bridge",
    start: () =>
      import("@/lib/conductor/boot")
        .then((m) => {
          if (m.initConductorBridge()) console.log("[STARTUP] Conductor bridge started");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Conductor bridge failed to start (non-fatal):", msg);
        }),
  },
  // Arena ELO sync: model intelligence from the Arena AI leaderboard, powering the
  // Free Provider Rankings page. On by default; non-blocking, never fatal.
  {
    name: "arena-elo-sync",
    start: () =>
      import("@/lib/arenaEloSync")
        .then(async (m) => {
          const started = await m.initArenaEloSync();
          if (started) console.log("[STARTUP] Arena ELO sync initialized");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Arena ELO sync failed to start (non-fatal):", msg);
        }),
  },
  // Radar daily feed sync: only arms itself when RADAR_ENABLED AND the user
  // opt-in are already on (flag-off boot stays timer-free — Radar inertia
  // contract). Non-blocking, never fatal.
  {
    name: "radar-sync",
    start: () =>
      import("@/lib/radar/scheduler")
        .then((m) => {
          const started = m.initRadarSyncScheduler();
          if (started) console.log("[STARTUP] Radar sync scheduler initialized");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Radar sync scheduler failed to start (non-fatal):", msg);
        }),
  },
  // Pricing sync: opt-in external pricing data (self-gated by PRICING_SYNC_ENABLED inside
  // initPricingSync). Non-blocking, never fatal.
  {
    name: "pricing-sync",
    start: () =>
      import("@/lib/pricingSync")
        .then((m) => m.initPricingSync())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Pricing sync failed to start (non-fatal):", msg);
        }),
  },
  // OpenRouter provider stats sync: provider directory + popularity enrichment
  // for the dashboard Providers page. On by default outside the Store edition;
  // opt out with OPENROUTER_PROVIDER_STATS_ENABLED=false. Non-blocking, never fatal.
  {
    name: "openrouter-provider-stats",
    start: () =>
      import("@/lib/catalog/openrouterProviderStats")
        .then((m) => {
          const started = m.initOpenRouterProviderStatsSync();
          if (started) console.log("[STARTUP] OpenRouter provider stats sync initialized");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn(
            "[STARTUP] OpenRouter provider stats sync failed to start (non-fatal):",
            msg
          );
        }),
  },
  // models.dev capability sync: opt-in via Settings > AI (self-gated by
  // settings.modelsDevSyncEnabled inside initModelsDevSync). Non-blocking, never fatal.
  {
    name: "models-dev-sync",
    start: () =>
      import("@/lib/modelsDevSync")
        .then((m) => m.initModelsDevSync())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] models.dev sync failed to start (non-fatal):", msg);
        }),
  },
  // OpenCode free-tier Bun relay: self-gated on OPENCODE_FREE_TIER_RELAY_URL. Non-blocking,
  // never fatal.
  {
    name: "opencode-free-relay",
    start: () =>
      import("@/lib/opencodeFreeRelay")
        .then(async (m) => {
          const result = await m.startOpencodeFreeRelay();
          if (result.status !== "disabled")
            console.log(`[STARTUP] OpenCode free relay: ${result.status} ${result.detail ?? ""}`);
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] OpenCode free relay failed to start (non-fatal):", msg);
        }),
  },
  // Real-time dashboard WebSocket daemon (port 20132): powers Combo Studio Live,
  // the Home live-pulse, and Live Compression. Side-effect import triggers the
  // flag-gated auto-start (OMNIROUTE_ENABLE_LIVE_WS, default ON).
  {
    name: "live-dashboard-ws",
    start: () =>
      import("@/server/ws/liveServer")
        .then(() => {
          console.log("[STARTUP] Live dashboard WebSocket daemon bootstrap invoked");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn(
            "[STARTUP] Live dashboard WebSocket daemon failed to start (non-fatal):",
            msg
          );
        }),
  },
  // Host wake recovery: opt-in (OMNIROUTE_WAKE_RECOVERY=1). Flushes pooled upstream sockets once
  // after the host resumes from sleep. Self-gated: the flag-off boot stays timer-free.
  {
    name: "wake-recovery",
    start: () =>
      import("@/lib/wakeRecovery")
        .then((m) => {
          if (m.startWakeRecovery()) console.log("[STARTUP] Wake recovery heartbeat started");
        })
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Wake recovery failed to start (non-fatal):", msg);
        }),
  },
];

/**
 * Start the optional boot subsystems in parallel unless headless mode is on.
 * Resolves with the names whose `start()` resolved. `subsystems`, `env` and
 * `log` are injectable for tests (no module mocking needed).
 */
export async function startOptionalBootSubsystems(
  subsystems: ReadonlyArray<OptionalBootSubsystem> = OPTIONAL_BOOT_SUBSYSTEMS,
  {
    env = process.env,
    log = console.log,
  }: { env?: Readonly<Record<string, string | undefined>>; log?: (line: string) => void } = {}
): Promise<string[]> {
  if (isHeadless(env)) {
    log(
      `[STARTUP] Headless mode: skipping optional subsystems: ${subsystems
        .map((subsystem) => subsystem.name)
        .join(", ")}`
    );
    return [];
  }
  const results = await Promise.allSettled(subsystems.map((subsystem) => subsystem.start()));
  return subsystems
    .filter((_, index) => results[index].status === "fulfilled")
    .map((subsystem) => subsystem.name);
}

async function startAntigravityGoTls(): Promise<void> {
  if (isNextBuildPhase()) return;
  // Install the DB-backed resolver before startup reads the flag.
  await import("@/shared/utils/featureFlags");
  const { startAntigravityGoTlsAtBoot } =
    await import("@omniroute/open-sse/utils/antigravityGoTlsStartup.ts");
  await startAntigravityGoTlsAtBoot();
}

export async function registerNodejs(): Promise<void> {
  markServerStarting();

  // Rename the process title so OmniRoute is identifiable in ps/htop instead
  // of the generic "next-server" standalone server name.
  process.title = renameProcessTitle(process.title);

  // Record event-loop stalls (silent multi-minute freezes otherwise leave no
  // trace): a 1s monotonic timer logs one line at resume past the threshold
  // with memory + in-flight counts, and the counter/maximum surface on the
  // monitoring health payload. Threshold via
  // OMNIROUTE_EVENT_LOOP_STALL_THRESHOLD_MS (default 5000, 0 disables).
  // Same process as scripts/dev/standalone-server-ws.mjs (it imports
  // ./server.js, which runs this instrumentation hook), so this covers that
  // entry point without touching the .mjs. Dynamic import: no new static edge
  // in the boot graph (requestDedup never imports healthzLag — 0d proof).
  try {
    const { startEventLoopStallRecorder } = await import("@/lib/healthzLag");
    // Sample real in-flight requests (pendingById), not the dedup map.
    const { getInflightRequestCount } = await import("@/lib/usage/usageHistory");
    startEventLoopStallRecorder({ sampler: () => getInflightRequestCount() });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Event loop stall recorder failed to start (non-fatal):", msg);
  }

  // #13695: the inference API and `/v1/models` follow DIFFERENT auth settings,
  // so `GET /v1/models` answering 401 does not mean inference is protected.
  // #12568 added this warning for the API bridge and live-WS servers, but not
  // for the Next server that actually answers `/v1/chat/completions` and
  // `/v1/responses` — and that one binds every interface by default. Runs
  // before the DB work below so it is not buried under the boot log.
  (await import("@/lib/startup/nonLoopbackApiKeyGuard")).warnIfInferenceServerExposed();

  // Initialize proxy fetch patch FIRST (before any HTTP requests)
  await import("@omniroute/open-sse/utils/proxyFetch.ts");
  console.log("[STARTUP] Global fetch proxy patch initialized");

  void import("@/lib/observability/usageMetrics")
    .then(({ startUsageMetrics }) => startUsageMetrics())
    .catch(() => console.warn("[STARTUP] Usage metrics failed to start"));

  // Subscribe the proxy set-aside webhook bridge (side-effect import only).
  await import("@/lib/proxyEvents/proxyTransitionBridge");

  // Steer the local core selector off every set-aside member, whatever the
  // refusal kind (explicit idempotent registration; safe to call twice).
  const { registerSelectorTransitionSubscriber } =
    await import("@/lib/proxySubscription/proxyTransitionSubscriber");
  registerSelectorTransitionSubscriber();

  // Register quota fetchers early so combo routing can use real quota-aware
  // scoring for generic providers in the App Router production runtime.
  await registerQuotaFetchers();

  // Register local CLI and browser runtime readiness before serving auto/* requests.
  const { registerNoAuthAutoRoutingReadiness } =
    await import("@/lib/providers/noAuthAutoRoutingReadiness");
  await registerNoAuthAutoRoutingReadiness();

  // Guarantee the SQLite singleton — including a sql.js WASM pre-init when
  // both synchronous drivers (better-sqlite3, node:sqlite) are unavailable —
  // is ready before ANY other startup step reaches getDbInstance(). This
  // MUST run before ensureSecrets, clearStaleCrashCooldowns,
  // getSettings, initAuditLog below: those all reach getDbInstance()
  // transitively, and used to run ahead of this call (previously at the end
  // of this function), throwing the misleading "sql.js WASM ainda não foi
  // pré-inicializado" error for an existing DB file when both sync drivers
  // failed (#7288 / #7494). ensureDbInitialized() itself is idempotent and
  // caches the singleton, so every later getDbInstance() call below is a
  // free no-op re-read of the same connection — no double-init cost.
  await ensureDbReadyForBoot();

  if (isStoreEdition()) {
    try {
      const { registerStoreEditionClientVersionLookupGate } =
        await import("@/lib/storeEdition/clientVersionLookupGate");
      registerStoreEditionClientVersionLookupGate();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(
        "[STARTUP] Could not register the Store client version lookup gate (non-fatal):",
        msg
      );
    }
  }

  await ensureSecrets();
  await startAntigravityGoTls();
  await Promise.all([
    import("@/lib/env/runtimeEnv").then(({ enforceWebRuntimeEnv }) => enforceWebRuntimeEnv()),
    // Warn loudly at boot if STORAGE_ENCRYPTION_KEY is missing in production.
    // Do not exit: an empty key is the documented encryption-disabled contract.
    import("@/lib/db/encryption").then(
      async ({ assertEncryptionKeyConfiguredForProduction, probeStoredSecrets }) => {
        assertEncryptionKeyConfiguredForProduction();
        // One decrypt of a stored secret: a wrong key logs once here, not once per provider.
        const { getDbInstance } = await import("@/lib/db/core");
        probeStoredSecrets(getDbInstance());
      }
    ),
    import("@/lib/usage/migrations"),
    import("@/lib/consoleInterceptor").then(({ initConsoleInterceptor }) =>
      initConsoleInterceptor()
    ),
  ]);

  // Clear stale transient connection cooldowns persisted from an unclean crash.
  // A crash mid-burst can leave far-future `rate_limited_until` values in the DB
  // that cause every connection to be skipped by getProviderCredentials(), making
  // all subsequent requests time out at Bottleneck's maxWaitMs (120 s default).
  // Terminal states (banned / expired / credits_exhausted) are intentionally kept.
  // See: https://github.com/cheaper-inference/OmniRoute/issues/3625 (Part A)
  try {
    const { clearStaleCrashCooldowns, clearCoolingForOptedOutConnections } =
      await import("@/lib/db/providers");
    const { cleared } = clearStaleCrashCooldowns();
    if (cleared > 0) {
      console.log(
        `[STARTUP] Cleared ${cleared} stale transient connection cooldown(s) from prior crash (#3625)`
      );
    }
    const optedOut = clearCoolingForOptedOutConnections().cleared;
    if (optedOut > 0) {
      console.log(
        `[STARTUP] Cleared transient cooling on ${optedOut} disableCooling connection(s)`
      );
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not clear stale crash cooldowns (non-fatal):", msg);
  }

  // Restore in-memory model lockouts from the persisted snapshot, then keep it
  // refreshed. Lockout maps are module state — without this, every restart
  // wiped them and the first request after boot re-entered each still-cooling
  // target once (wasted upstream call, escalation reset to failureCount 1).
  // Connection-level cooldowns already survive via DB rate_limited_until
  // (#3625); this is the model-level counterpart. Non-fatal: a failed restore
  // only costs the one re-hit the old behavior already paid.
  try {
    const { restoreModelLockoutsFromDb, startModelLockoutSnapshotInterval } =
      await import("@/sse/services/modelLockoutPersistence");
    const restored = restoreModelLockoutsFromDb();
    if (restored > 0) {
      console.log(`[STARTUP] Restored ${restored} model lockout(s) from persisted state`);
    }
    startModelLockoutSnapshotInterval();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not restore model lockouts (non-fatal):", msg);
  }

  await scanComboModelNameCollisionsAtBoot();
  try {
    const { warnProviderPrefixCollisionsAtBoot } =
      await import("@/lib/providers/providerPrefixCollision");
    await warnProviderPrefixCollisionsAtBoot();
  } catch {
    console.warn("[STARTUP] Could not scan provider-prefix collisions (non-fatal).");
  }
  await warmAdaptiveVirtualLanesIntoRuntime();
  try {
    const { warnResilienceEnvOverridesAtBoot } =
      await import("@/lib/resilience/envOverrideWarning");
    await warnResilienceEnvOverridesAtBoot();
  } catch {
    console.warn("[STARTUP] Could not check resilience env overrides (non-fatal).");
  }

  const [
    { initGracefulShutdown },
    { initApiBridgeServer },
    { startBackgroundRefresh },
    { ensureCloudSyncInitialized },
    { startProviderLimitsSyncScheduler },
    { getSettings },
    { applyRuntimeSettings },
    { startRuntimeConfigHotReload },
    { startSpendBatchWriter },
    { startCleanupScheduler },
    { registerDefaultGuardrails },
    { ensurePersistentManagementPasswordHash },
    { skillExecutor },
    { registerBuiltinSkills },
    { initPreRequestRegistry },
  ] = await Promise.all([
    import("@/lib/gracefulShutdown"),
    import("@/lib/apiBridgeServer"),
    import("@/domain/quotaCache"),
    import("@/lib/initCloudSync"),
    import("@/shared/services/providerLimitsSyncScheduler"),
    import("@/lib/db/settings"),
    import("@/lib/config/runtimeSettings"),
    import("@/lib/config/hotReload"),
    import("@/lib/spend/batchWriter"),
    import("@/lib/db/cleanup"),
    import("@/lib/guardrails"),
    import("@/lib/auth/managementPassword"),
    import("@/lib/skills/executor"),
    import("@/lib/skills/builtins"),
    import("@/lib/middleware/registry"),
  ]);

  // Proxy health scheduler (auto-removes dead proxies on interval)
  await import("@/lib/proxyHealth/scheduler");

  // Free-proxy auto-sync scheduler (re-fetches free-proxy sources on interval, #7079).
  // Optional: skipped in headless mode (src/lib/system/headless.ts).
  if (!skipInHeadless("free-proxy-sync")) {
    await import("@/lib/freeProxyProviders/scheduler");
  }

  initGracefulShutdown();
  initApiBridgeServer();
  startSpendBatchWriter();
  registerDefaultGuardrails();
  registerBuiltinSkills(skillExecutor);
  initPreRequestRegistry();
  console.log("[STARTUP] Spend batch writer started");
  console.log("[STARTUP] Guardrail registry initialized");
  console.log("[STARTUP] Builtin skill handlers registered");
  console.log("[STARTUP] Pre-request middleware registry initialized");
  // Request-path gate (not a background service): with "auto-apply banked resets" off it
  // defers to the per-account autoLimitReset toggle, so behavior is unchanged.
  const { registerClaudeSessionResetPolicy } = await import("@/lib/usage/claudeSessionResetPolicy");
  registerClaudeSessionResetPolicy();
  console.log("[STARTUP] Claude session-reset policy gate registered");
  if (!isBackgroundServicesDisabled()) {
    // Grok Bot remote-cleanup sweeper (spec step 14): drain the persistent
    // retry queue once at boot, then every 60s -- independent of new requests
    // arriving on the affected connection. Non-fatal: a sweeper failure must
    // never block server readiness.
    try {
      const [
        { startGrokBotCleanupSweeper },
        { isConnectionUnavailableToAuxiliaryActivity },
        { getTransport },
        { getProviderConnectionById },
        { getAccessToken, updateProviderCredentials },
      ] = await Promise.all([
        import("@omniroute/open-sse/executors/grok-bot-cleanup-sweeper.ts"),
        import("@/lib/exclusiveLeaseIsolation"),
        import("@omniroute/open-sse/executors/grok-bot.ts"),
        import("@/lib/db/providers"),
        import("@/sse/services/tokenRefresh"),
      ]);
      startGrokBotCleanupSweeper({
        resolveConnection: async (connectionId: string) => {
          // This queue belongs to a previous request, not the current lease
          // owner. Throw to defer: null means a deleted row and drops the item.
          if (await isConnectionUnavailableToAuxiliaryActivity(connectionId)) {
            throw new Error("Grok Bot cleanup deferred for an active exclusive lease");
          }
          const connection = await getProviderConnectionById(connectionId);
          if (!connection || connection.provider !== "grok-bot") return null;
          const token = connection.refreshToken;
          return typeof token === "string" ? { refreshToken: token } : null;
        },
        refresh: (credentials) =>
          getAccessToken("grok-bot", credentials, async (result) => {
            // Persist rotation inside the standard per-connection refresh mutex.
            // A failed write must retain the cleanup item for retry.
            if (!(await updateProviderCredentials(credentials.connectionId, result))) {
              throw new Error("Grok Bot cleanup token persistence failed");
            }
          }),
        transportFor: (accessToken: string) => getTransport(accessToken),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[STARTUP] Grok Bot cleanup sweeper unavailable (non-fatal):", msg);
    }

    startBackgroundRefresh();
    console.log("[STARTUP] Quota cache background refresh started");
    startProviderLimitsSyncScheduler();
    console.log("[STARTUP] Provider limits sync scheduler started");
    const { startQuotaSessionRecovery } = await import("@/lib/quota/quotaSessionRecovery");
    startQuotaSessionRecovery();
    console.log("[STARTUP] Quota session recovery scheduler started (opt-in)");
    const { startQuotaAutoPing } = await import("@/lib/services/quotaAutoPing");
    startQuotaAutoPing();
    console.log("[STARTUP] Quota auto-ping scheduler started (opt-in, no-op until enabled)");
    const { startDailyCheckIn } = await import("@/lib/services/dailyCheckIn");
    startDailyCheckIn();
    const { startBankedResetAutoApply } = await import("@/lib/services/bankedResetAutoApply");
    startBankedResetAutoApply();
    console.log(
      "[STARTUP] Banked-reset auto-apply scheduler started (opt-in, no-op until enabled)"
    );
    const { startCodexWakeups } = await import("@/lib/services/codexWakeups");
    startCodexWakeups();
    console.log("[STARTUP] Codex wakeup scheduler started (no-op until a task is created)");
    const { startCodexResetCreditAutospend } =
      await import("@/lib/services/codexResetCreditAutospend");
    startCodexResetCreditAutospend();
    console.log(
      "[STARTUP] Codex reset-credit auto-spend scheduler started (opt-in, no-op until enabled)"
    );
    // Optional: cloud/model sync is skipped in headless mode (src/lib/system/headless.ts).
    if (!skipInHeadless("cloud-sync")) {
      const cloudSyncInitialized = await ensureCloudSyncInitialized();
      console.log(
        `[STARTUP] Cloud/model sync background bootstrap ${cloudSyncInitialized ? "initialized" : "skipped"}`
      );
    }
    await startBatchProcessor();
  } else if (shouldStartE2EBatchProcessor()) {
    await startBatchProcessor();
  }

  try {
    const [
      { migrateCodexConnectionDefaultsFromLegacySettings },
      { startSessionAccountAffinityCleanup },
      { seedDefaultModelAliases },
    ] = await Promise.all([
      import("@/lib/providers/codexConnectionDefaults"),
      import("@/lib/db/sessionAccountAffinity"),
      import("@/lib/modelAliasSeed"),
    ]);
    let settings = await getSettings();
    const passwordState = await ensurePersistentManagementPasswordHash({
      logger: console,
      settings,
      source: "startup",
    });
    settings = passwordState.settings;
    const runtimeChanges = await applyRuntimeSettings(settings, { force: true, source: "startup" });
    if (runtimeChanges.length > 0) {
      console.log(
        `[STARTUP] Runtime settings hydrated: ${runtimeChanges
          .map((entry) => entry.section)
          .join(", ")}`
      );
    }

    // Restore Global System Prompt into in-memory config (#2468/#2470)
    if (settings.systemPrompt) {
      const { setSystemPromptConfig } =
        await import("@omniroute/open-sse/services/systemPrompt.ts");
      setSystemPromptConfig(settings.systemPrompt);
      console.log("[STARTUP] Global System Prompt restored from settings");
    }

    // Restore the proxy-level Thinking-Budget config (#5312 RC-A). It lives in
    // `settings.thinkingBudget` and is NOT covered by applyRuntimeSettings, so
    // without this the dashboard mode (auto/custom/adaptive) silently reverts to
    // the passthrough default on every restart. Previously this was only wired into
    // the unused `server-init.ts`, so it never ran in production.
    const { hydrateThinkingBudgetConfig } =
      await import("@omniroute/open-sse/services/thinkingBudget.ts");
    if (hydrateThinkingBudgetConfig(settings)) {
      console.log("[STARTUP] Thinking-Budget config restored from settings");
    }

    // Restore the operator's CLI client-version overrides. `settings.cliVersionOverrides`
    // feeds the Claude Code / Codex identity presets through a module-level map on the
    // per-request hot path, and those presets are also consumed by compatibility bridges
    // that never see a settings write — so cold-boot hydration is explicit here rather
    // than relying on applyRuntimeSettings alone (same shape as the two restores above,
    // and for the same #5312 RC-A reason: an in-memory map with no boot read reverts to
    // "no override" on every restart).
    const { hydrateCliVersionOverrides } =
      await import("@omniroute/open-sse/config/cliVersions.ts");
    if (hydrateCliVersionOverrides(settings)) {
      console.log("[STARTUP] CLI client-version overrides restored from settings");
    }

    // Restore the Task-Aware Smart Routing config (#8601). It lives in
    // `settings.taskRouting` (written as a JSON string by PUT /api/settings/task-routing)
    // and is NOT covered by applyRuntimeSettings, so without this the feature silently
    // reverts to disabled + the default model map on every restart. Same shape as the
    // Thinking-Budget restore above; must live here, not in the unused server-init.ts.
    const { hydrateTaskRoutingConfig } =
      await import("@omniroute/open-sse/services/taskAwareRouter.ts");
    if (hydrateTaskRoutingConfig(settings)) {
      console.log("[STARTUP] Task-Aware Routing config restored from settings");
    }

    const seededModelAliases = await seedDefaultModelAliases();
    console.log(
      `[STARTUP] Model alias seed: applied=${seededModelAliases.applied.length}, skipped=${seededModelAliases.skipped.length}, removed=${seededModelAliases.removed.length}, failed=${seededModelAliases.failed.length}`
    );
    startSessionAccountAffinityCleanup();

    const migration = await migrateCodexConnectionDefaultsFromLegacySettings();
    if (migration.migrated) {
      console.log(
        `[STARTUP] Migrated Codex connection defaults for ${migration.updatedConnectionIds.length} connection(s)`
      );
      if (settings.cloudEnabled === true) {
        const [{ syncToCloud }, { getConsistentMachineId }] = await Promise.all([
          import("@/lib/cloudSync"),
          import("@/shared/utils/machineId"),
        ]);
        const machineId = await getConsistentMachineId();
        await syncToCloud(machineId);
        console.log("[STARTUP] Synced migrated Codex connection defaults to cloud");
      }
    }

    startRuntimeConfigHotReload();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not restore runtime settings:", msg);
  }

  // open-sse handlers renew OAuth tokens through a registered refresher (the Grok media
  // routes load no other src/sse module), so it must be in place before the first request.
  await import("@/sse/services/tokenRefresh");
  // open-sse makes SSRF-guarded calls (QwenWork) through the registered safe outbound fetch.
  await import("@/shared/network/safeOutboundFetch");
  // chatCore resolves DotHoosh model formats and limits through a registered lookup.
  await import("@/lib/providerModels/dothoosh");

  // Proactively start the credential-health sweep at boot so stale web-session
  // connections (cookies that expired overnight) get re-probed and recovered on
  // startup — instead of staying red until the first real request lazily imports
  // the on-demand credentialGate. Idempotent; self-disables via
  // OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK and its cadence is tunable via
  // CREDENTIAL_HEALTH_CHECK_INTERVAL. NOTE: this MUST live here (the real Next.js
  // instrumentation startup), NOT in the unused src/server-init.ts.
  try {
    const { initCredentialHealthCheck } = await import("@/lib/credentialHealth/scheduler");
    const started = initCredentialHealthCheck();
    console.log(
      started
        ? "[STARTUP] Credential health scheduler started"
        : "[STARTUP] Credential health scheduler disabled"
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[STARTUP] Could not start credential health scheduler:", msg);
  }

  let scheduleBootLogCleanup: (() => void) | null = null;
  try {
    const compliance = await import("@/lib/compliance/index");
    compliance.initAuditLog();
    scheduleBootLogCleanup = compliance.scheduleBootLogCleanup;
    console.log("[COMPLIANCE] Audit log table initialized");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[COMPLIANCE] Could not initialize audit log:", msg);
  }

  if (!isBackgroundServicesDisabled()) {
    // Storage-configured scheduled VACUUM (#4437): registers the timer from
    // Settings > System & Storage and persists lastVacuumAt for the UI.
    try {
      const { initVacuumScheduler } = await import("@/lib/db/vacuumScheduler");
      initVacuumScheduler();
      console.log("[STARTUP] Scheduled VACUUM initialized (#4437)");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[STARTUP] Could not initialize vacuum scheduler (non-fatal):", msg);
    }

    // Retention cleanup scheduler (#4691/#6988, #9624): runs the general retention
    // cleanup once after startup and then every 6 hours. Previously this was only
    // wired into the unused src/server-init.ts, so telemetry tables grew unboundedly
    // even with retention.autoCleanupEnabled=true. Idempotent (guarded internally).
    try {
      startCleanupScheduler();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[STARTUP] Could not start cleanup scheduler (non-fatal):", msg);
    }
  } else {
    console.log("[STARTUP] Background schedulers disabled (vacuum, cleanup)");
  }

  if (!isBackgroundServicesDisabled()) {
    // Warm the catalog base shared by API keys and the OpenRouter disk cache.
    // Fire-and-forget, non-fatal.
    void warmModelCatalogCache();

    // All services are independent — run in parallel for faster cold start.
    await Promise.allSettled([
      import("@omniroute/open-sse/services/autoRefreshDaemon")
        .then((m) => m.autoRefreshDaemon.start())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Auto-refresh daemon failed to start (non-fatal):", msg);
        }),

      // Proactive connection-cooldown recovery (#8): re-validate connections whose
      // transient `rate_limited_until` window has elapsed OUTSIDE the request hot path,
      // so the first request after a cooldown does not pay the probe latency.
      import("@/lib/quota/connectionRecovery")
        .then((m) => m.initConnectionRecoveryScheduler())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] Connection recovery scheduler failed to start (non-fatal):", msg);
        }),

      // Context-window self-correction (5004): periodically reconcile provider-declared
      // windows (from /models discovery) into auto:discovery overrides. Never fatal.
      import("@/lib/contextWindowResolver")
        .then((m) => m.startContextWindowReconcile())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] context-window reconcile failed to start (non-fatal):", msg);
        }),

      // TV6 typed memory decay: optional periodic sweep of decayed episodic memories.
      // Doubly opt-in (no-op unless MEMORY_TYPED_DECAY_ENABLED=true AND
      // MEMORY_TYPED_DECAY_SWEEP_INTERVAL>0). Never deletes by default. Never fatal.
      import("@/lib/memory/typedDecay")
        .then((m) => m.startMemoryDecaySweep())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] memory decay sweep failed to start (non-fatal):", msg);
        }),

      // MemoryBackend provider pattern (PR #8752): initialize configured memory
      // backends from settings (sqlite, obsidian, notion, custom HTTP, etc.).
      // Reads the DB settings synchronously (non-blocking, never fatal). Must
      // run after the DB is ready AND after getSettings/applyRuntimeSettings so
      // memory backend config is hydrated.
      import("@/lib/memory/index")
        .then((m) => m.initMemoryBackends())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] memory backend initialization failed (non-fatal):", msg);
        }),

      // Backup schedule (#8513): execute `backup-schedule.json` cron server-side.
      // Reads the schedule written by `omniroute backup auto enable` and fires
      // `runBackupCommand` when the cron expression matches. Self-gated: no-op
      // when no schedule file exists or the schedule is disabled. Never fatal.
      import("@/lib/jobs/backupScheduleJob")
        .then((m) => m.startBackupScheduleJob())
        .catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("[STARTUP] backup schedule job failed to start (non-fatal):", msg);
        }),

      // Optional subsystems (dashboard, catalog enrichment, embedded
      // services…): skipped entirely in headless mode — see OPTIONAL_BOOT_SUBSYSTEMS.
      startOptionalBootSubsystems(),
    ]);
  }

  // Loading the dispatcher registers the open-sse refresh-failure alert (no open-sse -> src import).
  await import("@/lib/webhookDispatcher").catch(() =>
    console.warn("[STARTUP] Webhook dispatcher failed to load")
  );
  await import("@/lib/webhooks/webhookQueue")
    .then(({ startWebhookDeliveryWorker }) => startWebhookDeliveryWorker())
    .catch(() => console.warn("[STARTUP] Webhook delivery worker failed to start"));

  markServerReady();

  // The retention pass can spend minutes clearing a large expired
  // usage_history backlog, and it yields one UTC day at a time. Schedule it
  // only after all startup awaits and readiness, so its timer cannot fire
  // before startup completes (#23792); registerNodejs() never awaits the pass,
  // and the scheduled cleanup waits for it to finish instead of overlapping.
  if (scheduleBootLogCleanup) {
    try {
      scheduleBootLogCleanup();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[COMPLIANCE] Could not schedule expired log cleanup:", msg);
    }
  }
}
