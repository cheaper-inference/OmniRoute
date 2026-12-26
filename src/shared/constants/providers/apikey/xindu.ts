/**
 * Xindu (https://xindu.xyz) — unified OpenAI-compatible AI inference gateway.
 * Kept in its own file, like bf16.ts and trustedrouter.ts, so gateways.ts does not grow.
 */
export const APIKEY_PROVIDERS_XINDU = {
  xindu: {
    id: "xindu",
    serviceKinds: ["llm"],
    alias: "xindu",
    name: "Xindu",
    icon: "router",
    color: "#F26322",
    textIcon: "XD",
    passthroughModels: true,
    website: "https://xindu.xyz",
    apiKeyUrl: "https://xindu.xyz",
    notice: {
      apiKeyUrl: "https://xindu.xyz",
    },
    hasFree: false,
    authHint: "Create an API key at https://xindu.xyz and paste it here.",
    apiHint:
      "OpenAI-compatible base URL: https://xindu.xyz/v1 (POST /v1/chat/completions, GET /v1/models).",
  },
};
