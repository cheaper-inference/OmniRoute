import assert from "node:assert/strict";
import test from "node:test";

import {
  isEmptyContextCompactionMarker,
  restoreReadableCompactionItem,
} from "../../open-sse/utils/readableCompaction.ts";

test("empty context markers require an object with only a type and optional string id", () => {
  const marker = { type: "context_compaction", id: "c1" };
  assert.equal(isEmptyContextCompactionMarker(marker), true);
  for (const invalid of [
    null,
    Object.assign([], marker),
    { ...marker, id: 1 },
    { ...marker, content: [] },
  ]) {
    assert.equal(isEmptyContextCompactionMarker(invalid), false);
  }
});

test("restoring mixed compaction content changes only text parts to the role format", () => {
  const text = Object.freeze({ type: "text", text: "summary", extra: true });
  const image = { type: "input_image", image_url: "example" };
  for (const role of ["assistant", "user"]) {
    const type = role === "assistant" ? "output_text" : "input_text";
    const content = ["plain", null, [text], text, image];
    assert.deepEqual(restoreReadableCompactionItem({ type: "compaction_summary", role, content }), {
      type: "message",
      role,
      content: [{ type, text: "plain" }, null, [text], { ...text, type }, image],
    });
  }
});
