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
 */
import type { BareSseErrorBuffer } from "./bareSseError.ts";
import {
  projectStreamFailureEvent,
  type ProjectedStreamFailureEvent,
} from "./streamErrorFormat.ts";
import { isTerminalStreamPayload } from "./streamTerminalHelpers.ts";

const KEEPALIVE_EVENT_RE = /^event:\s*keepalive\b/i;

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
  /** Translate (#23797): screen one parsed payload (`[DONE]` included); true = skip it. */
  screenTranslated: (payload: unknown) => boolean;
};

/**
 * Build the bare-error guard on top of the stream's shared detector state. A stream runs in
 * one mode only, so passthrough uses `screen` and translate uses the other two members.
 *
 * @param detector - the stream's bare error line detector
 * @param pending - the stream's pending bare-error state
 * @param defer - records a detected failure as pending (confirmed at flush)
 * @returns the payload screens and the translate-mode line observer
 */
export function createBareErrorGuard(
  detector: BareSseErrorBuffer,
  pending: BareErrorPendingState,
  defer: (failure: ProjectedStreamFailureEvent) => void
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
      if (failure && !sawTerminal) defer(failure);
    },
    screenTranslated(payload) {
      if (isTerminalStreamPayload(payload)) sawTerminal = true;
      if ((payload as { done?: unknown } | null)?.done === true) return pending.hasPending();
      return dropsTerminalAfterBareError(pending, payload);
    },
  };
}
