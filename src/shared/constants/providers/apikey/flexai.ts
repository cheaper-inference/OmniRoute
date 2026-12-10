/**
 * FlexAI (https://flex.ai) — OpenAI-compatible inference API for open-weight models.
 * Kept in its own file, like beatapi.ts and empiriolabs.ts, so the family files do not grow.
 */
export const APIKEY_PROVIDERS_FLEXAI = {
  flexai: {
    id: "flexai",
    serviceKinds: ["llm", "embedding", "image", "video", "tts", "stt"],
    alias: "flexai",
    name: "FlexAI",
    icon: "api",
    color: "#002A9E",
    textIcon: "FX",
    website: "https://flex.ai",
    passthroughModels: true,
    hasFree: false,
    apiHint:
      "Create an API key at platform.flex.ai and add funds on the Billing page before calling the API. Docs: https://docs.flex.ai",
  },
};
