type Payload = Record<string, unknown>;
type TextFrame = { payload: Payload; field: Payload; text: string; index: unknown; wire: string };
type JsonUnit = { source: string; kind: "word" | "joiner" | "other" };

const ASCII_WORD = /[A-Za-z0-9_]/;
const ZERO_WIDTH_SPACE_OR_BOM = /[\u200B\uFEFF]/g;
const JOINER_BETWEEN_ASCII = /(?<=[A-Za-z0-9_])[\u200C\u200D]+(?=[A-Za-z0-9_])/g;
const TRAILING_JOINER = /[\u200C\u200D]+$/;
const LEADING_JOINER = /^[\u200C\u200D]+/;
const JOINER_CHAR = /^[\u200C\u200D]$/;
const JOINER_ESCAPE = /^\\u200[cdCD]$/;
const UNICODE_ESCAPE = /^\\u[0-9a-fA-F]{4}$/;

function textFrame(payload: Payload, wire: string): TextFrame | null {
  const field = payload.type === "content_block_start" ? payload.content_block : payload.delta;
  if (!field || typeof field !== "object" || Array.isArray(field)) return null;
  const record = field as Payload;
  if (record.type !== "text" && record.type !== "text_delta") return null;
  if (typeof record.text !== "string") return null;
  return { payload, field: record, text: record.text, index: payload.index, wire };
}

/**
 * Read a tool-argument delta (`input_json_delta`) from a Claude event.
 *
 * @param payload - Parsed Claude SSE event.
 * @param wire - The event exactly as it would be sent to the client.
 * @returns The frame with `partial_json` as its text, or null for any other event.
 */
function jsonFrame(payload: Payload, wire: string): TextFrame | null {
  if (payload.type !== "content_block_delta") return null;
  const field = payload.delta;
  if (!field || typeof field !== "object" || Array.isArray(field)) return null;
  const record = field as Payload;
  if (record.type !== "input_json_delta" || typeof record.partial_json !== "string") return null;
  return { payload, field: record, text: record.partial_json, index: payload.index, wire };
}

/**
 * Read the unit that starts at `at`: a whole JSON escape, or one character.
 *
 * @param source - JSON text.
 * @param at - Offset of the unit.
 * @returns The unit, or null when an escape is cut off by the end of `source`.
 */
function readJsonUnit(source: string, at: number): JsonUnit | null {
  const char = source[at];
  if (char !== "\\") {
    const kind = ASCII_WORD.test(char) ? "word" : JOINER_CHAR.test(char) ? "joiner" : "other";
    return { source: char, kind };
  }
  const length = source[at + 1] === "u" ? 6 : 2;
  if (at + length > source.length) return null;
  const escape = source.slice(at, at + length);
  return { source: escape, kind: escapeKind(escape) };
}

/**
 * Classify a complete JSON escape by the character it decodes to: `\u200D` is a joiner,
 * `\u006F` is an ASCII word character, anything else (`\n`, `\\`, `\u00E9`) is neither.
 *
 * @param escape - The escape, backslash included.
 * @returns The unit kind.
 */
function escapeKind(escape: string): JsonUnit["kind"] {
  if (JOINER_ESCAPE.test(escape)) return "joiner";
  if (!UNICODE_ESCAPE.test(escape)) return "other";
  const decoded = String.fromCharCode(Number.parseInt(escape.slice(2), 16));
  return ASCII_WORD.test(decoded) ? "word" : "other";
}

/**
 * Split a fragment of tool-argument JSON into units. A JSON escape is one unit, so
 * `\u200D` counts as a joiner and the `n` of `\n` does not count as a word character.
 *
 * @param source - JSON text, possibly starting or ending in the middle of a token.
 * @returns The complete units and an unfinished escape at the end, to be prefixed to the next fragment.
 */
function scanJsonFragment(source: string): { units: JsonUnit[]; rest: string } {
  const units: JsonUnit[] = [];
  let at = 0;
  while (at < source.length) {
    const unit = readJsonUnit(source, at);
    if (!unit) return { units, rest: source.slice(at) };
    units.push(unit);
    at += unit.source.length;
  }
  return { units, rest: "" };
}

/**
 * Track one tool_use block's argument JSON across deltas. A run of U+200C/U+200D,
 * literal or written as a `\u200D` escape, is dropped only between two ASCII word
 * characters (the same rule as for text). A run at the end of a delta waits for the next
 * delta, and so does a cut-off escape; every other byte is kept.
 *
 * @returns `clean` for each delta's `partial_json`, and `release` for whatever is still held.
 */
function createJsonArgumentCleanup() {
  let afterWord = false;
  let held = "";
  let carry = "";

  return {
    clean(fragment: string): string {
      const { units, rest } = scanJsonFragment(carry + fragment);
      carry = rest;
      let cleaned = "";
      for (const unit of units) {
        if (unit.kind === "joiner") {
          if (afterWord) held += unit.source;
          else cleaned += unit.source;
          continue;
        }
        if (unit.kind !== "word") cleaned += held;
        held = "";
        cleaned += unit.source;
        afterWord = unit.kind === "word";
      }
      return cleaned;
    },
    release(): string {
      const output = held + carry;
      afterWord = false;
      held = "";
      carry = "";
      return output;
    },
  };
}

