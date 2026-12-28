/**
 * Shared guard for bare upstream error JSON: the passthrough payload screen (#23768) and the
 * translate-mode detector feed (#23797).
 *
 * #23768 made passthrough streams fail when a gateway answers HTTP 200 and then injects an
 * upstream error as JSON lines without the `data:` prefix (see ./bareSseError.ts). Translate
 * mode parses only `data:` lines, so those bare lines were dropped and the client got a
 * truncated reply with a synthetic clean finish. The translate path now feeds the same
 * detector and pending-failure state as passthrough (a stream runs in one mode only, so the
 * state is never shared between modes) and applies the same confirmation rules:
 *
 * - more answer content after the bare error, or the terminal payload of the same frame,
 *   makes the bare lines noise;
 * - a terminal payload that does not clear the pending error (a content-free finish chunk,
 *   `[DONE]`, a closing event) is dropped, so the translator never publishes a clean finish
 *   before the error frame the stream emits at flush;
 * - a bare group after the upstream's own terminal event is trailing noise;
 * - the body of an `event: keepalive` block is never inspected (passthrough skips it too).
 *
 * Translate mode also sees upstream shapes passthrough never relays, so each payload is read
 * through `translatedBareErrorView` first: an Antigravity frame is the Gemini response wrapped
 * in `response`, a Gemini image or blocked prompt has no text, and a CLOVA v3 `token` event
 * carries a delta in `message` while its `result` event only repeats the whole answer and ends
 * the turn.
 */
import type { BareSseErrorBuffer } from "./bareSseError.ts";
import {
  projectStreamFailureEvent,
  type ProjectedStreamFailureEvent,
} from "./streamErrorFormat.ts";
import { isTerminalStreamPayload } from "./streamTerminalHelpers.ts";

const KEEPALIVE_EVENT_RE = /^event:\s*keepalive\b/i;

type JsonRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** An OpenAI chunk with one choice: the shape the shared stream predicates read. */
const openAiChoice = (delta: JsonRecord, finishReason: string | null) => ({
  choices: [{ index: 0, delta, finish_reason: finishReason }],
});

/**
 * Read a translate-mode upstream payload as the shared terminal/content predicates expect it.
 * Payloads they already understand are returned unchanged.
 *
 * @param payload - a parsed upstream payload (CLOVA frames carry the `_eventType` tag)
 * @returns the payload to screen: an unwrapped Gemini response, an OpenAI-style chunk for a
 *   CLOVA frame, or the payload itself
 */
export function translatedBareErrorView(payload: unknown): unknown {
  if (!isRecord(payload)) return payload;
  // Antigravity wraps the Gemini response in `response` (Responses events have neither field).
  const { response } = payload;
  if (isRecord(response) && (Array.isArray(response.candidates) || response.promptFeedback)) {
    return geminiFrameView(response) ?? response;
  }
  return geminiFrameView(payload) ?? clovaFrameView(payload) ?? payload;
}

/**
 * Two Gemini frames the shared predicates misread: a generated image has no text, and a blocked
 * prompt ends the turn without a candidate.
 *
 * @param response - a Gemini response
 * @returns the equivalent OpenAI-style chunk, or null when the predicates read it correctly
 */
function geminiFrameView(response: JsonRecord): JsonRecord | null {
  const candidate = Array.isArray(response.candidates) ? response.candidates[0] : null;
  if (!isRecord(candidate)) {
    const feedback = response.promptFeedback;
    return isRecord(feedback) && feedback.blockReason ? openAiChoice({}, "content_filter") : null;
  }
  const parts = isRecord(candidate.content) ? candidate.content.parts : null;
  const images = (Array.isArray(parts) ? parts : [])
    .map((part) => (isRecord(part) ? (part.inlineData ?? part.inline_data) : null))
    .filter((image) => isRecord(image) && image.data);
  return images.length > 0
    ? openAiChoice({ images }, isTerminalStreamPayload(response) ? "stop" : null)
    : null;
}

/**
 * CLOVA v3 names its frames only on the `event:` line, which the stream tags as `_eventType`.
 *
 * @param payload - a parsed upstream record
 * @returns an OpenAI-style chunk for a CLOVA frame, or null for any other payload
 */
