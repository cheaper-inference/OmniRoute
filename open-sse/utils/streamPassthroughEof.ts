/**
 * End-of-stream helpers for the passthrough branch of the SSE transform, kept out of the
 * frozen `open-sse/utils/stream.ts`.
 */
import { mergeCacheCreationFields } from "./cacheWriteUsage.ts";
import { formatTranslatedStreamError, type StreamFailurePayload } from "./streamErrorFormat.ts";
import { asRecord, isTerminalStreamPayload } from "./streamTerminalHelpers.ts";
import { mergeResponsesUsage } from "./streamUsageMerge.ts";
import { mergeUsageEvidence } from "./usageEvidence.ts";
import { extractUsage, hasValidUsage, type UsageLike } from "./usageTracking.ts";

type CutSink = {
  emitConvertedOutput: (output: string) => void;
  abortFailure: (
    failure: StreamFailurePayload,
    publicMessage: string,
    more: { notifyComplete: boolean }
  ) => void;
};

/** A Claude `message_delta` that carries a stop_reason: the turn is over even before `message_stop`. */
function isClaudeStopDelta(payload: unknown): boolean {
  const record = asRecord(payload);
  return record.type === "message_delta" && Boolean(asRecord(record.delta).stop_reason);
}

/** Claude passthrough usage: message_start holds input, message_delta holds output; a 0 never erases a count. */
export function mergeClaudePassthroughUsage(u: UsageLike, extracted: unknown): void {
  const eu = extracted as Record<string, number>;
  Object.assign(
    u,
    { usage_evidence: mergeUsageEvidence(u, extracted) },
    mergeCacheCreationFields(u, extracted)
  );
  if (eu.prompt_tokens > 0) u.prompt_tokens = eu.prompt_tokens;
  if (eu.completion_tokens > 0) u.completion_tokens = eu.completion_tokens;
  if (eu.total_tokens > 0) u.total_tokens = eu.total_tokens;
  if (eu.cache_read_input_tokens !== undefined)
    u.cache_read_input_tokens = eu.cache_read_input_tokens;
  if (eu.cache_creation_input_tokens !== undefined)
    u.cache_creation_input_tokens = eu.cache_creation_input_tokens;
}

/**
 * Per-stream end evidence. `failsOnCut` is true when the client protocol must get an error
 * for a cut answer.
 */
export function createPassthroughEof(failsOnCut: boolean) {
  let sawClaudeStop = false;
  const observe = (payload: unknown): void => {
    if (isClaudeStopDelta(payload)) sawClaudeStop = true;
  };
  return {
    observe,

    /** EOF-tail frames skip the main loop: read the usage and finish evidence it would have kept. */
    readTail(payload: unknown, usage: UsageLike | null, claudeClient: boolean) {
      observe(payload);
      const terminal = isTerminalStreamPayload(payload);
      let forwarded = false;
      const extracted = extractUsage(payload as never);
      if (extracted) {
        if (claudeClient) {
          mergeClaudePassthroughUsage((usage ||= {}), extracted);
        } else {
          usage = mergeResponsesUsage(usage, extracted);
          // The tail frame already carries the usage to the client: flush adds no estimate.
          forwarded = Boolean(hasValidUsage(extracted));
        }
      }
      const choices = asRecord(payload).choices;
      const finished = Array.isArray(choices) && Boolean(asRecord(choices[0]).finish_reason);
      return { usage, terminal, finished, forwarded };
    },

    /**
     * Runs once per tail data frame, after projection: `note` reads usage and finish evidence
     * from the same payload the client receives.
     */
    tap(sanitize: (payload: unknown) => boolean, note: (payload: unknown) => void) {
      return (payload: unknown): boolean => {
        const changed = sanitize(payload);
        note(payload);
        return changed;
      };
    },

    /**
     * EOF with output but no provider terminal is a cut answer: fail it in the client protocol
     * instead of faking a stop and recording a 200. Returns true when it did.
     */
    cut(sawEnd: boolean, sawOutput: boolean, format: string | null, sink: CutSink): boolean {
      if (!failsOnCut || sawEnd || sawClaudeStop || !sawOutput) return false;
      const message = "Upstream stream ended without a terminal marker";
      const failure: StreamFailurePayload = {
        status: 502,
        message,
        code: "stream_early_eof",
        type: "server_error",
      };
      sink.emitConvertedOutput(formatTranslatedStreamError(failure, format ?? undefined));
      // The aborter attaches the provider snapshot.
      sink.abortFailure(failure, message, { notifyComplete: true });
      return true;
    },
  };
}
