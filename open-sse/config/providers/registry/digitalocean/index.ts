import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const digitaloceanProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "digitalocean",
  alias: "digitalocean",
  baseUrl: "https://inference.do-ai.run/v1/chat/completions",
  responsesBaseUrl: "https://inference.do-ai.run/v1/responses",
  // Native Anthropic Messages, used by the anthropic-claude-* models so cache_control survives.
  messagesUrl: "https://inference.do-ai.run/v1/messages",
  modelsUrl: "https://inference.do-ai.run/v1/models",
  models: [],
  passthroughModels: true,
});
