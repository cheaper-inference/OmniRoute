function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/** Read only the bound from the wire payload. The payload never enters the attempt record. */
export function readOrchestrationOutputLimit(value: unknown): number | undefined {
  const body = record(value);
  const formatLimit = record(body.generationConfig).maxOutputTokens;
  const limit =
    body.max_output_tokens ?? body.max_completion_tokens ?? body.max_tokens ?? formatLimit;
  return typeof limit === "number" && Number.isFinite(limit) && limit > 0
    ? Math.ceil(limit)
    : undefined;
}
