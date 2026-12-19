import { isAutoStrategyId } from "./naming.js";

/**
 * Whole segments that mark a routing entry: the bare `auto` segment of
 * `provider/auto/...`, Cursor's auto-router variants, Kilo's auto-routing
 * tiers, the gateway's target-named routers and a bare `free` segment.
 *
 * Exact matches only. A direct model is never a router just because its name
 * starts with `auto-` (a user-configured `local/auto-coder` stays a direct
 * model), and a provider prefix or a longer model name never turns one into a
 * router.
 */
const ROUTER_SEGMENTS = new Set([
  "auto",
  "auto-cost",
  "auto-balance",
  "auto-intelligence",
  "kilo-auto",
  "free",
  "pareto-code",
  "bodybuilder",
]);

/**
 * Whether a raw `/v1/models` id is a routing entry rather than a direct model.
 *
 * `auto` and `auto/...` come from the naming helper, then whole segments
 * after the provider prefix cover the shapes it does not match: a segment
 * starting with `auto:`, the exact router segments above.
 */
export function isRouterEntryId(id: string): boolean {
  if (isAutoStrategyId(id)) return true;
  const segments = id.split("/").slice(1);
  return segments.some((segment) => ROUTER_SEGMENTS.has(segment) || segment.startsWith("auto:"));
}
