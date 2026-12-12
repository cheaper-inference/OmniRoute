export const APIKEY_PROVIDERS_COVERAGE_W20C = {
  scaledown: {
    id: "scaledown",
    alias: "scaledown",
    name: "ScaleDown",
    icon: "api",
    color: "#0F766E",
    textIcon: "SD",
    website: "https://scaledown.ai/",
    serviceKinds: ["llm"],
    hasFree: true,
    freeNote: "Free starter tokens with no credit card. Summarization and extraction task models.",
    apiHint: "Create an API key in the ScaleDown dashboard.",
  },
} as const;
