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
const originalFetch = globalThis.fetch;
const envKeys = [
  ENV_CONTEXT_LIMIT,
  "CONTEXT_LENGTH_DEFAULT",
  "DISABLE_CONTEXT_WINDOW_CHECKS",
  "CAPABILITY_FILTER_ENABLED",
  NATIVE_CODEX_REACTIVE_COMPACTION_FLAG,
  transparentFlag,
];
const originalEnv = new Map(envKeys.map((key) => [key, process.env[key]]));

let upstreamAttempts = 0;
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
    upstreamAttempts++;
    if (rejectUpstream) {
      return Response.json(
        {
          error: {
            type: "invalid_request_error",
            code: "context_length_exceeded",
            message: "upstream context limit reached. Maximum context length is 4000 tokens",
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
  for (const key of envKeys) delete process.env[key];
  process.env[ENV_CONTEXT_LIMIT] = "4000";
  upstreamAttempts = 0;
  rejectUpstream = false;
  streamReply = false;
  upstreamPayload = null;
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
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
  originator = "codex_cli_rs",
  supportedThinkingEfforts?: string[],
  transport: Record<string, unknown> = {}
) {
  return handleChatCore({
    body: responsesBody,
    connectionId: undefined,
    onCredentialsRefreshed: undefined,
    onRequestSuccess: undefined,
    onStreamFailure: undefined,
    onDisconnect: undefined,
    modelInfo: {
      provider: "codex",
      model: String(responsesBody.model),
      extendedContext: false,
      supportedThinkingEfforts,
    },
    credentials: {
      apiKey: "sk-test",
      providerSpecificData: { ...transport, baseUrl: "https://api.openai.com" },
    },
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
      assert.equal(JSON.parse(message).error.code, "context_policy_unavailable");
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

test("disabling local checks allows native dispatch even if the context store is unavailable", async (t) => {
  process.env[transparentFlag] = "true";
  process.env.DISABLE_CONTEXT_WINDOW_CHECKS = "true";
  const db = core.getDbInstance();
  db.exec("ALTER TABLE model_context_overrides RENAME TO policy_offline");
  db.exec("ALTER TABLE model_capability_overrides RENAME TO capability_policy_offline");
  t.after(() => {
    db.exec("ALTER TABLE policy_offline RENAME TO model_context_overrides");
    db.exec("ALTER TABLE capability_policy_offline RENAME TO model_capability_overrides");
  });
  const result = await runNativeCodex(boundTurn());
  assert.equal(result.success, true, String(result.error));
  assert.ok(upstreamPayload);
});

test("local policy failures are ignored by account rotation and half-open probes", async () => {
  const { shouldSkipConnDisable } =
    await import("../../open-sse/services/combo/comboPredicates.ts");
  const { classifyProviderProbeResult } =
    await import("../../src/sse/handlers/providerProbeClassification.ts");
  const { CONTEXT_POLICY_UNAVAILABLE_CODE, LOCAL_CONFIGURATION_ERROR_CODES } =
    await import("../../open-sse/config/constants.ts");
  const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
  const { isLocalContextPolicyFailure } =
    await import("../../open-sse/handlers/chatCore/nativeCodexCompaction.ts");
  process.env[transparentFlag] = "true";
  const result = await runNativeCodex(boundTurn(), "missing-policy");
  assert.equal(result.status, 503);
  assert.equal(result.errorCode, CONTEXT_POLICY_UNAVAILABLE_CODE);
  assert.ok(LOCAL_CONFIGURATION_ERROR_CODES.has(CONTEXT_POLICY_UNAVAILABLE_CODE));
  const classification = checkFallbackError(
    503,
    String(result.error),
    0,
    null,
    "codex",
    null,
    null,
    {
      code: CONTEXT_POLICY_UNAVAILABLE_CODE,
    }
  );
  assert.equal(classification.shouldFallback, false);
  assert.equal(classification.cooldownMs, 0);
  assert.equal(classification.skipProviderBreaker, true);
  assert.equal(shouldSkipConnDisable(result, false, false, "codex"), true);
  assert.equal(classifyProviderProbeResult({ result }, "codex"), "ignore");
  const upstream = {
    success: false,
    status: 503,
    error: result.error,
    errorCode: result.errorCode,
    response: new Response(null, { status: 503 }),
  };
  // The registry identifies reserved configuration errors, but an upstream
  // body cannot set the trusted no-replay marker carried by a local failure.
  assert.equal(isLocalContextPolicyFailure(upstream), false);
  const ordinaryUpstream = { ...upstream, errorCode: "upstream_unavailable" };
  assert.equal(shouldSkipConnDisable(ordinaryUpstream, false, false, "codex"), false);
  assert.equal(classifyProviderProbeResult({ result: ordinaryUpstream }, "codex"), "failure");
});

test("the capability filter does not reapply the catalog window to transparent turns", async () => {
  process.env[transparentFlag] = "true";
  process.env.CAPABILITY_FILTER_ENABLED = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  const result = await runNativeCodex(boundTurn());
  assert.equal(result.success, true, String(result.error));
  assert.ok(upstreamPayload);
});

test("an explicit cap measures the Responses input even when messages are also present", async () => {
  process.env[transparentFlag] = "true";
  const result = await runNativeCodex({
    ...boundTurn(),
    messages: [{ role: "user", content: "hi" }],
  });
  assert.equal(result.status, 400);
  assert.equal(upstreamPayload, null);
});

test("a Codex effort alias honors the wire model limit unless the catalog identifies a distinct model", async (t) => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  const contexts = await import("../../src/lib/db/modelContextOverrides.ts");
  const base = "gpt-5.6-terra";
  const turn = {
    ...boundTurn(),
    input: buildOversizedNativeCodexRequest().input,
    model: base + "-max",
  };
  assert.ok(contexts.setModelContextOverride("codex", base, 4000));
  t.after(() => {
    contexts.removeModelContextOverride("codex", base);
  });
  assert.equal((await runNativeCodex({ ...turn })).status, 400);
  assert.equal(upstreamPayload, null);
  const appServer = await runNativeCodex({ ...turn }, undefined, undefined, undefined, {
    codexTransport: "app-server",
    codexAppServerUrl: "ws://127.0.0.1:1",
    codexAppServerToken: "test",
  });
  assert.equal(appServer.status, 400);
  assert.equal(upstreamPayload, null);
  const distinct = await runNativeCodex({ ...turn }, undefined, undefined, ["low", "high"]);
  assert.equal(distinct.success, true, String(distinct.error));
  assert.equal((upstreamPayload as Record<string, unknown> | null)?.model, turn.model);
});

test("unreadable compaction or transparency flags cannot relax the catalog gate", async (t) => {
  const { registerFeatureFlagOverrideFn } =
    await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
  const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
  t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  for (const unavailable of [NATIVE_CODEX_REACTIVE_COMPACTION_FLAG, transparentFlag]) {
    registerFeatureFlagOverrideFn((key) => {
      if (key === unavailable) throw new Error("flag offline");
      return getFeatureFlagOverride(key);
    });
    upstreamPayload = null;
    const result = await runNativeCodex(boundTurn());
    assert.equal(result.status, 400, String(result.error));
    assert.equal(result.errorCode, "context_length_exceeded");
    assert.equal(upstreamPayload, null);
    const small = await runNativeCodex({ ...boundTurn(), input: "short" });
    assert.equal(small.success, true, String(small.error));
    assert.ok(upstreamPayload);
  }
});

test("explicit limits count prompt fallbacks sent to Codex", async () => {
  process.env[transparentFlag] = "true";
  const text = "x".repeat(32_000);
  for (const prompt of [text, [text]]) {
    const result = await runNativeCodex({ ...boundTurn(), input: "", prompt });
    assert.equal(result.status, 400);
    assert.equal(upstreamPayload, null);
  }
});

test("a string input is measured even alongside an unrelated envelope", async () => {
  process.env[transparentFlag] = "true";
  const result = await runNativeCodex({
    ...boundTurn(),
    input: "x".repeat(120_000),
    conversationState: {},
    contents: [],
  });
  assert.equal(result.status, 400);
  assert.equal(upstreamPayload, null);
});

test("a transparent upstream refusal cannot switch to an unchecked family member", async () => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  rejectUpstream = true;
  for (const stream of [true, false]) {
    upstreamAttempts = 0;
    const result = await runNativeCodex({ ...boundTurn(), model: "gpt-6-astra", stream });
    assert.equal(result.status, 400);
    assert.match(String(result.error), /upstream context limit reached/);
    assert.equal(upstreamAttempts, 1);
  }
});

test("explicit limits apply to the prepared model and input after payload rules", async (t) => {
  process.env[transparentFlag] = "true";
  delete process.env[ENV_CONTEXT_LIMIT];
  const rules = await import("../../open-sse/services/payloadRules.ts");
  const contexts = await import("../../src/lib/db/modelContextOverrides.ts");
  const capped = "gpt-6.2-sol";
  t.after(() => {
    rules.resetPayloadRulesConfigForTests();
    contexts.removeModelContextOverride("codex", capped);
  });
  assert.ok(contexts.setModelContextOverride("codex", capped, 4000));
  for (const stream of [false, true]) {
    for (const rewriteModel of [true, false]) {
      const longInput = "x".repeat(32_000);
      const model = rewriteModel ? "gpt-6.2-astra" : capped;
      rules.setPayloadRulesConfig({
        override: [
          {
            models: [{ name: model }],
            params: rewriteModel ? { model: capped } : { input: longInput },
          },
        ],
      });
      const result = await runNativeCodex({
        ...boundTurn(),
        model,
        stream,
        input: rewriteModel ? longInput : "short",
      });
      assert.equal(result.status, 400, JSON.stringify(upstreamPayload)?.slice(0, 120));
      assert.equal(result.errorCode, "context_length_exceeded");
      assert.equal(upstreamPayload, null);
    }
  }
});
