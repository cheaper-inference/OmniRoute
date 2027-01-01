import { asRecord, toNonEmptyString } from "./helpers";
import { normalizeDataRobotCatalogResponse } from "./normalizers";

const FIRST_PAGE = "?limit=100";
const MAX_PAGES = 10;

/**
 * Query of the next page, or "" on the last one. DataRobot sends `next` as a full URL. Only
 * its query is used, so the token never leaves the configured host.
 */
function nextPageQuery(page: unknown, pageUrl: URL): string {
  const next = toNonEmptyString(asRecord(page).next);
  return next ? new URL(next, pageUrl).search : "";
}

/**
 * Read every page of the LLM gateway catalog. A failed page returns its status and no models,
 * because a partial list would replace the synced one and hide the models of the other pages.
 */
export async function fetchDataRobotCatalogModels(
  catalogUrl: string,
  fetchPage: (url: string) => Promise<Response>
): Promise<{
  failedStatus: number | null;
  models: ReturnType<typeof normalizeDataRobotCatalogResponse>;
}> {
  const models: ReturnType<typeof normalizeDataRobotCatalogResponse> = [];
  const seen = new Set<string>();
  let query = FIRST_PAGE;
  while (query) {
    if (seen.has(query) || seen.size >= MAX_PAGES) {
      throw new Error("Invalid DataRobot catalog pagination");
    }
    seen.add(query);
    const pageUrl = new URL(catalogUrl);
    pageUrl.search = query;
    const response = await fetchPage(pageUrl.toString());
    if (!response.ok) return { failedStatus: response.status, models: [] };
    const page: unknown = await response.json();
    models.push(...normalizeDataRobotCatalogResponse(page));
    query = nextPageQuery(page, pageUrl);
  }
  return { failedStatus: null, models };
}
