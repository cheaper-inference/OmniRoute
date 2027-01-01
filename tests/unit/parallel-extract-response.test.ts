import assert from "node:assert/strict";
import test from "node:test";
import { parallelFetch } from "../../open-sse/executors/parallel-fetch.ts";

const url = "https://example.org/article";
const options = {
  url,
  format: "markdown",
  includeMetadata: false,
  credentials: { apiKey: "test" },
} as const;

test("Parallel prefers the matching page over a simultaneous extraction error", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      results: [
        { url: "https://example.org/other", full_content: "other" },
        { url, title: "Article", full_content: "text" },
      ],
      errors: [{ url, http_status_code: 404 }],
    })
  );
  const result = await parallelFetch(options);
  assert.ok(result.success);
  assert.equal(result.data.content, "text");
  assert.equal(result.data.metadata, null);
});

test("Parallel reports a target failure when multiple pages match other URLs", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      results: ["a", "b"].map((path) => ({
        url: "https://example.org/" + path,
        full_content: path,
      })),
      errors: [{ url, http_status_code: 403 }],
    })
  );
  const result = await parallelFetch(options);
  assert.equal(result.success, false);
  assert.equal(result.status, 422);
});
