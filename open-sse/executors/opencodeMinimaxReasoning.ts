/**
 * MiniMax M3 on OpenCode Zen and Go: with reasoning requested the endpoint wants
 * `thinking: {type: "adaptive"}` and `reasoning_split: true`, so the reasoning comes back in
 * `reasoning_content` and not inline in `content` (Crush v0.105.0 `coordinator.go`). A field the
 * client already set is never overwritten. Chat-completions bodies only (the Go lane that speaks
 * the Claude wire has no `reasoning_split`).
 */
const MINIMAX_MODEL = /(?:^|\/)minimax-m3(?:$|[-.])/i;

function asksForReasoning(body: Record<string, unknown>): boolean {
  const effort = body.reasoning_effort;
  return typeof effort === "string" && effort !== "" && effort.toLowerCase() !== "none";
}

export function applyOpencodeMinimaxReasoning(
  model: string,
  body: unknown,
  targetFormat: string
): unknown {
  if (targetFormat !== "openai" || !MINIMAX_MODEL.test(model)) return body;
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const record = body as Record<string, unknown>;
  if (!asksForReasoning(record)) return body;
  const next = { ...record };
  if (next.thinking === undefined) next.thinking = { type: "adaptive" };
  if (next.reasoning_split === undefined) next.reasoning_split = true;
  return next;
}
