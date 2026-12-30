import type { MediaFreeQuota } from "@omniroute/open-sse/config/mediaFreeQuota.ts";

export const APIKEY_PROVIDERS_COVERAGE_M3 = {
  pinecone: {
    id: "pinecone",
    alias: "pinecone",
    name: "Pinecone Inference",
    icon: "router",
    color: "#1D4ED8",
    textIcon: "PC",
    website: "https://www.pinecone.io",
    serviceKinds: ["embedding"],
    hasFree: true,
    freeNote:
      "The Starter plan includes 5M embedding tokens per model and 500 rerank requests every month (checked 2026-12-25)",
    authHint: "Create an API key in the Pinecone console.",
    freeQuotas: [
      {
        kind: "embedding",
        amount: 5_000_000,
        unit: "tokens",
        period: "month",
        checkedAt: "2026-12-25",
      },
      { kind: "rerank", amount: 500, unit: "requests", period: "month", checkedAt: "2026-12-25" },
    ] satisfies readonly MediaFreeQuota[],
  },
  "contextual-ai": {
    id: "contextual-ai",
    alias: "contextual-ai",
    name: "Contextual AI",
    icon: "router",
    color: "#0F766E",
    textIcon: "CX",
    website: "https://contextual.ai",
    serviceKinds: [],
    hasFree: true,
    freeNote:
      "New accounts get a one-time $25 credit. Contextual AI may use the data you send to improve its service (checked 2026-12-25)",
    authHint: "Create an API key in the Contextual AI console.",
    freeQuotas: [
      { kind: "rerank", amount: 25, unit: "usd", period: "once", checkedAt: "2026-12-25" },
    ] satisfies readonly MediaFreeQuota[],
  },
  lumenfall: {
    id: "lumenfall",
    alias: "lumenfall",
    name: "Lumenfall",
    icon: "router",
    color: "#B45309",
    textIcon: "LF",
    website: "https://lumenfall.ai",
    serviceKinds: ["image"],
    hasFree: true,
    freeNote:
      "flux.1-schnell-fp8 is free, and new accounts get a one-time $1 credit. Prompts and media sent on free usage can be kept indefinitely and used to train models (checked 2026-12-25)",
    authHint: "Create an API key in Lumenfall.",
    freeQuotas: [
      { kind: "image", amount: 0, unit: "images", period: "uncapped", checkedAt: "2026-12-25" },
      { kind: "image", amount: 1, unit: "usd", period: "once", checkedAt: "2026-12-25" },
    ] satisfies readonly MediaFreeQuota[],
  },
  moondream: {
    id: "moondream",
    alias: "moondream",
    name: "Moondream",
    icon: "api",
    color: "#4338CA",
    textIcon: "MD",
    website: "https://moondream.ai",
    serviceKinds: ["llm", "imageToText"],
    hasFree: true,
    freeNote: "Each workspace gets $5 of credit every month (checked 2026-12-25)",
    apiHint:
      "Use https://api.moondream.ai/v1 with a Moondream API key. Images must be base64 data URLs; remote image URLs are rejected.",
  },
} as const;
