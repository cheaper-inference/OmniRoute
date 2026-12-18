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
    hasFree: true,
    freeNote:
      "The Free plan includes 50 managed requests and $0.50 of model usage per day on models priced up to $2 per million output tokens, with 10 managed requests per minute per organization. With paid overflow disabled or no credit available, daily limits return HTTP 402 (free_plan_limit) and the per-minute limit returns HTTP 429. Sign up with email or Google, no card required.",
    apiHint: "Create an API key in Inferbase and use the auto routing model.",
  },
} as const;
