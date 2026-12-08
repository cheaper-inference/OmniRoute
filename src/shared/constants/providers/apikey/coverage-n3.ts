// Every wave N3 entry is an LLM API key provider that passes model IDs through unchanged.
function llmApiKeyProvider<const Id extends string, const Fields extends object>(
  id: Id,
  fields: Fields
) {
  return {
    id,
    alias: id,
    serviceKinds: ["llm"] as const,
    passthroughModels: true as const,
    ...fields,
  };
}

export const APIKEY_PROVIDERS_COVERAGE_N3 = {
  wallaby: llmApiKeyProvider("wallaby", {
    name: "Wallaby",
    icon: "api",
    color: "#0F766E",
    textIcon: "WA",
    website: "https://wallabytoken.com",
    hasFree: true,
    freeNote:
      "$0.50 in signup credit once per account, with no card required and no expiration. The trial may be limited to some models.",
    apiHint: "Verify your email and create a Wallaby API key.",
  }),
  impossibl: llmApiKeyProvider("impossibl", {
    name: "Impossibl",
    icon: "router",
    color: "#4338CA",
    textIcon: "IM",
    website: "https://impossibl.com",
    hasFree: true,
    freeNote:
      "Agent-created accounts start with $0.05. Claiming the account adds $1 once per person. Promotional credits can be adjusted or expire.",
    apiHint: "Use an Impossibl API key from your account.",
  }),
  gonkarouter: llmApiKeyProvider("gonkarouter", {
    name: "GonkaRouter",
    icon: "api",
    color: "#1D4ED8",
    textIcon: "GR",
    website: "https://gonkarouter.io",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "New accounts get 1 million tokens once, with no card required. The service does not publish the operator’s legal entity.",
    apiHint: "Sign up by email or with Google and use a GonkaRouter API key.",
  }),
  vectoree: llmApiKeyProvider("vectoree", {
    name: "Vectoree",
    icon: "router",
    color: "#0369A1",
    textIcon: "VE",
    website: "https://vectoree.ai",
    hasFree: true,
    freeNote:
      "$5 in welcome credit after you sign in with the Vectoree CLI and link a project. The terms limit use to internal business or development purposes.",
    apiHint: "Use a Vectoree API key for your linked project.",
  }),
  routerplex: llmApiKeyProvider("routerplex", {
    name: "RouterPlex",
    icon: "router",
    color: "#7C3AED",
    textIcon: "RP",
    website: "https://routerplex.com",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "Verified accounts get $1 once and the credit does not expire. The operator’s legal entity is unpublished, and the terms prohibit reselling raw API access without permission.",
    apiHint: "Verify your email and create a key in RouterPlex’s guided setup.",
  }),
  standardcompute: llmApiKeyProvider("standardcompute", {
    name: "Standard Compute",
    icon: "router",
    color: "#334155",
    textIcon: "SC",
    website: "https://standardcompute.com",
    hasFree: true,
    freeNote:
      "Eligible new accounts get $0.25 in one-time trial compute after activation, with no card required.",
    apiHint: "Activate your account and use a Standard Compute API key.",
  }),
  "hpc-ai": llmApiKeyProvider("hpc-ai", {
    name: "HPC-AI",
    icon: "api",
    color: "#0E7490",
    textIcon: "HP",
    website: "https://www.hpc-ai.com/model-apis",
    hasFree: true,
    freeNote:
      "New users can get trial credit. HPC-AI announced $2 at launch and does not publish the current amount. Credits may expire or be revoked.",
    apiHint: "Sign in to HPC-AI Model APIs and use your API key.",
  }),
  "the-grid": llmApiKeyProvider("the-grid", {
    name: "The Grid",
    icon: "router",
    color: "#4F46E5",
    textIcon: "TG",
    website: "https://thegrid.ai",
    hasFree: false,
    freeNote:
      "The Grid charges per token. Its docs mention a signup bonus whose current value is unpublished.",
    apiHint: "Use an API key for The Grid’s Consumption API.",
  }),
  "reflection-ai": llmApiKeyProvider("reflection-ai", {
    name: "Reflection AI",
    icon: "api",
    color: "#374151",
    textIcon: "RA",
    website: "https://reflection.ai",
    hasFree: true,
    freeNote: "Beam is free during the beta, with daily usage limits. The beta can change or end.",
    apiHint: "Use a Reflection AI beta API key.",
  }),
} as const;
