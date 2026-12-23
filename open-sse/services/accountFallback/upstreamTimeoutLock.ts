/**
 * #23895: a self-inflicted header timeout is recorded as an exact-model lockout so a
 * priority combo can move past the dead member. The generic connection transient (3s
 * for API-key connections) is much shorter than the deadline that just elapsed, and
 * its failure window (30s) forgets spaced requests; derive the timeout lock base from
 * the observed deadline and keep escalation state across the configured lockout cap.
 */

export interface UpstreamTimeoutLockPolicy {
  baseCooldownMs: number;
  failureWindowMs: number;
}

const DEFAULT_FAILURE_WINDOW_MS = 30 * 60 * 1000;

const HEADER_TIMEOUT_PATTERN = /response headers after\s+(\d+)\s*ms\b/i;
const BODY_TIMEOUT_PATTERN = /body read timeout after\s+(\d+)\s*ms\b/i;

export function parseUpstreamTimeoutMs(errorText: string): number | null {
  const match = HEADER_TIMEOUT_PATTERN.exec(errorText) ?? BODY_TIMEOUT_PATTERN.exec(errorText);
  if (!match) return null;
  const timeoutMs = Number(match[1]);
  return Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : null;
}

export function resolveUpstreamTimeoutLockPolicy(input: {
  status: number;
  provider?: string | null;
  errorType?: string | null;
  errorText: string;
  fallbackCooldownMs: number;
  failureWindowMs: number;
  maxCooldownMs: number;
}): UpstreamTimeoutLockPolicy | null {
  if (input.status !== 504 || input.provider === "antigravity") return null;
  const timeoutMs = parseUpstreamTimeoutMs(input.errorText);
  if (input.errorType !== "upstream_timeout" && timeoutMs === null) return null;

  const fallbackBase =
    Number.isFinite(input.fallbackCooldownMs) && input.fallbackCooldownMs > 0
      ? input.fallbackCooldownMs
      : 0;
  const configuredWindow =
    Number.isFinite(input.failureWindowMs) && input.failureWindowMs > 0
      ? input.failureWindowMs
      : DEFAULT_FAILURE_WINDOW_MS;
  const configuredCap =
    Number.isFinite(input.maxCooldownMs) && input.maxCooldownMs > 0 ? input.maxCooldownMs : 0;

  return {
    baseCooldownMs: Math.max(fallbackBase, timeoutMs ?? 0),
    failureWindowMs: Math.max(configuredWindow, configuredCap, timeoutMs ?? 0),
  };
}
