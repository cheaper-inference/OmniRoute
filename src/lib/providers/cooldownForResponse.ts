import { cooldownUntilMs } from "@omniroute/open-sse/services/accountFallback.ts";

/**
 * The dashboard and the CLI read `rateLimitedUntil` with `new Date()`. Some writers store it as
 * epoch text ("1798777069591.0"), which `new Date()` cannot parse, so a parked connection was shown
 * as active, without its countdown or the button that clears it. Anything else is returned as is.
 */
export function cooldownForResponse<T>(stored: T): T | string {
  if (typeof stored !== "string" && typeof stored !== "number") return stored;
  if (typeof stored === "string" && !Number.isNaN(Date.parse(stored))) return stored;
  const until = new Date(cooldownUntilMs(stored));
  return Number.isNaN(until.getTime()) ? stored : until.toISOString();
}
