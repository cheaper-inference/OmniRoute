import assert from "node:assert/strict";
import test from "node:test";
import { createResponsesSseText } from "../../src/lib/responsesSseText.ts";

// The WebSocket bridge builds its lanes without a metadata classifier, so only the
// fields a snapshot restores reach the processor.
const restore = (text: string) =>
  text.replaceAll("<<PII_EMAIL_ABCDEFGH_1>>", "alice@example.invalid");

for (const type of ["response.created", "response.in_progress", "response.completed"]) {
  test(`${type} restores an echoed instructions string`, () => {
    const lanes = createResponsesSseText(restore);
    const event = {
      type,
      response: {
        id: "resp_1",
        status: type === "response.completed" ? "completed" : "in_progress",
        instructions: "Reply to <<PII_EMAIL_ABCDEFGH_1>> only",
        output: [],
      },
    };
    lanes.transform(event);
    assert.equal(event.response.instructions, "Reply to alice@example.invalid only");
  });
}

test("instructions outside a lifecycle snapshot are left as they are", () => {
  const lanes = createResponsesSseText(restore);
  const event = {
    type: "response.output_item.added",
    output_index: 0,
    item: { id: "msg_1", type: "message", instructions: "<<PII_EMAIL_ABCDEFGH_1>>", content: [] },
  };
  lanes.transform(event);
  assert.equal(event.item.instructions, "<<PII_EMAIL_ABCDEFGH_1>>");
});
