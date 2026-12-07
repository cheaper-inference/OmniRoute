export const APIKEY_PROVIDERS_COVERAGE_N5 = {
  hanzo: {
    id: "hanzo",
    alias: "hanzo",
    name: "Hanzo",
    icon: "router",
    color: "#4338CA",
    textIcon: "HZ",
    website: "https://hanzo.ai",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Personal Free accounts get 50 chat requests a day through enso-auto. One account per person; resale needs written permission (checked 2026-12-07).",
    apiHint: "Use your API key at https://api.hanzo.ai/v1. Hanzo allows one account per person.",
  },
  unisound: {
    id: "unisound",
    alias: "unisound",
    name: "Unisound",
    icon: "router",
    color: "#0369A1",
    textIcon: "US",
    website: "https://maas.unisound.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "U Plan Free advertises 2,500 points a week for U2-Flash and U2-Med after a manual claim. Signup needs SMS and real-name verification, likely with a Chinese phone number (checked 2026-12-07).",
    apiHint:
      "Use the U Plan API key at https://maas-api.unisound.com/v1 after completing SMS and real-name verification.",
  },
  "infini-ai": {
    id: "infini-ai",
    alias: "infini-ai",
    name: "Infini AI",
    icon: "router",
    color: "#0F766E",
    textIcon: "IF",
    website: "https://www.infinigence-ai.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    freeNote:
      "GenStudio charges for chat API usage. Only the embedding and reranking APIs are temporarily free (checked 2026-12-07).",
    apiHint:
      "Use an enterprise API key at https://cloud.infini-ai.com/maas/v1. Register through sales on behalf of a company. Individuals cannot open accounts.",
  },
  router9: {
    id: "router9",
    alias: "router9",
    name: "Router9",
    icon: "router",
    color: "#475569",
    textIcon: "R9",
    website: "https://www.router9.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    freeNote:
      "The Free plan includes 10,000 credits a month (about US$1) and five requests per four hours. An administrator must approve new accounts. Eligible chat models per route are unconfirmed (checked 2026-12-07).",
    apiHint:
      "Use your API key at https://api.router9.com/v1 after an administrator approves your account. Resale requires written permission.",
  },
} as const;
