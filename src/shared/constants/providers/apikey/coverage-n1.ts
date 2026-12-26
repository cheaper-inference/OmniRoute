export const APIKEY_PROVIDERS_COVERAGE_N1 = {
  "cheapllm-shop": {
    id: "cheapllm-shop",
    alias: "cheapllm-shop",
    name: "CheapLLM.shop",
    icon: "api",
    color: "#B45309",
    textIcon: "CL",
    website: "https://cheapllm.shop",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "After beta, personal accounts keep at least 5,000 input and 1,000 output tokens per rolling hour without a card. CheapLLM.shop bars sharing free access through a proxy, router, or key pool with people who lack their own account.",
    apiHint:
      "Use a dashboard API key at https://cheapllm.shop/v1. The provider permits routing and reselling paid usage.",
  },
  gizmo: {
    id: "gizmo",
    alias: "gizmo",
    name: "Gizmo",
    icon: "router",
    color: "#7C3AED",
    textIcon: "GZ",
    website: "https://gizmoplatforms.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Free accounts can call eligible models 1,000 times per calendar month where Gizmo is available.",
    apiHint:
      "Create a developer API key and use https://api.gizmoplatforms.com/api/v1. Third-party model providers process requests under their own policies.",
  },
  kiosapi: {
    id: "kiosapi",
    alias: "kiosapi",
    name: "Kiosapi",
    icon: "router",
    color: "#0F766E",
    textIcon: "KI",
    website: "https://kiosapi.id",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Free models share 50 requests a day per account with a verified email. Fair-use rules apply, and the free models require no top-up.",
    apiHint:
      "Verify your email and create an API key for https://api.kiosapi.id/v1. Pick a model marked Free to use the daily allowance.",
  },
  plugsky: {
    id: "plugsky",
    alias: "plugsky",
    name: "Plugsky",
    icon: "router",
    color: "#2563EB",
    textIcon: "PL",
    website: "https://plugsky.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Micro and Lite share a rolling five-hour allowance equivalent to about 250,000 tokens a day once the account is 24 hours old. No card is required.",
    apiHint:
      "Create an API key for https://api.plugsky.com/v1. Free access is for evaluation and developer use. High-volume automation can lead to throttling or suspension.",
  },
  septor: {
    id: "septor",
    alias: "septor",
    name: "Septor Labs",
    icon: "router",
    color: "#1D4ED8",
    textIcon: "SL",
    website: "https://septorlabs.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "Free models share 50 requests and 250,000 tokens a day. Septor sends free requests to independent upstreams that may retain prompts and process them in mainland China.",
    apiHint:
      "Create a dashboard API key for https://api.septorlabs.com/v1. A first $10 purchase raises the free-model limit to 200 requests a day.",
  },
} as const;
