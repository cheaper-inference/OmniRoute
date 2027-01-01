import assert from "node:assert/strict";
import test from "node:test";

import { buildContinuationLogHooks } from "../../open-sse/handlers/chatCore/recoveryTraceLogging.ts";
import type { ContinuationOutcome } from "../../open-sse/services/streamRecovery.ts";
import {
  readResilienceActions,
  runWithResilienceActionsContext,
} from "../../open-sse/utils/resilienceActionsContext.ts";

const suffix = { attempt: 1, outcome: "suffix", suffixChars: 12 } as const;

test("only stitched suffixes count as continuations even without a logger", () => {
  runWithResilienceActionsContext(() => {
    const { onContinueOutcome } = buildContinuationLogHooks(null);
    assert.ok(onContinueOutcome);
    const skipped: ContinuationOutcome[] = [
      { attempt: 1, outcome: "empty" },
      { attempt: 1, outcome: "terminal" },
      { attempt: 1, outcome: "no-stream" },
      { attempt: 1, outcome: "overlap-reject", overlapChars: 3 },
      { attempt: 1, outcome: "refused", reason: "tool-call" },
    ];
    for (const event of skipped) onContinueOutcome(event);
    assert.equal(readResilienceActions(), null);
    onContinueOutcome(suffix);
    onContinueOutcome({ ...suffix, attempt: 2 });
    assert.deepEqual(readResilienceActions(), { continued: 2 });
  });
});

test("a failing suffix observer cannot interrupt subsequent recovery notifications", () => {
  const events: ContinuationOutcome[] = [];
  const { onContinueOutcome } = buildContinuationLogHooks(null, "test", {
    onSuffix(event) {
      events.push(event);
      throw new Error("observer unavailable");
    },
  });
  assert.ok(onContinueOutcome);
  const next = { ...suffix, attempt: 2 };
  assert.doesNotThrow(() => onContinueOutcome(suffix));
  onContinueOutcome({ attempt: 1, outcome: "empty" });
  onContinueOutcome(next);
  assert.deepEqual(events, [suffix, next]);
});
