import assert from "node:assert/strict";
import test from "node:test";

import { EMBEDDING_PROVIDERS } from "../../open-sse/config/embeddingRegistry.ts";
import {
  prepareJinaMixedEmbeddingInput,
  prepareStructuredEmbeddingRequest,
  type StructuredEmbeddingFetchOptions,
} from "../../open-sse/handlers/embeddingStructuredInput.ts";

function gemini(
  input: unknown[],
  fetchMedia: StructuredEmbeddingFetchOptions["fetchMedia"] = async () => {
    throw new Error("Unexpected media fetch");
  }
) {
  return prepareStructuredEmbeddingRequest(
    EMBEDDING_PROVIDERS.gemini,
    "gemini-embedding-2",
    { input },
    "test",
    { fetchMedia }
  );
}

test("Gemini prioritizes request content, then Content, then native parts over Jina shapes", async () => {
  const part = { text: "caption", content: [{ image: "https://example.invalid/a" }] };
  const content = { parts: [part], text: "also a part" };
  const request = { content, parts: [{ text: "ignored" }] };
  assert.equal((await gemini([request])).body.content, content);
  assert.equal((await gemini([content])).body.content, content);
  assert.deepEqual((await gemini([part])).body.content, { parts: [part] });
});

test("Jina preserves native groups and unknown items while translating canonical media only", async () => {
  const group = { content: [{ image: "https://example.invalid/native" }] };
  const unknown = { content: [{ pdf: "invalid group" }] };
  const calls: string[] = [];
  const result = await prepareJinaMixedEmbeddingInput(
    [
      "text",
      group,
      unknown,
      { type: "image", source: { type: "url", url: "https://example.invalid/canonical" } },
    ],
    async (url) => {
      calls.push(url);
      return { buffer: Buffer.from("a"), contentType: "image/png" };
    }
  );
  assert.equal(result[1], group);
  assert.equal(result[2], unknown);
  assert.deepEqual(result[3], { image: "data:image/png;base64,YQ==" });
  assert.deepEqual(calls, ["https://example.invalid/canonical"]);
  await assert.rejects(gemini([unknown]), /Unsupported Gemini embedding input item/);
});

test("Gemini processes group media sequentially and stops at the first missing content type", async () => {
  const calls: string[] = [];
  const group = {
    content: [
      { image: "https://example.invalid/a" },
      { audio: "https://example.invalid/b" },
      { video: "https://example.invalid/c" },
    ],
  };
  await assert.rejects(
    gemini([group], async (url) => {
      calls.push(url);
      await Promise.resolve();
      return { buffer: Buffer.from("a"), contentType: url.endsWith("/a") ? "image/png" : null };
    }),
    /Remote embedding media must include a Content-Type header/
  );
  assert.deepEqual(calls, ["https://example.invalid/a", "https://example.invalid/b"]);
});
