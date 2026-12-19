import { adaptBodyForCompression } from "../../services/compression/bodyAdapter.ts";
import {
  estimateSafeFallbackTokens,
  runWorkerTask,
  shouldOffloadToEventLoopWorker,
} from "../../services/compression/compressionWorkerPool.ts";
import { shouldRetryCompressionInProcess } from "../../services/compression/workerFailureRecovery.ts";
import { estimateTokens } from "../../services/contextManager.ts";
import {
  applyEstimatorCalibration,
  recordEstimatorCalibrationFromUsage,
} from "../../services/estimatorCalibration.ts";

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

export function estimateFinalInputTokenBreakdown(
  requestBody: JsonRecord | null | undefined
): FinalInputTokenBreakdown {
  const adapted = requestBody ? adaptBodyForCompression(requestBody).body : null;
  const nestedRequest = asJsonRecord(requestBody?.request);
  const messages =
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

function resolveFallbackMessagesPayload(
  requestBody: JsonRecord,
  nestedRequest: JsonRecord | null
): unknown {
  if (requestBody.messages) return requestBody.messages;
  if (requestBody.contents) return requestBody.contents;
  if (nestedRequest?.contents) return nestedRequest.contents;
  if (requestBody.conversationState && typeof requestBody.conversationState === "object") {
    return requestBody.conversationState;
  }
  if (typeof requestBody.input === "string" && requestBody.input.length > 0) {
    return requestBody.input;
  }
  if (requestBody.input && typeof requestBody.input === "object") return requestBody.input;
  return [];
}

function estimateSafeFallbackInputBreakdown(requestBody: JsonRecord): FinalInputTokenBreakdown {
  const nestedRequest = asJsonRecord(requestBody.request);
  const messages = resolveFallbackMessagesPayload(requestBody, nestedRequest);
  const tools = requestBody.tools ?? nestedRequest?.tools;
  const systemInstruction =
    requestBody.systemInstruction ??
    requestBody.system_instruction ??
    nestedRequest?.systemInstruction ??
    nestedRequest?.system_instruction;
  const breakdown = {
    messages: estimateSafeFallbackTokens(messages),
    tools: Array.isArray(tools) ? estimateSafeFallbackTokens(tools) : 0,
    system:
      estimateSafeFallbackTokens(requestBody.system) +
      estimateSafeFallbackTokens(systemInstruction),
    instructions: estimateSafeFallbackTokens(requestBody.instructions),
  };
  return {
    ...breakdown,
    total: breakdown.messages + breakdown.tools + breakdown.system + breakdown.instructions,
  };
}

export async function estimateFinalInputTokenBreakdownAsync(
  requestBody: JsonRecord | null | undefined
): Promise<FinalInputTokenBreakdown> {
  if (!requestBody || typeof requestBody !== "object" || Array.isArray(requestBody)) {
    return estimateFinalInputTokenBreakdown(requestBody);
  }
  if (!shouldOffloadToEventLoopWorker(requestBody)) {
    return estimateFinalInputTokenBreakdown(requestBody);
  }
  try {
    const res = await runWorkerTask<FinalInputTokenBreakdown>(requestBody, "estimateInputTokens");
    if (res && typeof res.total === "number" && Number.isFinite(res.total)) {
      return res;
    }
  } catch (error) {
    if (!shouldRetryCompressionInProcess(error)) {
      return estimateSafeFallbackInputBreakdown(requestBody);
    }
  }
  return estimateFinalInputTokenBreakdown(requestBody);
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
