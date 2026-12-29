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
import { extractReplayableResponsesReasoningText } from "../../services/reasoningInputPolicy.ts";
import { FORMATS } from "../../translator/formats.ts";
import {
  RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT,
  responsesInputItemType,
} from "../../translator/request/openai-responses/chatDroppedItems.ts";
import { collectToolSearchLoadedTools } from "../../translator/request/openai-responses/additionalTools.ts";
import { formatToolSearchOutputContent } from "../../translator/request/openai-responses/toolSearchReplay.ts";
import { isAgentMessageDroppedForChat } from "../../utils/responsesInputNormalization.ts";

type JsonRecord = Record<string, unknown>;

function asJsonRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

// Measurement only: Claude→Kiro drops historical assistant thinking blocks on translation,
// redacted ones included.
// Do not rewrite the request or discount similarly named fields inside tool arguments.
const KIRO_DISCARDED_BLOCK_TYPES = new Set<unknown>(["thinking", "redacted_thinking"]);

export function contextMessagesForEstimate(messages: unknown, omitKiroThinking: boolean): unknown {
  if (!omitKiroThinking || !Array.isArray(messages)) return messages;
  return messages.map((message) => {
    if (message?.role !== "assistant" || !Array.isArray(message.content)) return message;
    return {
      ...message,
      content: message.content.filter(
        (block: unknown) => !KIRO_DISCARDED_BLOCK_TYPES.has(asJsonRecord(block)?.type)
      ),
    };
  });
}

/**
 * The body the context estimate measures. Claude→Kiro gets a shallow copy whose `messages`
 * leave out what contextMessagesForEstimate() drops. Every other pair gets the same object back.
 */
export function bodyForContextEstimate<T extends JsonRecord | null | undefined>(
  requestBody: T,
  omitKiroThinking: boolean
): T {
  if (!omitKiroThinking || !requestBody || !Array.isArray(requestBody.messages)) return requestBody;
  return { ...requestBody, messages: contextMessagesForEstimate(requestBody.messages, true) } as T;
}

export type FinalInputTokenBreakdown = {
  messages: number;
  tools: number;
  system: number;
  instructions: number;
  total: number;
};

/**
 * One Responses `input` item as a Chat-family target receives it, after the Responses to Chat
 * translation (translator/request/openai-responses.ts). A reasoning item replays its plaintext
 * only and drops its encrypted state and summary. An item type in
 * RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT sends nothing, except an additional_tools item, whose
 * tools join the Chat tool list. An encrypted or malformed agent_message sends nothing.
 */
function hasNonEmptyCallId(record: JsonRecord): boolean {
  return typeof record.call_id === "string" && record.call_id.trim().length > 0;
}

function countedChatInputItem(item: unknown): unknown[] {
  const record = asJsonRecord(item);
  if (!record) return [item];
  if (isAgentMessageDroppedForChat(record)) return [];
  const itemType = responsesInputItemType(record);
  if (itemType === "reasoning") return [extractReplayableResponsesReasoningText(item)];
  if (itemType === "tool_search_call") return hasNonEmptyCallId(record) ? [record] : [];
  if (itemType === "tool_search_output" || itemType === "tool_search_result") {
    return hasNonEmptyCallId(record) ? [formatToolSearchOutputContent(record)] : [];
  }
  if (!RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT.has(itemType)) return [item];
  return itemType === "additional_tools" && Array.isArray(record.tools) ? [record.tools] : [];
}

function countedChatTools(
  rawTools: unknown,
  requestBody: JsonRecord | null | undefined,
  targetFormat?: string | null
): unknown {
  if (
    !targetFormat ||
    targetFormat === FORMATS.OPENAI_RESPONSES ||
    !Array.isArray(requestBody?.input)
  ) {
    return rawTools;
  }
  const discovered = collectToolSearchLoadedTools(requestBody.input);
  if (discovered.length === 0) return rawTools;
  return [...(Array.isArray(rawTools) ? rawTools : []), ...discovered];
}

// Codex prices opaque Responses ciphertext from its decoded byte size rather than the
// base64 string length (codex-rs context_manager/history.rs): reasoning drops a 650-char
// envelope after base64 decoding, compaction budgets twelve ciphertext bytes per estimated
// token (three decoded bytes per four-byte token), and content blocks budget nine sixteenths
// of the encoded length.
const CODEX_REASONING_ENVELOPE_CHARS = 650;

type EncryptedContentKind = "reasoning" | "compaction" | "content";

function codexEncryptedChars(encodedLength: number, kind: EncryptedContentKind): number {
  if (kind === "reasoning") {
    return Math.max(0, Math.floor((encodedLength * 3) / 4) - CODEX_REASONING_ENVELOPE_CHARS);
  }
  if (kind === "compaction") return Math.ceil(encodedLength / 3);
  return Math.floor((encodedLength * 9) / 16);
}

function shortenedEncryptedContent(value: string, kind: EncryptedContentKind): string {
  const limit = codexEncryptedChars(value.length, kind);
  return limit < value.length ? value.slice(0, limit) : value;
}

