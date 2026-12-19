/**
 * NodeHelix (https://nodehelix.io): AI inference gateway with OpenAI-compatible
 * and Anthropic Messages APIs and prepaid IDR billing.
 * Kept in its own file, like trustedrouter.ts and flexai.ts, so the frozen
 * gateways hub stays at its release-tip ceiling.
 */
export const APIKEY_PROVIDERS_NODEHELIX = {
  nodehelix: {
    id: "nodehelix",
    serviceKinds: ["llm"],
    alias: "nodehelix",
    name: "NodeHelix",
    icon: "hub",
    color: "#0D9488",
    textIcon: "NH",
    passthroughModels: true,
    website: "https://nodehelix.io",
    apiKeyUrl: "https://nodehelix.io/dashboard/ai",
    authHint:
      "Create an API key at https://nodehelix.io/dashboard/ai, then paste it here as a Bearer token. Headless: NODEHELIX_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true.",
    apiHint:
      "OpenAI-compatible base URL: https://nodehelix.io/api/v1 (Chat Completions, Anthropic Messages at /api/v1/messages, and live /api/v1/models discovery). Prepaid pay-per-use IDR billing. Docs: https://nodehelix.io/docs.",
  },
};
