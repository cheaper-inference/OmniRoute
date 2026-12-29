/**
 * Epochal shared client constants.
 *
 * Search (open-sse/handlers/search/epochalSearch.ts), fetch
 * (open-sse/executors/epochal-fetch.ts) and the dashboard key check all read
 * the host and auth header from here. A configured key is only ever sent to
 * this host via the x-api-key header (Epochal rejects Bearer auth).
 *
 * Docs: https://docs.epochal.com/reference/search, https://docs.epochal.com/reference/fetch
 */
export const EPOCHAL_SEARCH_PROVIDER_ID = "epochal-search";
const EPOCHAL_API_BASE = "https://api.epochal.com";
export const EPOCHAL_SEARCH_URL = `${EPOCHAL_API_BASE}/v1/search`;
export const EPOCHAL_FETCH_URL = `${EPOCHAL_API_BASE}/v1/fetch`;
// Prices read 2026-12-28 on https://docs.epochal.com/docs/get-started/pricing:
// Live Search $5 per 1k requests (up to 10 results), Live Fetch $1 per 1k requests.
export const EPOCHAL_SEARCH_COST_USD = 0.005;
export const EPOCHAL_FETCH_COST_USD = 0.001;
