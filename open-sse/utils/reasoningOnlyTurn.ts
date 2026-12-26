import { canonicalKimiProvider } from "../config/kimiProvider.ts";
import { isInternalReasoningPlaceholder } from "./reasoningPlaceholder.ts";

/**
 * True for upstreams that accept a history turn made only of reasoning, sent as `content: ""`
 * next to `reasoning_content`.
 *
 * Only the Moonshot API is listed. It asks for the complete assistant message back in multi-turn
 * conversations, and direct measurements show HTTP 200 for this shape, while an empty text part or
 * a blank turn without reasoning gets HTTP 400 (BerriAI/litellm#58884). For every other target the
 * turn is dropped, which no upstream rejects. Add a provider here only with the same evidence.
 */
export function acceptsReasoningOnlyTurns(provider: unknown): boolean {
  return (
    typeof provider === "string" && canonicalKimiProvider(provider.trim().toLowerCase()) === "kimi"
  );
}

function hasVisibleContent(content: unknown): boolean {
  if (typeof content === "string") return content.trim() !== "";
  if (!Array.isArray(content)) return content !== null && content !== undefined;
  return content.some(
    (part) => part?.type !== "text" || (typeof part.text === "string" && part.text.trim() !== "")
  );
}

/** An assistant turn with real reasoning, no visible content and no `tool_calls` key. */
export function isReasoningOnlyTurn(msg: Record<string, unknown>): boolean {
  const reasoning = msg.reasoning_content;
  return (
    msg.role === "assistant" &&
    (msg.tool_calls === undefined || msg.tool_calls === null) &&
    typeof reasoning === "string" &&
    reasoning.trim() !== "" &&
    !isInternalReasoningPlaceholder(reasoning) &&
    !hasVisibleContent(msg.content)
  );
}
