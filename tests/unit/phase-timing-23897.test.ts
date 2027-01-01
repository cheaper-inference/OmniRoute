import test from "node:test";
import assert from "node:assert/strict";

import {
  notePhaseClassifierRun,
  notePhaseFirstForwarded,
  notePhaseFirstForwardedOutput,
  notePhaseFirstParsedOutput,
  notePhaseFirstUpstreamByte,
  notePhaseRetryDecision,
  notePhaseRetryDispatch,
  notePhaseRetrySendStarted,
  notePhaseSelectedAttempt,
  parsePhaseTiming,
  readPhaseTimingSnapshot,
  runWithPhaseAttemptContext,
  runWithPhaseRequestContext,
} from "../../open-sse/utils/phaseTiming.ts";

const attempt = {
  attemptId: "11111111-1111-4111-8111-111111111111",
  attemptOrdinal: 2,
  groupId: "22222222-2222-4222-8222-222222222222",
  connectionId: "conn-1",
  startedAt: 950,
  endedAt: 1_040,
};

test("phase timing is empty outside a request scope", () => {
  assert.equal(readPhaseTimingSnapshot(), null);
});

test("phase timing records joinable per-attempt phases for one correlated request", () => {
  const snapshot = runWithPhaseRequestContext(() =>
    runWithPhaseAttemptContext(() => {
      notePhaseSelectedAttempt(attempt);
      notePhaseFirstUpstreamByte(1_000, attempt);
      notePhaseFirstParsedOutput(1_010, attempt);
      notePhaseFirstForwarded(1_020, attempt);
      notePhaseFirstForwardedOutput(1_025, attempt);
      notePhaseClassifierRun({
        startedAt: 1_005,
        endedAt: 1_030,
        verdict: "retry",
        reason: "empty turn",
        attempt,
        connectionId: "conn-1",
      });
      notePhaseRetryDecision({ retry: 1, decidedAt: 1_031, reason: "empty turn" });
      notePhaseRetryDispatch({
        retry: 1,
        dispatchedAt: 1_041,
        connectionId: "conn-2",
      });
      notePhaseClassifierRun({
        startedAt: 1_042,
        endedAt: 1_050,
        verdict: "pass",
        reason: "turn has usable content",
        attempt: { ...attempt, attemptId: null, attemptOrdinal: 3, connectionId: "conn-2" },
        connectionId: "conn-2",
      });
      return readPhaseTimingSnapshot();
    })
  );

  assert.ok(snapshot, "the attempt scope must produce a snapshot");
  assert.equal(snapshot.version, 1);
  assert.ok(snapshot.acceptedAt <= snapshot.targetSelectedAt);
  assert.equal(snapshot.targetSelectionMs, snapshot.targetSelectedAt - snapshot.acceptedAt);
  assert.equal(snapshot.firstUpstreamByteAt, 1_000);
  assert.equal(snapshot.firstParsedOutputAt, 1_010);
  assert.equal(snapshot.firstForwardedAt, 1_020);
  assert.equal(snapshot.firstForwardedOutputAt, 1_025);
  assert.equal(snapshot.attempts.length, 1);
  assert.equal(snapshot.attempts[0].attemptId, attempt.attemptId);
  assert.equal(snapshot.attempts[0].attemptOrdinal, 2);
  assert.equal(snapshot.attempts[0].groupId, attempt.groupId);
  assert.equal(snapshot.attempts[0].startedAt, 950);
  assert.equal(snapshot.attempts[0].endedAt, 1_040);
  assert.equal(snapshot.attempts[0].firstUpstreamByteAt, 1_000);
  assert.equal(snapshot.classifierRuns.length, 2);
  assert.deepEqual(
    snapshot.classifierRuns.map((run) => [run.verdict, run.attemptOrdinal, run.connectionId]),
    [
      ["retry", 2, "conn-1"],
      ["pass", 3, "conn-2"],
    ]
  );
  assert.deepEqual(snapshot.retryDecisions, [
    {
      retry: 1,
      decidedAt: 1_031,
      dispatchedAt: 1_041,
      dispatchDelayMs: 10,
      connectionId: "conn-2",
      reason: "empty turn",
    },
  ]);
  assert.deepEqual(Object.keys(snapshot).sort(), [
    "acceptedAt",
    "attempts",
    "classifierRuns",
    "firstForwardedAt",
    "firstForwardedOutputAt",
    "firstParsedOutputAt",
    "firstUpstreamByteAt",
    "retryDecisions",
    "targetSelectedAt",
    "targetSelectionMs",
    "version",
  ]);
});

