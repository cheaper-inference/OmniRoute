/**
 * Olostep shared client constants.
 *
 * Search (open-sse/handlers/search/olostepSearch.ts), fetch
 * (open-sse/executors/olostep-fetch.ts) and the dashboard key check all read the
 * host from here. A configured key is only ever sent to this host.
 *
 * Docs: https://docs.olostep.com/features/search, https://docs.olostep.com/features/scrapes
 */
export const OLOSTEP_SEARCH_PROVIDER_ID = "olostep-search";
export const OLOSTEP_API_BASE = "https://api.olostep.com";
