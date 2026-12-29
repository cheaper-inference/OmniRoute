import { cooldownUntilMs } from "@omniroute/open-sse/services/accountFallback.ts";
import { isCommandCodePlanRefusal } from "@omniroute/open-sse/services/planHarnessRefusal.ts";
import type { ProviderConnectionLike } from "./credentialRefresh";

/**
 * Is an explicit cooldown still in the future?
 *
 * A rateLimitedUntil set by the upstream 429 handler is a hard statement and
 * must never be overruled by a quota poll.
 *
 * Gate on the timestamp alone; lastErrorType stays irrelevant here.
 */
export function hasActiveCooldown(
  connection: Pick<ProviderConnectionLike, "rateLimitedUntil">,
  now: number = Date.now()
): boolean {
  if (!connection.rateLimitedUntil) return false;
  // #3954: the rate_limited_until TEXT column holds an ISO string (dashboard/AUTH
  // path) OR numeric epoch ms (setConnectionRateLimitUntil, the chat path). A bare
  // `new Date(String(...))` yields Invalid Date for the numeric form, which read as
  // "no cooldown" and let every poller wipe a chat-path-written lockout. Use the
  // canonical parser connectionRecovery.ts already relies on.
  const until = cooldownUntilMs(connection.rateLimitedUntil as string | number | null | undefined);
  return Number.isFinite(until) && until > now;
}

/**
 * Whether a connection test may wipe the persisted error/cooldown state.
 *
 * A successful probe proves the CREDENTIAL is valid; it does not prove an
 * exhausted quota window reopened — the probe is a cheap auth/models call that
 * never touches the chat quota a weekly cap applies to. The credential-health
 * scheduler runs that probe against every connection every 300s, so without this
 * gate a weekly-capped connection was reset to `active` / `rateLimitedUntil=null`
 * within 30s of every restart and dispatched straight back into the same 429.
 *
 * Same rule as `maybeClearRecoveredQuotaState`: a future `rateLimitedUntil` is
 * the 429 handler's hard statement and no poller may overrule it. Once the
 * window elapses, the next probe clears the state normally.
 *
 * The Command Code plan refusal is not about quota: the probe asks the endpoint
 * that refused the plan, so a probe that passes means that the plan was not refused
 * again. A probe answered with 400, 422 or 429 also counts as passed.
 */
export function shouldClearErrorStateOnValidProbe(
  connection: Partial<Pick<ProviderConnectionLike, "rateLimitedUntil" | "provider" | "lastError">>,
  probeValid: boolean,
  now: number = Date.now()
): boolean {
  if (!probeValid) return false;
  return (
    !hasActiveCooldown(connection, now) ||
    isCommandCodePlanRefusal(connection.provider, connection.lastError)
  );
}
