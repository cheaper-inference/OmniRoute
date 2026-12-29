/**
 * fastrun (https://fastrun.si) — pay-per-token OpenAI-compatible API for open models.
 * Kept in its own file, like bf16.ts and flexai.ts, so the family files do not grow.
 */
export const APIKEY_PROVIDERS_FASTRUN = {
  fastrun: {
    id: "fastrun",
    serviceKinds: ["llm"],
    alias: "fastrun",
    name: "fastrun",
    icon: "bolt",
    color: "#C6F432",
    textIcon: "FR",
    website: "https://fastrun.si",
    passthroughModels: true,
    // Prepaid credits billed per token. The $1 credit for a verified email is a one-time
    // signup credit, not a token quota, so there is no free-catalog row.
    hasFree: true,
    freeNote:
      "One-time $1 in free credits once the account's email address is verified (one per person).",
    authHint:
      "Create an API key (fr_...) on the API keys page of the fastrun dashboard, then paste it here. Headless: FASTRUN_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true.",
    apiHint:
      "OpenAI-compatible base URL: https://api.fastrun.si/v1 (Chat Completions; GET /v1/models needs the key). Docs: https://docs.fastrun.si — Models: https://docs.fastrun.si/models — Pricing: https://docs.fastrun.si/pricing.",
  },
};
