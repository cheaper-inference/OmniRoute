import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_BASE_URL = "https://api.lunomi.io/v1";

export const lunomiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "lunomi",
  alias: "lunomi",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  // The live catalog is scoped to the API key. These models are the offline fallback.
  models: [
    { id: "deepseek-v4.1-flash-uncensored", name: "DeepSeek V4.1 Flash Uncensored" },
    {
      id: "deepseek-v4.1-flash-uncensored-nothink",
      name: "DeepSeek V4.1 Flash Uncensored (No-Think)",
    },
    { id: "qwen4-35b-a3b-uncensored", name: "Qwen4 35B A3B Uncensored" },
    { id: "qwen4-35b-a3b-uncensored-nothink", name: "Qwen4 35B A3B Uncensored (No-Think)" },
  ],
});
