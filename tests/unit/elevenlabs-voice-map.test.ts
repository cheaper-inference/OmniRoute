import assert from "node:assert/strict";
import test from "node:test";

import { resolveElevenLabsVoiceId } from "../../open-sse/handlers/elevenLabsVoiceMap.ts";

test("ElevenLabs defaults blank voices but rejects non-string selections", () => {
  assert.equal(resolveElevenLabsVoiceId(" \t "), "21m00Tcm4TlvDq8ikWAM");
  assert.equal(resolveElevenLabsVoiceId(0), null);
  assert.equal(resolveElevenLabsVoiceId(["alloy"]), null);
});

test("ElevenLabs preserves raw ID case at both inclusive length limits after trimming", () => {
  const minimum = "Ab12".repeat(4);
  const maximum = minimum.repeat(2);
  for (const id of [minimum, maximum]) {
    assert.equal(resolveElevenLabsVoiceId(`  ${id}\t`), id);
  }
  assert.equal(resolveElevenLabsVoiceId(minimum.slice(1)), null);
  assert.equal(resolveElevenLabsVoiceId(maximum + "X"), null);
  assert.equal(resolveElevenLabsVoiceId(minimum + "-"), null);
});
