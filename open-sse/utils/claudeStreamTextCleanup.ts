type Payload = Record<string, unknown>;
type TextFrame = { payload: Payload; field: Payload; text: string; index: unknown; wire: string };

const ASCII_WORD = /[A-Za-z0-9_]/;
const ZERO_WIDTH_SPACE_OR_BOM = /[\u200B\uFEFF]/g;
const JOINER_BETWEEN_ASCII = /(?<=[A-Za-z0-9_])[\u200C\u200D]+(?=[A-Za-z0-9_])/g;
const TRAILING_JOINER = /[\u200C\u200D]+$/;
const LEADING_JOINER = /^[\u200C\u200D]+/;

function textFrame(payload: Payload, wire: string): TextFrame | null {
  const field = payload.type === "content_block_start" ? payload.content_block : payload.delta;
  if (!field || typeof field !== "object" || Array.isArray(field)) return null;
  const record = field as Payload;
  if (record.type !== "text" && record.type !== "text_delta") return null;
  if (typeof record.text !== "string") return null;
  return { payload, field: record, text: record.text, index: payload.index, wire };
}

function serialize(frame: TextFrame, text: string): string {
  if (text === frame.text) return frame.wire;
  const key = frame.payload.type === "content_block_start" ? "content_block" : "delta";
  const payload = { ...frame.payload, [key]: { ...frame.field, text } };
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

  function flush(): string[] {
    if (!pending) return [];
    const output = pending.wire;
    pending = null;
    return [output];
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

  return {
    flush,
    push(payload: Payload, wire: string): string[] {
      if (payload.type === "message_start") signedTurn = false;
      if (startsSignedTurn(payload)) signedTurn = true;
      if (payload.type === "ping") return [wire];
      const frame = signedTurn ? null : textFrame(payload, wire);
      return frame ? pushText(frame) : [...reset(), wire];
    },
  };
}
