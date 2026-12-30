/**
 * Flatkey (https://flatkey.ai): OpenAI-compatible AI gateway, one API key, billed by use.
 * Kept in its own file, like trustedrouter.ts and fastrun.ts, so the gateways hub does not grow.
 */
export const APIKEY_PROVIDERS_FLATKEY = {
  flatkey: {
    id: "flatkey",
    serviceKinds: ["llm"],
    alias: "flatkey",
    name: "Flatkey",
    icon: "router",
    color: "#8038E0",
    textIcon: "FK",
    passthroughModels: true,
    website: "https://flatkey.ai",
    authHint:
      "Create an API key (sk-...) at https://console.flatkey.ai/keys, then paste it here as a Bearer token. A new account needs credit before its first request.",
    apiHint:
      "OpenAI-compatible base URL: https://router.flatkey.ai/v1 (chat completions, and live /v1/models discovery of the chat models your key can use). Docs: https://docs.flatkey.ai. Models and prices: https://flatkey.ai/models.",
  },
};
