import type { MediaFreeQuota } from "@omniroute/open-sse/config/mediaFreeQuota.ts";

export const APIKEY_PROVIDERS_COVERAGE_D1 = {
  "ocr-space": {
    id: "ocr-space",
    alias: "ocr-space",
    name: "OCR.space",
    icon: "router",
    color: "#2563EB",
    textIcon: "OS",
    website: "https://ocr.space",
    serviceKinds: ["ocr"],
    hasFree: true,
    freeNote:
      "25,000 requests per month. Limits: 500 per day per IP, 1 MB per file, and 3 pages per PDF.",
    authHint: "Get an API key from OCR.space.",
    freeQuotas: [
      { kind: "ocr", amount: 25000, unit: "requests", period: "month", checkedAt: "2026-12-07" },
    ] satisfies readonly MediaFreeQuota[],
  },
  llamaparse: {
    id: "llamaparse",
    alias: "llamaparse",
    name: "LlamaParse",
    icon: "router",
    color: "#7C3AED",
    textIcon: "LP",
    website: "https://www.llamaindex.ai",
    serviceKinds: ["ocr"],
    hasFree: true,
    freeNote: "10,000 free credits per month on the pay-as-you-go plan.",
    authHint: "Create an API key in LlamaCloud.",
    freeQuotas: [
      { kind: "ocr", amount: 10000, unit: "credits", period: "month", checkedAt: "2026-12-07" },
    ] satisfies readonly MediaFreeQuota[],
  },
  datalab: {
    id: "datalab",
    alias: "datalab",
    name: "Datalab",
    icon: "router",
    color: "#0F766E",
    textIcon: "DL",
    website: "https://www.datalab.to",
    serviceKinds: ["ocr"],
    hasFree: true,
    freeNote:
      "One-time credit: $5 with a personal email or $10 with a work email. Add a card for the same amount again. Third-party use requires written permission (section 7).",
    authHint: "Create an API key in Datalab.",
    freeQuotas: [
      { kind: "ocr", amount: 5, unit: "usd", period: "once", checkedAt: "2026-12-07" },
    ] satisfies readonly MediaFreeQuota[],
  },
  unstructured: {
    id: "unstructured",
    alias: "unstructured",
    name: "Unstructured",
    icon: "router",
    color: "#4338CA",
    textIcon: "UN",
    website: "https://unstructured.io",
    serviceKinds: ["ocr"],
    hasFree: true,
    freeNote:
      "$150 in one-time credit. No card required. Unstructured may use customer data to train its models (section 3.2(a)).",
    authHint: "Create an API key in Unstructured Transform.",
    freeQuotas: [
      { kind: "ocr", amount: 150, unit: "usd", period: "once", checkedAt: "2026-12-07" },
    ] satisfies readonly MediaFreeQuota[],
  },
  nutrient: {
    id: "nutrient",
    alias: "nutrient",
    name: "Nutrient",
    icon: "router",
    color: "#365314",
    textIcon: "NU",
    website: "https://www.nutrient.io",
    serviceKinds: ["ocr"],
    hasFree: true,
    freeNote:
      "$5 of usage per month without a card. Enterprise commercial use requires a paid plan or written agreement (section 1.3). Free Processor output has a watermark until you add a wallet with a $25 first payment.",
    authHint: "Get a Data Extraction API key in the Nutrient dashboard.",
    freeQuotas: [
      { kind: "ocr", amount: 5, unit: "usd", period: "month", checkedAt: "2026-12-07" },
    ] satisfies readonly MediaFreeQuota[],
  },
} as const;
