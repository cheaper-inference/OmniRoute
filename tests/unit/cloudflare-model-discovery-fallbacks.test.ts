import assert from "node:assert/strict";
import { test } from "node:test";

import {
  nextCloudflareModelsPageUrl,
  parseCloudflareModelsSearch,
} from "../../src/app/api/providers/[id]/models/discovery/cloudflareModels.ts";

const base = "https://example.test/models/search?filter=active";

test("invalid page metadata falls back to the URL and preserves unrelated filters", () => {
  const page = {
    result: [{ name: "@cf/vendor/model" }],
    result_info: { page: -1, per_page: 0, total_pages: "unknown", total_count: 201 },
  };
  assert.equal(nextCloudflareModelsPageUrl(page, base), base + "&page=2&per_page=100");
  assert.equal(nextCloudflareModelsPageUrl(page, base + "&page=2"), base + "&page=3&per_page=100");
  assert.equal(nextCloudflareModelsPageUrl(page, base + "&page=3"), null);
});

test("malformed result containers produce neither models nor a next page", () => {
  for (const result of [null, {}, "invalid"]) {
    const page = { result, result_info: { total_pages: 2 } };
    assert.deepEqual(parseCloudflareModelsSearch(page), []);
    assert.equal(nextCloudflareModelsPageUrl(page, base), null);
  }
});

test("missing task metadata still allows image and non-chat detection by slug", () => {
  const image = "@cf/vendor/flux-preview";
  const chat = "@cf/vendor/chat";
  assert.deepEqual(
    parseCloudflareModelsSearch({
      result: [
        null,
        { name: 7 },
        { name: "@cf/vendor/whisper" },
        { name: image, description: "" },
        { name: chat, task: { name: 42 } },
      ],
    }),
    [
      { id: image, name: image, supportedEndpoints: ["images"], modelType: "image" },
      { id: chat, name: chat },
    ]
  );
});
