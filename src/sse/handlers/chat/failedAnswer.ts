/**
 * What the chat loop takes from the raw upstream headers of a failed answer.
 * Extracted so the frozen chat.ts does not grow (file-size gate).
 */
import { upstreamDeclinesRetry } from "@omniroute/open-sse/executors/rateLimitIntraRetry.ts";
import { recordClaudeScopeHeaders } from "@omniroute/open-sse/services/claudeScopeHeaders.ts";
import {
  disableCooldownAwareRetry,
  type CooldownAwareRetrySettings,
} from "../../services/cooldownAwareRetry";
import * as log from "../../utils/logger";

/**
 * @returns the retry settings for the rest of this request: after `x-should-retry: false`
 *   no cooldown restart, and `refused` stops the re-send through another pool member. Which
 *   account is tried next is not decided here.
 */
export function noteFailedAnswer(
  settings: CooldownAwareRetrySettings,
  result: { response: Response },
  upstreamHeaders: Headers | null | undefined
): CooldownAwareRetrySettings {
  // The combo only gets the sanitized response: carry the raw Claude scope headers on it.
  recordClaudeScopeHeaders(result.response, upstreamHeaders);
  const declined = upstreamDeclinesRetry({ headers: upstreamHeaders });
  if (declined && settings.enabled)
    log.info("COOLDOWN_RETRY", "x-should-retry: false from upstream, request will not restart");
  return declined ? { ...disableCooldownAwareRetry(settings, true), refused: true } : settings;
}
