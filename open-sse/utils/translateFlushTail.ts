import { mergeUsageEvidence } from "./usageEvidence.ts";
/**
 * Shared per-line drain for translate-mode flush.
 *
 * When a translated stream ends without a closing blank line, the multiline
 * normalizer still holds the final event in its pending tail
 * (`hasPending()` true, `buffer` already cleared at stream.ts flush time).
 * This module replays each held line through the same per-line pipeline as
 * the stream transform, before the existing partial-buffer block runs: a
 * partial tail line without any newline keeps its current buffered handling,
 * since exactly one of the two paths ever holds data (m1 invariant: the
 * normalizer clears `buffer` when it produces the tail).
 */
import { parseSSELine } from "./streamHelpers.ts";
import { markUpstreamDone, type DoneMarkerState } from "./streamTerminalHelpers.ts";
import { mergeCacheCreationFields } from "./cacheWriteUsage.ts";
import {
  extractUsage,
  sanitizeUsagePayloadForRequest,
  type RequestUsageBasis,
} from "./usageTracking.ts";
import { normalizeArrayContentChunk } from "./arrayContentDelta.ts";
import type { BareErrorGuard } from "./bareErrorGuard.ts";
import { markToolFinish } from "../services/sessionManager.ts";

type JsonRecord = Record<string, unknown>;

export type TranslateFlushTailContext = {
  targetFormat: string;
  openaiFormat: string;
  openaiResponsesFormat: string;
  body: unknown;
  usageBasis?: RequestUsageBasis;
  state: { usage?: unknown } & DoneMarkerState & JsonRecord;
  sessionId: string | null;
  now: () => number;
  getLastToolCallChunkTime: () => number | null;
  setLastToolCallChunkTime: (value: number | null) => void;
  getToolFinishTime: () => number | null;
  setToolFinishTime: (value: number | null) => void;
  noteReasoning: (parsed: unknown, nowMs: number) => void;
  isDuplicateSequence: (value: unknown) => boolean;
  shouldDropCommentary: (parsed: JsonRecord) => boolean;
  pushProviderPayload: (payload: unknown) => void;
  noteProviderDone: () => void;
  /**
   * Fold the held delta into the call-log snapshot. The transform loop does this before
   * translation; a held tail line reaches the translator only here, so without this the
   * final delta reached the client but not the call log (#21339).
   */
  accumulateContent: (parsed: unknown) => void;
  emitFailureAndAbort: (controller: unknown, parsed: unknown) => boolean;
  translateAndEmit: (controller: unknown, parsed: unknown) => void;
  /**
   * Optional `event:`-line hooks (see ./sseEventName.ts). A held tail can carry the
   * `event:` line of an upstream that names its frames only there (CLOVA v3);
   * without them the final frame reached the translator unnamed.
   */
  consumeLine?: (line: string) => boolean;
  tagPayload?: (line: string, parsed: unknown) => void;
  /**
   * Optional bare-error guard (#23797). It sees every trimmed tail line first and, after the
   * duplicate/commentary checks, skips a payload that would publish a clean finish while a
   * bare upstream error is pending.
   */
  bareErrorGuard?: Pick<BareErrorGuard, "observeTranslateLine" | "screenTranslated">;
};

function mergeUsage(state: { usage?: unknown }, extracted: unknown): void {
  if (!extracted) return;
  if (!state.usage) {
    state.usage = extracted;
    return;
  }
  const current = state.usage as Record<string, number>;
  const incoming = extracted as Record<string, number>;
  Object.assign(
    current,
    { usage_evidence: mergeUsageEvidence(current, extracted) },
    mergeCacheCreationFields(current, extracted)
  );
  if (incoming.prompt_tokens > 0) current.prompt_tokens = incoming.prompt_tokens;
  if (incoming.completion_tokens > 0) current.completion_tokens = incoming.completion_tokens;
  if (incoming.total_tokens > 0) current.total_tokens = incoming.total_tokens;
  if (incoming.input_tokens > 0) current.input_tokens = incoming.input_tokens;
  if (incoming.output_tokens > 0) current.output_tokens = incoming.output_tokens;
  if (incoming.cache_read_input_tokens > 0)
    current.cache_read_input_tokens = incoming.cache_read_input_tokens;
  if (incoming.cache_creation_input_tokens > 0)
    current.cache_creation_input_tokens = incoming.cache_creation_input_tokens;
  if (incoming.cached_tokens > 0) current.cached_tokens = incoming.cached_tokens;
  if (incoming.reasoning_tokens > 0) current.reasoning_tokens = incoming.reasoning_tokens;
}

/**
 * Replay held tail lines through the translate pipeline.
 * Returns true when the caller must stop the flush immediately (failure abort).
 */
export function drainTranslateFlushTail(
  lines: string[],
  controller: unknown,
  context: TranslateFlushTailContext
): boolean {
  for (const line of lines) {
    if (drainOneTailLine(line, controller, context)) return true;
  }
  return false;
}

function drainOneTailLine(
  line: string,
  controller: unknown,
  context: TranslateFlushTailContext
): boolean {
  const trimmed = line.trim();
  context.bareErrorGuard?.observeTranslateLine(trimmed);
  if (context.consumeLine?.(trimmed)) return false;
  if (!trimmed) return false;
  const parsed = parseSSELine(trimmed);
  context.tagPayload?.(trimmed, parsed);
  if (!parsed) return false;
  if (context.emitFailureAndAbort(controller, parsed)) return true;
  if (isSkippedTailLine(parsed, context)) return false;
  context.pushProviderPayload(parsed);
  sanitizeUsagePayloadForRequest(parsed, context.body, context.targetFormat, context.usageBasis);
  trackTailToolTiming(parsed as JsonRecord, context);
  context.accumulateContent(parsed);
  mergeUsage(context.state, extractUsage(parsed));
  context.translateAndEmit(controller, parsed);
  return false;
}

function isSkippedTailLine(parsed: unknown, context: TranslateFlushTailContext): boolean {
  const record = parsed as JsonRecord;
  if (context.targetFormat === context.openaiFormat) normalizeArrayContentChunk(parsed);
  if (
    context.targetFormat === context.openaiResponsesFormat &&
    context.isDuplicateSequence(record.sequence_number)
  ) {
    return true;
  }
  context.noteReasoning(parsed, context.now());
  if (context.shouldDropCommentary(record)) return true;
  if (context.bareErrorGuard?.screenTranslated(parsed)) return true;
  if (record.done !== true || !markUpstreamDone(record, context.state)) return false;
  context.noteProviderDone();
  return true;
}

function trackTailToolTiming(record: JsonRecord, context: TranslateFlushTailContext): void {
  const delta = record.choices as
    Array<{ delta?: { tool_calls?: unknown }; finish_reason?: unknown }> | undefined;
  if (delta?.[0]?.delta?.tool_calls) {
    context.setLastToolCallChunkTime(context.now());
  }
  if (delta?.[0]?.finish_reason === "tool_calls") {
    context.setToolFinishTime(context.now());
    try {
      markToolFinish(context.sessionId);
    } catch {} // best-effort bookkeeping write — a miss just skips latency correlation
  }
}
