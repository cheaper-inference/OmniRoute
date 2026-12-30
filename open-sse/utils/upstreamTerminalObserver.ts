import { FORMATS } from "../translator/formats.ts";
import { unwrapGeminiChunk } from "./streamHelpers.ts";
import {
  asRecord,
  isTerminalStreamEventType,
  isTerminalStreamPayload,
} from "./streamTerminalHelpers.ts";

const UNSUCCESSFUL_RESPONSE_STATES = new Set(["failed", "cancelled", "canceled"]);

function isUnsuccessfulResponsesTerminal(payload: Record<string, unknown>): boolean {
  if (!isTerminalStreamEventType(payload.type)) return false;
  const status = asRecord(payload.response).status;
  return (
    UNSUCCESSFUL_RESPONSE_STATES.has(payload.type.slice("response.".length)) ||
    (typeof status === "string" && UNSUCCESSFUL_RESPONSE_STATES.has(status))
  );
}

/** Raw upstream evidence survives synthetic output and preserves the verdict of an explicit failure. */
export function createUpstreamTerminalObserver() {
  let observed = false;
  let failed = false;
  return {
    observe(payload: unknown, format?: string | null) {
      const record = asRecord(payload);
      const parsed =
        format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY
          ? unwrapGeminiChunk(record)
          : record;
      if (!isTerminalStreamPayload(parsed, true)) return;
      if (isUnsuccessfulResponsesTerminal(parsed)) failed = true;
      else observed = true;
    },
    noteDone() {
      observed = true;
    },
    wasObserved() {
      return observed && !failed;
    },
  };
}
