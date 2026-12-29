/**
 * NexRoute (https://nexroute.run) — pay-as-you-go OpenAI-compatible aggregator of open models.
 * Kept in its own file, like flexai.ts and fastrun.ts, so the family files do not grow.
 */
export const APIKEY_PROVIDERS_NEXROUTE = {
  nexroute: {
    id: "nexroute",
    serviceKinds: ["llm"],
    alias: "nexroute",
    name: "NexRoute",
    icon: "api",
    color: "#2563EB",
    textIcon: "NX",
    website: "https://nexroute.run",
    passthroughModels: true,
    // Prepaid balance that does not expire, billed per use. The trial credit is granted
    // once per user in Telegram, not as a token quota, so there is no free-catalog row.
    hasFree: true,
    freeNote:
      "One-time $0.30 trial credit per user, granted by the bot in the Telegram channel linked from https://nexroute.run.",
    authHint:
      "Create an API key in the cabinet at https://nexroute.run and paste it here. Headless: NEXROUTE_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true.",
    apiHint:
      "OpenAI-compatible base URL: https://nexroute.run/v1 (Chat Completions; GET /v1/models is public and lists live prices). Prices: https://nexroute.run/v1/models — Examples: https://github.com/borroza/nexroute-examples.",
  },
};
