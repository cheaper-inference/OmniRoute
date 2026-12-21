export function nativeResponsesReply(model: string, text: string, stream = false): Response {
  const response = {
    id: `resp_${crypto.randomUUID()}`,
    object: "response",
    model,
    status: "completed",
    output: [
      {
        id: "msg_fixture",
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text, annotations: [] }],
      },
    ],
    usage: { input_tokens: 8, output_tokens: 8, total_tokens: 16 },
  };
  if (!stream) return Response.json(response);
  const events = [
    { type: "response.created", response: { ...response, status: "in_progress", output: [] } },
    { type: "response.output_text.delta", output_index: 0, content_index: 0, delta: text },
    { type: "response.completed", response },
  ];
  return new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(""), {
    headers: { "content-type": "text/event-stream" },
  });
}
