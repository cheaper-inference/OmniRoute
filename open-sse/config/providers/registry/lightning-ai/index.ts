import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const lightningAiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "lightning-ai",
  alias: "lightning-ai",
  baseUrl: "https://lightning.ai/api/v1/chat/completions",
  // The OpenCode example gives the exact model key for this API base.
  // https://lightning.ai/docs/platform/inference/model-apis
  models: [
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      requiresProviderPrefix: true,
    },
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
