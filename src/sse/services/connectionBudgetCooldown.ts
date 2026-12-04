/**
 * Park a connection whose own RPD/TPM/TPD override is spent.
 *
 * The rate-limit manager rejects such a request locally (trusted 429
 * `RATE_LIMIT_BUDGET_EXHAUSTED`) before it reaches the provider. Without a
 * cooldown, fill-first / priority / sticky selection would keep picking the
 * spent connection until its window rolls over. Writing `rateLimitedUntil`
 * for exactly the time the budget needs to free up lets the existing
 * selection filter skip it, so traffic moves to sibling accounts.
 *
 * Unlike `markAccountUnavailable`, this never bumps the backoff level or the
 * test status: the account is healthy, the operator's own cap is just spent.
 */
import { RateLimitReason } from "@omniroute/open-sse/config/constants.ts";
import {
  cooldownUntilMs,
  getUnavailableUntil,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { getProviderConnectionById, updateProviderConnection } from "@/lib/db/providers";

const MIN_BUDGET_COOLDOWN_MS = 1000;

export async function markConnectionBudgetSpent(
  connectionId: string,
  retryAfterMs: number | undefined
): Promise<void> {
  if (!connectionId) return;
  const cooldownMs = Math.max(
    MIN_BUDGET_COOLDOWN_MS,
    typeof retryAfterMs === "number" && Number.isFinite(retryAfterMs) ? retryAfterMs : 0
  );
  const connection = (await getProviderConnectionById(connectionId)) as {
    rateLimitedUntil?: string | null;
  } | null;
  if (!connection) return;
  // Never shorten a longer cooldown another failure already recorded.
  const existingUntilMs = connection.rateLimitedUntil
    ? cooldownUntilMs(connection.rateLimitedUntil)
    : NaN;
  if (Number.isFinite(existingUntilMs) && existingUntilMs >= Date.now() + cooldownMs) return;
  await updateProviderConnection(connectionId, {
    rateLimitedUntil: getUnavailableUntil(cooldownMs),
    lastError: "Connection rate-limit override (RPD/TPM/TPD) spent",
    lastErrorType: RateLimitReason.RATE_LIMIT_EXCEEDED,
    lastErrorAt: new Date().toISOString(),
    errorCode: 429,
  });
}
