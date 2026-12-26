import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-codex-passthrough-compaction-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { shouldSkipNativeCodexReactiveCompaction, NATIVE_CODEX_REACTIVE_COMPACTION_FLAG } =
  await import("../../open-sse/handlers/chatCore/nativeCodexCompaction.ts");

const ENV_CONTEXT_LIMIT = "CONTEXT_LENGTH_CODEX";
const transparentFlag = "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED";
const originalTransparent = process.env[transparentFlag];
const originalFetch = globalThis.fetch;
const originalEnvContext = process.env[ENV_CONTEXT_LIMIT];
const originalFlag = process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG];

let rejectUpstream = false;
let streamReply = false;
let upstreamPayload: Record<string, unknown> | null = null;

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.before(async () => {
  await resetStorage();

  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
  });

  globalThis.fetch = async (url: RequestInfo | URL, init: RequestInit = {}) => {
    if (String(url instanceof Request ? url.url : url).includes("/__omniroute_event")) {
      return new Response(null, { status: 204 });
    }
    if (init.body) {
      try {
        upstreamPayload = JSON.parse(String(init.body));
      } catch {
        upstreamPayload = null;
      }
    }
    if (rejectUpstream) {
      return Response.json(
        {
          error: {
            type: "invalid_request_error",
            code: "context_length_exceeded",
            message: "upstream context limit reached",
          },
        },
        { status: 400 }
      );
    }
    const response = {
      id: "resp-test",
      object: "response",
      model: upstreamPayload?.model ?? "gpt-5.6-terra",
      status: "completed",
      output: [
        {
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: "ok from upstream codex" }],
        },
      ],
      usage: { input_tokens: 1500, output_tokens: 5, total_tokens: 1505 },
    };
    if (!streamReply) return Response.json(response);
    const events = [
      {
        type: "response.output_text.delta",
        delta: "ok from upstream codex",
        output_index: 0,
        content_index: 0,
      },
      { type: "response.completed", response },
    ];
    return new Response(
      events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""),
      { headers: { "content-type": "text/event-stream" } }
    );
  };
});

test.beforeEach(() => {
  process.env[ENV_CONTEXT_LIMIT] = "4000";
  delete process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG];
  delete process.env[transparentFlag];
  rejectUpstream = false;
  streamReply = false;
  upstreamPayload = null;
});

test.after(async () => {
  if (originalTransparent === undefined) delete process.env[transparentFlag];
  else process.env[transparentFlag] = originalTransparent;
  globalThis.fetch = originalFetch;
  if (originalEnvContext === undefined) {
    delete process.env[ENV_CONTEXT_LIMIT];
  } else {
    process.env[ENV_CONTEXT_LIMIT] = originalEnvContext;
  }
  if (originalFlag === undefined) {
    delete process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG];
  } else {
    process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG] = originalFlag;
  }
  await new Promise((r) => setTimeout(r, 200));
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function buildOversizedNativeCodexRequest() {
  // 10 turns of Responses API input[] (~5,000 estimated tokens, > 4,000 context limit)
  const input = [];
  for (let i = 0; i < 10; i++) {
    input.push({
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: `Turn ${i} user request: ` + "word ".repeat(250) }],
    });
    input.push({
      type: "message",
      role: "assistant",
      content: [
        { type: "output_text", text: `Turn ${i} assistant reply: ` + "answer ".repeat(250) },
      ],
    });
  }
  const responsesBody = { model: "gpt-5.6-terra", input, stream: false };
  return { input, responsesBody };
}

