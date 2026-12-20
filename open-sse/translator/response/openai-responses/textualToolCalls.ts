/**
 * Textual tool calls on the Chat -> Responses stream lane (#23658).
 *
 * Some models write their tool calls into `delta.content` as markup
 * (`<invoke name="…">`, `<atem:invoke …>`, `<invoke …>`, `<minimax:invoke …>`, optionally
 * wrapped in a `<…:function_calls>` envelope, or `<tool_call>` / `TOOL_CALL name:`) instead
 * of structured `tool_calls`. The Claude lanes already convert that markup with
 * extractXmlInvokeBlocks; these helpers do the same for the Responses translator: strip the
 * markup from the visible text, queue the calls, and hand them back as Chat `tool_calls`
 * deltas when the turn finishes.
 */
import { extractXmlInvokeBlocks } from "../../helpers/xmlToolCalls.ts";

type TextualToolCall = ReturnType<typeof extractXmlInvokeBlocks>["toolCalls"][number];

export type TextualToolCallState = {
  _xmlInvokeBuffer?: string;
  _xmlEnvelopeOpen?: boolean;
  _pendingTextualToolCalls?: TextualToolCall[];
  funcNames?: Record<string, unknown>;
};

/** A Chat Completions `tool_calls` delta entry, the shape the translator's emitToolCall reads. */
export type ChatToolCallDelta = {
  index: number;
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

/**
 * Remove textual tool-call markup from one chunk of visible text and queue the calls it held.
 * A tag cut by the chunk boundary stays in `state._xmlInvokeBuffer` until the next chunk.
 *
 * @param state - The Responses translator stream state.
 * @param text - Visible text of this chunk (after reasoning has been split off).
 * @returns The text with every complete tool call removed.
 */
export function extractTextualToolCalls(state: TextualToolCallState, text: string): string {
  const { cleaned, toolCalls } = extractXmlInvokeBlocks(text, state);
  if (toolCalls.length > 0) {
    state._pendingTextualToolCalls = [...(state._pendingTextualToolCalls ?? []), ...toolCalls];
  }
  return cleaned;
}

/**
 * Take the text still held for a possibly-cut tag. No further chunk can complete it once the
 * turn ends, so it was prose and must reach the client.
 *
 * @param state - The Responses translator stream state.
 * @returns The held text ("" when nothing is held); the buffer is cleared.
 */
export function takeHeldTextualToolCallText(state: TextualToolCallState): string {
  const held = state._xmlInvokeBuffer ?? "";
  state._xmlInvokeBuffer = "";
  return held;
}

/**
 * Take the queued textual tool calls as Chat `tool_calls` deltas. When the upstream already
 * sent structured tool calls this turn, the textual copies are dropped so a call never runs
 * twice.
 *
 * @param state - The Responses translator stream state.
 * @returns The calls to emit, indexed from 0; the queue is cleared.
 */
export function takePendingTextualToolCalls(state: TextualToolCallState): ChatToolCallDelta[] {
  const pending = state._pendingTextualToolCalls ?? [];
  state._pendingTextualToolCalls = [];
  if (Object.keys(state.funcNames ?? {}).length > 0) return [];
  return pending.map((call, index) => ({
    index,
    id: call.id,
    type: "function",
    function: { name: call.name, arguments: JSON.stringify(call.args ?? {}) },
  }));
}
