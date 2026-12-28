import assert from "node:assert/strict";
import { test } from "node:test";

import { SEARCH_PROVIDERS } from "../../open-sse/config/searchRegistry.ts";
import {
  buildAnysearchSearchRequest,
  detectAnysearchEnvelopeError,
  extractAnysearchSearchItems,
  normalizeAnysearchSearchResponse,
} from "../../open-sse/handlers/search/anysearchSearch.ts";

const url = "https://example.test/first";

test("AnySearch counts only valid hits toward the result limit and preserves explicit fields", () => {
  const data = {
    items: [
      null,
      { url, score: "high" },
      { url: "" },
      {
        url,
        score: 0,
        snippet: "",
        summary: "unused",
        published_at: "2026-03-01",
        date: "2026-01-01",
      },
      { url: "https://example.test/second" },
    ],
  };
  assert.deepEqual(extractAnysearchSearchItems(data, 1), [
    { url, score: 0, snippet: "", publishedAt: "2026-03-01", title: undefined },
  ]);
});

test("AnySearch accepts alternate lists but an empty primary array takes precedence", () => {
  const items = [{ url, summary: "short description" }];
  for (const input of [{ data: items }, { data: { items } }, { results: "invalid", items }]) {
    const hits = extractAnysearchSearchItems(input, 5);
    assert.equal(hits.length, 1);
    assert.equal(hits[0].snippet, "short description");
  }
  assert.deepEqual(extractAnysearchSearchItems({ data: { results: [] }, results: items }, 5), []);
  for (const input of [null, "unexpected", { data: { results: false } }]) {
    assert.deepEqual(extractAnysearchSearchItems(input, 5), []);
  }
});

test("AnySearch resolves nonzero error codes through the available message fields", () => {
  const error = detectAnysearchEnvelopeError({
    code: 7,
    message: "",
    error: "busy",
    error_code: "QUOTA",
  });
  assert.equal(error?.message, "busy");
  assert.equal(error?.quota, false);
  const quota = detectAnysearchEnvelopeError({ code: 8, error_code: "CREDIT_EXHAUSTED" });
  assert.equal(quota?.quota, true);
  assert.equal(quota?.message, "CREDIT_EXHAUSTED");
  const unknown = detectAnysearchEnvelopeError({ code: 9 });
  assert.equal(unknown?.message, "AnySearch envelope error (code 9)");
  assert.equal(unknown?.quota, false);
});

test("AnySearch supplies a URL title and empty snippet for a sparse hit", () => {
  const response = normalizeAnysearchSearchResponse(
    { data: [{ url }] },
    (provider, item, index, now) => {
      assert.deepEqual(item, {
        title: url,
        url,
        snippet: "",
        score: undefined,
        published_at: undefined,
        source_type: "web",
      });
      assert.equal(provider, "anysearch-search");
      assert.equal(index, 0);
      return {
        title: url,
        url,
        snippet: "",
        position: index + 1,
        score: null,
        published_at: null,
        favicon_url: null,
        content: null,
        metadata: null,
        citation: { provider, retrieved_at: now, rank: index + 1 },
        provider_raw: null,
      };
    }
  );
  assert.equal(response.totalResults, 1);
  assert.equal(response.results.length, 1);
});

test("AnySearch ignores non-object envelopes and arrays of error-like rows", () => {
  for (const data of [null, "busy", [{ code: 7, message: "busy" }]]) {
    assert.equal(detectAnysearchEnvelopeError(data), null);
  }
});

test("AnySearch defaults a zero result count and bounds negative and fractional counts", () => {
  for (const [maxResults, expected] of [
    [0, 5],
    [-2, 1],
    [3.9, 3],
  ] as const) {
    const { init } = buildAnysearchSearchRequest(SEARCH_PROVIDERS["anysearch-search"], {
      query: "mountains",
      maxResults,
    });
    assert.deepEqual(JSON.parse(String(init.body)), { query: "mountains", max_results: expected });
  }
});
