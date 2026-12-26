import { isJsonObject } from "../utils/kieTask.ts";
import { scrapeFetch, type ScrapeFetchOptions } from "./scrapeFetch.ts";

/** Outcrawl scrape: 1 credit per page, from the same credits as search. https://outcrawl.ai/docs */
export function outcrawlFetch(options: ScrapeFetchOptions) {
  return scrapeFetch(
    {
      provider: "outcrawl",
      name: "Outcrawl",
      endpoint: "https://api.outcrawl.ai/v1/scrape",
      errorField: "message",
      // An HTTP 200 can carry the site's bot check in place of the page.
      readPage: (answer) =>
        isJsonObject(answer.metadata) && answer.metadata.stoppedOn === "challenge"
          ? "Outcrawl reached a challenge page instead of the content"
          : answer,
    },
    options
  );
}
