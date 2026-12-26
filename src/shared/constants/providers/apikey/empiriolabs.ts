/**
 * EmpirioLabs AI (https://empiriolabs.ai): OpenAI-compatible Chat Completions API.
 * Kept in its own file, like the beatapi extract, so the family files do not grow.
 */
export const APIKEY_PROVIDERS_EMPIRIOLABS = {
  empiriolabs: {
    id: "empiriolabs",
    serviceKinds: ["llm"],
    alias: "empiriolabs",
    name: "EmpirioLabs AI",
    icon: "cloud",
    color: "#0A7CFF",
    textIcon: "EL",
    passthroughModels: true,
    website: "https://empiriolabs.ai",
    hasFree: true,
    freeNote:
      "GLM-4.7 Flash, GLM-4.5 Flash and GLM-4.6V Flash have free base tokens on pay as you go. Optional web search costs $0.033 per request. The proxy restriction applies to paid subscription allowances.",
    authHint:
      "Create an API key at https://platform.empiriolabs.ai/dashboard/api-keys, then paste it here.",
    apiHint:
      "Use https://api.empiriolabs.ai/v1 with your API key. The three free GLM Flash models run without a top-up when web search is off.",
  },
};
