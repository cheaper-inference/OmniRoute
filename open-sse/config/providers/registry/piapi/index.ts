import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const piapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "piapi",
  alias: "pi",
  baseUrl: "https://api.piapi.ai/v1/chat/completions",
  // Use the documented example model when the key validation falls back to chat.
  models: [{ id: "gpt-4o", name: "GPT-4o" }],
  passthroughModels: true,
});
