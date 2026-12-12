import { markLocalProcessPressureResponse } from "./localPressureResponse.ts";
import { checkHeapPressureGuard, HEAP_PRESSURE_THRESHOLD_MB } from "./heapPressure.ts";
import { buildErrorBody } from "./error.ts";
import { BACKGROUND_SHED_REASON, type RequestPriorityClass } from "./requestPriority.ts";
import {
  createResourcePressureTracker,
  getResourcePressureMemoryRatios,
  readResourcePressureThresholdsFromEnv,
  resolveResourcePressureThresholds,
  type PressureReason,
  type PressureSeverity,
  type ResourcePressureState,
  type ResourcePressureThresholds,
  type ResourceSignals,
} from "./resourcePressurePolicy.ts";
import {
  sampleResourceSignals,
  type SampleResourceSignalsDeps,
} from "./resourcePressureSampler.ts";

const MB = 1024 * 1024;
const RETRY_AFTER_SECONDS = "5";
const PRESSURE_MESSAGE = "Service temporarily unavailable due to resource pressure. Retry shortly.";

/**
 * Absolute RSS fuse for native/external memory that is invisible to V8 heapUsed.
 * OMNIROUTE_MEMORY_MB is the configured V8 heap budget; use 2x that value with
 * a 3 GiB floor unless OMNIROUTE_RSS_PRESSURE_MB explicitly overrides it.
 */
export function computeRssPressureThresholdMb(
  memoryBudgetRaw: string | number | undefined = process.env.OMNIROUTE_MEMORY_MB,
  overrideRaw: string | number | undefined = process.env.OMNIROUTE_RSS_PRESSURE_MB
): number | null {
  const explicit = Number(overrideRaw);
  if (Number.isFinite(explicit) && explicit > 0) return Math.floor(explicit);
  const memoryBudget = Number(memoryBudgetRaw);
  if (!Number.isFinite(memoryBudget) || memoryBudget <= 0) return null;
  return Math.max(3_072, Math.floor(memoryBudget * 2));
}

export const RSS_PRESSURE_THRESHOLD_MB = computeRssPressureThresholdMb();

export type ResourcePressureGuardResult = {
  success: false;
  status: 503;
  error: string;
  response: Response;
};

export type ResourcePressureObservation = {
  signals: ResourceSignals | null;
  state: ResourcePressureState;
};

export type ResourcePressureRuntimeOptions = {
  thresholds?: Partial<ResourcePressureThresholds>;
  heapThresholdMb?: number | null;
  rssThresholdMb?: number | null;
  immediateHeapUsedMb?: () => number;
  immediateRssUsedMb?: () => number;
  sample?: () => Promise<ResourceSignals>;
  nowMs?: () => number;
  schedule?: (refresh: () => void) => void;
  staleAfterMs?: number;
  maxStaleMs?: number;
  retryAfterMs?: number;
  samplerDeps?: SampleResourceSignalsDeps;
  selfRestart?: {
    enabled?: boolean;
    afterMs?: number;
    exitCode?: number;
    exitFn?: (code: number) => void;
  };
};

type ResolvedSelfRestart = {
  enabled: boolean;
  afterMs: number;
  exitCode: number;
  exitFn: (code: number) => void;
};

const SELF_RESTART_DEFAULT_AFTER_MS = 120_000;

function envFlagEnabled(raw: string | undefined): boolean {
  return raw != null && /^(1|true|yes|on)$/i.test(raw.trim());
}

