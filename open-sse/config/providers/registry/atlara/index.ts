import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.atlara.ai/v1";

export const atlaraProvider = buildOpenAiCompatibleRegistryEntry({
  id: "atlara",
  alias: "atl",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    { id: "DeepSeek-V4.1-Flash", name: "DeepSeek V4.1 Flash", supportsVision: true },
    { id: "GLM-5.3", name: "GLM 5.3" },
    { id: "qwen/qwen3.8-27b", name: "Qwen 3.8 27B" },
    { id: "claude-haiku-5.5", name: "Claude Haiku 5.5", supportsVision: true },
    { id: "sonnet-5.5", name: "Claude Sonnet 5.5", supportsVision: true },
    { id: "gpt-sol-6.2", name: "GPT Sol 6.2", supportsVision: true },
  ],
});
