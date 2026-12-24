/**
 * Bare upstream error JSON (SSE lines without the `data:` prefix) while a stream is translated
 * to another client protocol (#23797). It follows the same-protocol lane in stream.ts (#23768):
 * a detected error is held, more answer content clears it, and a stream that ends with it still
 * held fails with it.
 *
 * Until then no payload that ends the turn reaches the translator. Otherwise the client would
 * get a normal end of message before the error.
 *
 * One rule differs. Here a Claude `message_delta` with a stop reason already ends the turn,
 * because the translators close the client's answer on it. The same-protocol lane relays that
 * event as it is and waits for `message_stop`.
 */
import { createBareSseErrorBuffer } from "./bareSseError.ts";
import type { ResponsesStreamContext } from "./responsesSequence.ts";
import type { ProjectedStreamFailureEvent } from "./streamErrorFormat.ts";
import { carriesStreamContent } from "./streamHelpers.ts";
import { isTerminalStreamPayload } from "./streamTerminalHelpers.ts";

type JsonRecord = Record<string, unknown>;

const KEEPALIVE_EVENT_RE = /^event:\s*keepalive\b/i;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" ? (value as JsonRecord) : {};
}

/** Antigravity and Gemini CLI wrap each Gemini payload in `response`. */
function unwrapGemini(payload: unknown): JsonRecord {
  const response = asRecord(asRecord(payload).response);
  return response.candidates || response.promptFeedback ? response : asRecord(payload);
}

/** The end-of-turn payloads of the translators that `isTerminalStreamPayload` does not list. */
function endsTurn(payload: JsonRecord): boolean {
  if (isTerminalStreamPayload(payload)) return true;
  if (payload.type === "message_delta") return !!asRecord(payload.delta).stop_reason;
  // CLOVA names its frames only on the `event:` line (see ./sseEventName.ts).
  if (payload._eventType === "result" || payload._eventType === "stop") return true;
  if (!payload._eventType && asRecord(payload.result).finishReason) return true;
  // Gemini blocked the prompt: the translator closes the answer with `content_filter`.
  return !!payload.promptFeedback && !asRecord(payload.candidates)[0];
}

function carriesAnswer(payload: JsonRecord): boolean {
  if (payload._eventType !== "token") return carriesStreamContent(payload);
  const { content, thinkingContent, toolCalls } = asRecord(payload.message ?? payload);
  return !!content || !!thinkingContent || (Array.isArray(toolCalls) && toolCalls.length > 0);
}

/** A translated Responses answer fails under the id and the order the client has already seen. */
export function responsesFailureContext(state: unknown): ResponsesStreamContext {
  const { responseId, seq } = asRecord(state);
  return {
    id: typeof responseId === "string" ? responseId : undefined,
    lastSequenceNumber: typeof seq === "number" ? seq : undefined,
  };
}

export function createTranslateBareErrorHold() {
  const detector = createBareSseErrorBuffer();
  let failure: ProjectedStreamFailureEvent | null = null;
  let frameOpen = false;
  let turnEnded = false;
  let inKeepalive = false;
  return {
    /** The held error, when nothing after it showed that the answer carried on. */
    get failure() {
      return failure;
    },
    /** Feed one trimmed line. True when it closes a bare error and must be skipped. */
    consumeLine(trimmed: string): boolean {
      if (!trimmed) frameOpen = inKeepalive = false;
      // The body of a keepalive block is never the error of the answer.
      if (inKeepalive) return false;
      inKeepalive = KEEPALIVE_EVENT_RE.test(trimmed);
      const detected = detector.push(trimmed);
      if (!detected) return false;
      // After the upstream's own end of turn, an error is trailing noise.
      if (!turnEnded && !failure) {
        failure = detected;
        frameOpen = true;
      }
      return true;
    },
    /** True when a parsed payload must not reach the translator: it ends a turn that failed. */
    dropsPayload(payload: unknown): boolean {
      const inner = unwrapGemini(payload);
      const terminal = endsTurn(inner);
      if (failure) {
        // The normalizer moves loose lines ahead of the `data:` line of their frame, so a
        // finish in the same frame belongs to a complete answer. `[DONE]` proves nothing.
        const carriedOn = frameOpen ? terminal && inner.done !== true : carriesAnswer(inner);
        if (!carriedOn) return terminal;
        failure = null;
        frameOpen = false;
      }
      turnEnded ||= terminal;
      return false;
    },
  };
}
