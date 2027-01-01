import assert from "node:assert/strict";
import test from "node:test";

import { handleSegmindVideoGeneration } from "../../open-sse/handlers/videoGeneration/providers/segmind.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";

test.after(async () => {
  try {
    assert.equal(await waitForCallLogSaves(5000), true);
  } finally {
    resetDbInstance();
  }
});

const options = {
  model: "clip",
  provider: "segmind",
  providerConfig: { baseUrl: "https://video.invalid" },
};

test("Segmind video converts duration and prompt and preserves a zero seed", async (t) => {
  let payload: BodyInit | null | undefined;
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    payload = init.body;
    return new Response(new Uint8Array([0, 1, 2]));
  });
  const result = await handleSegmindVideoGeneration({
    ...options,
    body: {
      prompt: 123,
      duration: "4",
      seed: 0,
      aspect_ratio: "9:16",
      negative_prompt: "fog",
    },
  });
  assert.equal(
    payload,
    JSON.stringify({
      prompt: "123",
      negative_prompt: "fog",
      seed: 0,
      duration: 4,
      aspect_ratio: "9:16",
    })
  );
  assert.ok(result.success);
  assert.deepEqual(result.data.data, [{ b64_json: "AAEC", format: "mp4" }]);
});

test("Segmind video omits null duration and unsupported option types on a failed request", async (t) => {
  let payload: BodyInit | null | undefined;
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    payload = init.body;
    return new Response("busy", { status: 429 });
  });
  const result = await handleSegmindVideoGeneration({
    ...options,
    body: {
      prompt: null,
      duration: null,
      seed: "3",
      aspect_ratio: 2,
      negative_prompt: false,
    },
  });
  assert.equal(payload, JSON.stringify({ prompt: "" }));
  assert.deepEqual(result, { success: false, status: 429, error: "busy" });
});
