// gemini-cli sends image, PDF and video files up to 20 MB as base64 inlineData. The body guard
// had route rules for chat, responses and messages only, so the same JSON that passes on
// /api/v1/chat/completions got HTTP 413 on /api/v1beta at the 10 MB default.
import test from "node:test";
import assert from "node:assert/strict";

const { getBodySizeLimit, MAX_BODY_BYTES_LLM_API } =
  await import("../../src/shared/middleware/bodySizeGuard.ts");

const GEMINI_PATHS = [
  "/api/v1beta/models/gemini-2.5-flash:generateContent",
  "/api/v1beta/models/gemini-2.5-flash:streamGenerateContent",
];

test("/api/v1beta gets the chat default limit", () => {
  for (const path of GEMINI_PATHS) {
    assert.equal(getBodySizeLimit(path), getBodySizeLimit("/api/v1/chat/completions"));
    assert.equal(getBodySizeLimit(path), MAX_BODY_BYTES_LLM_API);
  }
});

test("a saved limit replaces the /api/v1beta default, as it does for chat", () => {
  for (const settings of [
    { maxBodySizeMb: 10, savedMaxBodySizeMb: 10 },
    { maxBodySizeMb: 100, savedMaxBodySizeMb: 100 },
  ]) {
    for (const path of GEMINI_PATHS) {
      assert.equal(
        getBodySizeLimit(path, settings),
        getBodySizeLimit("/api/v1/chat/completions", settings)
      );
    }
  }
});
