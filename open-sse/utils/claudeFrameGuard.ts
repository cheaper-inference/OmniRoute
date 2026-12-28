/**
 * Decides what to do with each SSE frame of a Claude upstream.
 *
 * Gateways add frames of their own to a Claude stream: an OpenAI `[DONE]`, an empty ping, plain
 * text, a usage summary without a `type`. A frame that says nothing about the turn must not fail a
 * complete answer. A frame that forges the end of the turn, or that loses content, must.
 */

type JsonPayload = Record<string, unknown>;

/** `lines` and `data` are the frame to send: as received, unless its payload had to change. */
type ClaudeFrameVerdict =
  | { kind: "invalid" }
  | { kind: "ignore"; text: boolean }
  | { kind: "pass"; lines: string[]; data: string[]; payload: JsonPayload | null }
  | { kind: "stop"; lines: string[]; data: string[]; payload: JsonPayload };

const CONTROL_LINE_RE = /^(?::|id:|retry:)/i;
const TURN_EVENTS = new Set([
  "message_start",
  "content_block_start",
  "content_block_delta",
  "content_block_stop",
  "message_delta",
  "message_stop",
]);

/** The field a turn event cannot be without, and whether its value has a `type` of its own. */
const OWN_FIELD = new Map([
  ["message_start", { field: "message", typed: false }],
  ["content_block_start", { field: "content_block", typed: true }],
  ["content_block_delta", { field: "delta", typed: true }],
  ["message_delta", { field: "delta", typed: false }],
]);

/** What a gateway may add about the request. Any other text, list or object can be the answer. */
const METADATA_FIELDS = new Set([
  "usage",
  "cost",
  "id",
  "object",
  "created",
  "model",
  "provider",
  "request_id",
  "service_tier",
  "system_fingerprint",
]);

const INVALID: ClaudeFrameVerdict = { kind: "invalid" };
const IGNORE: ClaudeFrameVerdict = { kind: "ignore", text: false };

function isEventLine(line: string): boolean {
  return line.startsWith("event:");
}

/** The values of the `event:` lines. The last one names the frame, and an empty one clears it. */
function eventNames(lines: string[]): string[] {
  return lines.filter(isEventLine).map((line) => line.slice("event:".length).trim());
}

/** True for the name of an event of the turn itself, or of an error that ends it. */
function isTurnEvent(name: string): boolean {
  return name === "error" || TURN_EVENTS.has(name);
}

function isClaudeTurnPayload(payload: JsonPayload | null): boolean {
  return typeof payload?.type === "string" && isTurnEvent(payload.type);
}

/** A line outside the SSE fields. It can be a bare provider error (#23768). */
function hasLooseLine(lines: string[]): boolean {
  return lines.some((line) => !isEventLine(line) && !CONTROL_LINE_RE.test(line));
}

