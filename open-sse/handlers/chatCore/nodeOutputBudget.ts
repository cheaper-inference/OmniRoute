/**
 * Output budget of an Anthropic-compatible node (vLLM and others): its window is all the room a
 * request has. The translators add a default max_tokens and a thinking budget after the final
 * gate, so both are fitted here into the room that the input leaves.
 */
import { FORMATS } from "../../translator/formats.ts";
import { dropClearThinkingEdits } from "../../translator/helpers/claudeHelper.ts";

/** Anthropic's smallest thinking budget, and also the least room an answer needs. */
export const MIN_NODE_OUTPUT_TOKENS = 1024;

type Logger = { info?: (...args: unknown[]) => void } | null | undefined;

export function isWindowBoundNode(provider: string | undefined, targetFormat: string): boolean {
  return targetFormat === FORMATS.CLAUDE && !!provider?.startsWith("anthropic-compatible-");
}

/**
 * The answer keeps the tokens asked for beside the thinking budget, up to half of the room. When
 * max_tokens no longer covers the budget, that share is unknown and the answer gets the half.
 */
function answerRoom(asked: number, room: number): number {
  const half = Math.floor(room / 2);
  return Math.max(MIN_NODE_OUTPUT_TOKENS, asked > 0 ? Math.min(asked, half) : half);
}

export function fitNodeOutputBudget<T extends Record<string, unknown>>(
  body: T,
  provider: string,
  targetFormat: string,
  room: number,
  log?: Logger
): T {
  if (!isWindowBoundNode(provider, targetFormat) || !(Number(body.max_tokens) >= room)) return body;
  const next: Record<string, unknown> = { ...body, max_tokens: room };
  const changes = body.max_tokens === room ? [] : [`max_tokens ${body.max_tokens} -> ${room}`];
  const thinking = body.thinking as { budget_tokens?: unknown } | undefined;
  if (typeof thinking?.budget_tokens === "number") {
    const budget = Math.min(
      thinking.budget_tokens,
      room - answerRoom(Number(body.max_tokens) - thinking.budget_tokens, room)
    );
    const fits = budget >= MIN_NODE_OUTPUT_TOKENS;
    if (fits) next.thinking = { ...thinking, budget_tokens: budget };
    else {
      delete next.thinking;
      dropClearThinkingEdits(next);
    }
    if (budget !== thinking.budget_tokens) {
      changes.push(`thinking budget ${thinking.budget_tokens} -> ${fits ? budget : "off"}`);
    }
  }
  if (changes.length > 0) {
    log?.info?.("CONTEXT", `Fitted the output to the window of ${provider}: ${changes.join(", ")}`);
  }
  return next as T;
}
