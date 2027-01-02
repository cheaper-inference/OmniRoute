// Both ordinary replies and buffered tool parsing use the same JSON envelope.
// Each executor estimates usage from its own provider-specific text.
export function buildWebChatCompletion({
  id,
  created,
  model,
  answer,
  reasoning,
  promptTokens,
  completionTokens,
}: {
  id: string;
  created: number;
  model: string;
  answer: string;
  reasoning: string;
  promptTokens: number;
  completionTokens: number;
}): Response {
  return new Response(
    JSON.stringify({
      id,
      object: "chat.completion",
      created,
      model,
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: answer,
            ...(reasoning ? { reasoning_content: reasoning } : {}),
          },
          finish_reason: "stop",
        },
      ],
      usage: {
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: promptTokens + completionTokens,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
