import assert from "node:assert/strict";
import test from "node:test";

import { buildMultipartBody } from "../../open-sse/utils/audioMultipart.ts";

test("multipart audio preserves scalar fields and ordered repeated values", async () => {
  const granularities = Object.freeze(["word", "segment", "word"]);
  const { body, contentType } = await buildMultipartBody(new Blob(["audio"]), {
    model: "whisper-1",
    "timestamp_granularities[]": granularities,
  });
  const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
  assert.deepEqual(form.getAll("model"), ["whisper-1"]);
  assert.deepEqual(form.getAll("timestamp_granularities[]"), granularities);
});

test("multipart audio distinguishes an empty scalar from an empty list", async () => {
  const { body, contentType } = await buildMultipartBody(new Blob(["audio"]), {
    prompt: "",
    "timestamp_granularities[]": [],
  });
  const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
  assert.deepEqual(form.getAll("prompt"), [""]);
  assert.equal(form.has("timestamp_granularities[]"), false);
});
