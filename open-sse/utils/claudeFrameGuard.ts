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

const CONTROL_LINE_RE = /^(?:event:|id:|retry:|:)/i;
const EVENT_LINE_RE = /^event:/i;
const EVENT_NAME_RE = /^event:\s*(.+)$/i;
const TURN_EVENTS = new Set([
  "message_start",
  "content_block_start",
  "content_block_delta",
  "content_block_stop",
  "message_delta",
  "message_stop",
]);

const INVALID: ClaudeFrameVerdict = { kind: "invalid" };
const IGNORE: ClaudeFrameVerdict = { kind: "ignore", text: false };

/** The event name a frame carries: the last `event:` line that has one, or "". */
export function lastEventName(lines: string[]): string {
  for (let i = lines.length - 1; i >= 0; i--) {
    const match = lines[i].trim().match(EVENT_NAME_RE);
    if (match) return match[1].trim();
  }
  return "";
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
  return lines.some((line) => !CONTROL_LINE_RE.test(line.trim()));
}

function parseObject(text: string): JsonPayload | null {
  try {
    const parsed = JSON.parse(text) as unknown;
    const isObject = !!parsed && typeof parsed === "object" && !Array.isArray(parsed);
    return isObject ? (parsed as JsonPayload) : null;
  } catch {
    return null;
  }
}

function carriesError({ error }: JsonPayload): boolean {
  if (typeof error === "string") return error.trim() !== "";
  return !!error && typeof error === "object" && Object.keys(error).length > 0;
}

/** Answer content of another wire format. Claude clients cannot read it, so it is lost content. */
function carriesForeignContent({ choices, candidates }: JsonPayload): boolean {
  return [choices, candidates].some((list) => Array.isArray(list) && list.length > 0);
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
    lines: [...lines.filter((line) => !EVENT_LINE_RE.test(line.trim())), `event: ${type}`],
    ...rewritten({ ...fields, type }),
  });
  if (name === "error" || carriesError(payload))
    return { kind: "pass", ...typed("error", payload) };
  if (carriesForeignContent(payload)) return INVALID;
  if (name === "ping") return { kind: "pass", ...typed(name, {}) };
  if (TURN_EVENTS.has(name)) {
    return { kind: name === "message_stop" ? "stop" : "pass", ...typed(name, payload) };
  }
  if (done) return hasLooseLine(lines) ? INVALID : IGNORE;
  // Usage or cost that a gateway adds.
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
  const name = lastEventName(lines);
  if (rawDataLines.length === 0) {
    return name === "message_stop" ? INVALID : { kind: "pass", lines, data: [], payload: null };
  }
  // The stream drops a keepalive block without reading its body, so nothing in it can count.
  if (name.toLowerCase() === "keepalive") return IGNORE;

  const data = rawDataLines.filter((line) => line.trim() !== "[DONE]");
  const text = data.join("\n").trim();
  const payload = parseObject(text);
  if (payload) return payloadVerdict(name, lines, data, payload);
  // Broken JSON is lost content. So is a turn event without a payload, and an error without one
  // is still a failure.
  if (hasLooseLine(lines) || isTurnEvent(name) || /^[{[]/.test(text)) return INVALID;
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
