import assert from "node:assert/strict";
import test from "node:test";

import { pickResponsesTextPart } from "../../open-sse/utils/responsesTextPart.ts";

test("text part identity keeps zero indices and excludes unrelated event fields", () => {
  const identity = { item_id: "msg_12", output_index: 0, content_index: 0 };
  const event = Object.freeze({ ...identity, delta: "text", sequence_number: 4 });
  assert.deepEqual(pickResponsesTextPart(event), identity);
});

test("malformed fields do not discard valid siblings or coerce index strings", () => {
  assert.deepEqual(pickResponsesTextPart({ item_id: "", output_index: "1", content_index: 2 }), {
    content_index: 2,
  });
  assert.deepEqual(pickResponsesTextPart({ item_id: 3, output_index: 1, content_index: false }), {
    output_index: 1,
  });
  for (const event of [null, undefined, "text", [], {}]) {
    assert.deepEqual(pickResponsesTextPart(event), {});
  }
});
