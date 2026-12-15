import { after, before, test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-gemini-prefix-"));
process.env.DATA_DIR = dataDir;

const { ensureDbInitialized, getDbInstance, resetDbInstance } =
  await import("../../src/lib/db/core.ts");
const { getCompressionSettings, updateCompressionSettings } =
  await import("../../src/lib/db/compression.ts");
const { clearFeatureFlagOverrideCache } = await import("../../src/lib/db/featureFlags.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { VertexExecutor } = await import("../../open-sse/executors/vertex.ts");
const { estimateTokens } = await import("../../open-sse/services/contextManager.ts");

const model = "gemini-4-neon";
const ceiling = 8192;
const toolResultA = "prior file contents A ".repeat(650);
const toolResultB = "prior file contents B ".repeat(650);
const tools = [
  { type: "function", function: { name: "read_file", parameters: { type: "object" } } },
];
const answer = { role: "assistant", content: "I read both files." };
const history = [
  { role: "user", content: "Read both files." },
  {
    role: "assistant",
    tool_calls: [
      {
        id: "call_a",
        type: "function",
        function: { name: "read_file", arguments: '{"file":"a"}' },
      },
      {
        id: "call_b",
        type: "function",
        function: { name: "read_file", arguments: '{"file":"b"}' },
      },
    ],
  },
  { role: "tool", name: "read_file", tool_call_id: "call_a", content: toolResultA },
  { role: "tool", name: "read_file", tool_call_id: "call_b", content: toolResultB },
  answer,
  { role: "user", content: "Fix the problem." },
];

before(async () => {
  await ensureDbInitialized();
});

after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function setFixtureEnv(t: TestContext, key: string, value: string) {
  const previous = process.env[key];
  process.env[key] = value;
  t.after(() => {
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  });
}

function captureExecutor(t: TestContext, provider: "gemini" | "vertex") {
  const sent: string[] = [];
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected network access");
  });
  const executor = provider === "gemini" ? DefaultExecutor.prototype : VertexExecutor.prototype;
  t.mock.method(
    executor,
    "execute",
    async ({ body }: Parameters<DefaultExecutor["execute"]>[0]) => {
      sent.push(JSON.stringify(body));
      return {
        response: Response.json({
          candidates: [
            { content: { role: "model", parts: [{ text: "OK" }] }, finishReason: "STOP" },
          ],
          usageMetadata: { promptTokenCount: 4000, candidatesTokenCount: 2, totalTokenCount: 4002 },
        }),
        url: "https://example.invalid/gemini-fixture",
        headers: {},
        transformedBody: body,
      };
    }
  );
  return sent;
}

async function dispatch(
  provider: "gemini" | "vertex",
  session: string,
  messages: typeof history,
  geminiPromptCacheMode: "implicit" | "off" = "implicit",
  connectionOptOut = false
) {
  const body = { model, messages, tools, max_tokens: 128, stream: false };
  const logs: string[] = [];
  const result = await handleChatCore({
    body,
    modelInfo: { provider, model },
    credentials: {
      apiKey: "fixture-credential",
      projectId: "fixture-project",
      providerSpecificData: connectionOptOut ? { cache: { supportsPromptCaching: false } } : {},
    },
    cachedSettings: { geminiPromptCacheMode },
    correlationId: session,
    log: {
      debug() {},
      info(_area: string, message: string) {
        logs.push(message);
      },
      warn() {},
      error() {},
    },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({
        "x-omniroute-session-id": session,
        "x-omniroute-compression": "allow-lossy",
        accept: "application/json",
      }),
    },
  } as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.response.status, 200, await result.response.text());
  return logs;
}

for (const provider of ["gemini", "vertex"] as const) {
  test(`${provider} preserves the executor prefix in both turns below the hard ceiling`, async (t) => {
    const sent = captureExecutor(t, provider);
    setFixtureEnv(t, `CONTEXT_LENGTH_${provider.toUpperCase()}`, String(ceiling));
    await updateCompressionSettings({
      enabled: true,
      defaultMode: "lite",
      autoTriggerTokens: 1,
      liveZone: { enabled: true },
    });
    const estimate = estimateTokens(history);
    assert.ok(estimate > Math.floor(ceiling * 0.7) && estimate + 128 < ceiling);
    await dispatch(provider, `preserve-${provider}`, history);
    await dispatch(provider, `preserve-${provider}`, [
      ...history,
      { role: "assistant", content: "I fixed the problem." },
      { role: "user", content: "Check it again." },
    ]);
    assert.equal(sent.length, 2);
    for (const [index, wire] of sent.entries()) {
      assert.ok(
        wire.includes(toolResultA),
        `request ${index + 1} should retain the earlier tool A payload`
      );
      assert.ok(
        wire.includes(toolResultB),
        `request ${index + 1} should retain the earlier tool B payload`
      );
    }
  });
}

