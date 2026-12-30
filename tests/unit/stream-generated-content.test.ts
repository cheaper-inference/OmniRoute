import assert from "node:assert/strict";
import test from "node:test";

import { createGeneratedContentTracker } from "../../open-sse/utils/streamGeneratedContent.ts";

test("malformed choices preserve the positions of later deltas and snapshots", () => {
  const tracker = createGeneratedContentTracker();
  tracker.observe({
    choices: [null, "ignored", { delta: { content: "abc" } }, { delta: { content: 42 } }],
  });
  assert.equal(tracker.getLength(), 3);

  tracker.observe({
    choices: [
      { index: 2, message: { content: "abcde" } },
      { index: 0, message: { content: "xy" } },
    ],
  });
  assert.equal(tracker.getLength(), 7);
});
