import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-call-log-bodies-first-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const {
  writeCallArtifact,
  readCallArtifact,
  isSizeLimitOmissionMarker,
  getArtifactMaxBytesForTest,
} = await import("../../src/lib/usage/callLogArtifacts.ts");

const OMITTED = "[omitted: call log artifact size limit exceeded]";
const PIPELINE_MARKER = {
  error: {
    _omniroute_truncated: true,
    reason: "call_log_artifact_size_limit_exceeded",
  },
};

// Pin the budget env for determinism (save/restore idiom per
// call-log-cap.test.ts:32/43-51); never hardcode bytes near 512 KB.
const ORIGINAL_PIPELINE_MAX = process.env.CALL_LOG_PIPELINE_MAX_SIZE_KB;
test.beforeEach(() => {
  process.env.CALL_LOG_PIPELINE_MAX_SIZE_KB = "512";
});
test.afterEach(() => {
  if (ORIGINAL_PIPELINE_MAX === undefined) delete process.env.CALL_LOG_PIPELINE_MAX_SIZE_KB;
  else process.env.CALL_LOG_PIPELINE_MAX_SIZE_KB = ORIGINAL_PIPELINE_MAX;
});

function artifact(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: 5 as const,
    summary: {
      id: `bodies-first-${Math.random().toString(16).slice(2)}`,
      timestamp: new Date().toISOString(),
      method: "POST",
      path: "/v1/messages",
      status: 200,
      model: "openai/gpt-4.1",
      requestedModel: null,
    },
    error: null,
    ...overrides,
  } as never;
}

function roundTrip(input: ReturnType<typeof artifact>) {
  const relativePath = `bodies-first/${(input as { summary: { id: string } }).summary.id}.json`;
  assert.ok(writeCallArtifact(input, relativePath), "artifact should be written");
  const { artifact: stored, state } = readCallArtifact(relativePath);
  assert.equal(state, "ready");
  assert.ok(stored, "artifact should be readable");
  return stored as unknown as Record<string, unknown>;
}

