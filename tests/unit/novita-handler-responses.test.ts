import assert from "node:assert/strict";
import test from "node:test";

import { handleNovitaVideoGeneration } from "../../open-sse/handlers/videoGeneration/novitaHandler.ts";

function runHandler() {
  return handleNovitaVideoGeneration({
    provider: "novita",
    model: "demo",
    providerConfig: { baseUrl: "https://example.invalid" },
    body: { prompt: "example", poll_interval_ms: 1 },
    credentials: { apiKey: "test" },
  });
}

test("missing task IDs retain upstream errors or use the fallback for invalid JSON", async (t) => {
  const responses = [
    Response.json({ message: "busy" }, { status: 429 }),
    new Response("invalid"),
    Response.json(null),
  ];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  assert.deepEqual(await runHandler(), { success: false, status: 429, error: "busy" });
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(await runHandler(), {
      success: false,
      status: 502,
      error: "Novita did not return a task_id",
    });
  }
});

test("polling continues after an unrecognized response until a video is available", async (t) => {
  const url = "https://example.invalid/demo.mp4";
  const responses = [
    Response.json({ task_id: "demo" }),
    Response.json(null),
    Response.json({ task: { status: "SUCCEEDED" }, videos: [{ video_url: url }] }),
  ];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  const result = await runHandler();
  assert.ok(result.success);
  assert.deepEqual(result.data.data, [{ url, format: "mp4" }]);
  assert.equal(responses.length, 0);
});

test("thrown failures use numeric status codes only", async (t) => {
  const failures = [{ message: "busy", status: 503 }, { status: "503" }, null];
  t.mock.method(globalThis, "fetch", async () => {
    throw failures.shift();
  });
  for (const status of [503, 502, 502]) {
    const result = await runHandler();
    assert.equal(result.success, false);
    assert.equal(result.status, status);
  }
});
