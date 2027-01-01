/**
 * Plan 05 wave N5 API-key providers: OpenAI-compatible LLM APIs with live model discovery,
 * shown with the router icon. Only the fields that differ are passed in.
 */
function coverageN5Provider<Id extends string>(
  id: Id,
  name: string,
  color: string,
  textIcon: string,
  website: string,
  hasFree: boolean,
  freeNote: string,
  apiHint: string
) {
  return {
    id,
    alias: id,
    name,
    icon: "router",
    color,
    textIcon,
    website,
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree,
    freeNote,
    apiHint,
  };
}

export const APIKEY_PROVIDERS_COVERAGE_N5 = {
  hanzo: coverageN5Provider(
    "hanzo",
    "Hanzo",
    "#4338CA",
    "HZ",
    "https://hanzo.ai",
    true,
    "Personal Free accounts get 50 chat requests a day through enso-auto. One account per person; resale needs written permission (checked 2026-12-07).",
    "Use your API key at https://api.hanzo.ai/v1. Hanzo allows one account per person."
  ),
  unisound: coverageN5Provider(
    "unisound",
    "Unisound",
    "#0369A1",
    "US",
    "https://maas.unisound.com",
    true,
    "U Plan Free advertises 2,500 points a week for U2-Flash and U2-Med after a manual claim. Signup needs SMS and real-name verification, likely with a Chinese phone number (checked 2026-12-07).",
    "Use the U Plan API key at https://maas-api.unisound.com/v1 after completing SMS and real-name verification."
  ),
  "infini-ai": coverageN5Provider(
    "infini-ai",
    "Infini AI",
    "#0F766E",
    "IF",
    "https://www.infinigence-ai.com",
    false,
    "GenStudio charges for chat API usage. Only the embedding and reranking APIs are temporarily free (checked 2026-12-07).",
    "Use an enterprise API key at https://cloud.infini-ai.com/maas/v1. Register through sales on behalf of a company. Individuals cannot open accounts."
  ),
  router9: coverageN5Provider(
    "router9",
    "Router9",
    "#475569",
    "R9",
    "https://www.router9.com",
    false,
    "The Free plan includes 10,000 credits a month (about US$1) and five requests per four hours. An administrator must approve new accounts. Eligible chat models per route are unconfirmed (checked 2026-12-07).",
    "Use your API key at https://api.router9.com/v1 after an administrator approves your account. Resale requires written permission."
  ),
  openkodo: coverageN5Provider(
    "openkodo",
    "OpenKodo",
    "#0E7490",
    "OK",
    "https://openkodo.ai",
    false,
    "Coding-agent subscription plans (Lite $4.99, Go $9.9, Pro $19.9) plus a 1:1 Wallet bundle prepaid usage at vendor list price. No free tier or free catalog rows (checked 2026-12-19).",
    "Use https://api.openkodo.ai/v1 with an ok_live_ key. GET /v1/models is public. Plans meter usage at vendor list price; the 5h/7d windows are shares of the plan, not dollar balances."
  ),
  runcomputer: coverageN5Provider(
    "runcomputer",
    "RunComputer",
    "#166534",
    "RU",
    "https://runcomputer.id",
    false,
    "Pay-as-you-go wallet topped up with QRIS or crypto; the balance never expires. No free tier or free catalog row (checked 2026-12-19).",
    "Use https://api.runcomputer.id/v1 with an rc_live_ key. GET /v1/models is public. The wallet balance from GET /v1/credits is IDR; model prices are listed in USD per 1M tokens."
  ),
};
