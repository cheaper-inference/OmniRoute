/**
 * Non-gating readiness checks (aegis-10). Three signals that used to be a log line only:
 *
 *  - hot_reload: the last runtime-config reload failed (a bad setting is not being applied);
 *  - guardrails_fail_open: a guardrail threw and the request went through unchecked, within
 *    the last 5 minutes (names only: the error text can hold request data and stays in the log);
 *  - injection_guard: the guard's mode or block threshold is set to a value nothing recognises
 *    (a typo is the usual cause). With such a mode the guard neither blocks nor logs; with such a
 *    threshold it uses the default.
 *
 * They are reported, never gating: `/healthz` and `/readyz` keep their lifecycle answer, because
 * failing a probe for one typo would drop every replica at once. The report is exposed to
 * management callers on GET /api/monitoring/health under `readiness`. In memory, per process.
 */
import { resolveInjectionMode } from "@/lib/guardrails/injectionMode";
import injectionGuardFlag from "@/shared/constants/featureFlags/INJECTION_GUARD_MODE";
import { resolveBlockThreshold } from "@/shared/utils/injectionSeverity";

const FAIL_OPEN_WINDOW_MS = 5 * 60 * 1000;
const MAX_NAMES = 8;
// The dashboard choices plus "log", which only the environment can set.
const VALID_MODES = new Set<string>([...injectionGuardFlag.enumValues, "log"]);
const VALID_THRESHOLDS = new Set(["low", "medium", "high"]);

let hotReloadFailed = false;
const failOpenAt = new Map<string, number>();

export function noteHotReload(ok: boolean): void {
  hotReloadFailed = !ok;
}

export function noteGuardrailFailOpen(name: string, now = Date.now()): void {
  if (failOpenAt.size >= MAX_NAMES && !failOpenAt.has(name)) {
    const oldest = [...failOpenAt.entries()].sort((a, b) => a[1] - b[1])[0];
    failOpenAt.delete(oldest[0]);
  }
  failOpenAt.set(name, now);
}

export function resetReadinessChecksForTests(): void {
  hotReloadFailed = false;
  failOpenAt.clear();
}

function injectionGuardCheck(): string {
  // The guard compares the mode as it is written, so "Block" is not "block".
  const mode: string = resolveInjectionMode();
  if (!VALID_MODES.has(mode))
    return `unreachable: mode "${mode.slice(0, 40)}" is not ${[...VALID_MODES].join(", ")}; the guard neither blocks nor logs`;
  const threshold = (
    process.env.INPUT_SANITIZER_BLOCK_THRESHOLD ||
    process.env.INJECTION_GUARD_BLOCK_THRESHOLD ||
    ""
  )
    .trim()
    .toLowerCase();
  if (threshold && !VALID_THRESHOLDS.has(threshold))
    return `unreachable: threshold "${threshold.slice(0, 40)}" is not low, medium or high; the guard uses ${resolveBlockThreshold(null)}`;
  return "ok";
}

export type ReadinessReport = {
  checks: { hot_reload: string; guardrails_fail_open: string; injection_guard: string };
  degraded_checks: string[];
};

export function getReadinessChecks(now = Date.now()): ReadinessReport {
  const recent = [...failOpenAt.entries()]
    .filter(([, at]) => now - at < FAIL_OPEN_WINDOW_MS)
    .map(([name]) => name);
  const checks = {
    hot_reload: hotReloadFailed ? "degraded: the last runtime-config reload failed" : "ok",
    guardrails_fail_open: recent.length ? `degraded: ${recent.join(", ")}` : "ok",
    injection_guard: injectionGuardCheck(),
  };
  const degraded_checks = Object.entries(checks)
    .filter(([, value]) => value !== "ok")
    .map(([name]) => name);
  return { checks, degraded_checks };
}
