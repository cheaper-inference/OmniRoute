import assert from "node:assert/strict";
import test from "node:test";

import { prepareCloudflareWorkersAiEmbeddings } from "../../open-sse/handlers/cloudflareWorkersAiEmbeddings.ts";

function prepare(body: Record<string, unknown>) {
  return prepareCloudflareWorkersAiEmbeddings(
    "https://example.invalid/{accountId}",
    body,
    { accountId: "fixture" },
    undefined
  ).normalizeProviderResponse;
}

test("variable-width embeddings infer a consistent vector width and restore input order", () => {
  const normalize = prepare({ input: ["first", "second"] });
  const first = { index: 0, embedding: [1, 2] };
  const second = { index: 1, embedding: [3, 4] };
  const usage = { total_tokens: 2 };
  assert.deepEqual(normalize({ data: [second, first], usage }), {
    data: [
      { object: "embedding", ...first },
      { object: "embedding", ...second },
    ],
    usage,
  });
  assert.throws(
    () => normalize({ data: [first, { index: 1, embedding: [3] }] }),
    /invalid embedding indices or dimensions/
  );
  assert.throws(
    () => normalize({ data: [{ index: 0, embedding: [] }, second] }),
    /invalid embedding batch/
  );
});

test("variable-width embeddings preserve the requested dimensions and enforce them on the response", () => {
  const body = { input: "text", dimensions: 3, encoding_format: "base64" };
  const normalize = prepare(body);
  assert.deepEqual(body, { input: "text", dimensions: 3 });
  assert.throws(
    () => normalize({ data: [{ index: 0, embedding: [1, 2] }] }),
    /invalid embedding indices or dimensions/
  );
  assert.deepEqual(normalize({ data: [{ index: 0, embedding: [1, 2, 3] }] }).data, [
    { object: "embedding", index: 0, embedding: [1, 2, 3] },
  ]);
});
