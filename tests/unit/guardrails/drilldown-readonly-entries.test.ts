import assert from "node:assert/strict";
import test from "node:test";

import sharp from "sharp";

import { VideoDrilldownCache } from "../../../src/lib/guardrails/videoBridgeDrilldown";

test("drill-down cache sorts validated frames without modifying frozen inputs", async () => {
  const cache = new VideoDrilldownCache({ now: () => 1000, ttlMs: 5000, maxEntries: 4 });
  const image = await sharp({
    create: { width: 320, height: 180, channels: 3, background: { r: 1, g: 2, b: 3 } },
  })
    .jpeg()
    .toBuffer();
  const dataUri = "data:image/jpeg;base64," + image.toString("base64");
  const input = Object.freeze(
    [9, 1, 5].map((timestampSeconds) => Object.freeze({ dataUri, timestampSeconds }))
  );
  await cache.put("principal", "session", "video", {
    frames: input,
    durationSeconds: 10,
    derivation: {
      parentContentHash: "sha256:" + "a".repeat(64),
      policy: "focused-window",
      version: "video-drilldown/v1",
    },
  });
  const result = cache.get("principal", "session", "video");
  assert.ok(result);
  assert.deepEqual(
    result.frames.map((frame) => frame.timestampSeconds),
    [1, 5, 9]
  );
  assert.deepEqual(
    input.map((frame) => frame.timestampSeconds),
    [9, 1, 5]
  );
});
