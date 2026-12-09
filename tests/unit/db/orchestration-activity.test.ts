import assert from "node:assert/strict";
import test from "node:test";
import { ensureDbInitialized, getDbInstance, resetDbInstance } from "../../../src/lib/db/core";
import { extractUsage } from "../../../open-sse/utils/usageTracking";
import {
  finishOrchestrationActivityRequest,
  readOrchestrationActivityForLog,
  readOwnedOrchestrationActivity,
  recordOrchestrationActivityAttempt,
  recordOrchestrationActivityRequest,
} from "../../../src/lib/db/orchestrationActivity";
import {
  activityRetentionCutoff,
  getCallLogOrchestrationActivityId,
  linkOrchestrationActivityCallLog,
} from "../../../src/lib/db/orchestrationActivityLinks";
import { readActivityUsage } from "../../../src/lib/db/orchestrationActivityUsage";

const ownerId = "activity-owner-a";
const differentOwner = "activity-owner-b";
const now = Date.now();

const request = (requestId: string, startedAt = now) => ({
  ownerId,
  requestId,
  startedAt,
  bindingId: "activity-binding-a",
  actorRef: "activity-worker-a",
  parentActorRef: "activity-parent-a",
  parentageSource: "observed-header",
  correlationSource: "native-prompt",
  requestLimits: { maxUpstreamCalls: 8 },
});

const attempt = (requestId: string, attemptId: string) =>
  ({
    ownerId,
    requestId,
    attemptId,
    startedAt: now,
    provider: "anthropic",
    model: "fixture-claude",
    role: "reviewer",
    phase: "review",
  }) as const;

test.before(() => ensureDbInitialized());
test.after(() => resetDbInstance());

test("uses actual Anthropic and Gemini protocol receipts and preserves cache evidence", () => {
  const claude = extractUsage({
    type: "message_start",
    message: {
      usage: { input_tokens: 22, cache_read_input_tokens: 12, cache_creation_input_tokens: 6 },
    },
  });
  const claudeEvidence = readActivityUsage(claude);
  assert.equal(claudeEvidence.cacheReadEvidence, "positive");
  assert.deepEqual(claudeEvidence.usage, {
    inputTokens: 40,
    outputTokens: null,
    cacheReadTokens: 12,
    cacheWriteTokens: 6,
    reasoningTokens: null,
  });
  const gemini = readActivityUsage({
    promptTokenCount: 40,
    candidatesTokenCount: 7,
    cachedContentTokenCount: 0,
  });
  assert.equal(gemini.usage?.inputTokens, 40);
  assert.equal(gemini.usage?.outputTokens, 7);
  assert.equal(gemini.cacheReadEvidence, "zero");
  assert.equal(gemini.usage?.cacheReadTokens, 0);
  assert.equal(gemini.usage?.cacheWriteTokens, null);
  assert.equal(gemini.usage?.reasoningTokens, null);
  const omitted = readActivityUsage({ prompt_tokens: 12, completion_tokens: 3 });
  assert.equal(omitted.cacheReadEvidence, "unreported");
  assert.equal(omitted.usage?.cacheReadTokens, null);
  assert.equal(
    readActivityUsage({ promptTokenCount: 12, cachedContentTokenCount: 30 }).cacheReadEvidence,
    "invalid"
  );
});

