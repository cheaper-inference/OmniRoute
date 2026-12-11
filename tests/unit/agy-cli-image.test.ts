import test from "node:test";
import assert from "node:assert/strict";

import {
  buildAgyImagePrompt,
  handleAgyCliImageGeneration,
  isAgyRasterImageBuffer,
} from "../../open-sse/handlers/imageGeneration/providers/agyCliImage.ts";

test("the prompt names the exact output path and carries the size hint", () => {
  const prompt = buildAgyImagePrompt("a red square", "C:\\tmp\\out.png", "512x512");
  assert.match(prompt, /C:\\tmp\\out\.png/);
  assert.match(prompt, /512x512/);
  assert.match(prompt, /ONE image/);
});

test("only PNG/JPEG magic counts as a raster", () => {
  assert.equal(
    isAgyRasterImageBuffer(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    true
  );
  assert.equal(isAgyRasterImageBuffer(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), true);
  assert.equal(isAgyRasterImageBuffer(Buffer.from("<svg>")), false);
});

test("a remote caller is refused before any spawn", async () => {
  const result = await handleAgyCliImageGeneration({
    model: "gemini-3.1-flash-image",
    provider: "agy-acp",
    body: { prompt: "a red square" },
    credentials: null,
    peerLocality: "remote",
  });
  assert.equal(result.success, false);
  assert.equal(result.status, 403);
});

test("a missing prompt is refused", async () => {
  const result = await handleAgyCliImageGeneration({
    model: "gemini-3.1-flash-image",
    provider: "agy-acp",
    body: {},
    credentials: null,
    peerLocality: "loopback",
  });
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
});
