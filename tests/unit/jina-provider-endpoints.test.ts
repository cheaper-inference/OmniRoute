import assert from "node:assert/strict";
import test from "node:test";

import { getSearchProvider } from "../../open-sse/config/searchRegistry.ts";
import { jinaReaderFetch } from "../../open-sse/executors/jina-reader-fetch.ts";
import { JINA_SEARCH_PROVIDER_ID } from "../../src/lib/providers/jina.ts";

test("Jina Search resolves to the search host", () => {
  assert.equal(getSearchProvider(JINA_SEARCH_PROVIDER_ID)?.baseUrl, "https://s.jina.ai");
});

test("Jina Reader sends the encoded target to the reader host", async (t) => {
  const url = "https://example.com/article?q=a&lang=en";
  const request = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: { content: "Article" } })
  );
  const result = await jinaReaderFetch({
    url,
    format: "markdown",
    includeMetadata: false,
    credentials: { apiKey: "test-key" },
  });

  assert.equal(result.success, true);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(request.mock.calls[0].arguments[0], `https://r.jina.ai/${encodeURIComponent(url)}`);
});
