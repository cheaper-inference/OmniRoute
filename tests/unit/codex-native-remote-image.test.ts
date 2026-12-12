import assert from "node:assert/strict";
import test from "node:test";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { normalizeExecutorResult } from "../../open-sse/handlers/chatCore/upstreamTimeouts.ts";
import { setPinnedFetchTestOverride } from "../../open-sse/utils/remoteMediaFetch.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const MODEL = "gpt-5.5";
const PUBLIC_IMAGE_URL = "https://203.0.113.10/image.png";
const PRIVATE_IMAGE_URL = "http://127.0.0.1/image.png";
const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jpXcAAAAASUVORK5CYII=";
const INLINE_IMAGE = `data:image/png;base64,${PNG_BASE64}`;

function request(imageUrl: string) {
  return {
    model: MODEL,
    stream: true,
    credentials: { accessToken: "fixture-token", requestEndpointPath: "/v1/responses" },
    body: {
      model: MODEL,
      _nativeCodexPassthrough: true,
      input: [
        {
          type: "message",
          role: "user",
          content: [
            { type: "input_text", text: "Describe these images" },
            { type: "input_image", image_url: imageUrl, detail: "high" },
            { type: "input_image", image_url: INLINE_IMAGE, detail: "low" },
            { type: "input_image", file_id: "file_fixture" },
          ],
        },
      ],
    },
  };
}

test.after(() => resetDbInstance());

test("native Codex sends the public image as a data URI and preserves image detail", async (t) => {
  const downloads: string[] = [];
  setPinnedFetchTestOverride(async (url) => {
    downloads.push(String(url));
    return new Response(Buffer.from(PNG_BASE64, "base64"), {
      headers: { "content-type": "application/octet-stream" },
    });
  });
  t.after(() => setPinnedFetchTestOverride(undefined));
  const upstream = t.mock.method(globalThis, "fetch", async (_url, _init?: RequestInit) => {
    return new Response("data: [DONE]\n\n", {
      headers: { "content-type": "text/event-stream" },
    });
  });

  const input = request(PUBLIC_IMAGE_URL);
  const { response } = normalizeExecutorResult(await new CodexExecutor().execute(input));
  assert.equal(response.status, 200);
  await response.text();

  const outbound = JSON.parse(String(upstream.mock.calls[0].arguments[1]?.body));
  assert.deepEqual(outbound.input[0].content, [
    { type: "input_text", text: "Describe these images" },
    { type: "input_image", image_url: INLINE_IMAGE, detail: "high" },
    { type: "input_image", image_url: INLINE_IMAGE, detail: "low" },
    { type: "input_image", file_id: "file_fixture" },
  ]);
  assert.deepEqual(downloads, [PUBLIC_IMAGE_URL]);
  assert.equal(input.body.input[0].content[1].image_url, PUBLIC_IMAGE_URL);
});

test("native Codex refuses a download labeled as an image when the bytes are not an image", async (t) => {
  setPinnedFetchTestOverride(
    async () =>
      new Response("<html>unexpected content</html>", { headers: { "content-type": "image/png" } })
  );
  t.after(() => setPinnedFetchTestOverride(undefined));
  const upstream = t.mock.method(globalThis, "fetch", async () => new Response(null));

  const { response } = normalizeExecutorResult(
    await new CodexExecutor().execute(request(PUBLIC_IMAGE_URL))
  );
  assert.equal(response.status, 400);
  assert.equal(upstream.mock.callCount(), 0);
});

for (const redirected of [false, true]) {
  test(`native Codex refuses a private image destination ${redirected ? "after a redirect" : "before fetching"}`, async (t) => {
    const downloads: string[] = [];
    setPinnedFetchTestOverride(async (url) => {
      downloads.push(String(url));
      return new Response(null, { status: 302, headers: { location: PRIVATE_IMAGE_URL } });
    });
    t.after(() => setPinnedFetchTestOverride(undefined));
    const upstream = t.mock.method(globalThis, "fetch", async () => new Response(null));

    const { response } = normalizeExecutorResult(
      await new CodexExecutor().execute(request(redirected ? PUBLIC_IMAGE_URL : PRIVATE_IMAGE_URL))
    );
    assert.equal(response.status, 400);
    const body = await response.json();
    assert.match(body.error.message, /public image URL/i);
    assert.doesNotMatch(body.error.message, /127\.0\.0\.1/);
    assert.deepEqual(downloads, redirected ? [PUBLIC_IMAGE_URL] : []);
    assert.equal(upstream.mock.callCount(), 0);
  });
}
