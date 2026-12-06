export const APIKEY_PROVIDERS_COVERAGE_INFERBASE = {
  inferbase: {
    id: "inferbase",
    alias: "inferbase",
    name: "Inferbase",
    icon: "router",
    color: "#4F46E5",
    textIcon: "IF",
    website: "https://inferbase.ai",
    serviceKinds: ["llm"],
    hasFree: false,
    freeNote:
      "Inferbase documents 50 managed requests and $0.50 of model usage per day for eligible models priced up to $2 per million output tokens. The planned 100-request allowance was not confirmed, so OmniRoute does not count this offer in its free catalog.",
    apiHint: "Create an API key in Inferbase and use the auto routing model.",
  },
} as const;
