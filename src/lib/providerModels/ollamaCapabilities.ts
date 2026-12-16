import { z } from "zod";

type JsonRecord = Record<string, unknown>;

const ollamaShowResponseSchema = z
  .object({
    capabilities: z.array(z.string().max(64)).max(32).optional(),
  })
  .passthrough();

// GGUF metadata is a flat map: `general.architecture` names the key
// `<architecture>.context_length`. That value is the model's trained window.
// A server PARAMETER num_ctx can be smaller at runtime and is not a substitute
// for a missing or invalid architecture window.
const ollamaArchitectureNameSchema = z
  .string()
  .trim()
  .min(1)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);
const ollamaArchitectureContextLengthSchema = z.number().int().positive().max(4_294_967_295);

const OLLAMA_CAPABILITY_TO_ENDPOINT: Readonly<Record<string, string>> = {
  completion: "chat",
  embedding: "embeddings",
  image: "images",
};

const MAX_CONCURRENT_SHOW_REQUESTS = 4;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

export function buildOllamaShowUrl(openAiBaseUrl: string): string {
  let base = openAiBaseUrl.trim();
  while (base.endsWith("/")) base = base.slice(0, -1);
  base = base.replace(/\/(?:chat\/completions|completions|embeddings|images\/generations)$/i, "");
  if (base.endsWith("/v1")) base = base.slice(0, -3);
  // Hosted Ollama lists its models at /api/tags (#16823); deriving the show URL
  // from the discovery URL must land on /api/show there too (#22994).
  if (base.endsWith("/api/tags")) base = base.slice(0, -"/api/tags".length);
  return `${base}/api/show`;
}

function readOllamaArchitectureContextLength(showResponse: unknown): number | undefined {
  const modelInfo = asRecord(asRecord(showResponse).model_info);
  const architecture = ollamaArchitectureNameSchema.safeParse(modelInfo["general.architecture"]);
  if (!architecture.success) return undefined;
  const contextLength = ollamaArchitectureContextLengthSchema.safeParse(
    modelInfo[`${architecture.data}.context_length`]
  );
  return contextLength.success ? contextLength.data : undefined;
}

function withOllamaShowContext(record: JsonRecord, showResponse: unknown): JsonRecord {
  const contextLength = readOllamaArchitectureContextLength(showResponse);
  if (contextLength === undefined) return record;
  return { ...record, context_length: contextLength };
}

function ollamaApiFormat(supportedEndpoints: readonly string[]): string {
  if (supportedEndpoints.includes("chat")) return "chat-completions";
  if (supportedEndpoints.includes("embeddings")) return "embeddings";
  return "images-generations";
}

function readOllamaCapabilityPatch(showResponse: unknown): JsonRecord | null {
  const parsed = ollamaShowResponseSchema.safeParse(showResponse);
  if (!parsed.success || !parsed.data.capabilities) return null;

  const capabilities = Array.from(
    new Set(parsed.data.capabilities.map((value) => value.trim().toLowerCase()).filter(Boolean))
  );
  const supportedEndpoints = Array.from(
    new Set(
      capabilities
        .map((capability) => OLLAMA_CAPABILITY_TO_ENDPOINT[capability])
        .filter((endpoint): endpoint is string => Boolean(endpoint))
    )
  );
  if (supportedEndpoints.length === 0) return null;

  return {
    apiFormat: ollamaApiFormat(supportedEndpoints),
    supportedEndpoints,
    ...(capabilities.includes("vision") ? { supportsVision: true } : {}),
    ...(capabilities.includes("tools") ? { supportsTools: true } : {}),
    ...(capabilities.includes("thinking") ? { supportsThinking: true } : {}),
  };
}

export function applyOllamaShowCapabilities(model: unknown, showResponse: unknown): JsonRecord {
  const record = withOllamaShowContext(asRecord(model), showResponse);
  const patch = readOllamaCapabilityPatch(showResponse);
  return patch ? { ...record, ...patch } : record;
}

export async function enrichOllamaModelsWithCapabilities(
  models: unknown[],
  fetchShow: (modelId: string) => Promise<unknown | null>
): Promise<JsonRecord[]> {
  const output: JsonRecord[] = new Array(models.length);
  let nextIndex = 0;

  const worker = async () => {
    while (nextIndex < models.length) {
      const index = nextIndex++;
      const model = asRecord(models[index]);
      const modelId =
        typeof model.id === "string"
          ? model.id
          : typeof model.name === "string"
            ? model.name
            : typeof model.model === "string"
              ? model.model
              : null;
      if (!modelId) {
        output[index] = model;
        continue;
      }
      try {
        output[index] = applyOllamaShowCapabilities(model, await fetchShow(modelId));
      } catch {
        output[index] = model;
      }
    }
  };

  const workerCount = Math.min(MAX_CONCURRENT_SHOW_REQUESTS, Math.max(1, models.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return output;
}
