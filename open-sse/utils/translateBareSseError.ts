/**
 * Bare upstream error JSON (SSE lines without the `data:` prefix) while a stream is translated
 * to another client protocol (#23797). Same policy as the same-protocol lane in stream.ts
 * (#23768): a detected error is held, more answer content clears it, and a stream that ends
 * with it still held fails with it.
 *
 * Until then no payload that ends the turn reaches the translator. Otherwise the client would
 * get a normal end of message before the error.
 */
import { createBareSseErrorBuffer } from "./bareSseError.ts";
import type { ProjectedStreamFailureEvent } from "./streamErrorFormat.ts";
import { carriesStreamContent } from "./streamHelpers.ts";
import { isTerminalStreamPayload } from "./streamTerminalHelpers.ts";

type JsonRecord = Record<string, unknown>;

/** Antigravity and Gemini CLI wrap each Gemini payload in `response`. */
function unwrapGemini(payload: unknown): unknown {
  const response = (payload as JsonRecord | null)?.response as JsonRecord | null | undefined;
  return Array.isArray(response?.candidates) ? response : payload;
}

/** Claude gives its stop reason in `message_delta`, one event before `message_stop`. */
function endsTurn(payload: unknown): boolean {
  const { type, delta } = (payload ?? {}) as { type?: unknown; delta?: JsonRecord | null };
  return isTerminalStreamPayload(payload) || (type === "message_delta" && !!delta?.stop_reason);
}

export function createTranslateBareErrorHold() {
  const detector = createBareSseErrorBuffer();
  let failure: ProjectedStreamFailureEvent | null = null;
  let frameOpen = false;
  let turnEnded = false;
  return {
    /** The held error, when nothing after it showed that the answer carried on. */
    get failure() {
      return failure;
    },
    /** Feed one trimmed line. True when it closes a bare error and must be skipped. */
    consumeLine(trimmed: string): boolean {
      if (!trimmed) frameOpen = false;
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
        const done = (payload as JsonRecord).done === true;
        const carriedOn = frameOpen ? terminal && !done : carriesStreamContent(inner);
        if (!carriedOn) return terminal;
        failure = null;
        frameOpen = false;
      }
      turnEnded ||= terminal;
      return false;
    },
  };
}
