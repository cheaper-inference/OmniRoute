/**
 * Stops calling Emissary after repeated failures, per key and in this process only. After the
 * cooldown one caller goes through as a probe, and its result closes or reopens the breaker.
 */
const FAILURE_THRESHOLD = 3;

export interface EmissaryBreaker {
  /** False while open. A caller that gets true must call `release` when its call has ended. */
  allow(key: string): boolean;
  success(key: string): void;
  failure(key: string, cooldownMs: number): void;
  /** Frees the probe of a call that ended without a success or a failure, else does nothing. */
  release(key: string): void;
}

interface BreakerEntry {
  failures: number;
  /** `null` while closed. */
  openUntil: number | null;
  probing: boolean;
}

export function createEmissaryBreaker(
  now: () => number = () => performance.now()
): EmissaryBreaker {
  // Only keys with failures have an entry.
  const entries = new Map<string, BreakerEntry>();
  /** While open, late results of calls made before it opened are ignored. */
  const isOpen = (entry: BreakerEntry | undefined) =>
    entry !== undefined && entry.openUntil !== null && !entry.probing;

  return {
    allow(key) {
      const entry = entries.get(key);
      if (!entry || entry.openUntil === null) return true;
      if (entry.probing || now() < entry.openUntil) return false;
      entry.probing = true;
      return true;
    },
    success(key) {
      if (!isOpen(entries.get(key))) entries.delete(key);
    },
    failure(key, cooldownMs) {
      const entry = entries.get(key) ?? { failures: 0, openUntil: null, probing: false };
      if (isOpen(entry)) return;
      entry.failures += 1;
      if (entry.probing || entry.failures >= FAILURE_THRESHOLD) {
        entry.openUntil = now() + cooldownMs;
        entry.probing = false;
      }
      entries.set(key, entry);
    },
    release(key) {
      const entry = entries.get(key);
      if (entry) entry.probing = false;
    },
  };
}

export const sharedEmissaryBreaker = createEmissaryBreaker();
