import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const uncensoredChatProvider = buildOpenAiCompatibleRegistryEntry({
  id: "uncensored-chat",
  alias: "uncensored-chat",
  baseUrl: "https://uncensored.chat/api/v1/chat/completions",
  modelsUrl: "https://uncensored.chat/api/v1/models",
  models: [],
  passthroughModels: true,
});
