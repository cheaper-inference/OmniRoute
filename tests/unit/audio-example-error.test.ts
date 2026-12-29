import assert from "node:assert/strict";
import test from "node:test";
import { extractAudioError } from "../../src/app/(dashboard)/dashboard/media-providers/components/extractAudioError.ts";

test("audio examples prefer a nonempty nested error message", () => {
  assert.equal(extractAudioError({ error: { message: "nested" }, message: "outer" }), "nested");
  assert.equal(extractAudioError({ error: { message: 429 } }), "429");
  assert.equal(extractAudioError({ error: { message: "" }, message: "outer" }), "outer");
});
test("audio examples preserve empty text and leave missing messages to the caller", () => {
  assert.equal(extractAudioError({ message: "" }), "");
  for (const data of [null, "text", { error: "failed" }, { message: 42 }, {}]) {
    assert.equal(extractAudioError(data), null);
  }
});