function resolveSelfRestartOptions(
  option: ResourcePressureRuntimeOptions["selfRestart"]
): ResolvedSelfRestart {
  const enabled = option?.enabled ?? envFlagEnabled(process.env.OMNIROUTE_PRESSURE_SELF_RESTART);
  const rawAfter = process.env.OMNIROUTE_PRESSURE_SELF_RESTART_AFTER_MS;
  const envAfter =
    rawAfter != null && rawAfter.trim().length > 0 && Number.isFinite(Number(rawAfter))
      ? Number(rawAfter)
      : undefined;
  const afterMs = requireDuration(
    "selfRestart.afterMs",
    option?.afterMs ?? envAfter ?? SELF_RESTART_DEFAULT_AFTER_MS
  );
  const exitCode = option?.exitCode ?? 1;
  if (!Number.isInteger(exitCode) || exitCode < 1 || exitCode > 255) {
    throw new RangeError("selfRestart.exitCode must be an integer between 1 and 255");
  }
  return {
    enabled,
    afterMs,
    exitCode,
    exitFn: option?.exitFn ?? ((code) => process.exit(code)),
  };
}

/**
 * One structured line when the tracker first enters critical. The 2026-09-07
 * P0 (cgroup working set pinned at the 5 GiB cap for 36 minutes, then a full
 * HTTP stall) reached us with zero diagnostic context beyond the shed reason,
 * so the first transition now dumps the numbers an operator needs to tell a
 * real leak from a mistuned guard.
 */
function logCriticalTransitionDiagnostics(
  reason: PressureReason,
  signals: ResourceSignals | null
): void {
  const usage = process.memoryUsage();
  const cgroup = signals?.cgroup;
  console.warn(
    `[resourcePressure] entered critical (reason=${reason}) ` +
      formatPressureDetail({
        heapUsedMb: Math.round(usage.heapUsed / MB),
        heapTotalMb: Math.round(usage.heapTotal / MB),
        rssMb: Math.round(usage.rss / MB),
        externalMb: Math.round(usage.external / MB),
        arrayBuffersMb: Math.round(usage.arrayBuffers / MB),
        cgroupCurrentMb: cgroup?.currentBytes != null ? Math.round(cgroup.currentBytes / MB) : null,
        cgroupFileMb: cgroup?.fileBytes != null ? Math.round(cgroup.fileBytes / MB) : null,
        cgroupMaxMb: cgroup?.maxBytes != null ? Math.round(cgroup.maxBytes / MB) : null,
        psiSomeAvg10: signals?.psi?.someAvg10 ?? null,
        psiFullAvg10: signals?.psi?.fullAvg10 ?? null,
      })
  );
}

export type ResourcePressureRuntime = {
  check: (priority?: RequestPriorityClass) => ResourcePressureGuardResult | null;
  getObservation: () => ResourcePressureObservation;
  getSignalsSnapshot: () => ResourcePressureSignalsSnapshot;
  whenRefreshSettled: () => Promise<void>;
  dispose: () => void;
};

export type ResourcePressureSignalsSnapshot = ReturnType<typeof snapshotResourcePressure>;

function snapshotResourcePressure(
  state: ResourcePressureState,
  signals: ResourceSignals | null,
  thresholds: ResourcePressureThresholds,
  immediateHeapThresholdMb: number | null,
  immediateRssThresholdMb: number | null
) {
  const psi = signals?.psi;
  return {
    severity: state.severity,
    reason: state.reason,
    sampledAtMs: signals?.observedAtMs ?? null,
    memoryRatios: getResourcePressureMemoryRatios(signals),
    psiSomeAvg10: psi?.someAvg10 ?? null,
    psiFullAvg10: psi?.fullAvg10 ?? null,
    psiSource: psi?.psiSource ?? null,
    elevatedStreak: state.elevatedStreak,
    recoveryStreak: state.recoveryStreak,
    thresholds: {
      highRatio: thresholds.highRatio,
      criticalRatio: thresholds.criticalRatio,
      recoveryRatio: thresholds.recoveryRatio,
      highPsiAvg10: thresholds.highPsiAvg10,
      criticalPsiAvg10: thresholds.criticalPsiAvg10,
      recoveryPsiAvg10: thresholds.recoveryPsiAvg10,
      sustainedSamplesHigh: thresholds.sustainedSamplesHigh,
      sustainedSamplesCritical: thresholds.sustainedSamplesCritical,
      sustainedSamplesRecovery: thresholds.sustainedSamplesRecovery,
      heapAbsoluteThresholdMb: thresholds.heapAbsoluteThresholdMb,
      immediateHeapThresholdMb,
      immediateRssThresholdMb,
    },
  };
}