test("groups only owned activity and aggregates reported metrics across paginated requests", () => {
  recordOrchestrationActivityRequest(request("activity-request-a"));
  recordOrchestrationActivityRequest({
    ...request("activity-request-b", now + 1),
    actorRef: "activity-worker-b",
  });
  recordOrchestrationActivityRequest({
    ...request("activity-request-other", now + 2),
    ownerId: differentOwner,
  });
  recordOrchestrationActivityAttempt({
    ...attempt("activity-request-a", "activity-attempt-a"),
    cacheControl: "unsupported",
    usage: { prompt_tokens: 40, cache_read_input_tokens: 12, completion_tokens: 7 },
    costUsd: 0,
    estimatedCostUsd: 0.33,
    effort: {
      requestedEffort: "high",
      effectiveEffort: "medium",
      serializedEffort: { parameter: "output_config.effort", value: "medium" },
    },
  });
  recordOrchestrationActivityAttempt({
    ...attempt("activity-request-a", "activity-attempt-a"),
    outcome: "completed",
    endedAt: now + 5,
    status: 200,
  });
  recordOrchestrationActivityAttempt({
    ...attempt("activity-request-a", "activity-attempt-a"),
    outcome: "active",
  });
  recordOrchestrationActivityAttempt({ ...attempt("activity-request-b", "activity-attempt-b") });
  recordOrchestrationActivityAttempt({
    ...attempt("activity-request-a", "activity-attempt-foreign"),
    ownerId: differentOwner,
  });
  finishOrchestrationActivityRequest(ownerId, "activity-request-b", {
    endedAt: now + 6,
    status: 200,
    outcome: "completed",
    gatewayCache: "hit",
  });

  assert.equal(
    readOwnedOrchestrationActivity(differentOwner, { requestId: "activity-request-a" }),
    null
  );
  const first = readOwnedOrchestrationActivity(ownerId, {
    bindingId: "activity-binding-a",
    limit: 1,
  });
  assert.ok(first?.nextCursor);
  assert.equal(first.requests[0]?.gatewayCache, "hit");
  assert.equal(first.requests[0]?.actorRef, "activity-worker-b");
  assert.equal(first.coverage.attempts, 2);
  assert.equal(first.coverage.knownUsage.inputTokens, 40);
  assert.equal(first.coverage.knownUsage.cacheReadTokens, 12);
  assert.equal(first.coverage.knownCostAttempts, 1);
  assert.equal(first.coverage.knownCostUsd, 0);
  const second = readOwnedOrchestrationActivity(ownerId, {
    bindingId: "activity-binding-a",
    limit: 1,
    cursor: first.nextCursor,
  });
  assert.equal(second?.requests[0]?.parentActorRef, "activity-parent-a");
  assert.equal(second?.requests[0]?.attempts[0]?.cacheControl, "unsupported");
  assert.equal(second?.requests[0]?.attempts[0]?.outcome, "completed");
  assert.equal(second?.requests[0]?.attempts[0]?.effort?.serializedEffort?.value, "medium");
});

test("drops private payloads and no-log traffic and expires the call-log lookup", () => {
  const db = getDbInstance();
  const privateRequest = { ...request("activity-request-private"), noLog: true };
  recordOrchestrationActivityRequest(privateRequest);
  recordOrchestrationActivityAttempt(attempt(privateRequest.requestId, "activity-private-attempt"));
  assert.equal(readOrchestrationActivityForLog(privateRequest.requestId), null);

  const expiredRequest = request("activity-request-expired", activityRetentionCutoff(now) - 1);
  recordOrchestrationActivityRequest(expiredRequest);
  assert.equal(readOrchestrationActivityForLog(expiredRequest.requestId), null);

  const routable = {
    ...request("activity-request-payload"),
    bindingId: null,
    prompt: "fixture-only-payload",
  };
  recordOrchestrationActivityRequest(routable);
  const observed = {
    ...attempt(routable.requestId, "activity-attempt-payload"),
    requestBody: "fixture-only-payload",
    usage: { completion_tokens: 1, unexpected: "fixture-only-payload" },
  };
  recordOrchestrationActivityAttempt(observed);
  const projected = readOrchestrationActivityForLog(routable.requestId);
  assert.ok(projected);
  assert.equal(projected.coverage.knownUsage.outputTokens, 1);
  assert.doesNotMatch(JSON.stringify(projected), /fixture-only-payload/);
  const metadata = db
    .prepare("SELECT metadata_json FROM orchestration_activity_attempts WHERE attempt_id = ?")
    .get(observed.attemptId);
  assert.doesNotMatch(JSON.stringify(metadata), /fixture-only-payload/);

  db.prepare("INSERT INTO call_logs(id, timestamp) VALUES (?, ?)").run(
    "activity-log-a",
    new Date(now).toISOString()
  );
  linkOrchestrationActivityCallLog("activity-log-a", routable.requestId, differentOwner);
  assert.equal(getCallLogOrchestrationActivityId("activity-log-a"), undefined);
  linkOrchestrationActivityCallLog("activity-log-a", routable.requestId, ownerId);
  assert.equal(getCallLogOrchestrationActivityId("activity-log-a"), routable.requestId);
  db.prepare("DELETE FROM call_logs WHERE id = ?").run("activity-log-a");
  assert.equal(getCallLogOrchestrationActivityId("activity-log-a"), undefined);
  linkOrchestrationActivityCallLog("activity-log-a", routable.requestId, ownerId);
  assert.equal(getCallLogOrchestrationActivityId("activity-log-a"), undefined);

  db.prepare("DELETE FROM orchestration_activity_requests WHERE request_id = ?").run(
    routable.requestId
  );
  assert.equal(
    db
      .prepare("SELECT attempt_id FROM orchestration_activity_attempts WHERE attempt_id = ?")
      .get(observed.attemptId),
    undefined
  );
});
