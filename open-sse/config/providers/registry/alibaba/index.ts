import { buildDashScopeTextModels } from "../../dashScopeTextModels.ts";
import type { RegistryEntry, RegistryModel } from "../../shared.ts";

export const ALIBABA_MODEL_STUDIO_MODELS: RegistryModel[] = buildDashScopeTextModels({
  qwen37Max: { id: "qwen3.7-max", name: "Qwen3.7 Max" },
  qwen35Plus: { id: "qwen3.5-plus", name: "Qwen3.5 Plus" },
});

export const alibabaProvider: RegistryEntry = {
  id: "alibaba",
  alias: "ali",
  format: "openai",
  executor: "default",
  baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions",
  modelsUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  models: ALIBABA_MODEL_STUDIO_MODELS,
  passthroughModels: true,
};
