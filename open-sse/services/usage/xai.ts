import { getXaiMonthlyQuota } from "./xaiMonthly.ts";

/**
 * xAI (Grok) — SELF-TRACKED cumulative usage.
 *
 * xAI has no public per-account quota API (the billing console at console.x.ai
 * requires a session cookie, not an API key), so — exactly like the Xiaomi
 * MiMo self-track pattern — OmniRoute sums the tokens it itself routed
 * to this connection (from `usage_history`) instead of calling an upstream
 * endpoint. Unlike Xiaomi MiMo, xAI has no fixed monthly cap, so the
 * aggregate is reported as `unlimited: true` with `remaining: 100` — this
 * renders the dashboard's green "100%" badge instead of a meaningless
 * progress bar against a `total: 0`.
 */
export async function getXaiUsage(connectionId: string) {
  if (!connectionId) {
    return { message: "xAI: connection id unavailable for self-tracked usage." };
  }
  try {
    const monthly = await getXaiMonthlyQuota("xai", connectionId);
    return {
      plan: "xAI / Grok (OmniRoute-tracked)",
      quotas: { monthly },
    };
  } catch (error) {
    return { message: `xAI self-tracked usage error: ${(error as Error).message}` };
  }
}
