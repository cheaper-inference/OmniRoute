/**
 * bf16.ai (https://bf16.ai) — prepaid OpenAI- and Anthropic-compatible API gateway.
 * Kept in its own file, like beatapi.ts and empiriolabs.ts, so gateways.ts does not grow.
 */
export const APIKEY_PROVIDERS_BF16 = {
  bf16: {
    id: "bf16",
    serviceKinds: ["llm"],
    alias: "bf16",
    name: "bf16.ai",
    icon: "router",
    color: "#F7D147",
    textIcon: "BF",
    passthroughModels: true,
    website: "https://bf16.ai",
    // Prepaid USD pay-as-you-go with a small one-time verified-signup trial credit,
    // not a recurring or unlimited free tier.
    hasFree: false,
    freeNote:
      "Prepaid USD pay-as-you-go (from $0.058/1M input tokens). Verified new accounts receive a one-time $0.20 trial credit with no card required; no recurring free tier.",
    authHint:
      "Create an API key (sk-bf16-v1-...) at https://bf16.ai/dashboard/keys (or export BF16_API_KEY), then paste it here.",
    apiHint:
      "OpenAI-compatible base URL: https://api.bf16.ai/v1 (Chat Completions, Responses, keyless GET /v1/models). Anthropic Messages base URL: https://api.bf16.ai (POST /v1/messages). Docs: https://bf16.ai/docs — Pricing: https://bf16.ai/pricing.",
  },
};
