/**
 * Media request bodies have no size limit of OmniRoute's own: #8843 left that to the providers.
 * The media routes still read the body through the route limit, so a /v1 alias path has to get
 * the media limit and not the 10 MB default, and a body that cannot be read is a 400.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/media-request-body-limits.test.ts
 */

import test from "node:test";
import assert from "node:assert/strict";

const { POST: upscalePOST } = await import("../../src/app/api/v1/images/upscale/route.ts");

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});

const MB = 1024 * 1024;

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

test("a /v1 alias media path keeps the media limit, not the 10 MB default", async () => {
  // 20 MB is over the 10 MB default, and the media routes have no limit of ours: read to the end,
  // then 400 because the spaces are not JSON. A 413 here would mean the alias got the wrong limit.
  const { request, state } = chunked(
    "http://omniroute.example/v1/images/upscale",
    "application/json",
    20 * MB
  );
  const res = await upscalePOST(request, {});
  assert.equal(res.status, 400);
  assert.equal(state.pulled, 20 * MB);
});

test("images/upscale answers 400 when the body cannot be read", async () => {
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(new Error("connection reset"));
    },
  });
  const request = new Request("http://omniroute.example/api/v1/images/upscale", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    duplex: "half",
  } as RequestInit & { duplex: "half" });
  const res = await upscalePOST(request, {});
  assert.equal(res.status, 400);
});

test("multipart upscale reads file parts and reaches model validation", async () => {
  const form = new FormData();
  form.append(
    "image",
    new Blob([new Uint8Array([1, 2, 3])], { type: "image/webp" }),
    "sample.webp"
  );
  form.append("image", new Blob([]), "empty.png");
  form.append("prompt", "sample");
  const response = await upscalePOST(
    new Request("http://omniroute.example/api/v1/images/upscale", { method: "POST", body: form }),
    {}
  );
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.message, "Invalid request");
});

test("multipart upscale without a boundary returns the body error", async () => {
  const response = await upscalePOST(
    new Request("http://omniroute.example/api/v1/images/upscale", {
      method: "POST",
      headers: { "content-type": "multipart/form-data" },
      body: "invalid",
    }),
    {}
  );
  assert.equal(response.status, 400);
  assert.equal(
    (await response.json()).error.message,
    "Invalid request body. Send JSON or multipart/form-data with an image."
  );
});
