import assert from "node:assert/strict";
import { test } from "node:test";

import {
  classifyHttpLog,
  isHttpLogError,
  NO_RESPONSE_LABEL,
  parseUpstreamHttp,
  UPSTREAM_HTTP_ATTEMPT,
  type HttpAttemptRecord,
} from "../../open-sse/utils/upstreamHttp";

const response: HttpAttemptRecord = {
  id: "00000000-0000-4000-8000-000000000001",
  ordinal: 1,
  provider: "example",
  model: "model",
  connectionId: null,
  method: "POST",
  endpoint: "responses",
  startedAt: 100,
  endedAt: 120,
  cutoffAt: null,
  durationMs: 20,
  status: 200,
  outcome: "response",
  retryReason: "unknown",
};
const transport = { ...response, outcome: "transport_error", status: null, durationMs: null };
const unfinished = { ...transport, outcome: "no_response_observed", endedAt: null, cutoffAt: 115 };
const attempt = {
  version: 1,
  role: "attempt",
  groupId: "00000000-0000-4000-8000-000000000002",
  send: response,
};

test("HTTP attempts keep only known fields and require consistent response timing", () => {
  for (const send of [response, transport, unfinished]) {
    assert.deepEqual(
      parseUpstreamHttp({ ...attempt, extra: true, send: { ...send, extra: true } }),
      { ...attempt, send }
    );
  }
  for (const send of [
    { ...response, status: null },
    { ...response, endedAt: null },
    { ...response, durationMs: null },
    { ...response, cutoffAt: 110 },
    { ...transport, status: 500 },
    { ...transport, durationMs: 20 },
    { ...transport, endedAt: null },
    { ...unfinished, endedAt: 120 },
    { ...unfinished, cutoffAt: null },
  ]) {
    assert.equal(parseUpstreamHttp({ ...attempt, send }), null, JSON.stringify(send));
  }
});

test("HTTP attempt size is bounded in UTF-8 bytes even for valid field lengths", () => {
  const send = {
    ...response,
    provider: "界".repeat(64),
    model: "界".repeat(128),
    connectionId: "界".repeat(96),
  };
  assert.ok(Buffer.byteLength(JSON.stringify(send)) > 1024);
  assert.equal(parseUpstreamHttp({ ...attempt, send }), null);
  assert.ok(parseUpstreamHttp({ ...attempt, send: { ...send, connectionId: null } }));
});

test("logical summaries bound failures, omissions and the selected attempt by total sends", () => {
  const logical = {
    ...attempt,
    role: "logical",
    total: 1,
    failed: 0,
    omitted: 0,
    logicalOutcome: "success",
  };
  assert.deepEqual(parseUpstreamHttp(logical), logical);
  const empty = { ...logical, total: 0, send: null, logicalOutcome: "unknown" };
  assert.deepEqual(parseUpstreamHttp(empty), empty);
  for (const patch of [{ failed: 2 }, { omitted: 2 }, { send: { ...response, ordinal: 2 } }]) {
    assert.equal(parseUpstreamHttp({ ...logical, ...patch }), null);
  }
});

test("pending and unobserved attempts stay distinct from transport and HTTP errors", () => {
  const row = { requestType: UPSTREAM_HTTP_ATTEMPT };
  for (const [input, kind, isError] of [
    [{ ...row, active: true, status: 500 }, "pending", false],
    [{ ...row, upstreamHttp: { ...attempt, send: unfinished } }, "no_response", false],
    [{ ...row, error: NO_RESPONSE_LABEL }, "no_response", false],
    [{ ...row, upstreamHttp: { ...attempt, send: transport } }, "transport_error", true],
    [{ ...row, status: 400 }, "error", true],
    [{ status: 200, error: "conversion failed" }, "error", true],
    [{ status: 399 }, "completed", false],
  ] as const) {
    assert.equal(classifyHttpLog(input), kind);
    assert.equal(isHttpLogError(input), isError);
  }
});
