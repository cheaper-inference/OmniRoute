import { logger } from "../../utils/logger.ts";

const outputLog = logger("GEMINI_OUTPUT");

/**
 * Lower `maxOutputTokens` to what one non-streaming call can return, for a model that allows less
 * there than when streaming (`limit`, `maxOutputTokensNonStreaming` in the model spec). Google
 * documents a 400 for a higher value; where it is accepted, the answer still stops at that limit,
 * with a finish reason that asks for another call. Streaming calls, and models without that limit,
 * keep the value they have. `requested` is the client's own limit, logged when it is lowered.
 */
export function capNonStreamingOutput(
  generationConfig: { maxOutputTokens?: unknown },
  call: { model: string; stream: boolean; limit: number | undefined; requested: unknown }
): void {
  const { model, stream, limit, requested } = call;
  const current = generationConfig.maxOutputTokens;
  if (stream || limit === undefined || typeof current !== "number" || current <= limit) return;
  generationConfig.maxOutputTokens = limit;
  if (typeof requested === "number") {
    outputLog.info("Lowered the output limit of a non-streaming request", {
      model,
      requested,
      limit,
    });
  }
}
