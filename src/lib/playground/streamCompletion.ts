// A clean HTTP EOF does not prove the provider completed a streamed turn.
export function isTerminalStreamFrame(frame: unknown): boolean {
  if (frame === "[DONE]") return true;
  if (!frame || typeof frame !== "object") return false;
  const event = frame as { type?: string; choices?: Array<{ finish_reason?: string | null }> };
  // All nonempty Chat Completions finish reasons identify a terminal frame,
  // including length limits. Responses has its own explicit completion event.
  const reason = event.choices?.[0]?.finish_reason;
  return event.type === "response.completed" || (typeof reason === "string" && reason.length > 0);
}

export function isInterruptedStream(finished: boolean, text: string): boolean {
  return !finished && text.length > 0;
}

// SSE permits a data field with or without a space after the colon.
export function readStreamDataLine(line: string): string | null {
  return line.startsWith("data:") ? line.slice(5).trim() : null;
}