test("artifact bodies-first eviction", async (t) => {
  await t.test("request-only overflow omits requestBody, keeps response and pipeline", async () => {
    // Budget-proven request-only fixture: the pre-image exceeds the cap, but
    // omitting requestBody alone brings it back under it -- so the new ladder
    // stage must fire and keep responseBody + pipeline.providerResponse.
    const providerResponse = {
      status: 200,
      body: { data: "p".repeat(330 * 1024) },
    };
    const input = artifact({
      requestBody: "r".repeat(200 * 1024),
      responseBody: { output: "response" },
      pipeline: {
        providerRequest: { url: "https://provider.example/v1/messages", method: "POST" },
        providerResponse,
      },
    });
    const capBytes = getArtifactMaxBytesForTest(input);
    assert.ok(Buffer.byteLength(JSON.stringify(input)) > capBytes, "pre-image must exceed the cap");
    assert.ok(
      Buffer.byteLength(JSON.stringify({ ...input, requestBody: OMITTED })) <= capBytes,
      "omitting requestBody alone must fit the cap"
    );
    const stored = roundTrip(input);

    assert.equal(stored.requestBody, OMITTED);
    assert.deepEqual(stored.responseBody, { output: "response" });
    // camelCase per requestLogger.ts:19.
    assert.deepEqual(
      (stored.pipeline as Record<string, unknown>).providerResponse,
      providerResponse
    );
  });

  await t.test("both-bodies overflow omits both bodies, keeps pipeline", async () => {
    // Fixture for the second body stage: the response side is large too, so
    // omitting requestBody alone still exceeds the cap and the ladder must
    // fall through to omitting both bodies while the pipeline survives. The
    // budget assertions pin this: pre-image AND request-only form exceed the
    // cap, both-bodies form fits.
    const providerResponse = {
      status: 200,
      body: { data: "p".repeat(463 * 1024) },
    };
    const responseBody = { output: "r".repeat(50 * 1024) };
    const input = artifact({
      requestBody: "r".repeat(10 * 1024),
      responseBody,
      pipeline: {
        providerRequest: { url: "https://provider.example/v1/messages", method: "POST" },
        providerResponse,
      },
    });
    const capBytes = getArtifactMaxBytesForTest(input);
    assert.ok(Buffer.byteLength(JSON.stringify(input)) > capBytes, "pre-image must exceed the cap");
    assert.ok(
      Buffer.byteLength(JSON.stringify({ ...input, requestBody: OMITTED })) > capBytes,
      "omitting requestBody alone must still exceed the cap"
    );
    assert.ok(
      Buffer.byteLength(
        JSON.stringify({ ...input, requestBody: OMITTED, responseBody: OMITTED })
      ) <= capBytes,
      "omitting both bodies must fit the cap"
    );
    const stored = roundTrip(input);

    assert.equal(stored.requestBody, OMITTED);
    assert.equal(stored.responseBody, OMITTED);
    // camelCase per requestLogger.ts:19.
    assert.deepEqual(
      (stored.pipeline as Record<string, unknown>).providerResponse,
      providerResponse
    );
  });

  await t.test("pipeline-only overflow keeps current behavior", async () => {
    // Small bodies, huge pipeline: the pipeline is what tripped the cap,
    // so it is replaced by the marker while the bodies are kept verbatim
    // (same contract as call-log-cap.test.ts:597).
    const requestBody = { payload: "request" };
    const responseBody = { output: "response" };
    const stored = roundTrip(
      artifact({
        requestBody,
        responseBody,
        pipeline: {
          providerRequest: { body: "x".repeat(300 * 1024) },
          providerResponse: { body: "y".repeat(300 * 1024) },
        },
      })
    );

    assert.deepEqual(stored.requestBody, requestBody);
    assert.deepEqual(stored.responseBody, responseBody);
    assert.deepEqual(stored.pipeline, PIPELINE_MARKER);
  });

  await t.test("both-large falls through to current minimal", async () => {
    // Body AND pipeline each over budget: omitting the bodies alone still
    // leaves the pipeline over budget, so the stored form is bodies
    // omitted plus the pipeline marker.
    const stored = roundTrip(
      artifact({
        requestBody: "r".repeat(600 * 1024),
        responseBody: { output: "response" },
        pipeline: {
          providerRequest: { body: "x".repeat(600 * 1024) },
          providerResponse: { body: "y".repeat(600 * 1024) },
        },
      })
    );

    assert.equal(stored.requestBody, OMITTED);
    assert.equal(stored.responseBody, OMITTED);
    assert.deepEqual(stored.pipeline, PIPELINE_MARKER);
  });
  await t.test("no pipeline: request-only overflow keeps the response", async () => {
    // Pipeline capture is off by default, so this is the common shape: a large
    // client request next to the small upstream error that says why it failed.
    const responseBody = { error: { message: "invalid input", code: "invalid_request" } };
    const stored = roundTrip(
      artifact({
        requestBody: "r".repeat(600 * 1024),
        responseBody,
        error: "[422]: Provider returned error",
      })
    );

    assert.equal(stored.requestBody, OMITTED);
    assert.deepEqual(stored.responseBody, responseBody);
    assert.equal(stored.error, "[422]: Provider returned error");
    assert.equal(stored.pipeline, undefined);
  });

  await t.test("no pipeline: an oversized response is omitted with the request", async () => {
    const stored = roundTrip(
      artifact({
        requestBody: "r".repeat(600 * 1024),
        responseBody: { output: "o".repeat(520 * 1024) },
        error: { message: "upstream 500" },
      })
    );

    assert.equal(stored.requestBody, OMITTED);
    assert.equal(stored.responseBody, OMITTED);
    assert.deepEqual(stored.error, { message: "upstream 500" });
    assert.equal(stored.pipeline, undefined);
  });

  await t.test("optional outbound shape never displaces a body at the artifact limit", () => {
    const base = artifact({ requestBody: "", responseBody: { error: "fixture response" } });
    const capBytes = getArtifactMaxBytesForTest(base);
    const requestBody = "r".repeat(capBytes - Buffer.byteLength(JSON.stringify(base)));
    const fitted = { ...(base as { requestBody: string }), requestBody };
    assert.equal(Buffer.byteLength(JSON.stringify(fitted)), capBytes);
    const shape = { tools: 1, outputLimit: true, streamOptions: false, reasoningOptions: false };
    const stored = roundTrip({ ...fitted, outboundRequestShape: shape } as never);
    assert.equal(stored.requestBody, requestBody);
    assert.deepEqual(stored.responseBody, { error: "fixture response" });
    assert.equal(stored.outboundRequestShape, undefined);
  });

  await t.test("small outbound shape survives the default body-omission stage", () => {
    const shape = {
      messages: 1,
      tools: 2,
      outputLimit: false,
      streamOptions: false,
      reasoningOptions: false,
    };
    const stored = roundTrip(
      artifact({
        requestBody: "r".repeat(600 * 1024),
        responseBody: { error: "fixture response" },
        error: "fixture error",
        outboundRequestShape: shape,
      })
    );
    assert.equal(stored.requestBody, OMITTED);
    assert.deepEqual(stored.responseBody, { error: "fixture response" });
    assert.deepEqual(stored.outboundRequestShape, shape);
  });

  await t.test("an omitted body is detectable by consumers, not just truthy", async () => {
    // maybeEnrichCompletedDetail (usage/completedRequestDetails.ts) falls back
    // from pipeline.providerResponse to responseBody. The marker is a
    // non-empty string, so a truthiness check "recovers" it and overwrites the
    // pipeline payload this change exists to keep; the shared predicate is the
    // contract that stops it. Uses the request-only fixture shape so the
    // stored responseBody is the marker while the pipeline survives.
    const stored = roundTrip(
      artifact({
        requestBody: "r".repeat(200 * 1024),
        responseBody: { output: "r".repeat(515 * 1024) },
        pipeline: { providerResponse: { status: 200, body: { data: "p".repeat(10 * 1024) } } },
      })
    );

    assert.ok(stored.responseBody, "the marker is truthy -- that is the trap");
    assert.equal(isSizeLimitOmissionMarker(stored.responseBody), true);
    assert.equal(isSizeLimitOmissionMarker(stored.requestBody), true);
    assert.equal(isSizeLimitOmissionMarker({ output: "response" }), false);
    assert.equal(isSizeLimitOmissionMarker(null), false);
  });
});
