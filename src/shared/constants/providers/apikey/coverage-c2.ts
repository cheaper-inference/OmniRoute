import type { RiskNoticeVariant } from "../../providers";

interface CoverageProviderDetails {
  name: string;
  color: string;
  textIcon: string;
  website: string;
  hasFree: boolean;
  freeNote: string;
  apiHint: string;
  subscriptionRisk?: boolean;
  riskNoticeVariant?: RiskNoticeVariant;
}

function coverageProvider<Id extends string>(
  id: Id,
  details: CoverageProviderDetails,
  icon: "router" | "api" = "router"
) {
  return {
    id,
    alias: id,
    icon,
    serviceKinds: ["llm"],
    passthroughModels: true,
    ...details,
  } as const;
}

export const APIKEY_PROVIDERS_COVERAGE_C2 = {
  "nabh-cloud": coverageProvider("nabh-cloud", {
    name: "Nabh Cloud",
    color: "#0E7490",
    textIcon: "NC",
    website: "https://nabh.cloud/",
    hasFree: true,
    freeNote:
      "Get 50 free credits at signup and 50 more each month, with limits of 500 requests per day and 5 requests per minute. No card required.",
    apiHint: "Create an API key in the Nabh Cloud dashboard. The Free plan uses gpt-oss-20b.",
  }),
  libertai: coverageProvider(
    "libertai",
    {
      name: "LibertAI",
      color: "#6D28D9",
      textIcon: "LA",
      website: "https://libertai.io/",
      hasFree: false,
      subscriptionRisk: true,
      riskNoticeVariant: "unofficial-service",
      freeNote:
        "The API uses prepaid credits. The terms prohibit relay without prior written consent.",
      apiHint: "Create an inference API key in the LibertAI console.",
    },
    "api"
  ),
  apertis: coverageProvider("apertis", {
    name: "Apertis",
    color: "#1D4ED8",
    textIcon: "AP",
    website: "https://apertis.ai/",
    hasFree: false,
    freeNote:
      "Free models are included in paid plans. API keys require a plan or pay-as-you-go balance.",
    apiHint: "Choose a plan or add a pay-as-you-go balance before creating an API key.",
  }),
  modelverse: coverageProvider("modelverse", {
    name: "ModelVerse",
    color: "#0F766E",
    textIcon: "MV",
    website: "https://www.compshare.cn/",
    hasFree: false,
    freeNote: "No free text quota. Image models list 5 free images per model.",
    apiHint:
      "Create a ModelVerse API key in Compshare. Use https://api.umodelverse.ai/v1 for international access. The mainland China base is https://api.modelverse.cn/v1.",
  }),
  kymaapi: coverageProvider("kymaapi", {
    name: "Kyma API",
    color: "#0369A1",
    textIcon: "KY",
    website: "https://www.kymaapi.com/",
    hasFree: true,
    freeNote:
      "$0.50 one-time free credit after email verification for eligible free-tier models. No card required.",
    apiHint: "Verify your email and create an API key in the Kyma API dashboard.",
  }),
  "atria-asi": coverageProvider(
    "atria-asi",
    {
      name: "Atria Dawn",
      color: "#4338CA",
      textIcon: "AD",
      website: "https://atria-asi.ai/",
      hasFree: false,
      freeNote:
        "A monthly free token allowance was announced for the test period. The amount was not published.",
      apiHint: "Create an API key in the Token Plan console and use the Atria-Dawn model.",
    },
    "api"
  ),
} as const;