test("cache-off and a connection opt-out still allow Gemini history compression", async (t) => {
  const sent = captureExecutor(t, "gemini");
  setFixtureEnv(t, "CONTEXT_LENGTH_GEMINI", String(ceiling));
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "lite",
    autoTriggerTokens: 1,
    liveZone: { enabled: true },
  });
  await dispatch("gemini", "preserve-off", history, "off");
  await dispatch("gemini", "preserve-denied", history, "implicit", true);
  assert.equal(sent.length, 2);
  assert.ok(sent.every((wire) => !wire.includes(toolResultA) && !wire.includes(toolResultB)));
});

test("the last-resort Gemini compactor still fits an oversized prefix", async (t) => {
  const sent = captureExecutor(t, "gemini");
  setFixtureEnv(t, "CONTEXT_LENGTH_GEMINI", String(ceiling));
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "lite",
    autoTriggerTokens: 1,
    liveZone: { enabled: true },
  });
  const oversized = history.map((message) =>
    message.role === "tool" && typeof message.content === "string"
      ? { ...message, content: message.content.repeat(2) }
      : message
  );
  assert.ok(estimateTokens(oversized) > ceiling);
  const logs = await dispatch("gemini", "preserve-oversized", oversized);
  assert.equal(sent.length, 1);
  assert.ok(logs.some((message) => message.startsWith("Last-resort context compaction:")));
  assert.ok(!sent[0].includes(toolResultA));
});

test("an explicit compression budget takes precedence over implicit Gemini history preservation", async (t) => {
  const sent = captureExecutor(t, "gemini");
  setFixtureEnv(t, "CONTEXT_LENGTH_GEMINI", String(ceiling));
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "stacked",
    stackedPipeline: [{ engine: "lite", config: { compressToolResults: false } }],
    autoTriggerTokens: 0,
    liveZone: { enabled: true },
  });
  // Inject the runtime budget after reading the persisted settings. The DB loader does not
  // store the engine-facing targetTokens field as an operator setting.
  const config = await getCompressionSettings();
  config.targetTokens = 800;
  t.after(() => delete config.targetTokens);
  const budgetedHistory = history.map((message) =>
    message.role === "tool"
      ? { ...message, content: "Verbose details from earlier file reads.\n".repeat(300) }
      : message
  );
  const logs = await dispatch("gemini", "preserve-budget", budgetedHistory);
  assert.equal(sent.length, 1);
  assert.ok(
    logs.some((message) => message.includes("hard-budget")),
    logs.join("\n")
  );
  assert.ok(sent[0].length < JSON.stringify(budgetedHistory).length / 2);
});

test("Gemini compression receipts use the resolved implicit mode and estimate flag", async (t) => {
  const sent = captureExecutor(t, "gemini");
  setFixtureEnv(t, "CONTEXT_LENGTH_GEMINI", String(ceiling));
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "lite",
    autoTriggerTokens: 0,
    liveZone: { enabled: false },
  });
  const flag = "COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE";
  setFixtureEnv(t, flag, "false");
  t.after(() => clearFeatureFlagOverrideCache());
  const rows = () =>
    getDbInstance()
      .prepare(
        "SELECT estimated_cache_hit, tokens_saved_caching FROM compression_cache_stats WHERE provider = 'gemini' ORDER BY rowid"
      )
      .all();
  const start = rows().length;
  // Send tool outputs in the unprotected current turn so cachePrefixGuard lets lite compress them.
  const currentTurnHistory = history.slice(0, 4);
  for (const [enabled, expected] of [
    ["false", 0],
    ["true", 1],
  ] as const) {
    process.env[flag] = enabled;
    clearFeatureFlagOverrideCache();
    const before = rows().length;
    const logs = await dispatch("gemini", `receipt-${enabled}`, currentTurnHistory);
    assert.ok(
      logs.some((message) => message.startsWith("Prompt compressed (lite)")),
      logs.join("\n")
    );
    const deadline = Date.now() + 3000;
    while (rows().length === before && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    assert.deepEqual(rows().slice(before), [
      { estimated_cache_hit: expected, tokens_saved_caching: 0 },
    ]);
  }
  assert.equal(rows().length - start, 2);
  assert.equal(sent.length, 2);
});
