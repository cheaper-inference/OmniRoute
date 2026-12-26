// Opus/Sonnet 5.5 and 5.6, Fable 5.1/5.2 and Mythos 5.1 answer 400 to a forced tool_choice.
// Match the id itself so every spelling a host can serve (dotted, dated, @-versioned,
// provider-prefixed, Bedrock -v1:0) is covered, not only the spec-table keys.
const FORCED_TOOL_CHOICE_REJECTING_ID =
  /(?:^|[/.])claude-(?:(?:opus|sonnet)-5[-.][56]|fable-5[-.][12]|mythos-5[-.]1)(?!\d)/i;

/** True when the model id belongs to a family that rejects forced tool choices. */
export function modelIdRejectsForcedToolChoice(modelId: string | null | undefined): boolean {
  return typeof modelId === "string" && FORCED_TOOL_CHOICE_REJECTING_ID.test(modelId);
}

/**
 * True when a `tool_choice` forces a tool call: `"required"` / `"any"`, or an object of
 * type `any`, `tool` or `function` (a named tool). `"auto"`, `"none"` and unset are not forced.
 */
export function isForcedToolChoice(toolChoice: unknown): boolean {
  return (
    toolChoice === "required" ||
    toolChoice === "any" ||
    (toolChoice !== null &&
      typeof toolChoice === "object" &&
      !Array.isArray(toolChoice) &&
      ["any", "tool", "function"].includes(
        String((toolChoice as Record<string, unknown>).type || "").toLowerCase()
      ))
  );
}
