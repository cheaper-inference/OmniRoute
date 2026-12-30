export function buildSynthesizedTextStream(
  content: string,
  model: string,
  id: string,
  created: number
): Response {
  return buildSynthesizedDeltaStream(content ? [{ content }] : [], "stop", model, id, created);
}

export function buildSynthesizedDeltaStream(
  deltas: readonly Record<string, unknown>[],
  finishReason: string,
  model: string,
  id: string,
  created: number
): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      function emit(delta: Record<string, unknown>, finish_reason: string | null) {
        const chunk = {
          id,
          object: "chat.completion.chunk",
          created,
          model,
          choices: [{ index: 0, delta, finish_reason }],
        };
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
      }
      emit({ role: "assistant" }, null);
      for (const delta of deltas) emit(delta, null);
      emit({}, finishReason);
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}
