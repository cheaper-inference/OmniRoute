/**
 * A request body is limited by the bytes actually read, not by Content-Length. A chunked body has
 * no Content-Length, so each route must count the stream and stop reading once the route limit is
 * passed. These routes read the whole body before any check: embeddings, count_tokens and v1beta
 * generateContent.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/chunked-body-routes-limit.test.ts
 */

import test from "node:test";
import assert from "node:assert/strict";

const { POST: embeddingsPOST } = await import("../../src/app/api/v1/embeddings/route.ts");
const { POST: countTokensPOST } =
  await import("../../src/app/api/v1/messages/count_tokens/route.ts");
const v1betaRoute = await import("../../src/app/api/v1beta/models/[...path]/route.ts");
const { getBodySizeLimit } = await import("../../src/shared/middleware/bodySizeGuard.ts");
const { withInjectionGuard } = await import("../../src/middleware/promptInjectionGuard.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
});

const MB = 1024 * 1024;

/** A chunked body: a stream with no Content-Length, 24 MB past the route's own limit. */
function chunkedOverLimit(url: string) {
  const limit = getBodySizeLimit(new URL(url).pathname);
  const total = limit + 24 * MB;
  const chunk = new Uint8Array(MB).fill(0x20); // 1 MB of spaces
  const state = { pulled: 0, limit };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (state.pulled >= total) return controller.close();
      state.pulled += chunk.byteLength;
      controller.enqueue(chunk);
    },
  });
  const request = new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    duplex: "half",
  } as RequestInit & { duplex: "half" });
  return { request, state };
}

function assertStoppedNearLimit(state: { pulled: number; limit: number }) {
  // The stream may be pulled a few chunks past the limit (stream queues, the clone's tee), never to the end.
  assert.ok(
    state.pulled <= state.limit + 8 * MB,
    `read ${state.pulled} bytes of a body limited to ${state.limit}`
  );
}

test("embeddings answers 413 to a chunked body over the route limit and stops reading", async () => {
  const { request, state } = chunkedOverLimit("http://omniroute.example/api/v1/embeddings");
  const res = await embeddingsPOST(request);
  assert.equal(res.status, 413);
  assertStoppedNearLimit(state);
});

test("count_tokens answers 413 to a chunked body over the route limit and stops reading", async () => {
  const { request, state } = chunkedOverLimit(
    "http://omniroute.example/api/v1/messages/count_tokens"
  );
  const res = await countTokensPOST(request);
  assert.equal(res.status, 413);
  assertStoppedNearLimit(state);
});

test("v1beta generateContent answers 413 to a chunked body over the route limit and stops reading", async () => {
  const { request, state } = chunkedOverLimit(
    "http://omniroute.example/api/v1beta/models/gemini-pro:generateContent"
  );
  const res = await v1betaRoute.POST(request, {
    params: Promise.resolve({ path: ["gemini-pro:generateContent"] }),
  } as never);
  assert.equal(res.status, 413);
  assertStoppedNearLimit(state);
});

test("a /v1 alias path gets the same limit as the /api/v1 path", async () => {
  const { request, state } = chunkedOverLimit("http://omniroute.example/v1/embeddings");
  const res = await embeddingsPOST(request);
  assert.equal(res.status, 413);
  assertStoppedNearLimit(state);
});

test("a chunked body inside the limit still reaches the handler", async () => {
  const payload = JSON.stringify({ model: "no-such-provider/none", input: "hi" });
  const bytes = new TextEncoder().encode(payload);
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
  const res = await embeddingsPOST(
    new Request("http://omniroute.example/api/v1/embeddings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      duplex: "half",
    } as RequestInit & { duplex: "half" })
  );
  assert.notEqual(res.status, 413);
  assert.notEqual(res.status, 500);
});

test("the injection guard does not read a chunked body past the route limit", async () => {
  let reached = 0;
  const guarded = withInjectionGuard(async () => {
    reached++;
    return new Response("ok");
  });
  const { request, state } = chunkedOverLimit("http://omniroute.example/api/v1/rerank");
  const res = await guarded(request, {});
  assert.equal(res.status, 413);
  assert.equal(reached, 0);
  assertStoppedNearLimit(state);
});
