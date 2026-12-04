type Payload = Record<string, unknown>;
type TextFrame = { payload: Payload; field: Payload; text: string; index: unknown; wire: string };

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

  return {
    flush,
    push(payload: Payload, wire: string): string[] {
      const block = payload.content_block as Payload | undefined;
      if (payload.type === "message_start") signedTurn = false;
      if (block?.type === "thinking" || block?.type === "redacted_thinking") signedTurn = true;
      if (payload.type === "ping") return [wire];
      const frame = signedTurn ? null : textFrame(payload, wire);
      if (!frame) {
        const output = flush();
        previous = "";
        index = undefined;
        return [...output, wire];
      }
      const output: string[] = [];
      if (index !== frame.index || payload.type === "content_block_start") {
        output.push(...flush());
        previous = "";
      }
      index = frame.index;
      if (!frame.text) return [...output, wire];
      if (pending) {
        const next = [...frame.text][0];
        const obfuscation = /[A-Za-z0-9_]/.test(previous) && /[A-Za-z0-9_]/.test(next);
        if (!obfuscation) output.push(pending.wire);
        pending = null;
      }
      let cleaned = (previous + frame.text)
        .replace(/[\u200B\uFEFF]/g, "")
        .replace(/(?<=[A-Za-z0-9_])[\u200C\u200D]+(?=[A-Za-z0-9_])/g, "")
        .slice(previous.length);
      const trailing = cleaned.match(/[\u200C\u200D]+$/)?.[0];
      if (trailing) {
        cleaned = cleaned.slice(0, -trailing.length);
        pending = {
          ...frame,
          text: trailing,
          field: { type: "text_delta", text: trailing },
          payload: {
            type: "content_block_delta",
            index: frame.index,
            delta: { type: "text_delta", text: trailing },
          },
          wire: `event: content_block_delta\ndata: ${JSON.stringify({ type: "content_block_delta", index: frame.index, delta: { type: "text_delta", text: trailing } })}\n\n`,
        };
      }
      if (cleaned) previous = [...cleaned].at(-1) ?? previous;
      output.push(serialize(frame, cleaned));
      return output;
    },
  };
}
