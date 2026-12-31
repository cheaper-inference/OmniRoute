/**
 * lxmone.xyz (https://lxmone.xyz) — pay-as-you-go OpenAI-compatible AI gateway for chat and
 * image generation models. Kept in its own file, like fastrun.ts and flatkey.ts, so the
 * family files do not grow.
 */
export const APIKEY_PROVIDERS_LXMONE = {
  lxmone: {
    id: "lxmone",
    serviceKinds: ["llm"],
    alias: "lxmone",
    name: "lxmone.xyz",
    icon: "router",
    color: "#2563EB",
    textIcon: "LX",
    passthroughModels: true,
    website: "https://lxmone.xyz",
    authHint:
      "Create an API key at https://lxmone.xyz/keys, then paste it here as a Bearer token. Headless: LXMONE_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true.",
    apiHint:
      "OpenAI-compatible base URL: https://lxmone.xyz/v1 (Chat Completions, Images, and authenticated /v1/models discovery). Docs: https://lxmone.xyz/docs/ — Model catalog: https://lxmone.xyz/api/v1/docs/model-catalog?lang=en.",
  },
};
