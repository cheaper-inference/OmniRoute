import assert from "node:assert/strict";
import { test } from "node:test";

import { SEARCH_PROVIDERS } from "../../open-sse/config/searchRegistry.ts";
import {
  buildXquikSearchRequest,
  extractXquikSearchHits,
} from "../../open-sse/handlers/search/xquikSearch.ts";

const config = SEARCH_PROVIDERS["xquik-search"];
const params = { query: "mountains", maxResults: 2 };

test("Xquik applies fixed UTC windows across leap day and omits unrestricted ranges", (t) => {
  t.mock.method(Date, "now", () => Date.parse("2024-03-01T00:30:00Z"));
  const expected = {
    hour: "2024-02-29T23:30:00.000Z",
    day: "2024-02-29T00:30:00.000Z",
    week: "2024-02-23T00:30:00.000Z",
    month: "2024-01-31T00:30:00.000Z",
    year: "2023-03-02T00:30:00.000Z",
    any: null,
  };
  for (const [timeRange, since] of Object.entries(expected)) {
    const { url } = buildXquikSearchRequest(config, { ...params, timeRange });
    assert.equal(new URL(url).searchParams.get("sinceTime"), since, timeRange);
  }
});

test("Xquik trims query type overrides and falls back to the connection for blank options", () => {
  for (const [option, configured, expected] of [
    [" Top ", "Latest", "Top"],
    ["Latest", "Top", "Latest"],
    ["   ", " Top ", "Top"],
    [false, "  ", "Latest"],
  ] as const) {
    const { url } = buildXquikSearchRequest(config, {
      ...params,
      providerOptions: { queryType: option },
      providerSpecificData: { queryType: configured },
    });
    assert.equal(new URL(url).searchParams.get("queryType"), expected);
  }
});

test("invalid authors do not consume the hit limit and missing authors use the status URL", () => {
  const tweets = [
    { id: "1", text: "invalid", author: { username: "bad name" } },
    { id: "2", text: "anonymous" },
    { id: "3", text: "later", author: { username: "later" } },
  ];
  assert.deepEqual(extractXquikSearchHits({ tweets }, 1), [
    {
      title: "X post",
      url: "https://x.com/i/status/2",
      snippet: "anonymous",
      author: undefined,
      publishedAt: undefined,
    },
  ]);
});

test("missing and malformed Xquik result lists yield no citations", () => {
  for (const data of [null, {}, { tweets: "invalid" }, { tweets: [null, { id: "1" }] }]) {
    assert.deepEqual(extractXquikSearchHits(data, 5), []);
  }
});
