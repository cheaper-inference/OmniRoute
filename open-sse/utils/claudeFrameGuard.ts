/**
 * Decides what to do with each SSE frame of a Claude upstream.
 *
 * Gateways add frames of their own to a Claude stream: an OpenAI `[DONE]`, an empty ping, plain
 * text, a usage summary without a `type`. A frame that says nothing about the turn must not fail a
 * complete answer. A frame that forges the end of the turn, or that loses content, must.
 */

type JsonPayload = Record<string, unknown>;

export type ClaudeFrameVerdict =
  | { kind: "invalid" }
  | { kind: "ignore" }
  | { kind: "pass"; lines: string[]; payload: JsonPayload | null }
  | { kind: "stop"; lines: string[]; payload: JsonPayload };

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
const IGNORE: ClaudeFrameVerdict = { kind: "ignore" };

/** The event name a frame carries: the last `event:` line that has one, or "". */
export function lastEventName(lines: string[]): string {
  for (let i = lines.length - 1; i >= 0; i--) {
    const match = lines[i].trim().match(EVENT_NAME_RE);
    if (match) return match[1].trim();
  }
  return "";
}

/** True for an event of the turn itself, or for an error that ends it. */
export function isClaudeTurnPayload(payload: JsonPayload | null): boolean {
  const type = payload?.type;
  return typeof type === "string" && (type === "error" || TURN_EVENTS.has(type));
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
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

/** Give a payload without a `type` the one its frame implies. */
function untypedVerdict(name: string, lines: string[], payload: JsonPayload): ClaudeFrameVerdict {
  if (name === "error" || carriesError(payload)) {
    const control = lines.filter((line) => !EVENT_LINE_RE.test(line.trim()));
    return {
      kind: "pass",
      lines: [...control, "event: error"],
      payload: { ...payload, type: "error" },
    };
  }
  if (name === "ping") return { kind: "pass", lines, payload: { type: "ping" } };
  if (name === "message_stop") return { kind: "stop", lines, payload: { ...payload, type: name } };
  if (TURN_EVENTS.has(name)) return { kind: "pass", lines, payload: { ...payload, type: name } };
  if (carriesForeignContent(payload)) return INVALID;
  // Usage or cost that a gateway adds. `done` is the object form of `[DONE]`.
  return payload.done === true ? IGNORE : { kind: "pass", lines, payload };
}

/**
 * Judge one frame, split into its `data:` values and its other lines.
 *
 * `[DONE]` belongs to the OpenAI wire and says nothing about a Claude turn, so it is dropped
 * wherever it appears. The end of the connection decides whether the stream was cut.
 */
export function judgeClaudeFrame(lines: string[], rawDataLines: string[]): ClaudeFrameVerdict {
  const name = lastEventName(lines);
  if (rawDataLines.length === 0) {
    return name === "message_stop" ? INVALID : { kind: "pass", lines, payload: null };
  }
  // The stream drops a keepalive block without reading its body, so nothing in it can count.
  if (name.toLowerCase() === "keepalive") return IGNORE;

  const data = rawDataLines
    .filter((line) => line.trim() !== "[DONE]")
    .join("\n")
    .trim();
  const parsed = data ? parseJson(data) : undefined;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    // Broken JSON is lost content. So is a turn event without data. A loose line next to a
    // meaningless one can be a bare provider error (#23768).
    const looseLine = lines.some((line) => !CONTROL_LINE_RE.test(line.trim()));
    const readable = data === "" ? !TURN_EVENTS.has(name) : name === "" || name === "ping";
    return looseLine || !readable || /^[{[]/.test(data) ? INVALID : IGNORE;
  }

  const payload = parsed as JsonPayload;
  if (typeof payload.type !== "string") return untypedVerdict(name, lines, payload);
  if (name !== "" && name !== payload.type) return INVALID;
  return { kind: payload.type === "message_stop" ? "stop" : "pass", lines, payload };
}
