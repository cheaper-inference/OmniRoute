/**
 * accountFallback/upstreamResetStamp.ts — the "declared upstream reset" stamp a model
 * lockout carries (#21849).
 *
 * A verified upstream reset (Retry-After / X-RateLimit-Reset / google.rpc.RetryInfo,
 * honored without clamping) is a forward statement about the future: the window is closed
 * until the declared instant. The success path in the chat handler used to clear every model
 * lockout unconditionally, so one small or test-shaped request a wall let through erased a
 * lock the upstream had declared open for hours, and the next request re-entered the walled
 * target. The stamp lets that path keep exactly those locks — and nothing else — until the
 * declared instant passes. Pure functions w.r.t. module state: the lockout maps stay in
 * accountFallback.ts, the entry math in exactModelLock.ts.
 */

/**
 * True when the cooldown actually applied IS the declared, verified upstream reset
 * (value equality excludes clamped prose hints and the synthetic quota_exhausted
 * until-midnight default, which keep their estimate nature).
 */
export function cooldownIsDeclaredUpstreamReset(
  appliedCooldownMs: number,
  options: { exactCooldownMs?: number | null; exactCooldownIsUpstreamReset?: boolean }
): boolean {
  return (
    options.exactCooldownIsUpstreamReset === true &&
    typeof options.exactCooldownMs === "number" &&
    appliedCooldownMs === options.exactCooldownMs
  );
}

/**
 * The instant a freshly applied cooldown declares, or undefined when it is not a
 * declaration (the stamp value recordModelLockoutFailure hands to the lock function).
 */
export function declaredUpstreamResetAt(
  appliedCooldownMs: number,
  options: { exactCooldownMs?: number | null; exactCooldownIsUpstreamReset?: boolean },
  now: number
): number | undefined {
  return cooldownIsDeclaredUpstreamReset(appliedCooldownMs, options)
    ? now + appliedCooldownMs
    : undefined;
}

/**
 * The stamp a lock entry carries after a (re-)lock: the instant the upstream declared,
 * as epoch ms, bounded by the entry's own `until` — a stamp never outlives its lock.
 *
 * - `declared` (the current failure names an instant) is the upstream's latest word;
 *   when the retained entry carries a later declaration, the later instant wins — both
 *   are verified walls and the longer protection is the conservative reading;
 * - `declared === undefined` (ordinary backoff, or a caller with no opinion) never drops
 *   the retained stamp: a backoff that replaces or extends the lock does not cancel the
 *   wall, so a success still cannot clear the lock before the instant the upstream named,
 *   and once that instant has passed the ordinary backoff clears on success as before;
 * - a stamp that would outlive a shortened lock is clamped to the new `until` — the
 *   shortened lock still lies inside the declared window, and the lock's own end is the
 *   last instant the declaration can protect.
 */
export function mergeUpstreamResetAt(
  declared: number | undefined,
  retained: number | undefined,
  until: number
): number | undefined {
  if (declared === undefined && retained === undefined) return undefined;
  return Math.min(Math.max(declared ?? 0, retained ?? 0), until);
}

/** Entry-field form of mergeUpstreamResetAt (no key at all when there is no stamp). */
export function upstreamResetAtField(stamp: number | undefined): { upstreamResetAt?: number } {
  return stamp === undefined ? {} : { upstreamResetAt: stamp };
}
