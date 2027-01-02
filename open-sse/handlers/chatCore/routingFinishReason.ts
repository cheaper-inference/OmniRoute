function readFinishReason(item: unknown): string | null {
  if (!item || typeof item !== "object") return null;
  const reason = (item as Record<string, unknown>).finish_reason;
  return typeof reason === "string" ? reason : null;
}

/**
 * Best-effort finish_reason extraction from a (possibly translated) response
 * body for routing-event telemetry. Returns null when the shape is unknown.
 */
export function routingFinishReason(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const choices = record.choices;
  if (Array.isArray(choices)) {
    const reason = readFinishReason(choices[0]);
    if (reason !== null) return reason;
  }
  const output = record.output;
  if (!Array.isArray(output)) return null;
  for (const item of output) {
    const reason = readFinishReason(item);
    if (reason !== null) return reason;
  }
  return null;
}
