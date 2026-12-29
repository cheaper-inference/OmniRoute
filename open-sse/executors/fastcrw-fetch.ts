import { isJsonObject } from "../utils/kieTask.ts";
import { scrapeFetch, type ScrapeFetchOptions } from "./scrapeFetch.ts";

/** fastCRW scrape: 1 credit per page, from the same credits as search. https://docs.fastcrw.com */
export function fastcrwFetch(options: ScrapeFetchOptions) {
  return scrapeFetch(
    {
      provider: "fastcrw",
      name: "fastCRW",
      endpoint: "https://api.fastcrw.com/v1/scrape",
      errorField: "error",
      // A blocked read answers HTTP 200 with success: false.
      readPage: ({ success, data }) =>
        success === true && isJsonObject(data) ? data : "fastCRW could not read the page",
    },
    options
  );
}