function runNativeCodex(
  responsesBody: Record<string, unknown>,
  comboName?: string,
  originator = "codex_cli_rs"
) {
  return handleChatCore({
    body: responsesBody,
    connectionId: undefined,
    onCredentialsRefreshed: undefined,
    onRequestSuccess: undefined,
    onStreamFailure: undefined,
    onDisconnect: undefined,
    modelInfo: { provider: "codex", model: String(responsesBody.model), extendedContext: false },
    credentials: { apiKey: "sk-test", providerSpecificData: { baseUrl: "https://api.openai.com" } },
    clientRawRequest: {
      endpoint: "/v1/responses",
      body: responsesBody,
      headers: new Headers({
        originator,
        accept: "application/json",
        "content-type": "application/json",
      }),
    },
    userAgent: "codex_cli/1.0.0",
    isCombo: Boolean(comboName),
    comboName,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
}

test("flag resolver: exclusion holds by default, opts in only when the flag is on, fails closed", () => {
  assert.equal(
    shouldSkipNativeCodexReactiveCompaction(false, () => false),
    false
  );
  assert.equal(
    shouldSkipNativeCodexReactiveCompaction(true, () => false),
    true
  );
  assert.equal(
    shouldSkipNativeCodexReactiveCompaction(true, () => true),
    false
  );
  assert.equal(
    shouldSkipNativeCodexReactiveCompaction(true, () => {
      throw new Error("flag store unavailable");
    }),
    true
  );
  let askedKey = "";
  shouldSkipNativeCodexReactiveCompaction(true, (key) => {
    askedKey = key;
    return false;
  });
  assert.equal(askedKey, "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED");
});

test("flag off: native history is never compacted and an explicit environment limit still rejects overflow", async () => {
  const { responsesBody } = buildOversizedNativeCodexRequest();

  const result = await runNativeCodex(responsesBody);

  assert.equal(result.success, false, "oversized native Codex history must not be compacted");
  assert.equal((result as { status?: number }).status, 400);
  assert.match(String((result as { error?: string }).error), /exceeds context window/);
  assert.equal(upstreamPayload, null, "no upstream dispatch with the exclusion in place");
});

test("flag on: native Codex passthrough compacts multi-turn Responses payloads when context threshold exceeded", async () => {
  process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG] = "true";
  upstreamPayload = null;
  const { input, responsesBody } = buildOversizedNativeCodexRequest();

  const result = await runNativeCodex(responsesBody);
  delete process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG];

  assert.equal(
    result.success,
    true,
    `expected request to succeed, got error: ${(result as { error?: string }).error}`
  );
  assert.ok(upstreamPayload, "expected upstream request to be dispatched");
  assert.ok(
    Array.isArray(upstreamPayload.input),
    "expected native Responses input[] array upstream"
  );
  assert.ok(
    (upstreamPayload.input as unknown[]).length < input.length,
    `expected input turns to be compacted/pruned: original ${input.length}, upstream ${(upstreamPayload.input as unknown[]).length}`
  );
});

// The catalog lists 272k. The serialized replay exceeds that estimate, but
// only the upstream can determine how many tokens the opaque item consumes.
const model = "gpt-6.2-astra";
function boundTurn() {
  return {
    model,
    stream: false,
    client_metadata: {
      "x-codex-turn-metadata": JSON.stringify({ thread_id: "thread", turn_id: "turn" }),
    },
    input: [
      { type: "reasoning", encrypted_content: "A".repeat(1_120_000), summary: [] },
      { type: "message", role: "user", content: [{ type: "input_text", text: "continue" }] },
    ],
  };
}

test("native turn metadata alone cannot relax the default catalog gate", async () => {
  delete process.env[ENV_CONTEXT_LIMIT];
  for (const setting of [undefined, "false"]) {
    if (setting) process.env[transparentFlag] = setting;
    const result = await runNativeCodex(boundTurn());
    assert.equal(result.status, 400);
    assert.equal(upstreamPayload, null);
  }
});

test("opted-in native Codex leaves catalog overflow to the upstream on direct and combo routes", async () => {
  process.env[transparentFlag] = "true";
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const name = "native-context";
  await createCombo({ name, strategy: "priority", models: [`codex/${model}`] });
  delete process.env[ENV_CONTEXT_LIMIT];
  for (const combo of [undefined, name]) {
    upstreamPayload = null;
    const body = boundTurn();
    const result = await runNativeCodex(body, combo);
    assert.equal(result.success, true, String(result.error));
    const sent = upstreamPayload as Record<string, unknown> | null;
    assert.ok(sent && Array.isArray(sent.input));
    assert.ok(sent.input[0].encrypted_content === "A".repeat(1_120_000));
    assert.deepEqual(sent.input.at(-1).content, [{ type: "input_text", text: "continue" }]);
  }
});

test("a native upstream overflow reaches the client", async () => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  rejectUpstream = true;
  const result = await runNativeCodex({ ...boundTurn(), stream: true });
  assert.ok(upstreamPayload);
  assert.equal(result.status, 400);
  assert.match(String(result.error), /upstream context limit reached/);
  const payload = await result.response.clone().json();
  assert.equal(payload.error.code, "context_length_exceeded");
});

test("an unbound Responses request still uses the catalog gate", async () => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  const result = await runNativeCodex({ ...boundTurn(), client_metadata: {} });
  assert.equal(result.status, 400);
  const generic = await runNativeCodex(boundTurn(), undefined, "generic");
  assert.equal(generic.status, 400);
  assert.equal(upstreamPayload, null);
});

test("opting into gateway compaction restores the catalog gate when both flags are on", async () => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  process.env[NATIVE_CODEX_REACTIVE_COMPACTION_FLAG] = "true";
  const body = boundTurn();
  // There is no compressible message to shrink, so the final gate must reject.
  const result = await runNativeCodex({ ...body, input: body.input.slice(0, 1) });
  assert.equal(result.status, 400);
  assert.equal(upstreamPayload, null);
});

