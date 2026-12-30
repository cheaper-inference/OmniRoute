/**
 * Registry-only (class N) provider from plan 05 wave C6: an OpenAI-compatible LLM API with live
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

export const APIKEY_PROVIDERS_COVERAGE_C6 = {
  pipellm: registryOnlyProvider(
    "pipellm",
    "PipeLLM",
    "#1E40AF",
    "PL",
    "https://www.pipellm.ai",
    "Relay charges by model from a prepaid balance. No free Relay allowance is published (checked 2026-12-13)",
    "Use https://api.pipellm.ai/v1 with a PipeLLM Relay API key. PipeLLM Code is a separate product with its own endpoint."
  ),
  matrixorigin: registryOnlyProvider(
    "matrixorigin",
    "Genesis (MatrixOrigin)",
    "#047857",
    "GN",
    "https://matrixorigin.cn/genesis",
    "Genesis bills each model in Genesis Credits. First account activation is advertised with 1,000 Credits (about ¥100). Model calls need identity verification, and no expiry is published (checked 2026-12-13)",
    "Use https://token.moi.matrixorigin.cn/v1 with a Genesis access token. The terms forbid resale and sublicensing."
  ),
  jiekou: registryOnlyProvider(
    "jiekou",
    "JieKou AI",
    "#B91C1C",
    "JK",
    "https://jiekou.ai",
    "Usage is billed from a prepaid balance. The documented welcome coupon requires a first top-up (checked 2026-12-13)",
    "Use https://api.jiekou.ai/openai/v1 with a JieKou API key. In mainland China, use https://api.highwayapi.ai/openai/v1."
  ),
  tokenfactory: registryOnlyProvider(
    "tokenfactory",
    "TokenFactory",
    "#A16207",
    "TF",
    "https://tokenfactory.cn",
    "Prepaid usage is billed in CNY per model. No free allowance is published (checked 2026-12-13)",
    "Use https://api.tokenfactory.cn/v1 with a TokenFactory API key. Model prices are listed at GET /v1/public/models."
  ),
  tokenplus: registryOnlyProvider(
    "tokenplus",
    "TokenPlus",
    "#6D28D9",
    "TP",
    "https://www.tokenplus.cn",
    "Prepaid usage is billed in CNY. One model is priced at ¥0 for a limited time with no published end date or cap, and first top-ups earn up to 30% bonus credit until 2026-12-31 (checked 2026-12-13)",
    "Use https://api.tokenplus.cn/v1 with a TokenPlus project API key. Account setup asks for identity verification."
  ),
  tokenflux: registryOnlyProvider(
    "tokenflux",
    "TokenFlux",
    "#155E75",
    "TX",
    "https://tokenflux.dev",
    "TokenFlux sells prepaid credits and 30-day plans. No free allowance is published (checked 2026-12-13)",
    "Use https://tokenflux.dev/v1 with a key from a group that supports Chat Completions. The terms forbid resale without written permission."
  ),
};
