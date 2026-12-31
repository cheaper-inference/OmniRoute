/**
 * OpenAI Responses answers 400 to max_output_tokens below 16. Title generation, probes and cache
 * warm-ups send 1-10, so a smaller positive value is raised to the floor on the OpenAI-hosted
 * Responses targets (`openai`, `azure-openai`, `azure-ai`). Other providers and larger values are
 * unchanged.
 *
 * It runs twice: when the request is translated, and again after a model's saved request
 * defaults are written to the wire, because a saved `maxTokens` can set the value after the
 * translation has already run.
 */
const RESPONSES_MIN_OUTPUT_TOKENS = 16;
const RESPONSES_FLOOR_PROVIDERS = new Set(["openai", "azure-openai", "azure-ai"]);

export function raiseResponsesOutputFloor(body: unknown, provider: unknown): void {
  if (typeof provider !== "string" || !RESPONSES_FLOOR_PROVIDERS.has(provider)) return;
  const record = body as { max_output_tokens?: unknown } | null;
  const value = record?.max_output_tokens;
  if (record && typeof value === "number" && value > 0 && value < RESPONSES_MIN_OUTPUT_TOKENS) {
    record.max_output_tokens = RESPONSES_MIN_OUTPUT_TOKENS;
  }
}
