function registryOnlyProvider<Id extends string>(
  id: Id,
  details: {
    name: string;
    color: string;
    textIcon: string;
    website: string;
    freeNote: string;
    apiHint: string;
  }
) {
  return {
    id,
    alias: id,
    icon: "api",
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    ...details,
  } as const;
}

export const APIKEY_PROVIDERS_COVERAGE_C4 = {
  compactif: registryOnlyProvider("compactif", {
    name: "CompactifAI",
    color: "#0E7490",
    textIcon: "CA",
    website: "https://multiversecomputing.com/compactifai/api",
    freeNote:
      "New users receive a $10 bonus after their first $10 top-up. Bonus expiry is not published (checked 2026-12-07)",
    apiHint:
      "OpenAI-compatible at https://api.compactif.ai/v1. The global endpoint may route across regions. Use a regional endpoint when data residency matters.",
  }),
  helicone: registryOnlyProvider("helicone", {
    name: "Helicone",
    color: "#7E22CE",
    textIcon: "HL",
    website: "https://www.helicone.ai",
    freeNote:
      "New Helicone sign-ups are closed as of 2026-12-07, after the 2026-12-04 acquisition by Experiential Labs. Existing keys still work, and inference is billed through prepaid credits or provider BYOK (checked 2026-12-07)",
    apiHint: "Use an existing Helicone API key with https://ai-gateway.helicone.ai/v1.",
  }),
  therouter: registryOnlyProvider("therouter", {
    name: "TheRouter",
    color: "#0369A1",
    textIcon: "TR",
    website: "https://therouter.ai",
    freeNote:
      "The free plan waives the routing fee on up to $1,000 a month of BYOK spend. Your model provider still bills inference (checked 2026-12-07)",
    apiHint:
      "Use https://api.therouter.ai/v1 for OpenAI-compatible chat. Upstream data handling varies by route.",
  }),
  hostinger: registryOnlyProvider("hostinger", {
    name: "Hostinger AI Router",
    color: "#4338CA",
    textIcon: "HR",
    website: "https://www.hostinger.com",
    freeNote:
      "Eligible paid hosting plans include a one-time bundle of 250 to 1,000 Hostinger Credits. Trial credits cannot be spent on AI Router (checked 2026-12-07)",
    apiHint:
      "Use https://router.hostinger.com/v1 with a Hostinger AI Router key and Hostinger Credits. Copy exact model IDs from the AI Router dashboard.",
  }),
  inferenceapis: registryOnlyProvider("inferenceapis", {
    name: "Inference APIs",
    color: "#0F766E",
    textIcon: "IA",
    website: "https://inferenceapis.com",
    freeNote:
      "Chat is billed from prepaid credits. No free usage is published (checked 2026-12-07)",
    apiHint:
      "Use https://api.inferenceapis.com/v1 with a bearer key and prepaid balance. GET /models is public.",
  }),
  parasail: registryOnlyProvider("parasail", {
    name: "Parasail",
    color: "#B45309",
    textIcon: "PS",
    website: "https://www.parasail.io",
    freeNote:
      "New accounts prepay $25 by card. Approved AI startups can receive up to $50,000 in credits valid for six months (checked 2026-12-07)",
    apiHint:
      "Use https://api.parasail.io/v1 with a Parasail API key. Terms restrict resale and third-party access.",
  }),
  prisminference: registryOnlyProvider("prisminference", {
    name: "Prism Inference",
    color: "#BE185D",
    textIcon: "PI",
    website: "https://prisminference.com",
    freeNote:
      "Serverless endpoints are billed per token. No free usage is published (checked 2026-12-07)",
    apiHint:
      "Use https://api.prisminference.com/v1 for OpenAI-compatible chat. Contact Prism for API access. Reselling access requires written authorization.",
  }),
  openinfer: registryOnlyProvider("openinfer", {
    name: "OpenInfer",
    color: "#15803D",
    textIcon: "OI",
    website: "https://openinfer.ai",
    freeNote:
      "OpenInfer Cloud runs a free private beta by invitation, with no published cap. Limits and models can change, and beta access may be withdrawn (checked 2026-12-07)",
    apiHint:
      "Use https://platform.openinfer.io/v1 with an organization API key from the beta invitation.",
  }),
  scx: registryOnlyProvider("scx", {
    name: "SCX.ai",
    color: "#334155",
    textIcon: "SX",
    website: "https://scx.ai",
    freeNote:
      "Billed per token by model and volume. No free usage is published (checked 2026-12-07)",
    apiHint:
      "Use https://api.scx.ai/v1 with an SCX.ai bearer key. Model availability varies by region. Terms restrict resale and white-label use.",
  }),
} as const;