function emptyState(): ResourcePressureState {
  return {
    severity: "normal",
    reason: "none",
    elevatedStreak: 0,
    recoveryStreak: 0,
    lastTransitionAtMs: 0,
    observedAtMs: 0,
  };
}

function requireDuration(name: string, value: number): number {
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0 || value > 3_600_000) {
    throw new RangeError(`${name} must be an integer between 0 and 3600000`);
  }
  return value;
}

/**
 * Human-readable key=value detail appended to the rejection log line. Every
 * rejection (immediate heap trip AND cached-critical-state reuse) goes
 * through here, so this is the one place that needs the actual numbers —
 * the bare reason code alone ("psi_some") gives an operator nothing to act
 * on when deciding whether the guard is mistuned vs. genuinely saturated.
 */
function formatPressureDetail(detail: Record<string, number | string | null | undefined>): string {
  return Object.entries(detail)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}=${value ?? "null"}`)
    .join(" ");
}

/** Builds the guard's detail object for the cached pressure state
 * reuse path in check() -- pulled out of check() itself so that function's
 * own cyclomatic complexity stays under the ratchet, not because this needs
 * to be reused anywhere else. */
function describeCachedPressure(params: {
  signals: ResourceSignals | null;
  recoveryStreak: number;
  cacheAgeMs: number;
}): Record<string, number | string | null> {
  const cgroup = params.signals?.cgroup;
  return {
    psiSomeAvg10: params.signals?.psi?.someAvg10 ?? null,
    psiFullAvg10: params.signals?.psi?.fullAvg10 ?? null,
    cgroupCurrentMb: cgroup?.currentBytes ? Math.round(cgroup.currentBytes / MB) : null,
    cgroupMaxMb: cgroup?.maxBytes ? Math.round(cgroup.maxBytes / MB) : null,
    recoveryStreak: params.recoveryStreak,
    sampleAgeMs: params.cacheAgeMs,
  };
}

/**
 * Logs local pressure and returns a branded 503 guard result with a retry hint
 * for the supplied pressure reason and optional diagnostic details.
 */
function buildPressureGuard(
  reason: PressureReason,
  detail: Record<string, number | string | null | undefined>,
  priority: RequestPriorityClass,
  severity: PressureSeverity = "critical"
): ResourcePressureGuardResult {
  const detailText = formatPressureDetail(detail);
  console.warn(
    `[resourcePressure] ${severity} pressure guard tripped (reason=${reason}${detailText ? " " + detailText : ""}); returning 503`
  );
  return {
    success: false,
    status: 503,
    error: PRESSURE_MESSAGE,
    response: markLocalProcessPressureResponse(
      new Response(
        JSON.stringify(
          buildErrorBody(503, PRESSURE_MESSAGE, undefined, {
            type: "server_error",
            code: "resource_pressure",
            reason: priority === "background" ? BACKGROUND_SHED_REASON : undefined,
          })
        ),
        {
          status: 503,
          headers: { "Content-Type": "application/json", "Retry-After": RETRY_AFTER_SECONDS },
        }
      )
    ),
  };
}

function immediateHeapGuard(
  heapUsedMb: number,
  thresholdMb: number | null,
  priority: RequestPriorityClass
): ResourcePressureGuardResult | null {
  if (thresholdMb == null) return null;
  const guard = checkHeapPressureGuard(heapUsedMb, thresholdMb);
  if (!guard) return null;
  return buildPressureGuard(
    "v8_heap_absolute",
    { heapUsedMb: Math.round(heapUsedMb), thresholdMb: Math.round(thresholdMb) },
    priority
  );
}

function immediateRssGuard(
  rssUsedMb: number,
  thresholdMb: number | null,
  priority: RequestPriorityClass
): ResourcePressureGuardResult | null {
  if (thresholdMb == null || rssUsedMb <= thresholdMb) return null;
  return buildPressureGuard(
    "rss_absolute",
    { rssMb: Math.round(rssUsedMb), thresholdMb: Math.round(thresholdMb) },
    priority
  );
}

export function shouldShedForResourcePressure(
  severity: PressureSeverity,
  priority: RequestPriorityClass
): boolean {
  return severity === "critical" || (severity === "high" && priority === "background");
}

function createRuntimeTracker(thresholds?: Partial<ResourcePressureThresholds>) {
  const overrides = {
    ...thresholds,
    heapAbsoluteThresholdMb: thresholds?.heapAbsoluteThresholdMb ?? null,
  };
  try {
    const resolved = resolveResourcePressureThresholds({
      ...readResourcePressureThresholdsFromEnv(process.env),
      ...overrides,
    });
    return { tracker: createResourcePressureTracker(resolved), thresholds: resolved };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    const resolved = resolveResourcePressureThresholds(overrides);
    const tracker = createResourcePressureTracker(resolved);
    // The threshold validators report names and constraints without including raw values.
    console.warn(
      `[resourcePressure] Ignoring invalid resource pressure environment thresholds and using defaults: ${error.message}`
    );
    return { tracker, thresholds: resolved };
  }
}

export function createResourcePressureRuntime(
  options: ResourcePressureRuntimeOptions = {}
): ResourcePressureRuntime {
  const heapThresholdMb =
    options.heapThresholdMb === undefined ? HEAP_PRESSURE_THRESHOLD_MB : options.heapThresholdMb;
  if (heapThresholdMb !== null && (!Number.isFinite(heapThresholdMb) || heapThresholdMb <= 0)) {
    throw new RangeError("heapThresholdMb must be positive and finite or null");
  }
  const rssThresholdMb =
    options.rssThresholdMb === undefined ? RSS_PRESSURE_THRESHOLD_MB : options.rssThresholdMb;
  if (rssThresholdMb !== null && (!Number.isFinite(rssThresholdMb) || rssThresholdMb <= 0)) {
    throw new RangeError("rssThresholdMb must be positive and finite or null");
  }
  const { tracker, thresholds } = createRuntimeTracker(options.thresholds);
  const staleAfterMs = requireDuration("staleAfterMs", options.staleAfterMs ?? 1_000);
  const maxStaleMs = requireDuration("maxStaleMs", options.maxStaleMs ?? 30_000);
  const retryAfterMs = requireDuration("retryAfterMs", options.retryAfterMs ?? 1_000);
  if (maxStaleMs < staleAfterMs) {
    throw new RangeError("maxStaleMs must be greater than or equal to staleAfterMs");
  }

  const nowMs = options.nowMs ?? Date.now;
  const immediateHeapUsedMb =
    options.immediateHeapUsedMb ?? (() => process.memoryUsage().heapUsed / MB);
  const immediateRssUsedMb = options.immediateRssUsedMb ?? (() => process.memoryUsage().rss / MB);
  const sample = options.sample ?? (() => sampleResourceSignals(options.samplerDeps));
  const schedule =
    options.schedule ??
    ((refresh) => {
      const handle = setImmediate(refresh);
      handle.unref();
    });
  const selfRestart = resolveSelfRestartOptions(options.selfRestart);

  let lastSignals: ResourceSignals | null = null;
  let state = emptyState();
  let lastRefreshAtMs = Number.NEGATIVE_INFINITY;
  let nextRefreshAtMs = Number.NEGATIVE_INFINITY;
  let scheduled = false;
  let inFlight: Promise<void> | null = null;
  let disposed = false;
  let criticalSinceMs: number | null = null;
  let selfRestartFired = false;

  // check() trips the absolute heap/RSS fuses and marks the runtime critical,
  // but the sampled tracker does not classify those fuses (RSS never; the heap
  // fuse only when explicitly configured). Without this hold, every background
  // refresh replaced the fuse's critical state with the tracker's verdict and
  // reset criticalSinceMs, so a process pinned above OMNIROUTE_RSS_PRESSURE_MB
  // returned 503 for hours and the self-restart circuit never fired. Keep the
  // fuse's critical state while the sampled value is still over its threshold.
  const holdImmediateFuse = (
    observed: ResourcePressureState,
    signals: ResourceSignals,
    atMs: number
  ): ResourcePressureState => {
    if (observed.severity === "critical") return observed;
    let reason: PressureReason | null = null;
    if (heapThresholdMb != null && signals.v8.heapUsedBytes / MB > heapThresholdMb) {
      reason = "v8_heap_absolute";
    } else if (rssThresholdMb != null && signals.process.rssBytes / MB > rssThresholdMb) {
      reason = "rss_absolute";
    }
    if (reason === null) return observed;
    const keepSince =
      state.severity === "critical" && state.reason === reason ? state.lastTransitionAtMs : atMs;
    return {
      ...observed,
      severity: "critical",
      reason,
      lastTransitionAtMs: keepSince,
      observedAtMs: atMs,
    };
  };

  const observeSelfRestart = (settledAtMs: number): void => {
    if (state.severity !== "critical") {
      criticalSinceMs = null;
      return;
    }
    if (criticalSinceMs === null) {
      criticalSinceMs = settledAtMs;
      logCriticalTransitionDiagnostics(state.reason, lastSignals);
      return;
    }
    if (
      !selfRestart.enabled ||
      selfRestartFired ||
      settledAtMs - criticalSinceMs < selfRestart.afterMs
    ) {
      return;
    }
    // Sustained critical means the process can no longer serve reliably (the
    // 2026-09-07 outage: 36 minutes of global 503s, then a fully stalled event
    // loop until an operator restarted the container by hand). Exiting lets the
    // supervisor (systemd Restart=always) bring back a clean process in seconds
    // instead of leaving every caller wedged until human intervention.
    console.error(
      `[resourcePressure] critical pressure sustained for ${settledAtMs - criticalSinceMs}ms ` +
        `(>= ${selfRestart.afterMs}ms); exiting with code ${selfRestart.exitCode} so the supervisor restarts a clean process`
    );
    try {
      selfRestart.exitFn(selfRestart.exitCode);
      // Only reached when a custom exitFn returns (tests); process.exit never does.
      selfRestartFired = true;
    } catch (error: unknown) {
      // A throwing exitFn must not brick the circuit: reset so the next sustained
      // critical window retries, and log loudly since the pre-exit line above
      // already claimed the process was leaving.
      criticalSinceMs = null;
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[resourcePressure] self-restart exit failed, circuit re-armed: ${message}`);
    }
  };

  const refresh = (): void => {
    if (disposed || inFlight) return;
    scheduled = false;
    inFlight = Promise.resolve()
      .then(sample)
      .then((signals) => {
        if (disposed) return;
        const settledAtMs = nowMs();
        lastSignals = signals;
        state = holdImmediateFuse(tracker.observe(signals), signals, settledAtMs);
        observeSelfRestart(settledAtMs);
        if (state.severity !== "normal") {
          ensureDriver();
        } else {
          maybeStopDriver();
        }
        lastRefreshAtMs = settledAtMs;
        nextRefreshAtMs = settledAtMs + staleAfterMs;
      })
      .catch(() => {
        if (!disposed) nextRefreshAtMs = nowMs() + retryAfterMs;
      })
      .finally(() => {
        inFlight = null;
      });
  };

  const scheduleRefresh = (): void => {
    if (disposed || scheduled || inFlight) return;
    scheduled = true;
    schedule(refresh);
  };

  // Both the self-restart circuit and recovery detection must not depend on
  // incoming requests to advance: during an outage clients back off and check()
  // may not be called for long stretches. An unref'd background driver re-arms
  // refresh whenever self-restart is enabled or the runtime is under non-normal
  // pressure, allowing the system to self-heal and observe recovery without
  // requiring incoming traffic.
  let backgroundDriver: NodeJS.Timeout | null = null;
  const driverIntervalMs = Math.max(1_000, Math.min(staleAfterMs, 10_000));

  const ensureDriver = (): void => {
    if (disposed || backgroundDriver) return;
    backgroundDriver = setInterval(() => {
      if (disposed) return;
      nextRefreshAtMs = Math.min(nextRefreshAtMs, nowMs());
      scheduleRefresh();
    }, driverIntervalMs);
    backgroundDriver.unref?.();
  };

  const maybeStopDriver = (): void => {
    if (!selfRestart.enabled && state.severity === "normal" && backgroundDriver) {
      clearInterval(backgroundDriver);
      backgroundDriver = null;
    }
  };

  if (selfRestart.enabled) {
    ensureDriver();
  }

  return {
    check(priority = "interactive") {
      let heapUsedMb = 0;
      try {
        heapUsedMb = immediateHeapUsedMb();
      } catch {
        heapUsedMb = 0;
      }
      const immediateHeap = immediateHeapGuard(heapUsedMb, heapThresholdMb, priority);
      let rssUsedMb = 0;
      try {
        rssUsedMb = immediateRssUsedMb();
      } catch {
        rssUsedMb = 0;
      }
      const immediateRss = immediateRssGuard(rssUsedMb, rssThresholdMb, priority);
      const immediate = immediateHeap ?? immediateRss;
      const immediateReason: PressureReason = immediateHeap ? "v8_heap_absolute" : "rss_absolute";
      const now = nowMs();
      if (now >= nextRefreshAtMs) scheduleRefresh();
      if (immediate) {
        state = {
          severity: "critical",
          reason: immediateReason,
          elevatedStreak: 0,
          recoveryStreak: 0,
          lastTransitionAtMs: now,
          observedAtMs: now,
        };
        ensureDriver();
        return immediate;
      }
      const cacheAge = lastSignals ? Math.max(0, now - lastRefreshAtMs) : Number.POSITIVE_INFINITY;
      if (cacheAge > maxStaleMs || !shouldShedForResourcePressure(state.severity, priority)) {
        return null;
      }
      return buildPressureGuard(
        state.reason,
        describeCachedPressure({
          signals: lastSignals,
          recoveryStreak: state.recoveryStreak,
          cacheAgeMs: cacheAge,
        }),
        priority,
        state.severity
      );
    },
    getObservation: () => ({ signals: lastSignals, state }),
    getSignalsSnapshot: () =>
      snapshotResourcePressure(state, lastSignals, thresholds, heapThresholdMb, rssThresholdMb),
    whenRefreshSettled: async () => {
      if (scheduled) await new Promise<void>((resolve) => setImmediate(resolve));
      if (inFlight) await inFlight;
    },
    dispose() {
      disposed = true;
      scheduled = false;
      if (backgroundDriver) {
        clearInterval(backgroundDriver);
        backgroundDriver = null;
      }
    },
  };
}

