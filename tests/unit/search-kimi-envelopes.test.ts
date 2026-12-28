import assert from "node:assert/strict";
import { test } from "node:test";

import { SEARCH_PROVIDERS } from "../../open-sse/config/searchRegistry.ts";
import {
  buildKimiSearchRequest,
  normalizeKimiSearchResponse,
} from "../../open-sse/handlers/search/kimiSearch.ts";

test("Kimi distinguishes an unknown result count from a confirmed empty search", () => {
  const unexpectedHit = () => assert.fail("no result should be constructed");
  for (const data of [
    null,
    undefined,
    {},
    { search_results: null },
    { search_results: { items: [] } },
  ]) {
    assert.deepEqual(normalizeKimiSearchResponse(data, unexpectedHit), {
      results: [],
      totalResults: null,
    });
  }
  assert.deepEqual(normalizeKimiSearchResponse({ search_results: [] }, unexpectedHit), {
    results: [],
    totalResults: 0,
  });
});

test("sparse Kimi hits retain their positions and share a single response timestamp", () => {
  const data = {
    search_results: [{ url: "https://one.example.test" }, { title: "Second", date: "2026-03-01" }],
  };
  const { results, totalResults } = normalizeKimiSearchResponse(
    data,
    (provider, item, index, now) => ({ provider, item, index, now })
  );
  assert.equal(totalResults, 2);
  assert.deepEqual(
    results.map(({ provider, index, item }) => [
      provider,
      index,
      item.url,
      item.title,
      item.published_at,
    ]),
    [
      ["kimi-search", 0, "https://one.example.test", undefined, undefined],
      ["kimi-search", 1, undefined, "Second", "2026-03-01"],
    ]
  );
  assert.equal(results[0].now, results[1].now);
  assert.ok(Number.isFinite(Date.parse(results[0].now)));
  for (const { item } of results) {
    assert.equal(item.snippet, "");
    assert.equal(item.full_text, undefined);
    assert.equal(item.text_format, "text");
  }
});

test("the Kimi request builder rejects missing configuration before constructing a request", () => {
  assert.throws(
    () =>
      buildKimiSearchRequest(SEARCH_PROVIDERS["kimi-search"], {
        query: "mountains",
        maxResults: 2,
      }),
    /Kimi Search requires an API key/
  );
});
