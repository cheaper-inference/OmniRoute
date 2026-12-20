import { adaptBodyForCompression } from "../../services/compression/bodyAdapter.ts";
import { estimateTokens } from "../../services/contextManager.ts";
import {
  applyEstimatorCalibration,
  recordEstimatorCalibrationFromUsage,
} from "../../services/estimatorCalibration.ts";
import { extractReplayableResponsesReasoningText } from "../../services/reasoningInputPolicy.ts";
import { FORMATS } from "../../translator/formats.ts";

type JsonRecord = Record<string, unknown>;

function asJsonRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

export type FinalInputTokenBreakdown = {
  messages: number;
  tools: number;
  system: number;
  instructions: number;
  total: number;
};

/**
 * Responses `input` items as the target receives them. Only a Responses target gets a
 * reasoning item as is: every other target goes through the Responses to Chat translation,
 * which replays a reasoning item's plaintext only and drops its encrypted state and summary
 * (translator/request/openai-responses.ts). An unknown target keeps every item.
 */
function countedResponsesInput(input: unknown[], targetFormat?: string | null): unknown[] {
  if (!targetFormat || targetFormat === FORMATS.OPENAI_RESPONSES) return input;
  return input.map((item) =>
    asJsonRecord(item)?.type === "reasoning" ? extractReplayableResponsesReasoningText(item) : item
  );
}

function responsesInputOf(
  requestBody: JsonRecord | null | undefined,
  targetFormat?: string | null
): unknown[] | null {
  if (!Array.isArray(requestBody?.input) || Array.isArray(requestBody?.messages)) return null;
  return countedResponsesInput(requestBody.input, targetFormat);
}

/**
 * A Responses `input` counts every item, not only the ones adaptBodyForCompression() maps to
 * messages: function_call, custom_tool_call and reasoning items reach the upstream too.
 * `targetFormat` leaves out what the translation to that target drops.
 */
export function estimateFinalInputTokenBreakdown(
  requestBody: JsonRecord | null | undefined,
  targetFormat?: string | null
): FinalInputTokenBreakdown {
  const responsesInput = responsesInputOf(requestBody, targetFormat);
  const adapted = !responsesInput && requestBody ? adaptBodyForCompression(requestBody).body : null;
  const nestedRequest = asJsonRecord(requestBody?.request);
  const messages =
    responsesInput ||
    adapted?.messages ||
    requestBody?.contents ||
    nestedRequest?.contents ||
    (Array.isArray(requestBody?.input)
      ? requestBody.input
      : requestBody?.input && typeof requestBody.input === "object"
        ? requestBody.input
        : []);
  const tools = requestBody?.tools ?? nestedRequest?.tools;
  const breakdown = {
    messages: estimateTokens(messages),
    tools: Array.isArray(tools) ? estimateTokens(tools) : 0,
    // Gemini-shaped bodies keep the system prompt in systemInstruction (either spelling, also
    // under `request` for Cloud Code), so count it next to `system`.
    system:
      estimateTokens(requestBody?.system) +
      estimateTokens(
        requestBody?.systemInstruction ??
          requestBody?.system_instruction ??
          nestedRequest?.systemInstruction ??
          nestedRequest?.system_instruction
      ),
    instructions: estimateTokens(requestBody?.instructions),
  };
  return { ...breakdown, total: Object.values(breakdown).reduce((sum, value) => sum + value, 0) };
}

export function estimateFinalInputTokens(requestBody: JsonRecord | null | undefined): number {
  return estimateFinalInputTokenBreakdown(requestBody).total;
}

function toolsPresentIn(requestBody: JsonRecord | null | undefined): boolean {
  const tools = requestBody?.tools;
  return Array.isArray(tools) && tools.length > 0;
}

/**
 * #14931: the raw chars/4 estimate scaled by the learned actual/estimated
 * ratio for this provider/model × tools shape (services/estimatorCalibration).
 * The factor is 1.0 on cold start, so callers see the raw estimate until
 * trusted observations exist. Sits next to estimateFinalInputTokens so the
 * calibrated and raw numbers share one code path (same breakdown, same basis).
 *
 * `precomputedBreakdown` lets a caller that already computed the breakdown for
 * this exact body snapshot (chatCore reuses it for the tools reserve and the
 * compaction log) skip the re-scan. It must belong to the same requestBody —
 * a stale snapshot silently shifts the context guard.
 */
export function estimateCalibratedFinalInputTokens(
  requestBody: unknown,
  provider: string | null | undefined,
  model: string | null | undefined,
  precomputedBreakdown?: FinalInputTokenBreakdown
): number {
  const record = asJsonRecord(requestBody);
  const estimated = precomputedBreakdown
    ? precomputedBreakdown.total
    : estimateFinalInputTokens(record);
  if (estimated <= 0) return estimated;
  return applyEstimatorCalibration(provider, model, estimated, toolsPresentIn(record));
}

/**
 * #14931: pair a guard-acted estimate with the provider's own prompt_tokens so
 * the calibration keeps learning. Thin adapter so the streaming and
 * non-streaming completion paths share one call shape; a no-op when the usage
 * carries no token count or the observation is rejected by the service.
 */
export function recordFinalInputCalibration(
  requestBody: unknown,
  provider: string | null | undefined,
  model: string | null | undefined,
  estimatedTokens: number,
  usage: unknown,
  aggregatedUsage = false
): void {
  recordEstimatorCalibrationFromUsage({
    provider,
    model,
    estimatedTokens,
    usage,
    toolsPresent: toolsPresentIn(asJsonRecord(requestBody)),
    aggregatedUsage,
  });
}

/**
 * Gate-counted tokens of the Responses `input` items that adaptBodyForCompression() leaves
 * out of the adapted `messages`. compressContext never sees them, so a last-resort message
 * budget must leave room for them.
 */
export function estimateUnmappedResponsesInputTokens(
  requestBody: JsonRecord | null | undefined,
  adapter: Pick<ReturnType<typeof adaptBodyForCompression>, "adapted" | "body">,
  targetFormat?: string | null
): number {
  const input = responsesInputOf(requestBody, targetFormat);
  if (!adapter.adapted || !input) return 0;
  return Math.max(0, estimateTokens(input) - estimateTokens(adapter.body.messages));
}
