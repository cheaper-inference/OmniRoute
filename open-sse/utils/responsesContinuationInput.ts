// Normalize the Responses shorthand only for history, leaving the wire request alone.
export function continuationInput(input: unknown): unknown[] | undefined {
  if (Array.isArray(input)) return input;
  if (typeof input === "string") return [{ type: "message", role: "user", content: input }];
  return undefined;
}

// A raw turn with a previous id is only a delta. Only a locally reconstructed
// effectiveInput can make that turn a complete starting point for another call.
export function storedContinuationInput(raw?: { effectiveInput?: unknown; body?: unknown } | null) {
  if (Array.isArray(raw?.effectiveInput)) return raw.effectiveInput;
  const body = raw?.body;
  if (!body || typeof body !== "object" || !("input" in body)) return undefined;
  if ("previous_response_id" in body && typeof body.previous_response_id === "string") {
    return undefined;
  }
  return Array.isArray(body.input) ? body.input : undefined;
}
