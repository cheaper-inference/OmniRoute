/**
 * #13070 -- the dashboard's per-model health test ignored a provider node's
 * `apiType: "responses"`.
 *
 * `detectTestKind` mapped a node's apiType to audio, rerank and embeddings only,
 * so every text model on a Responses node fell through to the chat branch and
 * `buildInternalChatRequest` posted a Chat Completions body to
 * /v1/chat/completions. A Responses-native upstream can answer 200 to that and
 * still carry nothing a Chat Completions reader recognises, so the model went
 * red with "Provider returned HTTP 200 but no text content" while the same
 * model answered normally through /v1/responses.
 *
 * The classification tests below are cheap, but on their own they prove
 * nothing: reverting the dispatch in runSingleModelTest and leaving
 * detectTestKind alone keeps them all green. The wiring test checks the
 * internal route in the call log, independently of upstream translation.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-13070-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const nodesDb = await import("../../src/lib/db/providers/nodes.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const runner = await import("../../src/lib/api/modelTestRunner.ts");
const { SELF_HOP_HEADER, isOwnListenerSelfHop } = await import("../../open-sse/utils/selfHop.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");

const NODE_ID = "openai-compatible-responses-13070-0000-4000-8000-000000000000";
const MODEL_ID = "opaque-text-model";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ---------------------------------------------------------------------------
// detectTestKind — a Responses node must be recognised, and must not steal the
// endpoints that were already right for it.
// ---------------------------------------------------------------------------

test("detectTestKind reports a Responses node, whichever field carries the signal", () => {
  // An imported model has no per-model metadata at all; the node's apiType is
  // the only signal available, which is exactly the reported case.
  assert.equal(runner.detectTestKind("vendor/opaque-guid", null, "responses").isResponses, true);
  assert.equal(
    runner.detectTestKind("vendor/opaque-guid", { apiFormat: "responses" }).isResponses,
    true
  );
  assert.equal(
    runner.detectTestKind("vendor/opaque-guid", { supportedEndpoints: ["responses"] }).isResponses,
    true
  );
});

test("detectTestKind leaves an ordinary chat model alone", () => {
  const kind = runner.detectTestKind("openai/gpt-4o", null);
  assert.equal(kind.isResponses, false);
  assert.equal(kind.isRerank, false);
  assert.equal(kind.isEmbedding, false);
  assert.equal(kind.isAudioTranscription, false);
});

test("embeddings, rerank and audio still win over a Responses node type", () => {
  // A Responses-typed node can host these too, and /v1/responses is the wrong
  // endpoint for all three. Losing this ordering would break working setups
  // rather than fix a broken one.
  assert.equal(
    runner.detectTestKind("baai/bge-m3", null, "responses").isEmbedding,
    true,
    "embedding id must still route to embeddings"
  );
  assert.equal(runner.detectTestKind("baai/bge-m3", null, "responses").isResponses, false);

  assert.equal(runner.detectTestKind("jina/jina-reranker-v2", null, "responses").isRerank, true);
  assert.equal(
    runner.detectTestKind("jina/jina-reranker-v2", null, "responses").isResponses,
    false
  );

  const audio = runner.detectTestKind(
    "vendor/whisper",
    { apiFormat: "audio-transcriptions" },
    "responses"
  );
  assert.equal(audio.isAudioTranscription, true);
  assert.equal(audio.isResponses, false);
});

// ---------------------------------------------------------------------------
// buildInternalResponsesRequest — the endpoint, and the bypass headers the
// other builders carry. A health check that lost X-Internal-Test would be
// rejected by strict mode instead of testing anything.
// ---------------------------------------------------------------------------

test("buildInternalResponsesRequest targets /v1/responses with the health-check headers", async () => {
  const controller = new AbortController();
  const req = runner.buildInternalResponsesRequest(
    { model: "vendor/opaque", input: "hi" },
    controller.signal,
    "conn-1"
  );

  assert.equal(new URL(req.url).pathname, "/v1/responses");
  assert.equal(req.method, "POST");
  assert.equal(req.headers.get("X-Internal-Test"), "combo-health-check");
  assert.ok(isOwnListenerSelfHop(req.headers.get(SELF_HOP_HEADER)));
  assert.equal(req.headers.get("X-OmniRoute-No-Cache"), "true");
  assert.equal(req.headers.get("X-OmniRoute-Compression"), "off");
  assert.equal(req.headers.get("X-OmniRoute-Connection"), "conn-1");
  assert.deepEqual(await req.json(), { model: "vendor/opaque", input: "hi" });
});

test("buildInternalResponsesRequest omits the connection header when there is no connection", () => {
  const req = runner.buildInternalResponsesRequest({ model: "m" }, new AbortController().signal);
  assert.equal(req.headers.get("X-OmniRoute-Connection"), null);
});

// ---------------------------------------------------------------------------
// The wiring. Everything above passes against the unfixed runner as long as
// detectTestKind alone is changed; this one does not.
// ---------------------------------------------------------------------------

test.before(async () => {
  await nodesDb.createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "Responses Node 13070",
    prefix: "resp13070",
    apiType: "responses",
    baseUrl: "https://example.test/v1",
  });
});

async function runProbe(modelId: string, reply: (stream: boolean) => Response) {
  const connection = await providersDb.createProviderConnection({
    provider: NODE_ID,
    authType: "apikey",
    name: modelId,
    apiKey: "sk-responses-node-13070",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { apiType: "responses", baseUrl: "https://example.test/v1" },
  });

  const originalFetch = globalThis.fetch;
  const streams: boolean[] = [];
  globalThis.fetch = async (_url, init) => {
    const { stream } = JSON.parse(String(init?.body));
    streams.push(stream);
    return reply(stream);
  };

  try {
    const result = await runner.runSingleModelTest({
      providerId: NODE_ID,
      modelId,
      connectionId: String(connection.id),
      timeoutMs: 15_000,
    });
    return { result, streams };
  } finally {
    globalThis.fetch = originalFetch;
    await callLogs.waitForCallLogSaves(10_000);
  }
}

test("a model on a Responses node is probed on the internal /v1/responses route", async () => {
  const { result, streams } = await runProbe(MODEL_ID, () => Response.json({ output_text: "4" }));
  assert.deepEqual(streams, [false]);
  assert.equal(result.status, "ok");
  assert.equal(result.responseText, "4");
  const logs = await callLogs.getCallLogs({});
  const probe = logs.find((entry: { model?: string | null }) =>
    String(entry.model ?? "").includes(MODEL_ID)
  );

  assert.ok(probe, "the model test should have produced a call log entry");
  // This is the line from the report: the call log showed
  // path=/v1/chat/completions for a Responses node. Asserting on the
  // upstream request instead would prove nothing -- the router translates a
  // chat body into Responses shape for such a node either way, so that
  // assertion stays green with the dispatch below reverted.
  assert.equal(
    probe.path,
    "/v1/responses",
    `a Responses node must be probed on /v1/responses (call log says ${probe.path})`
  );
});

test("an unrelated 403 never triggers a streaming retry", async () => {
  const { result, streams } = await runProbe("denied-model", () =>
    Response.json({ error: { message: "Permission denied" } }, { status: 403 })
  );
  assert.deepEqual(streams, [false]);
  assert.equal(result.status, "error");
  assert.equal(result.httpStatus, 403);
});

for (const failure of [
  {
    type: "response.failed",
    response: { status: "failed", error: { message: "Generation failed" } },
  },
  { type: "error", message: "Generation failed" },
  { type: "named error", raw: 'event: error\ndata: {"message":"Generation failed"}\n\n' },
  { type: "plaintext error", raw: "event: error\ndata: untrusted\ndata: details\n\n" },
  { type: "string error", raw: 'event: error\ndata: "untrusted details"\n\n' },
  {
    type: "multi-line error",
    raw: 'data: {"type":"error",\ndata: "message":"Generation failed"}\n\n',
  },
]) {
  test(`a stream-only Responses probe rejects partial text followed by ${failure.type}`, async () => {
    const { result, streams } = await runProbe(failure.type + "-model", (stream) => {
      if (!stream) {
        return Response.json({ error: { message: "Stream must be set to true" } }, { status: 403 });
      }
      const frames = [
        { type: "response.created", response: { id: "resp_test", status: "in_progress" } },
        { type: "response.output_text.delta", output_index: 0, delta: "partial" },
      ];
      const errorEvent =
        "raw" in failure ? failure.raw : "data: " + JSON.stringify(failure) + "\n\n";
      return new Response(
        frames.map((frame) => "data: " + JSON.stringify(frame) + "\n\n").join("") + errorEvent,
        {
          headers: { "content-type": "text/event-stream" },
        }
      );
    });
    assert.deepEqual(streams, [false, true]);
    assert.equal(result.status, "error");
    assert.equal(result.responseText, undefined);
    assert.doesNotMatch(JSON.stringify(result), /untrusted/);
  });
}
