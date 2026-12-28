import { isMalformedToolCallFinishReason } from "./finishReason.ts";
import { FORMATS } from "../translator/formats.ts";

/**
 * Gemini ends a turn with MALFORMED_FUNCTION_CALL, UNEXPECTED_TOOL_CALL or MALFORMED_RESPONSE when
 * its own parser rejected what the model produced. The condition is transient: Gemini clients
 * (opencode `RECOVERABLE_FINISH_REASONS`) retry the turn once. For a client that is not a Gemini
 * client, OmniRoute otherwise turns the finish into a synthetic failed tool call or a content
 * filter, so a retry that would have worked never happens.
 */
export const TRANSIENT_FINISH_RETRY_REASON = "transient upstream finish";

function isTransientFinishReason(value: unknown): boolean {
  return (
    isMalformedToolCallFinishReason(value) ||
    (typeof value === "string" && value.toLowerCase() === "malformed_response")
  );
}

/** Only a translated client can be spared the synthetic failure; a Gemini client sees the finish itself. */
export function wantsGeminiTransientFinishRetry(
  targetFormat: string,
  clientFormat: string
): boolean {
  return targetFormat === FORMATS.GEMINI && clientFormat !== FORMATS.GEMINI;
}

/** True when a Gemini response (or one streamed frame) finishes its first candidate transiently. */
export function hasGeminiTransientFinish(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false;
  const candidates = (payload as { candidates?: unknown }).candidates;
  if (!Array.isArray(candidates) || !candidates[0] || typeof candidates[0] !== "object") {
    return false;
  }
  return isTransientFinishReason((candidates[0] as { finishReason?: unknown }).finishReason);
}

/** True when buffered Gemini SSE text carries a frame whose first candidate finishes transiently. */
export function textHasGeminiTransientFinish(text: string): boolean {
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") continue;
    try {
      if (hasGeminiTransientFinish(JSON.parse(data))) return true;
    } catch {
      // a truncated or non-JSON frame is not a finish
    }
  }
  return false;
}
