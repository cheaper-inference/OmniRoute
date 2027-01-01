import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { vertexGenerateVideo } from "../../open-sse/executors/vertexMedia.ts";

function completedVideo(t: TestContext, result: Record<string, unknown>) {
  let submitted = false;
  t.mock.method(globalThis, "fetch", async () => {
    if (submitted) return Response.json({ done: true, ...result });
    submitted = true;
    return Response.json({ name: "operations/test" });
  });
  return vertexGenerateVideo(
    { apiKey: "test", providerSpecificData: {} },
    {
      model: "veo-3.0-fast-generate-001",
      prompt: "a bird",
      pollIntervalMs: 1,
      maxWaitMs: 5000,
    }
  );
}

test("Veo returns a storage URL when inline bytes are absent", async (t) => {
  const gcsUri = "gs://bucket/video.mp4";
  assert.deepEqual(await completedVideo(t, { response: { videos: [{ gcsUri }] } }), {
    url: gcsUri,
    format: "mp4",
  });
});

test("Veo prefers inline bytes over the storage URL", async (t) => {
  const video = { bytesBase64Encoded: "YQ==", gcsUri: "gs://bucket/video.mp4" };
  assert.deepEqual(await completedVideo(t, { response: { videos: [video] } }), {
    base64: "YQ==",
    format: "mp4",
  });
});

test("Veo rejects failed operations", async (t) => {
  await assert.rejects(completedVideo(t, { error: {} }), /Veo operation failed/);
});

test("Veo rejects completed operations without videos", async (t) => {
  await assert.rejects(completedVideo(t, { response: { videos: [] } }), /returned no video/);
});
