/**
 * BeatAPI (https://beatapi.io) — OpenAI-compatible aggregator gateway.
 * Extracted from the frozen gateways hub so that file stays at the release-tip ceiling.
 */
export const APIKEY_PROVIDERS_BEATAPI = {
  beatapi: {
    id: "beatapi",
    serviceKinds: ["llm"],
    alias: "beatapi",
    name: "BeatAPI",
    icon: "hub",
    color: "#2563EB",
    textIcon: "BA",
    passthroughModels: true,
    website: "https://beatapi.io",
    hasFree: false,
    freeNote: "BeatAPI lists three free chat models as a limited-time promotion.",
    authHint: "Create an API key at https://beatapi.io/dashboard/apikeys, then paste it here.",
    apiHint:
      "Use https://api.beatapi.io/v1 with your API key and check current prices. Free chat models are a limited-time promotion.",
  },
};
