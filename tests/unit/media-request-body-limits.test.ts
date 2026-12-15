/**
 * Media request bodies have a finite size limit, and every media route counts the bytes it
 * reads, so a chunked body (no Content-Length) cannot grow past it. The limit is 50 MiB by
 * default; a saved `maxBodySizeMb` above that raises it.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/media-request-body-limits.test.ts
 */

import test from "node:test";
import assert from "node:assert/strict";

const { getBodySizeLimit, RequestBodyTooLargeError, MAX_BODY_BYTES_MEDIA } =
  await import("../../src/shared/middleware/bodySizeGuard.ts");
const { POST: imagesPOST } = await import("../../src/app/api/v1/images/generations/route.ts");
const { POST: videosPOST } = await import("../../src/app/api/v1/videos/generations/route.ts");
const { POST: upscalePOST } = await import("../../src/app/api/v1/images/upscale/route.ts");
const providerImages =
  await import("../../src/app/api/v1/providers/[provider]/images/generations/route.ts");
const { readEditInput } = await import("../../src/app/api/v1/images/edits/editInput.ts");
const { readFalRun, falErrorResponse } = await import("../../src/lib/fal/http.ts");

const MB = 1024 * 1024;
const MEDIA_LIMIT = 50 * MB;

/** A chunked body: a stream with no Content-Length header, `total` bytes of spaces. */
function chunked(url: string, contentType: string, total: number) {
  const chunk = new Uint8Array(MB).fill(0x20);
  const state = { pulled: 0 };
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (state.pulled >= total) return controller.close();
      state.pulled += chunk.byteLength;
      controller.enqueue(chunk);
    },
  });
  const request = new Request(url, {
    method: "POST",
    headers: { "content-type": contentType },
    body,
    duplex: "half",
  } as RequestInit & { duplex: "half" });
  return { request, state };
}

const overMedia = (path: string, contentType = "application/json") =>
  chunked(`http://omniroute.example${path}`, contentType, MEDIA_LIMIT + 24 * MB);

function assertStopped(state: { pulled: number }, limit: number) {
  // The stream may be pulled a few chunks past the limit (stream queues, the clone's tee), never to the end.
  assert.ok(
    state.pulled <= limit + 8 * MB,
    `read ${state.pulled} bytes of a body limited to ${limit}`
  );
}

test("the media limit is finite and a saved maxBodySizeMb above it raises it", () => {
  assert.equal(MAX_BODY_BYTES_MEDIA, MEDIA_LIMIT);
  for (const path of [
    "/api/v1/images/generations",
    "/api/v1/images/edits",
    "/api/v1/images/upscale",
    "/api/v1/videos/generations",
    "/api/v1/fal/run",
    "/api/v1/providers/openai/images/generations",
  ]) {
    assert.equal(getBodySizeLimit(path), MEDIA_LIMIT, path);
    assert.equal(getBodySizeLimit(path, { maxBodySizeMb: 100 }), 100 * MB, path);
  }
});

test("images/generations answers 413 to a chunked body over the media limit and stops reading", async () => {
  const { request, state } = overMedia("/api/v1/images/generations");
  const res = await imagesPOST(request, {});
  assert.equal(res.status, 413);
  assertStopped(state, MEDIA_LIMIT);
});

test("videos/generations answers 413 to a chunked body over the media limit and stops reading", async () => {
  const { request, state } = overMedia("/api/v1/videos/generations");
  const res = await videosPOST(request, {});
  assert.equal(res.status, 413);
  assertStopped(state, MEDIA_LIMIT);
});

test("provider images/generations answers 413 to a chunked body over the media limit", async () => {
  const { request, state } = overMedia("/api/v1/providers/openai/images/generations");
  const res = await providerImages.POST(request, {
    params: Promise.resolve({ provider: "openai" }),
  });
  assert.equal(res.status, 413);
  assertStopped(state, MEDIA_LIMIT);
});

test("images/upscale answers 413 to a chunked JSON or multipart body over the media limit", async () => {
  for (const type of ["application/json", "multipart/form-data; boundary=x"]) {
    const { request, state } = overMedia("/api/v1/images/upscale", type);
    const res = await upscalePOST(request, {});
    assert.equal(res.status, 413, type);
    assertStopped(state, MEDIA_LIMIT);
  }
});

test("images/edits input reading refuses a chunked multipart body over the media limit", async () => {
  const { request, state } = overMedia("/api/v1/images/edits", "multipart/form-data; boundary=x");
  await assert.rejects(readEditInput(request), RequestBodyTooLargeError);
  assertStopped(state, MEDIA_LIMIT);
});

test("fal/run reading refuses a chunked body over the media limit and answers 413", async () => {
  const { request, state } = overMedia("/api/v1/fal/run");
  const error = await readFalRun(request).then(
    () => null,
    (e: unknown) => e
  );
  assert.ok(error instanceof RequestBodyTooLargeError, String(error));
  assert.equal(falErrorResponse(error).status, 413);
  assertStopped(state, MEDIA_LIMIT);
});

test("a /v1 alias media path keeps the media limit, not the 10 MB default", async () => {
  // 20 MB is over the 10 MB default and under the 50 MB media limit: read to the end, then 400
  // because the spaces are not JSON. A 413 here would mean the alias got the wrong limit.
  const { request, state } = chunked(
    "http://omniroute.example/v1/images/upscale",
    "application/json",
    20 * MB
  );
  const res = await upscalePOST(request, {});
  assert.equal(res.status, 400);
  assert.equal(state.pulled, 20 * MB);
});
