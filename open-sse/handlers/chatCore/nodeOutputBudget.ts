/**
 * Output budget of an Anthropic-compatible node (vLLM and others): its window is all the room a
 * request has. The translators add a default max_tokens and a thinking budget after the final
 * gate, so both are fitted here into the room that the input leaves.
 */
import { FORMATS } from "../../translator/formats.ts";

export function isWindowBoundNode(provider: string | undefined, targetFormat: string): boolean {
  return targetFormat === FORMATS.CLAUDE && !!provider?.startsWith("anthropic-compatible-");
}

export function fitNodeOutputBudget<T extends Record<string, unknown>>(
  body: T,
  provider: string,
  targetFormat: string,
  room: number
): T {
  if (!isWindowBoundNode(provider, targetFormat) || !(Number(body.max_tokens) >= room)) return body;
  const next: Record<string, unknown> = { ...body, max_tokens: room };
  const thinking = body.thinking as { budget_tokens?: unknown } | undefined;
  if (typeof thinking?.budget_tokens === "number") {
    // 1024 is Anthropic's smallest thinking budget, and also the room kept for the answer.
    const budget = Math.min(thinking.budget_tokens, room - 1024);
    if (budget >= 1024) next.thinking = { ...thinking, budget_tokens: budget };
    else delete next.thinking;
  }
  return next as T;
}