/** Shorten encrypted content parts inside a Responses content/tool-output array for measurement only. */
function projectedEncryptedContentArray(value: unknown): unknown {
  if (!Array.isArray(value)) return value;
  let changed = false;
  const projected = value.map((part) => {
    const record = asJsonRecord(part);
    if (record?.type !== "encrypted_content" || typeof record.encrypted_content !== "string") {
      return part;
    }
    changed = true;
    return {
      ...record,
      encrypted_content: shortenedEncryptedContent(record.encrypted_content, "content"),
    };
  });
  return changed ? projected : value;
}

/**
 * One Responses input item as a native Responses target receives it. The item keeps every
 * field; only opaque `encrypted_content` ciphertext is shortened in the measurement copy so
 * Codex's own history estimator prices it instead of chars/4. The original body is untouched
 * (a shallow copy is made only when the item carries encrypted content).
 */
function countedNativeInputItem(item: unknown): unknown {
  const record = asJsonRecord(item);
  if (!record) return item;
  let projected = record;
  const itemType = responsesInputItemType(record);
  if (typeof record.encrypted_content === "string") {
    if (itemType === "reasoning") {
      projected = {
        ...projected,
        encrypted_content: shortenedEncryptedContent(record.encrypted_content, "reasoning"),
      };
    } else if (itemType === "compaction" || itemType === "context_compaction") {
      projected = {
        ...projected,
        encrypted_content: shortenedEncryptedContent(record.encrypted_content, "compaction"),
      };
    }
  }
  const projectedContent = projectedEncryptedContentArray(projected.content);
  if (projectedContent !== projected.content) {
    projected = { ...projected, content: projectedContent };
  }
  const projectedOutput = projectedEncryptedContentArray(projected.output);
  if (projectedOutput !== projected.output) {
    projected = { ...projected, output: projectedOutput };
  }
  return projected === record ? item : projected;
}

/**
 * Responses `input` items as the target receives them. A Responses target gets every item as
 * is, with opaque encrypted content priced by the Codex history estimator; every other target
 * goes through the Responses to Chat translation. An unknown target keeps every item.
 */
function countedResponsesInput(input: unknown[], targetFormat?: string | null): unknown[] {
  if (!targetFormat) return input;
  if (targetFormat === FORMATS.OPENAI_RESPONSES) return input.map(countedNativeInputItem);
  return input.flatMap(countedChatInputItem);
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
  const tools = countedChatTools(
    requestBody?.tools ?? nestedRequest?.tools,
    requestBody,
    targetFormat
  );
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

function estimateSafeFallbackInputBreakdown(
  requestBody: JsonRecord,
  targetFormat?: string | null
): FinalInputTokenBreakdown {
  const nestedRequest = asJsonRecord(requestBody.request);
  const payload = resolveFallbackMessagesPayload(requestBody, nestedRequest);
  // A Responses input counts what the target receives, as in estimateFinalInputTokenBreakdown.
  const messages =
    Array.isArray(payload) && payload === requestBody.input
      ? countedResponsesInput(payload, targetFormat)
      : payload;
  const tools = countedChatTools(
    requestBody.tools ?? nestedRequest?.tools,
    requestBody,
    targetFormat
  );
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
  requestBody: JsonRecord | null | undefined,
  targetFormat?: string | null
): Promise<FinalInputTokenBreakdown> {
  if (!requestBody || typeof requestBody !== "object" || Array.isArray(requestBody)) {
    return estimateFinalInputTokenBreakdown(requestBody, targetFormat);
  }
  if (!shouldOffloadToEventLoopWorker(requestBody)) {
    return estimateFinalInputTokenBreakdown(requestBody, targetFormat);
  }
  try {
    const res = await runWorkerTask<FinalInputTokenBreakdown>(
      requestBody,
      "estimateInputTokens",
      targetFormat ? { targetFormat } : undefined
    );
    if (res && typeof res.total === "number" && Number.isFinite(res.total)) {
      return res;
    }
  } catch (error) {
    if (!shouldRetryCompressionInProcess(error)) {
      return estimateSafeFallbackInputBreakdown(requestBody, targetFormat);
    }
  }
  return estimateFinalInputTokenBreakdown(requestBody, targetFormat);
}

function inputItemDeclaresTools(item: unknown): boolean {
  const record = asJsonRecord(item);
  return (
    record?.type === "additional_tools" && Array.isArray(record.tools) && record.tools.length > 0
  );
}

function toolsPresentIn(requestBody: JsonRecord | null | undefined): boolean {
  const tools = requestBody?.tools;
  if (Array.isArray(tools) && tools.length > 0) return true;
  const nestedTools = asJsonRecord(requestBody?.request)?.tools;
  if (Array.isArray(nestedTools) && nestedTools.length > 0) return true;
  // Codex sends its tool catalog as `additional_tools` input items, leaving `body.tools`
  // empty. Count that shape as tools-present so it neither shares the tools-absent
  // calibration bucket nor trains it.
  return Array.isArray(requestBody?.input) && requestBody.input.some(inputItemDeclaresTools);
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
