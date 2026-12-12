export const APIKEY_PROVIDERS_COVERAGE_JAMAIBASE = {
  jamaibase: {
    id: "jamaibase",
    alias: "jamaibase",
    name: "JamAI Base",
    icon: "router",
    color: "#6D28D9",
    textIcon: "JB",
    website: "https://www.jamaibase.com",
    serviceKinds: ["llm"],
    hasFree: true,
    freeNote:
      "The Free plan includes 3,000,000 input and output tokens per month shared across ELLM-hosted chat models. The separate embedding allowance is not included.",
    apiHint:
      "Create a Personal Access Token in JamAI Base. Enter the project ID unless the PAT is already linked to that project.",
  },
} as const;
