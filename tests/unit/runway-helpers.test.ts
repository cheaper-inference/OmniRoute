import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  extractRunwayFailureMessage,
  normalizeRunwayVideoResult,
  resolveRunwayDuration,
  resolveRunwayPromptImage,
  resolveRunwayRatio,
} from "../../open-sse/handlers/videoGeneration/runwayHelpers.ts";

test.after(() => resetDbInstance());

test("Runway keeps direct image precedence and falls back to nonempty URL lists", () => {
  const image = { uri: "example" };
  assert.equal(resolveRunwayPromptImage({ promptImage: "  ", image, imageUrls: ["later"] }), image);
  assert.equal(
    resolveRunwayPromptImage({
      provider_options: { prompt_image: "  first " },
      image_urls: ["later"],
    }),
    "first"
  );
  const urls = ["one"];
  assert.equal(
    resolveRunwayPromptImage({ imageUrls: [], provider_options: { image_urls: urls } }),
    urls
  );
  assert.equal(resolveRunwayPromptImage({ provider_options: null, image_urls: [] }), null);
  const direct: unknown[] = [];
  assert.equal(resolveRunwayPromptImage({ promptImage: direct }), direct);
});

test("Runway ratio aliases take priority over size and invalid sizes default to landscape", () => {
  assert.equal(resolveRunwayRatio({ aspect_ratio: "9:16", size: "900x200" }), "720:1280");
  assert.equal(resolveRunwayRatio({ aspectRatio: "16:9", size: "100x200" }), "1280:720");
  assert.equal(resolveRunwayRatio({ size: "100x200" }), "720:1280");
  assert.equal(resolveRunwayRatio({ size: "0x200" }), "1280:720");
});

test("Runway rounds and bounds finite durations without coercing numeric strings", () => {
  assert.equal(resolveRunwayDuration({ duration: 0, frames: 240, fps: 24 }), 2);
  assert.equal(resolveRunwayDuration({ duration: 12 }), 10);
  assert.equal(resolveRunwayDuration({ duration: "9", frames: 90, fps: 24 }), 4);
  assert.equal(resolveRunwayDuration({ duration: Infinity, frames: 90, fps: 0 }), 5);
  assert.equal(resolveRunwayDuration({ frames: "90", fps: 30 }), 5);
});

test("Runway direct failure messages precede nested reasons", () => {
  assert.equal(
    extractRunwayFailureMessage({ failure: { message: "nested" }, error: " direct " }),
    "direct"
  );
  assert.equal(
    extractRunwayFailureMessage({ failure: { message: 0, reason: " reason " } }),
    "reason"
  );
  assert.equal(extractRunwayFailureMessage(null), null);
});

test("Runway URL responses preserve output priority, alias order and filtering", async () => {
  const body = { response_format: "url" };
  const task = {
    output: [
      null,
      0,
      "",
      "a",
      { uri: "b" },
      { videoUrl: "c" },
      { video_url: "d" },
      { url: 1, uri: "ignored" },
    ],
    result: ["ignored"],
  };
  assert.deepEqual(
    await normalizeRunwayVideoResult(task, body),
    ["a", "b", "c", "d"].map((url) => ({ url, format: "mp4" }))
  );
  assert.deepEqual(
    await normalizeRunwayVideoResult({ result: [{ url: "first", uri: "other" }] }, body),
    [{ url: "first", format: "mp4" }]
  );
  await assert.rejects(
    normalizeRunwayVideoResult({ output: [], result: ["other"] }, body),
    /without output URLs/
  );
});
