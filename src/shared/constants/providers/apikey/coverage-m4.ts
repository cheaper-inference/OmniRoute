import type { MediaFreeQuota } from "@omniroute/open-sse/config/mediaFreeQuota.ts";

export const APIKEY_PROVIDERS_COVERAGE_M4 = {
  vidu: {
    id: "vidu",
    alias: "vidu",
    name: "Vidu",
    icon: "router",
    color: "#7C3AED",
    textIcon: "VU",
    website: "https://platform.vidu.com",
    serviceKinds: ["video"],
    hasFree: false,
    authHint: "Create an API key on the Vidu platform. Video URLs expire after 24 hours.",
  },
  varosity: {
    id: "varosity",
    alias: "varosity",
    name: "Varosity",
    icon: "router",
    color: "#BE123C",
    textIcon: "VS",
    website: "https://varosity.ai",
    serviceKinds: ["video"],
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "New accounts can get a one-time $1.50 credit after confirming an email, with no card: one per company email domain, and a limited number each day (checked 2026-12-25). Varosity gives access to other companies' video models, and we found no public agreement with them.",
    authHint: "Create an API key (vsk_...) in Varosity.",
    freeQuotas: [
      { kind: "video", amount: 1.5, unit: "usd", period: "once", checkedAt: "2026-12-25" },
    ] satisfies readonly MediaFreeQuota[],
  },
} as const;
