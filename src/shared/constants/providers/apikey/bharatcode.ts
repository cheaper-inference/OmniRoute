/**
 * BharatCode (https://bharatcode.ai) - Indian OpenAI-compatible gateway, `bc_live_` Bearer keys.
 * Kept in its own file, like beatapi.ts and empiriolabs.ts, so gateways.ts does not grow.
 */
export const APIKEY_PROVIDERS_BHARATCODE = {
  bharatcode: {
    id: "bharatcode",
    serviceKinds: ["llm"],
    alias: "bharatcode",
    name: "BharatCode",
    icon: "router",
    color: "#EA580C",
    textIcon: "BC",
    passthroughModels: true,
    website: "https://bharatcode.ai",
    // Free access is the student tier (10M tokens/IST day, verified students only) and the
    // DeepSeek model is Pro-plan only, so this is not a standing free tier for every user.
    hasFree: false,
    authHint:
      "Create an API key (bc_live_...) at https://bharatcode.ai/account, then paste it here.",
    apiHint:
      "OpenAI-compatible Chat Completions at https://bharatcode.ai/api/model/v1. Live models: glm-5.3-flash (262144 ctx, vision, tools) and deepseek-v4.1-flash (1000000 ctx, Pro plan). Docs: https://bharatcode.ai/build.",
  },
};
