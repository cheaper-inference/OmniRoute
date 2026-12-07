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
} as const;
