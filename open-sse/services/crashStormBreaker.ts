/**
 * Crash-storm breaker: a pre-dispatch gate for self-inflicted failure storms.
 *
 * The provider/connection circuit breakers deliberately ignore local
 * execution errors and client aborts (see `isLocalExecutionError` /
 * `isLocalStreamLifecycleError` in circuitBreaker.ts) so a bug in the gateway
 * or a local runtime never blacklists an innocent upstream — the right call
 * for reputation. The flip side: when the request path itself starts
 * crash-looping (a recurring exception, a broken executor, a local provider
 * adapter fault), nothing anywhere applies backpressure, and every incoming
 * request pays the full failure cost again.
 *
 * This breaker fills exactly that gap without touching the reputation
 * semantics above: count failures per provider × normalized error signature
 * in a sliding window; once one signature reaches the threshold, pre-dispatch
 * gates skip that provider's targets with reason `crash_storm` (healthy
 * providers unaffected; window decay = self-healing). It never writes a
 * provider cooldown or lock — when the storm source is fixed, eligibility
 * returns by itself.
 *
 * Opt-in: CRASH_STORM_BREAKER_ENABLED (default off) gates both the feed and the
 * gate in open-sse/services/combo. Only failures with trusted local provenance
 * feed it (a Response this process built from a thrown local execution error,
 * see utils/localExecutionFailureResponse.ts), so a genuine upstream 5xx — even
 * one whose text reads like a local error — stays with the provider breaker and
 * never skips a provider here.
 *
 * Env knobs (lazy-read, hot), meaningful once the flag is on:
 *   OMNIROUTE_CRASH_STORM_THRESHOLD  same-signature failures in-window to trip
 *                                    (default 10; 0 disables the breaker)
 *   OMNIROUTE_CRASH_STORM_WINDOW_MS  sliding window ms (default 300000 = 5 min)
 */

const MAX_TRACKED_SIGNATURES = 256;
const MAX_SAMPLES_PER_KEY = 64;
const SIGNATURE_MAX_LEN = 120;
const DEFAULT_THRESHOLD = 10;
const DEFAULT_WINDOW_MS = 300_000;

/**
 * Normalize an error message into a crash signature: fold volatile segments —
 * hex runs containing digits (UUID/request/object ids) and digit runs — into
 * `#` so "same fault, different ids" lands in one key, then truncate.
 */
export function normalizeCrashSignature(message: string | undefined | null): string {
  if (typeof message !== "string") return "";
  return message
    .trim()
    .replace(/[0-9a-f]{4,}/gi, (m) => (/\d/.test(m) ? "#" : m))
    .replace(/\d+/g, "#")
    .slice(0, SIGNATURE_MAX_LEN);
}

/** Whole failures in-window to trip; `0` disables, blank or unparsable keeps the default. */
function resolveThreshold(): number {
  const raw = process.env.OMNIROUTE_CRASH_STORM_THRESHOLD?.trim();
  if (!raw) return DEFAULT_THRESHOLD;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.floor(parsed) : DEFAULT_THRESHOLD;
}

function resolveWindowMs(): number {
  const raw = Number(process.env.OMNIROUTE_CRASH_STORM_WINDOW_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_WINDOW_MS;
}

/** provider|signature → ascending in-window timestamps. */
const stormSamples = new Map<string, number[]>();

function prune(key: string, now: number, windowMs: number): number[] {
  const samples = stormSamples.get(key);
  if (!samples) return [];
  const cutoff = now - windowMs;
  while (samples.length > 0 && samples[0] < cutoff) samples.shift();
  return samples;
}

/**
 * Record one failed target. Only 5xx count — 429/4xx have their own quota and
 * credential machinery and are not storms. Empty messages cannot be signed and
 * are skipped. The combo feeds this at most once per target (its first
 * qualifying failure on any retry), so a retry loop inside one target cannot
 * trip the breaker by itself. Every accepted threshold stays reachable: a key
 * keeps at least `threshold` samples, so a configured 100 is never capped at 64.
 */
export function recordCrashFailure(
  provider: string | undefined | null,
  message: string | undefined | null,
  status: number
): void {
  const threshold = resolveThreshold();
  if (threshold <= 0) return;
  if (typeof status !== "number" || status < 500) return;
  const signature = normalizeCrashSignature(message);
  if (!signature) return;

  const key = `${String(provider || "unknown")}|${signature}`;
  const now = Date.now();
  const samples = prune(key, now, resolveWindowMs());
  samples.push(now);
  const maxSamples = Math.max(MAX_SAMPLES_PER_KEY, threshold);
  if (samples.length > maxSamples) samples.shift();
  // Re-insert so Map order is least-recently-seen first: the eviction below is O(1).
  stormSamples.delete(key);
  stormSamples.set(key, samples);

  // Boundedness: cap the signature-family map (long-run memory growth).
  if (stormSamples.size > MAX_TRACKED_SIGNATURES) {
    const oldestKey = stormSamples.keys().next().value;
    if (oldestKey !== undefined) stormSamples.delete(oldestKey);
  }
}

/** Whether this provider is currently storming (any signature at threshold in-window). */
export function isCrashStorming(provider: string | undefined | null): boolean {
  const threshold = resolveThreshold();
  if (threshold <= 0 || !provider) return false;
  const prefix = `${String(provider)}|`;
  const now = Date.now();
  const windowMs = resolveWindowMs();
  for (const [key] of stormSamples) {
    if (!key.startsWith(prefix)) continue;
    const kept = prune(key, now, windowMs);
    if (kept.length >= threshold) return true;
  }
  return false;
}

/** Still-active signature entries (in-window count ≥ 2). No status route reads this yet. */
export function crashStormStatus(): Array<{ provider: string; signature: string; count: number }> {
  const now = Date.now();
  const windowMs = resolveWindowMs();
  const out: Array<{ provider: string; signature: string; count: number }> = [];
  for (const [key] of stormSamples) {
    const kept = prune(key, now, windowMs);
    if (kept.length < 2) continue;
    const [provider, ...rest] = key.split("|");
    out.push({ provider, signature: rest.join("|"), count: kept.length });
  }
  return out.sort((a, b) => b.count - a.count);
}

/** Test and ops reset. */
export function resetCrashStormBreaker(): void {
  stormSamples.clear();
}
