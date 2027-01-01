import { isChatGPTSubscriptionSharingQuotaFrame } from "../services/accountFallback/chatgptSubscriptionQuota.ts";
import { normalizeStreamFailurePayload, type StreamFailurePayload } from "./streamErrorFormat.ts";

/**
 * #23854 — ChatGPT refuses a turn of an account whose plan is spent inside a 200 stream, and the
 * refusal can come after the events that open it. Those events carry no output, so the readiness
 * gate can wait for the next one before it hands the stream over: a refusal found there is still
 * a plain 429, and another account can take the turn.
 */
const OPENING_EVENTS: ReadonlySet<string> = new Set([
  "response.created",
  "response.in_progress",
  "response.queued",
  "response.metadata",
  "keepalive",
  "ping",
]);

/** The refusal is short. An event that grows past this is left to the normal hand-off. */
const MAX_PENDING_CHARS = 1024 * 1024;

export type PlanRefusalProbe = {
  note(text: string): void;
  /** Reads what is left when the stream ends without a final blank line. */
  finish(): void;
  /** The refusal as a stream failure, or null. */
  refusal(): StreamFailurePayload | null;
  /** True from the first event that neither opens the stream nor is the refusal. */
  released(): boolean;
};

/** `provider` is an argument so that the caller arms the probe in one place. */
export function createPlanRefusalProbe(provider: string | null | undefined, probeMs = 0) {
  return provider === "chatgpt" && probeMs > 0 ? watchOpeningEvents() : null;
}

function watchOpeningEvents(): PlanRefusalProbe {
  let pending = "";
  let refusal: StreamFailurePayload | null = null;
  let released = false;

  const inspect = (frame: string): void => {
    if (refusal || released || !/^(?:data|event):/m.test(frame)) return;
    if (OPENING_EVENTS.has(eventType(frame))) return;
    refusal = readRefusal(frame);
    released = !refusal;
  };

  return {
    note(text) {
      if (refusal || released) return;
      const frames = (pending + text).split(/\r?\n\r?\n/);
      pending = frames.pop() ?? "";
      frames.forEach(inspect);
      if (pending.length > MAX_PENDING_CHARS) released = true;
    },
    finish() {
      inspect(pending);
      pending = "";
    },
    refusal: () => refusal,
    released: () => released,
  };
}

/** The type of an event; the payload is parsed only when no `event:` line names it. */
function eventType(frame: string): string {
  const named = /^event:[ \t]*(\S+)/m.exec(frame);
  return named ? named[1] : String(readPayload(frame)?.type);
}

function readPayload(frame: string): Record<string, unknown> | null {
  const data = frame
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trim())
    .join("\n");
  try {
    const payload: unknown = JSON.parse(data);
    return payload && typeof payload === "object" ? (payload as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Another status, such as an explicit 400 that repeats the caller's text, is not this refusal. */
function readRefusal(frame: string): StreamFailurePayload | null {
  if (!isChatGPTSubscriptionSharingQuotaFrame(frame)) return null;
  const failure = normalizeStreamFailurePayload(readPayload(frame));
  return failure?.status === 429 ? failure : null;
}
