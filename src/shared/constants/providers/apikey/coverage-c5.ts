/**
 * Registry-only (class N) provider from plan 05 wave C5: an OpenAI-compatible LLM API with live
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

export const APIKEY_PROVIDERS_COVERAGE_C5 = {
  getnadir: registryOnlyProvider(
    "getnadir",
    "Nadir",
    "#1D4ED8",
    "ND",
    "https://getnadir.com",
    "The first 50 routing requests each month carry no Nadir fee and need no card. After that, Nadir charges $0.002 per request, and your model provider bills inference (checked 2026-12-13)",
    "Use https://api.getnadir.com/v1 with a Nadir API key and add your upstream provider keys in Nadir. Send model auto to let Nadir choose the route."
  ),
  "vispark-in": registryOnlyProvider(
    "vispark-in",
    "Vispark",
    "#A21CAF",
    "VS",
    "https://vispark.in",
    "Billed per token. The API publishes its prices at GET /v1/models, and no free API usage is published (checked 2026-12-13)",
    "Use https://api.lab.vispark.in/v1 with a Vispark Lab API key. Model IDs start with vispark/."
  ),
  zerogpu: registryOnlyProvider(
    "zerogpu",
    "Herogpu (formerly ZeroGPU)",
    "#A16207",
    "HG",
    "https://herogpu.com",
    "Pay as you go from a prepaid balance. No free API usage is published (checked 2026-12-13)",
    "Use https://api.herogpu.com/v1 with a Herogpu API key. The terms restrict resale and managed-service use."
  ),
  darkbloom: registryOnlyProvider(
    "darkbloom",
    "Darkbloom",
    "#6D28D9",
    "DB",
    "https://www.darkbloom.ai",
    "Hosted inference is prepaid, with a $0.50 minimum deposit. No free hosted usage is published (checked 2026-12-13)",
    "Use https://api.darkbloom.dev/v1 with a Darkbloom API key and a funded balance. Prompts run on Macs operated by third parties."
  ),
  clfaigateway: registryOnlyProvider(
    "clfaigateway",
    "CLF AI Gateway",
    "#C2410C",
    "CL",
    "https://clfaigateway.dev",
    "Sign-up needs no card, but inference is prepaid and billed per token. No free usage is published (checked 2026-12-13)",
    "Use https://api.clfaigateway.dev/v1 with a CLF key that has chat scope and a topped-up balance. Requests run on Cloudflare Workers AI, and the terms allow one account per person or organization."
  ),
};
