import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.akashml.com/v1";

export const akashmlProvider = buildOpenAiCompatibleRegistryEntry({
  id: "akashml",
  alias: "akashml",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  // The ids carry the model owner's name, so they are reached only as akashml/<model>.
  models: [
    { id: "zai-org/GLM-5.3", name: "GLM 5.3" },
    { id: "moonshotai/Kimi-K3.1-Pro", name: "Kimi K3.1 Pro" },
    { id: "openai/gpt-oss-120b", name: "gpt-oss 120B" },
    { id: "openai/gpt-oss-20b", name: "gpt-oss 20B" },
    { id: "meta-llama/Llama-3.3-70B-Instruct", name: "Llama 3.3 70B Instruct" },
    { id: "Qwen/Qwen3.6-35B-A3B", name: "Qwen3.6 35B A3B" },
    { id: "Qwen/Qwen3.8-27B", name: "Qwen3.8 27B" },
    { id: "Qwen/Qwen4-35B-A3B", name: "Qwen4 35B A3B" },
    { id: "Amazon-FMR/Ergo", name: "Ergo" },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
});
