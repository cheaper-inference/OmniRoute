import assert from "node:assert/strict";
import test from "node:test";

import { M365TurnComposer } from "../../open-sse/executors/m365Protocol/composer.ts";

test("mixed update lists skip invalid entries and use message text for a malformed card body", () => {
  const composer = new M365TurnComposer();
  const update = composer.push({
    type: 1,
    target: "update",
    arguments: [
      null,
      [],
      { messages: "ignore" },
      {
        cursor: { j: "$['a'].adaptiveCards[0].body[0].text", p: -1 },
        messages: [
          false,
          null,
          [],
          { author: "bot", messageId: "a", text: "Hello", adaptiveCards: [{ body: [42] }] },
        ],
      },
      { writeAtCursor: "!" },
    ],
  });
  assert.equal(update.delta, "Hello!");
  assert.equal(composer.text, "Hello!");
});

test("nested final envelopes read only the first item, even if it is malformed", () => {
  const answer = { messages: [null, { author: "bot", messageId: "b", text: "Done" }] };
  const finalFrame = (item: unknown[]) => ({ type: 2, arguments: [{ item }] });
  assert.equal(new M365TurnComposer().push(finalFrame([null, answer])).next, "");
  assert.equal(new M365TurnComposer().push(finalFrame([answer, null])).next, "Done");
});