test("transparent context respects operator windows and independent input caps", async (t) => {
  process.env[transparentFlag] = "true";
  const contexts = await import("../../src/lib/db/modelContextOverrides.ts");
  const overrides = await import("../../src/lib/db/modelCapabilityOverrides.ts");
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const name = "native-limited";
  await createCombo({
    name,
    strategy: "priority",
    models: [`codex/${model}`],
    context_length: 4000,
  });
  t.after(() => {
    contexts.removeModelContextOverride("codex", model);
    overrides.removeModelCapabilityOverride(`codex/${model}`, "max_input_tokens");
  });
  async function rejected(combo?: string) {
    upstreamPayload = null;
    const result = await runNativeCodex(
      { ...boundTurn(), input: buildOversizedNativeCodexRequest().input },
      combo
    );
    assert.equal(result.status, 400);
    assert.equal(upstreamPayload, null);
  }
  await rejected();
  delete process.env[ENV_CONTEXT_LIMIT];
  await rejected(`combo/${name}`);
  const onlyReasoning = {
    ...boundTurn(),
    input: [{ type: "reasoning", encrypted_content: "A".repeat(32_000) }],
  };
  assert.equal((await runNativeCodex(onlyReasoning, name)).status, 400);
  assert.equal(upstreamPayload, null);
  assert.ok(contexts.setModelContextOverride("codex", model, 4000, "auto:discovery"));
  assert.equal((await runNativeCodex(onlyReasoning)).success, true);
  assert.ok(contexts.setModelContextOverride("codex", model, 4000));
  await rejected();
  contexts.removeModelContextOverride("codex", model);
  assert.ok(overrides.setModelCapabilityOverride(`codex/${model}`, "max_input_tokens", 4000));
  await rejected();
});

test("unreadable model policy stops transparent dispatch without leaking database details", async () => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  const db = core.getDbInstance();
  for (const [hide, restore] of [
    [
      "ALTER TABLE model_context_overrides RENAME TO policy_offline",
      "ALTER TABLE policy_offline RENAME TO model_context_overrides",
    ],
    [
      "ALTER TABLE model_capability_overrides RENAME TO policy_offline",
      "ALTER TABLE policy_offline RENAME TO model_capability_overrides",
    ],
  ]) {
    db.exec(hide);
    try {
      const result = await runNativeCodex(boundTurn());
      assert.equal(result.status, 503);
      const message = await result.response.clone().text();
      assert.equal(JSON.parse(message).error.code, "service_unavailable");
      assert.match(message, /Unable to load context limits/);
      assert.doesNotMatch(message, /sqlite|overrides|no such table/i);
      assert.equal(upstreamPayload, null);
    } finally {
      db.exec(restore);
    }
  }
  assert.equal((await runNativeCodex(boundTurn(), "missing-combo")).status, 503);
  assert.equal(upstreamPayload, null);
  assert.equal((await runNativeCodex(boundTurn())).success, true);
});

test("transparent turns do not train the shared estimator while ordinary requests still do", async (t) => {
  const { getEstimatorCalibrationBucketForTests, resetEstimatorCalibrationForTests } =
    await import("../../open-sse/services/estimatorCalibration.ts");
  resetEstimatorCalibrationForTests();
  t.after(resetEstimatorCalibrationForTests);
  delete process.env[ENV_CONTEXT_LIMIT];
  const bucket = () => getEstimatorCalibrationBucketForTests("codex", model, false);
  const turn = () => ({
    ...boundTurn(),
    input: [{ type: "message", role: "user", content: "x".repeat(8000) }],
  });
  for (const transparent of [true, false]) {
    process.env[transparentFlag] = String(transparent);
    for (const stream of [false, true]) {
      streamReply = stream;
      const result = await runNativeCodex({ ...turn(), stream });
      assert.equal(result.success, true);
      const output = await result.response.text();
      if (stream) assert.match(output, /response.completed/);
      assert.match(output, /1500/);
    }
    assert.equal(bucket()?.samples ?? 0, transparent ? 0 : 2);
  }
  streamReply = false;
  assert.equal((await runNativeCodex(turn())).success, true);
  assert.equal(bucket()?.samples, 3);
  // The learned factor brings the ~2k raw estimate down to ~1.5k. A
  // transparent turn must still honor a 1.8k operator cap at raw size.
  process.env[ENV_CONTEXT_LIMIT] = "1800";
  process.env[transparentFlag] = "true";
  upstreamPayload = null;
  assert.equal((await runNativeCodex(turn())).status, 400);
  assert.equal(upstreamPayload, null);
});