function isRecord(value: unknown): value is JsonPayload {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function parseObject(text: string): JsonPayload | null {
  try {
    const parsed = JSON.parse(text) as unknown;
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function carriesError({ error }: JsonPayload): boolean {
  if (typeof error === "string") return error.trim() !== "";
  return !!error && typeof error === "object" && Object.keys(error).length > 0;
}

/** A string, list or object that is not empty. */
function isFilled(value: unknown): boolean {
  if (typeof value === "string") return value !== "";
  return !!value && typeof value === "object" && Object.keys(value).length > 0;
}

/** True when the payload has the field its event is made of. */
function hasOwnField(name: string, payload: JsonPayload): boolean {
  const own = OWN_FIELD.get(name);
  if (!own) return true;
  const value = payload[own.field];
  return isRecord(value) && (!own.typed || typeof value.type === "string");
}

/** True when an untyped payload, read under this event name, would lose something it carries. */
function losesContent(name: string, payload: JsonPayload): boolean {
  const own = OWN_FIELD.get(name)?.field;
  return Object.entries(payload).some(
    ([field, value]) => field !== own && !METADATA_FIELDS.has(field) && isFilled(value)
  );
}

function rewritten(payload: JsonPayload) {
  return { data: [JSON.stringify(payload)], payload };
}

/** Give a payload without a `type` the one its frame implies. */
function untypedVerdict(
  name: string,
  lines: string[],
  data: string[],
  payload: JsonPayload,
  done: boolean
): ClaudeFrameVerdict {
  // The type and one standard `event:` line, so the client reads the frame as it was judged.
  const typed = (type: string, fields: JsonPayload) => ({
    lines: [...lines.filter((line) => !isEventLine(line)), `event: ${type}`],
    ...rewritten({ ...fields, type }),
  });
  // The name stands in for the type here, so it has to be the only one.
  if (new Set(eventNames(lines)).size > 1) return INVALID;
  if (name === "error" || carriesError(payload))
    return { kind: "pass", ...typed("error", payload) };
  // An error that is only a flag or a number gives no cause, but it is not metadata either.
  if (payload.error || hasLooseLine(lines)) return INVALID;
  if (!hasOwnField(name, payload) || losesContent(name, payload)) return INVALID;
  if (name === "ping") return { kind: "pass", ...typed(name, {}) };
  if (TURN_EVENTS.has(name)) {
    return { kind: name === "message_stop" ? "stop" : "pass", ...typed(name, payload) };
  }
  if (done) return IGNORE;
  return { kind: "pass", lines, data, payload };
}

function payloadVerdict(
  name: string,
  lines: string[],
  data: string[],
  payload: JsonPayload
): ClaudeFrameVerdict {
  // The object form of `[DONE]`. The stream reads any payload that keeps it as the sentinel.
  const done = payload.done === true;
  if (done) delete payload.done;
  if (typeof payload.type !== "string") return untypedVerdict(name, lines, data, payload, done);
  if (name !== "" && name !== payload.type) return INVALID;
  const kind = payload.type === "message_stop" ? "stop" : "pass";
  return done ? { kind, lines, ...rewritten(payload) } : { kind, lines, data, payload };
}

/**
 * Judge one frame, split into its `data:` values and its other lines.
 *
 * `[DONE]` belongs to the OpenAI wire and says nothing about a Claude turn, so it is dropped
 * wherever it appears. The end of the connection decides whether the stream was cut. Ignored plain
 * text is reported as `text`, because right before a cut it is often the reason.
 */
function judgeClaudeFrame(lines: string[], rawDataLines: string[]): ClaudeFrameVerdict {
  const name = eventNames(lines).at(-1) ?? "";
  if (rawDataLines.length === 0) {
    return name === "message_stop" ? INVALID : { kind: "pass", lines, data: [], payload: null };
  }
  const data = rawDataLines.filter((line) => line.trim() !== "[DONE]");
  const text = data.join("\n").trim();
  const payload = parseObject(text);
  if (payload) return payloadVerdict(name, lines, data, payload);
  // Text with JSON in it, broken or not, is lost content. So is a turn event without a payload,
  // and an error without one is still a failure.
  if (hasLooseLine(lines) || isTurnEvent(name) || /[{[]/.test(text)) return INVALID;
  return { kind: "ignore", text: text !== "" };
}

/** Follow the turn of one Claude stream, frame by frame, until the connection ends. */
export function createClaudeTurnGuard(holdStop = false) {
  let invalid = false;
  let stopped = false;
  let heldStop: string[] | null = null;
  let sawTurn = false;
  let sawNoise = false;
  let textLast = false;
  /** Only extra frames arrived, or the turn was cut right after plain text. */
  const endsInNoise = () => (sawNoise && !sawTurn) || (textLast && !stopped);

  return {
    fail() {
      invalid = true;
    },
    invalid: (ended = false) => invalid || (ended && endsInNoise()),
    stopped: () => stopped,
    hasHeldStop: () => heldStop !== null,
    endsInNoise,
    /** The held terminal, once. Empty when there is none. */
    takeHeldStop(): string[] {
      const lines = heldStop ?? [];
      heldStop = null;
      return lines;
    },
    /** The frame to send. Null when nothing of it goes out now. */
    accept(lines: string[], dataLines: string[]) {
      const verdict = judgeClaudeFrame(lines, dataLines);
      if (verdict.kind === "invalid") {
        invalid = true;
        return null;
      }
      if (verdict.kind === "ignore") {
        sawNoise = true;
        textLast ||= verdict.text;
        return null;
      }
      if (isClaudeTurnPayload(verdict.payload)) {
        sawTurn = true;
        textLast = false;
      } else if (verdict.payload && typeof verdict.payload.type !== "string") {
        sawNoise = true;
      }
      if (verdict.kind === "pass") return verdict;
      stopped = true;
      if (!holdStop) return verdict;
      // Claude-format clients require a clean EOF before the success terminal
      // is released; translated clients keep the provider's original timing.
      heldStop = [...verdict.lines, `data: ${JSON.stringify(verdict.payload)}`, ""];
      return null;
    },
  };
}