// Turbopack compiles this module once per entry graph: `open-sse/` imports it
// by relative specifier while `src/` imports it via the `@omniroute/open-sse`
// alias, so the packaged build ships two live copies (module ids 7186 and
// 51118 in the 2026-10-09 `.build/next` evidence, issue #13621) with disjoint
// import graphs. A bare module-level singleton would split per copy and a
// reload through one copy would leave the other serving a stale runtime;
// keying the singleton on globalThis via Symbol.for keeps exactly one live
// runtime process-wide. Same idiom as proxyRefusalMemory.ts (duplicate-copy
// alarm) and providerRequestLogging.ts (shared capture state).
const RESOURCE_PRESSURE_RUNTIME_KEY = Symbol.for("omniroute.resourcePressure.runtime");
const BACKGROUND_SHED_COUNT_KEY = Symbol.for("omniroute.resourcePressure.backgroundShedCount");
// Symbol-keyed globalThis indexing needs the cast — the globalThis type has no
// symbol index signature (mirror of proxyRefusalMemory.ts's holder cast).
const runtimesHolder = globalThis as unknown as {
  [RESOURCE_PRESSURE_RUNTIME_KEY]?: ResourcePressureRuntime;
  [BACKGROUND_SHED_COUNT_KEY]?: number;
};

