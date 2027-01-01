/** Runtime executor inventory, shared by fetch dispatch and combo capability filtering. */
export const WEB_FETCH_PROVIDERS = Object.freeze([
  "firecrawl",
  "jina-reader",
  "tavily-search",
  "tinyfish",
  "anysearch-search",
  "context7",
  "nimble-search",
  "parallel-search",
  "contextdev-search",
  "keenable-search",
  "deepseek-search",
  "aimlapi",
  "ollama-search",
  "outcrawl",
  "fastcrw",
  "epochal-search",
  "olostep-search",
] as const);

export type WebFetchProviderId = (typeof WEB_FETCH_PROVIDERS)[number];

export interface WebFetchFreeQuota {
  monthly: number;
  unit: "urls" | "requests" | "credits";
  sharedWithSearch?: boolean;
}

/** Native fetch allowances. Entries marked sharedWithSearch are counted in search. */
export const WEB_FETCH_FREE_QUOTA: Readonly<Record<WebFetchProviderId, WebFetchFreeQuota>> = {
  // 1 credit per page, drawn from the same 1,000 monthly credits as Search.
  // https://docs.firecrawl.dev/billing
  firecrawl: { monthly: 1_000, unit: "credits", sharedWithSearch: true },
  // 20 requests/min without a key. Keyed requests draw from the one-time token grant.
  // https://jina.ai/api-dashboard/pricing/
  "jina-reader": { monthly: 0, unit: "requests" },
  // Search and Extract draw from the same 1,000 monthly credits.
  // https://docs.tavily.com/documentation/api-credits
  "tavily-search": { monthly: 1_000, unit: "credits", sharedWithSearch: true },
  // 1,000 URLs/day, shown as a 30-day equivalent. https://www.tinyfish.ai/pricing
  tinyfish: { monthly: 30_000, unit: "urls" },
  "anysearch-search": { monthly: 0, unit: "requests" },
  context7: { monthly: 0, unit: "requests" },
  "nimble-search": { monthly: 0, unit: "requests" },
  "parallel-search": { monthly: 0, unit: "credits" },
  // Search and Fetch share the organization's allowance. https://docs.keenable.ai/credits
  "contextdev-search": { monthly: 0, unit: "credits" },
  "keenable-search": { monthly: 100_000, unit: "requests", sharedWithSearch: true },
  // Billed per call from the account balance; no free allowance.
  // https://api-docs.deepseek.com/guides/search/#billing
  "deepseek-search": { monthly: 0, unit: "requests" },
  aimlapi: { monthly: 0, unit: "requests" },
  // No separate fetch allowance is published; usage counts against the Ollama Cloud plan.
  "ollama-search": { monthly: 0, unit: "requests" },
  // 1 credit per page, drawn from the same 1,000 monthly credits as search.
  // https://outcrawl.ai/docs/billing/credits.md
  outcrawl: { monthly: 1_000, unit: "credits", sharedWithSearch: true },
  // The 1,000 free credits are granted once per account, not monthly, and shared with search.
  // https://docs.fastcrw.com/credit-costs/
  fastcrw: { monthly: 0, unit: "credits", sharedWithSearch: true },
  // $10/mo trial credit is shared and dollar-denominated; fetches bill $1/1k from credit.
  // https://docs.epochal.com/docs/get-started/pricing
  "epochal-search": { monthly: 0, unit: "requests" },
  // 1 credit per page, drawn from the account's credit balance; no recurring allowance.
  // https://docs.olostep.com/features/scrapes
  "olostep-search": { monthly: 0, unit: "credits" },
};

/** Monthly fetch allowances per unit. A balance shared with search is already counted there. */
export function summarizeWebFetchFreeQuotas(
  quotas: Readonly<Record<string, WebFetchFreeQuota>> = WEB_FETCH_FREE_QUOTA
): {
  providers: number;
  unit: "native";
  quota: Partial<Record<WebFetchFreeQuota["unit"], number>>;
} {
  const quota: Partial<Record<WebFetchFreeQuota["unit"], number>> = {};
  let providers = 0;
  for (const { monthly, unit, sharedWithSearch } of Object.values(quotas)) {
    if (monthly <= 0 || sharedWithSearch) continue;
    providers += 1;
    quota[unit] = (quota[unit] ?? 0) + monthly;
  }
  return { providers, unit: "native", quota };
}
