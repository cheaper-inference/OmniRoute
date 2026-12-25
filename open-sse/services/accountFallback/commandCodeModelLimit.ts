/**
 * Command Code names the model of a per-model limit in `error.rateLimit.model`, and the end of
 * the window in `error.rateLimit.reset` (epoch seconds). Such a 429 says nothing about the other
 * models of the account. Its own CLI reads the two fields this way.
 */
import { resolveProviderId } from "../../../src/shared/constants/providers";
import { MAX_PROVIDER_COOLDOWN_MS } from "../accountFallback.ts";

export function readModelRateLimit(
  provider: string | null | undefined,
  status: unknown,
  body: unknown
): { resetMs: number | null } | null {
  if (status !== 429 || resolveProviderId(provider ?? "") !== "command-code") return null;
  let parsed = body;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return null;
    }
  }
  const limit = (parsed as { error?: { rateLimit?: { model?: unknown; reset?: unknown } } } | null)
    ?.error?.rateLimit;
  if (typeof limit?.model !== "string" || !limit.model) return null;
  const waitMs = typeof limit.reset === "number" ? limit.reset * 1000 - Date.now() : 0;
  return { resetMs: waitMs > 0 ? Math.min(waitMs, MAX_PROVIDER_COOLDOWN_MS) : null };
}
