import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * Anubis Router — OpenAI-compatible gateway at https://api.anubisrouter.com/v1.
 *
 * `GET https://api.anubisrouter.com/v1/models` needs the API key, so `modelsUrl`
 * drives dashboard discovery once a key is saved, and `passthroughModels` keeps
 * every other id usable.
 *
 * The seed ids are other vendors' models, so Anubis Router is reached only by
 * explicit prefix (`anubis-router/<model>` or `anubis/<model>`): every seed id
 * sets requiresProviderPrefix and the entry is manualRoutingOnly, as modapi does.
 * A bare `anthropic/claude-sonnet-5.5` never starts routing here.
 */
export const anubisRouterProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "anubis-router",
  alias: "anubis",
  baseUrl: "https://api.anubisrouter.com/v1/chat/completions",
  modelsUrl: "https://api.anubisrouter.com/v1/models",
  models: [
    {
      id: "anthropic/claude-sonnet-5.5",
      name: "Claude Sonnet 5.5",
      requiresProviderPrefix: true,
    },
    { id: "anthropic/claude-haiku-5.5", name: "Claude Haiku 5.5", requiresProviderPrefix: true },
    { id: "openai/gpt-6.2-sol", name: "GPT-6.2 Sol", requiresProviderPrefix: true },
    { id: "google/gemini-4-argon", name: "Gemini 4 Argon", requiresProviderPrefix: true },
    {
      id: "deepseek/deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      requiresProviderPrefix: true,
    },
  ],
  passthroughModels: true,
  manualRoutingOnly: true,
});
