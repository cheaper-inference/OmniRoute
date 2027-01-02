import { buildDashScopeTextModels } from "../../dashScopeTextModels.ts";
import type { RegistryEntry, RegistryModel } from "../../shared.ts";

export const QWEN_CLOUD_TEXT_MODELS: RegistryModel[] = buildDashScopeTextModels({
  qwen37Max: { id: "qwen3.7-max-2026-06-08", name: "Qwen3.7 Max (2026-06-08)" },
  qwen35Plus: { id: "qwen3.5-plus-2026-04-20", name: "Qwen3.5 Plus (2026-04-20)" },
});

export const qwen_cloudProvider: RegistryEntry = {
  id: "qwen-cloud",
  alias: "qwc",
  format: "openai",
  executor: "default",
  baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions",
  modelsUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  models: QWEN_CLOUD_TEXT_MODELS,
  passthroughModels: true,
};