/**
 * Build a client event carrying held-back tool-argument JSON.
 *
 * @param index - Content block index the bytes belong to.
 * @param partialJson - The held JSON text.
 * @returns A complete `content_block_delta` SSE event.
 */
function jsonDeltaWire(index: unknown, partialJson: string): string {
  const payload = {
    type: "content_block_delta",
    index,
    delta: { type: "input_json_delta", partial_json: partialJson },
  };
  return `event: content_block_delta\ndata: ${JSON.stringify(payload)}\n\n`;
}

/**
 * Re-encode a frame with new content, keeping the original bytes when nothing changed.
 *
 * @param frame - The frame as received.
 * @param text - The cleaned content.
 * @param field - Which delta field carries the content (`text` or `partial_json`).
 * @returns The SSE event to send to the client.
 */
function serialize(frame: TextFrame, text: string, field = "text"): string {
  if (text === frame.text) return frame.wire;
  const key = frame.payload.type === "content_block_start" ? "content_block" : "delta";
  const payload = { ...frame.payload, [key]: { ...frame.field, [field]: text } };
  const data = `data: ${JSON.stringify(payload)}`;
  return frame.wire.replace(/^data:.*$/m, () => data);
}

function pendingFrame(index: unknown, text: string): TextFrame {
  const payload = { type: "content_block_delta", index, delta: { type: "text_delta", text } };
  return {
    payload,
    field: payload.delta,
    text,
    index,
    wire: `event: content_block_delta\ndata: ${JSON.stringify(payload)}\n\n`,
  };
}

function startsSignedTurn(payload: Payload): boolean {
  const block = payload.content_block as Payload | undefined;
  return block?.type === "thinking" || block?.type === "redacted_thinking";
}

/** Strip the obfuscation joiner from `previous + text`, returning the cleaned `text` part and any joiner it ends with. */
function cleanText(previous: string, text: string): { cleaned: string; trailing: string } {
  const cleaned = (previous + text)
    .replace(ZERO_WIDTH_SPACE_OR_BOM, "")
    .replace(JOINER_BETWEEN_ASCII, "")
    .slice(previous.length);
  const trailing = cleaned.match(TRAILING_JOINER)?.[0] ?? "";
  return { cleaned: trailing ? cleaned.slice(0, -trailing.length) : cleaned, trailing };
}

export function createClaudeStreamTextCleanup() {
  let signedTurn = false;
  let index: unknown;
  let previous = "";
  let pending: TextFrame | null = null;
  const json = createJsonArgumentCleanup();

  /**
   * Release everything held back, unchanged, and forget the tool-argument context.
   *
   * @returns The events to send before whatever comes next.
   */
  function flush(): string[] {
    const output: string[] = [];
    if (pending) output.push(pending.wire);
    pending = null;
    const held = json.release();
    if (held) output.push(jsonDeltaWire(index, held));
    return output;
  }

  function reset(): string[] {
    const output = flush();
    previous = "";
    index = undefined;
    return output;
  }

  /**
   * A held-back joiner run is dropped when the next visible character continues an
   * ASCII word, kept otherwise. Until a visible character arrives the run keeps growing.
   */
  function resolvePending(next: string): string[] {
    if (!pending) return [];
    const visible = next.replace(ZERO_WIDTH_SPACE_OR_BOM, "").replace(LEADING_JOINER, "");
    if (!visible) return [];
    const obfuscation = ASCII_WORD.test(previous) && ASCII_WORD.test([...visible][0]);
    const output = obfuscation ? [] : [pending.wire];
    pending = null;
    return output;
  }

  function pushText(frame: TextFrame): string[] {
    const output: string[] = [];
    if (index !== frame.index || frame.payload.type === "content_block_start") {
      output.push(...flush());
      previous = "";
    }
    index = frame.index;
    if (!frame.text) return [...output, frame.wire];
    output.push(...resolvePending(frame.text));
    if (pending) {
      // Still unresolved: fold this frame's joiners into the run, emit nothing for it.
      const run = frame.text.replace(ZERO_WIDTH_SPACE_OR_BOM, "");
      pending = pendingFrame(frame.index, pending.text + run);
      return output;
    }
    const { cleaned, trailing } = cleanText(previous, frame.text);
    if (trailing) pending = pendingFrame(frame.index, trailing);
    if (cleaned) previous = [...cleaned].at(-1) ?? previous;
    output.push(serialize(frame, cleaned));
    return output;
  }

  /**
   * Clean one tool-argument delta (see `createJsonArgumentCleanup`).
   *
   * @param frame - An `input_json_delta` frame.
   * @returns The events to send now (possibly none while bytes are held back).
   */
  function pushJson(frame: TextFrame): string[] {
    const output = index === frame.index ? [] : flush();
    index = frame.index;
    const cleaned = json.clean(frame.text);
    if (cleaned === frame.text) output.push(frame.wire);
    else if (cleaned) output.push(serialize(frame, cleaned, "partial_json"));
    return output;
  }

  return {
    flush,
    push(payload: Payload, wire: string): string[] {
      if (payload.type === "message_start") signedTurn = false;
      if (startsSignedTurn(payload)) signedTurn = true;
      if (payload.type === "ping") return [wire];
      if (signedTurn) return [...reset(), wire];
      const text = textFrame(payload, wire);
      if (text) return pushText(text);
      const json = jsonFrame(payload, wire);
      return json ? pushJson(json) : [...reset(), wire];
    },
  };
}