function bindDefaultRuntime(): ResourcePressureRuntime {
  const existing = runtimesHolder[RESOURCE_PRESSURE_RUNTIME_KEY];
  if (existing) return existing;
  const created = createResourcePressureRuntime();
  runtimesHolder[RESOURCE_PRESSURE_RUNTIME_KEY] = created;
  return created;
}

let defaultRuntime = bindDefaultRuntime();

// Readers go through the holder, not the captured var, so every compiled copy
// serves the runtime the latest copy (re)loaded; the ?? only guards
// out-of-order evaluation — in practice the holder is set by the same
// statement that sets defaultRuntime.
function activeRuntime(): ResourcePressureRuntime {
  return runtimesHolder[RESOURCE_PRESSURE_RUNTIME_KEY] ?? defaultRuntime;
}

export function checkResourcePressureGuard(
  priority?: RequestPriorityClass
): ResourcePressureGuardResult | null {
  return activeRuntime().check(priority);
}

export function getBackgroundPressureShedCount(): number {
  return runtimesHolder[BACKGROUND_SHED_COUNT_KEY] ?? 0;
}

// Count actual rejections at the admission gates, excluding readiness and queue-sizing probes.
export function recordBackgroundPressureShed(): void {
  runtimesHolder[BACKGROUND_SHED_COUNT_KEY] = getBackgroundPressureShedCount() + 1;
}

