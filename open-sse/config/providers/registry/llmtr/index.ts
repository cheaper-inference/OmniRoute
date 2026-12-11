import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const LLMTR_CHAT_URL = "https://llmtr.com/v1/chat/completions";
export const LLMTR_MODELS_URL = "https://llmtr.com/v1/models";
export const LLMTR_VALIDATION_MODEL = "qwen/qwen3.8-27b-free";

export const llmtrProvider = buildOpenAiCompatibleRegistryEntry({
  id: "llmtr",
  alias: "lt",
  baseUrl: LLMTR_CHAT_URL,
  modelsUrl: LLMTR_MODELS_URL,
  passthroughModels: true,
  models: [
    { id: LLMTR_VALIDATION_MODEL, name: "Qwen3.8 27B (free)" },
    { id: "llmtr/qwen3-8-27b", name: "Qwen 3.8 27B" },
  ],
});
