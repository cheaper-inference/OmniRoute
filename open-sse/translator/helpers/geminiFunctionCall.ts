import type { createGeminiToolCallIdPairing } from "./geminiToolCallIds.ts";

export function geminiFunctionCallToOpenAI(
  call: { id?: unknown; name?: unknown; args?: unknown },
  toolCallIds: ReturnType<typeof createGeminiToolCallIdPairing>
) {
  return {
    id: toolCallIds.callId(call),
    type: "function",
    function: {
      name: call.name,
      arguments: JSON.stringify(call.args || {}),
    },
  };
}
