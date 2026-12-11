import { HTTP_STATUS } from "../../config/constants.ts";
import { noteQuotaMetadataFromError } from "../../services/accountFallback.ts";
import { resolveComboDailyReset } from "../../services/combo/comboDailyResetClock.ts";
import { hasGoogleDailyQuotaViolation } from "../../services/retryAfterJson.ts";

/** Capture the terminal HTTP failure's quota fields before the attempt log reads its store. */
export async function captureQuotaFailureForCallLog(
  provider: string,
  status: number,
  upstreamBody: unknown
): Promise<void> {
  if (status !== HTTP_STATUS.RATE_LIMITED) return;
  try {
    const dailyReset = hasGoogleDailyQuotaViolation(upstreamBody)
      ? await resolveComboDailyReset(provider)
      : null;
    noteQuotaMetadataFromError(status, upstreamBody, dailyReset);
  } catch {
    // Quota logging is best-effort and must not disrupt the upstream error response.
  }
}
