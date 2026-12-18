import { randomBytes } from "node:crypto";
import { z } from "zod";
import { cheaperinferenceProvider as provider } from "../config/providers/registry/cheaperinference/index.ts";
import { CheaperInferenceExecutor } from "../executors/cheaperinference.ts";
import type { ModelAvailabilityDispatch } from "../utils/modelAvailabilityTypes.ts";

const TOKEN_LIMIT = 128;
const connectionFormat = z.object({ targetFormat: z.string().optional() });

function reject(): never {
  throw new Error("Benchmark dispatch rejected.");
}

function surface(url: string) {
  if (url === provider.responsesBaseUrl) return "openai-responses";
  if (url === provider.messagesUrl) return "claude";
  if (url === provider.baseUrl) return "openai";
  return reject();
}

/** Run the native executor before saving the key. Never import connection URLs, headers or prompts. */
export async function handleCheaperInferenceBenchmark(
  model: string,
  apiKey: string,
  providerSpecificData: unknown,
  signal: AbortSignal,
  observeModelAvailability?: ModelAvailabilityDispatch
) {
  const credentials = {
    apiKey,
    providerSpecificData: connectionFormat.parse(providerSpecificData ?? {}),
  };
  const executor = new CheaperInferenceExecutor();
  const url = executor.buildUrl(model, false, 0, credentials);
  const format = surface(url);
  const answer = `OK${randomBytes(4).toString("hex")}`;
  const prompt = `Reply with exactly: ${answer}`;
  const body =
    format === "openai-responses"
      ? { model, stream: false, store: false, input: prompt, max_output_tokens: TOKEN_LIMIT }
      : {
          model,
          stream: false,
          messages: [{ role: "user", content: prompt }],
          max_tokens: TOKEN_LIMIT,
        };

  let dispatched = false;
  const result = await executor.execute({
    model,
    body,
    credentials,
    stream: false,
    signal,
    skipUpstreamRetry: true,
    nonReplayableRequest: true,
    observeModelAvailability,
    validationDispatch: {
      reject,
      beforeFetch(attempt) {
        // This fence also blocks per-field recovery retries and forces redirect: "error".
        if (
          dispatched ||
          attempt.url !== url ||
          attempt.model !== model ||
          attempt.provider !== provider.id
        )
          reject();
        dispatched = true;
      },
    },
  });
  if (!dispatched) reject();
  return { format, answer, response: "response" in result ? result.response : result };
}
