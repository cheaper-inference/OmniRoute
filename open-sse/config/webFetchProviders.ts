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
  "keenable-search",
  "deepseek-search",
  "olostep-search",
  "aimlapi",
] as const);

export type WebFetchProviderId = (typeof WEB_FETCH_PROVIDERS)[number];

/** Native fetch allowances. Entries marked sharedWithSearch are counted in search. */
export const WEB_FETCH_FREE_QUOTA: Readonly<
  Record<
    WebFetchProviderId,
    { monthly: number; unit: "urls" | "requests" | "credits"; sharedWithSearch?: boolean }
  >
> = {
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
  "keenable-search": { monthly: 100_000, unit: "requests", sharedWithSearch: true },
  // Billed per call from the account balance; no free allowance.
  // https://api-docs.deepseek.com/guides/search/#billing
  "deepseek-search": { monthly: 0, unit: "requests" },
  // 1 credit per page, drawn from the account's credit balance; no recurring allowance.
  // https://docs.olostep.com/features/scrapes
  "olostep-search": { monthly: 0, unit: "credits" },
  aimlapi: { monthly: 0, unit: "requests" },
};
