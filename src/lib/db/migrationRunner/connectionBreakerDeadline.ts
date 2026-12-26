/** The v2 migration compares stored OPEN states using the persisted timing policy.
 * Defaults match the circuit breaker when a reader supplies no explicit override.
 * Keep the full winning row; never combine unrelated timing configurations.
 */
type TimingOptions = Record<string, unknown>;

function readTimingOptions(options: string | null): TimingOptions {
  try {
    const parsed: unknown = JSON.parse(options ?? "null");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as TimingOptions)
      : {};
  } catch {
    return {};
  }
}

function numberOr(value: unknown, fallback: number, zeroAllowed = false): number {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    (zeroAllowed ? value >= 0 : value > 0)
    ? value
    : fallback;
}

function kindCooldown(options: TimingOptions, fallback: number): number {
  const kind = options.lastFailureKind;
  if (kind !== "rate_limit" && kind !== "quota_exhausted" && kind !== "transient") return fallback;
  const cooldowns = options.cooldownByKind;
  if (cooldowns && typeof cooldowns === "object") {
    return numberOr((cooldowns as TimingOptions)[kind], fallback, true);
  }
  return fallback;
}

/** Effective stored OPEN deadline, with a missing failure timestamp treated as expired. */
export function persistedOpenDeadline(
  lastFailureTime: number | null,
  options: string | null
): number {
  if (!lastFailureTime || !Number.isFinite(lastFailureTime)) return 0;
  const timing = readTimingOptions(options);
  const base = kindCooldown(timing, numberOr(timing.resetTimeout, 30000));
  if (base === 0) return lastFailureTime;
  const cycles = numberOr(timing.openCycleCount, 0, true);
  const escalation = numberOr(timing.backoffEscalationCount, 3, true);
  const cap = numberOr(timing.maxBackoffMultiplier, 16);
  const multiplier = cycles <= escalation ? 1 : Math.min(Math.pow(2, cycles - escalation), cap);
  return lastFailureTime + base * multiplier;
}
