import type { buildToolAwareResult } from "../translator/webTools.ts";

export function bufferedToolCompletion(
  id: string,
  created: number,
  model: string,
  result: string | ReturnType<typeof buildToolAwareResult>
): Response {
  const { content, toolCalls, finishReason } =
    typeof result === "string"
      ? { content: result, toolCalls: null, finishReason: "stop" }
      : result;
  const choice = toolCalls
    ? {
        index: 0,
        message: { role: "assistant", content: null, tool_calls: toolCalls },
        finish_reason: finishReason,
      }
    : { index: 0, message: { role: "assistant", content }, finish_reason: "stop" };

  return new Response(
    JSON.stringify({
      id,
      object: "chat.completion",
      created,
      model,
      choices: [choice],
      ...(toolCalls ? {} : { usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 } }),
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
