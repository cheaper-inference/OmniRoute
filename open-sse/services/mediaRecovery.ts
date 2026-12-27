import { clearRecoveredProviderState } from "@/sse/services/auth";
import { sanitizeErrorMessage } from "../utils/errorSanitization.ts";
import { defaultLogger } from "../utils/logger.ts";

/**
 * Clear the connection's old error after a media request succeeds. The result is
 * already paid for, so a failed write is only logged: throwing would discard the
 * result, and a combo could submit the request to its next target.
 */
export async function clearErrorAfterMediaSuccess(
  credentials: unknown,
  scope: "AUDIO" | "IMAGE" | "VIDEO",
  log: Pick<typeof defaultLogger, "warn"> = defaultLogger
): Promise<void> {
  try {
    await clearRecoveredProviderState(credentials);
  } catch (err) {
    const reason = sanitizeErrorMessage(err instanceof Error ? err.message : err);
    log.warn(scope, `Could not clear the connection's old error: ${reason}`);
  }
}