export function getResourcePressureObservation(): ResourcePressureObservation {
  return activeRuntime().getObservation();
}

/** Reads the guard state and its last completed sample without scheduling a refresh. */
export function getResourcePressureSignalsSnapshot(): ResourcePressureSignalsSnapshot {
  return activeRuntime().getSignalsSnapshot();
}

/**
 * Replaces and disposes the process singleton when configuration is reloaded.
 * Cross-copy semantics (last reloader wins): the runtime currently in the
 * holder is the one being superseded, so it is disposed regardless of which
 * copy created it — disposing only this copy's own `defaultRuntime` would leak
 * the holder's background driver whenever a different copy reloaded last (the
 * non-owning copy's stale runtime was already disposed by whoever replaced
 * it). The new runtime is installed in both the holder and this copy's module
 * var; every other copy adopts it via the holder on its next read, and
 * references captured before the reload are superseded.
 */
export function reloadResourcePressureRuntime(
  options: ResourcePressureRuntimeOptions = {}
): ResourcePressureRuntime {
  const superseded = runtimesHolder[RESOURCE_PRESSURE_RUNTIME_KEY] ?? defaultRuntime;
  defaultRuntime = createResourcePressureRuntime(options);
  runtimesHolder[RESOURCE_PRESSURE_RUNTIME_KEY] = defaultRuntime;
  superseded.dispose();
  return defaultRuntime;
}

export type {
  PressureReason,
  PressureSeverity,
  ResourceMetricBytes,
  ResourcePressureState,
  ResourcePressureThresholds,
  ResourcePressureTracker,
  ResourceSignals,
} from "./resourcePressurePolicy.ts";
export {
  classifyAdaptiveResourcePressure as classifyResourcePressure,
  createResourcePressureTracker,
  resolveResourcePressureThresholds,
} from "./resourcePressurePolicy.ts";
export {
  sampleResourceSignals,
  sanitizeMemoryBytes,
  type ResourcePressureFs,
  type SampleResourceSignalsDeps,
} from "./resourcePressureSampler.ts";
