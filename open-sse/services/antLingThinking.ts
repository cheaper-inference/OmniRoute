type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

const OFF_EFFORTS: ReadonlySet<string> = new Set(["none", "off"]);

function asksForNoThinking(effort: unknown): boolean {
  return typeof effort === "string" && OFF_EFFORTS.has(effort.trim().toLowerCase());
}

/**
 * Write the client's thinking choice the way Ant Ling reads it.
 *
 * Ling thinks by default and has one switch, `thinking: {type: "enabled" | "disabled"}`, with no
 * effort levels (https://developer.ant-ling.com/en/docs/api-reference/chat/openai/). Its DeepSeek
 * Harness guide adds that an "off" which reaches it in any other form leaves thinking on.
 *
 *   - a `thinking` object is cut down to its `type`; anything but `disabled` is `enabled`
 *   - without one, an effort of `none` or `off` becomes `disabled`
 *   - any other effort adds nothing, because thinking is already on
 *   - `reasoning_effort` and `reasoning` are removed: Ling does not document them
 *
 * The Anthropic-compatible endpoint documents the same switch, so both request formats use this.
 * A body that names no thinking choice is returned as it is.
 */
export function normalizeAntLingThinking<T extends JsonRecord>(body: T): T {
  const thinking = asRecord(body.thinking);
  const reasoning = asRecord(body.reasoning);
  if (!thinking && body.reasoning_effort === undefined && body.reasoning === undefined) return body;

  const { reasoning_effort: effort, reasoning: _reasoning, ...rest } = body as JsonRecord;
  if (thinking) {
    rest.thinking = { type: thinking.type === "disabled" ? "disabled" : "enabled" };
  } else if (asksForNoThinking(effort) || asksForNoThinking(reasoning?.effort)) {
    rest.thinking = { type: "disabled" };
  }
  return rest as T;
}
