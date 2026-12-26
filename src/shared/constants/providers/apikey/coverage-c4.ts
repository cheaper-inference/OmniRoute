/**
 * Registry-only (class N) provider from plan 05 wave C4: an OpenAI-compatible LLM API with live
 * model discovery and no free offer to list. Only the fields that differ are passed in.
 */
function registryOnlyProvider<Id extends string>(
  id: Id,
  name: string,
  color: string,
  textIcon: string,
  website: string,
  freeNote: string,
  apiHint: string
) {
  return {
    id,
    alias: id,
    name,
    icon: "api",
    color,
    textIcon,
    website,
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    freeNote,
    apiHint,
  };
}

export const APIKEY_PROVIDERS_COVERAGE_C4 = {
  compactif: registryOnlyProvider(
    "compactif",
    "CompactifAI",
    "#0E7490",
    "CA",
    "https://multiversecomputing.com/compactifai/api",
    "New users receive a $10 bonus after their first $10 top-up. Bonus expiry is not published (checked 2026-12-07)",
    "OpenAI-compatible at https://api.compactif.ai/v1. The global endpoint may route across regions. Use a regional endpoint when data residency matters."
  ),
  helicone: registryOnlyProvider(
    "helicone",
    "Helicone",
    "#7E22CE",
    "HL",
    "https://www.helicone.ai",
    "New Helicone sign-ups are closed as of 2026-12-07, after the 2026-12-04 acquisition by Experiential Labs. Existing keys still work, and inference is billed through prepaid credits or provider BYOK (checked 2026-12-07)",
    "Use an existing Helicone API key with https://ai-gateway.helicone.ai/v1."
  ),
  therouter: registryOnlyProvider(
    "therouter",
    "TheRouter",
    "#0369A1",
    "TR",
    "https://therouter.ai",
    "The free plan waives the routing fee on up to $1,000 a month of BYOK spend. Your model provider still bills inference (checked 2026-12-07)",
    "Use https://api.therouter.ai/v1 for OpenAI-compatible chat. Upstream data handling varies by route."
  ),
  hostinger: registryOnlyProvider(
    "hostinger",
    "Hostinger AI Router",
    "#4338CA",
    "HR",
    "https://www.hostinger.com",
    "Eligible paid hosting plans include a one-time bundle of 250 to 1,000 Hostinger Credits. Trial credits cannot be spent on AI Router (checked 2026-12-07)",
    "Use https://router.hostinger.com/v1 with a Hostinger AI Router key and Hostinger Credits. Copy exact model IDs from the AI Router dashboard."
  ),
  inferenceapis: registryOnlyProvider(
    "inferenceapis",
    "Inference APIs",
    "#0F766E",
    "IA",
    "https://inferenceapis.com",
    "Chat is billed from prepaid credits. No free usage is published (checked 2026-12-07)",
    "Use https://api.inferenceapis.com/v1 with a bearer key and prepaid balance. GET /models is public."
  ),
  parasail: registryOnlyProvider(
    "parasail",
    "Parasail",
    "#B45309",
    "PS",
    "https://www.parasail.io",
    "New accounts prepay $25 by card. Approved AI startups can receive up to $50,000 in credits valid for six months (checked 2026-12-07)",
    "Use https://api.parasail.io/v1 with a Parasail API key. Terms restrict resale and third-party access."
  ),
  prisminference: registryOnlyProvider(
    "prisminference",
    "Prism Inference",
    "#BE185D",
    "PI",
    "https://prisminference.com",
    "Serverless endpoints are billed per token. No free usage is published (checked 2026-12-07)",
    "Use https://api.prisminference.com/v1 for OpenAI-compatible chat. Contact Prism for API access. Reselling access requires written authorization."
  ),
  openinfer: registryOnlyProvider(
    "openinfer",
    "OpenInfer",
    "#15803D",
    "OI",
    "https://openinfer.ai",
    "OpenInfer Cloud runs a free private beta by invitation, with no published cap. Limits and models can change, and beta access may be withdrawn (checked 2026-12-07)",
    "Use https://platform.openinfer.io/v1 with an organization API key from the beta invitation."
  ),
  scx: registryOnlyProvider(
    "scx",
    "SCX.ai",
    "#334155",
    "SX",
    "https://scx.ai",
    "Billed per token by model and volume. No free usage is published (checked 2026-12-07)",
    "Use https://api.scx.ai/v1 with an SCX.ai bearer key. Model availability varies by region. Terms restrict resale and white-label use."
  ),
};