function clovaFrameView(payload: JsonRecord): JsonRecord | null {
  const event = typeof payload._eventType === "string" ? payload._eventType : "";
  if (event === "token")
    return clovaTokenView(isRecord(payload.message) ? payload.message : payload);
  // A `result`/`stop` event (or a bare `result` envelope) repeats the answer: a finish only.
  const resultEnvelope = !event && isRecord(payload.result) && isRecord(payload.result.message);
  return event === "result" || event === "stop" || resultEnvelope ? openAiChoice({}, "stop") : null;
}

/**
 * A CLOVA `token` event carries a delta: tool calls, reasoning or answer text.
 *
 * @param message - the token event's `message` (or the event itself)
 * @returns the equivalent OpenAI chunk without a finish reason
 */
function clovaTokenView(message: JsonRecord): JsonRecord {
  if (Array.isArray(message.toolCalls) && message.toolCalls.length > 0) {
    return openAiChoice({ tool_calls: message.toolCalls }, null);
  }
  // Same truthiness the CLOVA translator applies: an empty `thinkingContent` falls through.
  const text = [message.thinkingContent, message.content].find((v) => typeof v === "string" && v);
  return openAiChoice({ content: typeof text === "string" ? text : "" }, null);
}

/** The pending bare-error protocol the stream keeps for passthrough (#23768). */
export type BareErrorPendingState = {
  /** A valid payload arrived; clears the pending error when it confirms the stream carried on. */
  acceptPayload: (payload: unknown) => void;
  /** A blank line ended the frame that produced the pending error. */
  closeFrame: () => void;
  /** True while a detected bare error is waiting for confirmation. */
  hasPending: () => boolean;
};

/**
 * Feed one parsed payload to the pending bare-error state and tell whether it must be dropped.
 *
 * @param pending - the stream's pending bare-error state
 * @param payload - a parsed upstream payload (not `[DONE]`)
 * @returns true when the payload is a terminal that did not clear a pending bare error
 */
export function dropsTerminalAfterBareError(
  pending: BareErrorPendingState,
  payload: unknown
): boolean {
  pending.acceptPayload(payload);
  return (
    pending.hasPending() && isTerminalStreamPayload(payload) && !projectStreamFailureEvent(payload)
  );
}

export type BareErrorGuard = {
  /** Passthrough (#23768): screen one parsed payload (not `[DONE]`); true = skip it. */
  screen: (payload: unknown) => boolean;
  /** Translate (#23797): feed one trimmed line (blank lines included) into the detector. */
  observeTranslateLine: (trimmed: string) => void;
  /**
   * Translate (#23797): screen one parsed payload (`[DONE]` included); true = skip it. Call it
   * after the duplicate and commentary checks, so a replay never clears a pending error.
   */
  screenTranslated: (payload: unknown) => boolean;
};

/**
 * Build the bare-error guard on top of the stream's shared detector state. A stream runs in
 * one mode only, so passthrough uses `screen` and translate uses the other two members.
 *
 * @param detector - the stream's bare error line detector
 * @param pending - the stream's pending bare-error state
 * @param hooks.defer - records a detected failure as pending (confirmed at flush)
 * @param hooks.observeDropped - sees every translate-mode payload the screen drops, so the
 *   failure record keeps it (passthrough observes a payload before its own drop)
 * @returns the payload screens and the translate-mode line observer
 */
export function createBareErrorGuard(
  detector: BareSseErrorBuffer,
  pending: BareErrorPendingState,
  hooks: {
    defer: (failure: ProjectedStreamFailureEvent) => void;
    observeDropped: (payload: unknown) => void;
  }
): BareErrorGuard {
  let sawTerminal = false;
  let inKeepalive = false;
  return {
    screen: (payload) => dropsTerminalAfterBareError(pending, payload),
    observeTranslateLine(trimmed) {
      if (KEEPALIVE_EVENT_RE.test(trimmed)) inKeepalive = true;
      if (inKeepalive) {
        if (!trimmed) inKeepalive = false;
        return;
      }
      if (!trimmed) pending.closeFrame();
      const failure = detector.push(trimmed);
      if (failure && !sawTerminal) hooks.defer(failure);
    },
    screenTranslated(payload) {
      const view = translatedBareErrorView(payload);
      if (isTerminalStreamPayload(view)) sawTerminal = true;
      const drop =
        (view as { done?: unknown } | null)?.done === true
          ? pending.hasPending()
          : dropsTerminalAfterBareError(pending, view);
      if (drop) hooks.observeDropped(payload);
      return drop;
    },
  };
}
