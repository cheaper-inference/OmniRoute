type ResponsesMessageInput = { role?: unknown; phase?: unknown; content?: unknown };

/** Select the Responses input before normalization. Also used on a copy for admission. */
export function applyCodexInputFallback(body: Record<string, unknown>) {
  // Issue #1832 & #1853: Map messages to input for clients like Cursor 5.5 that use responses/compact but send messages instead of input.
  // This MUST run before convertSystemToDeveloperRole.
  if (!body.input && Array.isArray(body.messages)) {
    body.input = body.messages.map((msg: ResponsesMessageInput) => ({
      type: "message",
      role: typeof msg.role === "string" ? msg.role : "user",
      ...(typeof msg.phase === "string" ? { phase: msg.phase } : {}),
      content:
        typeof msg.content === "string"
          ? [{ type: "input_text", text: msg.content }]
          : Array.isArray(msg.content)
            ? msg.content.map((contentPart: unknown) => {
                if (
                  contentPart &&
                  typeof contentPart === "object" &&
                  !Array.isArray(contentPart) &&
                  (contentPart as Record<string, unknown>).type === "text"
                ) {
                  return {
                    type: "input_text",
                    text: (contentPart as Record<string, unknown>).text,
                  };
                }
                return contentPart;
              })
            : [],
    }));
  } else if (!body.input && typeof body.prompt === "string" && body.prompt.trim()) {
    // Issue #1872: Cursor occasionally passes the request as `prompt` instead of `messages`.
    body.input = [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: body.prompt }],
      },
    ];
  } else if (!body.input && Array.isArray(body.prompt)) {
    body.input = body.prompt.map((p: unknown) => ({
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: typeof p === "string" ? p : JSON.stringify(p) }],
    }));
  }
}
