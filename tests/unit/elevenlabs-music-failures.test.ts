import assert from "node:assert/strict";
import test from "node:test";

import { handleElevenLabsMusicGeneration } from "../../open-sse/handlers/mediaGeneration/elevenLabsMusic.ts";

const generate = () =>
  handleElevenLabsMusicGeneration({
    model: "music_v1",
    body: { prompt: "Calm piano" },
    credentials: { apiKey: "fixture" },
  });

const fallback = "ElevenLabs music generation failed (429)";
for (const [label, payload, expected] of [
  ["nested message", { detail: { message: "Quota exceeded" } }, "Quota exceeded"],
  ["numeric message", { detail: { message: 123 } }, fallback],
  ["string detail", { detail: "unstructured" }, fallback],
  ["null payload", null, fallback],
] as const) {
  test(`ElevenLabs music preserves the upstream status for a ${label}`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => Response.json(payload, { status: 429 }));
    assert.deepEqual(await generate(), { success: false, status: 429, error: expected });
  });
}

test("ElevenLabs music does not expose a non-Error rejection", async (t) => {
  t.mock.method(globalThis, "fetch", () => Promise.reject("internal transport details"));
  assert.deepEqual(await generate(), {
    success: false,
    status: 502,
    error: "ElevenLabs request failed",
  });
});
