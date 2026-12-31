import assert from "node:assert/strict";
import test from "node:test";

import { noteBufferedVerdictOutcome } from "../../open-sse/handlers/chatCore/emptyTurnResilienceNotes.ts";
import {
  readResilienceActions,
  runWithResilienceActionsContext,
} from "../../open-sse/utils/resilienceActionsContext.ts";

const retry = { kind: "retry", reason: "empty turn" } as const;
const scheduled = { level: "warn", line: retry.reason } as const;

test("a successful buffered turn preserves the number of scheduled retries", () => {
  runWithResilienceActionsContext(() => {
    noteBufferedVerdictOutcome(retry, scheduled, false);
    assert.deepEqual(readResilienceActions(), { empty_retries: 1 });
    noteBufferedVerdictOutcome(retry, scheduled, false);
    noteBufferedVerdictOutcome({ kind: "pass", why: "text received" }, null, false);
    assert.deepEqual(readResilienceActions(), { empty_retries: 2, buffered: "pass" });
  });
});

test("exhaustion records the terminal verdict without counting an extra retry", () => {
  runWithResilienceActionsContext(() => {
    noteBufferedVerdictOutcome(retry, scheduled, false);
    noteBufferedVerdictOutcome(retry, null, true);
    assert.deepEqual(readResilienceActions(), { empty_retries: 1, buffered: "retry" });
  });
});

test("an unscheduled retry leaves the attempt empty until a terminal verdict", () => {
  runWithResilienceActionsContext(() => {
    noteBufferedVerdictOutcome(retry, null, false);
    assert.equal(readResilienceActions(), null);
    noteBufferedVerdictOutcome(retry, null, true);
    assert.deepEqual(readResilienceActions(), { buffered: "retry" });
  });
});
