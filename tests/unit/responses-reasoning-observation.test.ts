import assert from "node:assert/strict";
import test from "node:test";

import { observeResponsesReasoningEvent } from "../../open-sse/utils/responsesReasoningObservation.ts";

test("terminal reasoning requires at least one readable summary entry when no start was seen", () => {
  const observe = (summary: unknown[]) =>
    observeResponsesReasoningEvent(
      new Map(),
      {
        type: "response.output_item.done",
        output_index: 0,
        item: { type: "reasoning", summary },
      },
      100
    );
  const unreadable = [null, "ignored", { text: [] }, { text: 123 }, { text: "" }];
  assert.deepEqual(observe(unreadable), { durationMs: null, sawOpaque: true });
  assert.deepEqual(observe([...unreadable, { text: "summary" }]), {
    durationMs: null,
    sawOpaque: false,
  });
});
