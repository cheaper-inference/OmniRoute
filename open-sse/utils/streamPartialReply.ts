import { summaryTextTailMarker } from "./streamSummaryHelpers.ts";

/** What the translator state holds of a reply that failed at end of stream. */
type ReplyState = {
  accumulatedContent?: string;
  accumulatedReasoning?: string;
  toolCalls?: Map<unknown, Record<string, unknown>> | null;
};

/**
 * The calls in reply order, each once. A stream that goes through two translators can hold a call
 * under two indexes: its Claude content block and its Responses output item.
 */
function distinctCalls(toolCalls: ReplyState["toolCalls"]) {
  const seen = new Set<unknown>();
  return [...(toolCalls ?? [])]
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([, call]) => call)
    .filter(({ id }) => {
      if (id == null) return true;
      const isNew = !seen.has(id);
      seen.add(id);
      return isNew;
    });
}

/**
 * What had arrived of a cut reply, for the call log of the failed turn. It goes next to the
 * error object and has no finish reason. `undefined` when nothing had arrived.
 */
export function partialReplyBody(state: ReplyState) {
  const content = state.accumulatedContent?.trim();
  const reasoning = state.accumulatedReasoning?.trim();
  // The OpenAI to Claude translator keeps `name` and `argBuffer` instead of `function`.
  const calls = distinctCalls(state.toolCalls).map((call) => ({
    id: call.id ?? null,
    type: call.type ?? "function",
    function: call.function ?? { name: call.name ?? "", arguments: call.argBuffer ?? "" },
  }));
  if (!content && !reasoning && !calls.length) return undefined;
  const message = {
    role: "assistant",
    content: content || null,
    ...(reasoning ? { reasoning_content: reasoning } : {}),
    ...(calls.length ? { tool_calls: calls } : {}),
  };
  return {
    choices: [{ index: 0, message, finish_reason: null }],
    ...summaryTextTailMarker(state.accumulatedContent, state.accumulatedReasoning),
  };
}