test("fallback attempt targetSelectionMs starts from the previous attempt end, not request acceptance", async () => {
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const timings = await runWithPhaseRequestContext(async () => {
    const first = await runWithPhaseAttemptContext(async () => {
      await sleep(70);
      return readPhaseTimingSnapshot();
    });
    await sleep(10);
    const second = await runWithPhaseAttemptContext(async () => readPhaseTimingSnapshot());
    return { first, second };
  });
  assert.ok(timings.first);
  assert.ok(timings.second);
  const firstElapsed = timings.first.targetSelectedAt - timings.first.acceptedAt;
  const secondElapsedFromAccept = timings.second.targetSelectedAt - timings.second.acceptedAt;
  assert.ok(
    firstElapsed < 30,
    `first selection should not include its attempt work: ${firstElapsed}`
  );
  assert.ok(
    secondElapsedFromAccept >= 70,
    `second selection must still follow the first attempt: ${secondElapsedFromAccept}`
  );
  assert.ok(
    timings.second.targetSelectionMs < 60,
    `fallback targetSelectionMs must not include the prior attempt: ${timings.second.targetSelectionMs}`
  );
});

test("phase timing records the first value only and bounds retry entries", () => {
  const snapshot = runWithPhaseAttemptContext(() => {
    notePhaseFirstUpstreamByte(500);
    notePhaseFirstUpstreamByte(900);
    notePhaseFirstParsedOutput(501);
    notePhaseFirstParsedOutput(901);
    notePhaseFirstForwarded(502);
    notePhaseFirstForwarded(902);
    notePhaseFirstForwardedOutput(503);
    notePhaseFirstForwardedOutput(903);
    for (let retry = 1; retry <= 9; retry++) {
      notePhaseRetryDecision({ retry, decidedAt: 1_000 + retry });
      notePhaseRetryDispatch({ retry, dispatchedAt: 2_000 + retry, connectionId: "conn" });
    }
    return readPhaseTimingSnapshot();
  });
  assert.ok(snapshot);
  assert.equal(snapshot.firstUpstreamByteAt, 500);
  assert.equal(snapshot.firstParsedOutputAt, 501);
  assert.equal(snapshot.firstForwardedAt, 502);
  assert.equal(snapshot.firstForwardedOutputAt, 503);
  assert.equal(snapshot.retryDecisions.length, 5);
  assert.equal(snapshot.retryDecisions[0].dispatchDelayMs, 1_000);
});

test("parsePhaseTiming rejects malformed snapshots and strips unknown members", () => {
  assert.equal(parsePhaseTiming(null), null);
  assert.equal(parsePhaseTiming({ version: 2 }), null);
  assert.equal(
    parsePhaseTiming({
      version: 1,
      acceptedAt: 1,
      targetSelectedAt: 2,
      targetSelectionMs: 1,
      firstUpstreamByteAt: null,
      firstParsedOutputAt: null,
      firstForwardedAt: null,
      firstForwardedOutputAt: null,
      attempts: [],
      classifierRuns: [],
      retryDecisions: [],
      prompt: "must be stripped",
    })?.prompt,
    undefined
  );
  assert.equal(
    parsePhaseTiming({
      version: 1,
      acceptedAt: 1,
      targetSelectedAt: 2,
      targetSelectionMs: 1,
      firstUpstreamByteAt: null,
      firstParsedOutputAt: null,
      firstForwardedAt: null,
      firstForwardedOutputAt: null,
      attempts: [],
      classifierRuns: [{ verdict: "maybe", startedAt: 1, endedAt: 2 }],
      retryDecisions: [],
    }),
    null
  );
});

test("retry dispatch records the physical send and leaves an admission refusal pending", () => {
  const snapshot = runWithPhaseAttemptContext(() => {
    notePhaseRetryDecision({ retry: 1, decidedAt: 100, reason: "empty turn" });
    notePhaseRetrySendStarted(145, "conn-2");
    notePhaseRetryDecision({ retry: 2, decidedAt: 200, reason: "empty turn" });
    return readPhaseTimingSnapshot();
  });
  assert.ok(snapshot);
  assert.equal(snapshot.retryDecisions[0].dispatchedAt, 145);
  assert.equal(snapshot.retryDecisions[0].dispatchDelayMs, 45);
  assert.equal(snapshot.retryDecisions[0].connectionId, "conn-2");
  assert.equal(snapshot.retryDecisions[1].dispatchedAt, null);
  assert.equal(snapshot.retryDecisions[1].dispatchDelayMs, null);
});
