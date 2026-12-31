import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-default-combo-lossy-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-compression-secret";

const core = await import("../../../src/lib/db/core.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");
const combosDb = await import("../../../src/lib/db/combos.ts");
const readCacheDb = await import("../../../src/lib/db/readCache.ts");
const compressionDb = await import("../../../src/lib/db/compression.ts");
const compressionCombosDb = await import("../../../src/lib/db/compressionCombos.ts");
const { compressionSettingsUpdateSchema } =
  await import("../../../src/shared/validation/compressionConfigSchemas.ts");
const { handleChatCore } = await import("../../../open-sse/handlers/chatCore.ts");
const { resetAllCircuitBreakers } = await import("../../../src/shared/utils/circuitBreaker.ts");

const originalFetch = globalThis.fetch;
// rtk collapses a run of identical lines into this marker; session-dedup and lite leave it out.
const RTK_MARKER = /rtk:dropped \d+ repeated lines/;
const DEFAULT_COMBO_APPLIED = "Default compression combo applied: default-caveman";

async function resetStorage() {
  globalThis.fetch = originalFetch;
  resetAllCircuitBreakers();
  readCacheDb.invalidateDbCache();
  await new Promise((resolve) => setTimeout(resolve, 20));
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  // chatCore writes the call log after the response resolves; let it land before closing.
  await new Promise((resolve) => setTimeout(resolve, 50));
  core.closeDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

// Legacy settings: stacked default mode with the stored built-in rtk+caveman stacked pipeline.
// That is the state in which chatCore swaps in the default compression combo's pipeline.
async function storeLegacyStackedSettings() {
  await compressionDb.updateCompressionSettings({
    enabled: true,
    allowLossyByDefault: false,
    defaultMode: "stacked",
    autoTriggerTokens: 0,
    cavemanOutputMode: { enabled: false, intensity: "full", autoClarity: true },
    languageConfig: {
      enabled: false,
      defaultLanguage: "en",
      autoDetect: true,
      enabledPacks: ["en"],
    },
  });
}

async function sendRepeatedToolOutput(compressionHeader?: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    apiKey: "test-key",
    isActive: true,
  });
  let capturedBody: { messages?: Array<{ content?: string }> } | null = null;
  globalThis.fetch = async (_url: string | URL | Request, init?: RequestInit) => {
    if (init?.body) capturedBody = JSON.parse(init.body as string) as typeof capturedBody;
    return new Response(
      JSON.stringify({
        choices: [{ message: { role: "assistant", content: "ok" } }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
  const debugLines: string[] = [];
  // chatCore reads request headers from a Headers instance or a plain object.
  const headers: Record<string, string> = compressionHeader
    ? { "x-omniroute-compression": compressionHeader }
    : {};

  const result = await handleChatCore({
    body: {
      model: "gpt-4",
      stream: false,
      messages: [
        { role: "tool", content: Array.from({ length: 8 }, () => "same noisy line").join("\n") },
      ],
    },
    modelInfo: { provider: "openai", model: "gpt-4" },
    credentials: { apiKey: "test-key" },
    log: {
      debug: (_tag: string, message: string) => debugLines.push(String(message)),
      info: () => {},
      warn: () => {},
      error: () => {},
    },
    clientRawRequest: { endpoint: "/v1/chat/completions", headers },
    connectionId: connection.id,
    onCredentialsRefreshed: () => {},
    onRequestSuccess: () => {},
    onStreamFailure: () => {},
    onDisconnect: () => {},
    userAgent: "test-agent",
    comboName: null,
  });

  assert.ok(result.success, "request should succeed");
  assert.ok(capturedBody, "the upstream fetch should receive the request body");
  return { toolContent: capturedBody.messages?.[0]?.content ?? "", debugLines };
}

test("a request without a compression header runs the seeded default combo's safe pipeline", async () => {
  await storeLegacyStackedSettings();

  const { toolContent, debugLines } = await sendRepeatedToolOutput();

  assert.ok(debugLines.includes(DEFAULT_COMBO_APPLIED), "the default-combo fallback should apply");
  assert.doesNotMatch(toolContent, RTK_MARKER);
});

test("a request without a compression header drops lossy steps added to the default combo", async () => {
  await storeLegacyStackedSettings();
  const edited = compressionCombosDb.setEngineInDefaultCombo("rtk", true);
  assert.ok(
    edited?.pipeline.some((step) => step.engine === "rtk"),
    "rtk should join the combo"
  );

  const { toolContent, debugLines } = await sendRepeatedToolOutput();

  assert.ok(debugLines.includes(DEFAULT_COMBO_APPLIED), "the default-combo fallback should apply");
  assert.doesNotMatch(toolContent, RTK_MARKER);
});

test("allow-lossy still runs the lossy steps of an edited default combo", async () => {
  await storeLegacyStackedSettings();
  compressionCombosDb.setEngineInDefaultCombo("rtk", true);

  const { toolContent, debugLines } = await sendRepeatedToolOutput("allow-lossy");

  assert.ok(debugLines.includes(DEFAULT_COMBO_APPLIED), "the default-combo fallback should apply");
  assert.match(toolContent, RTK_MARKER);
});

test("configured lossy engines need the dashboard opt-in before running on ordinary requests", async () => {
  await compressionDb.updateCompressionSettings({ enabled: true, defaultMode: "stacked" });
  compressionCombosDb.setEngineInDefaultCombo("rtk", true);
  assert.equal((await compressionDb.getCompressionSettings()).allowLossyByDefault, false);
  assert.doesNotMatch((await sendRepeatedToolOutput()).toolContent, RTK_MARKER);
  assert.match((await sendRepeatedToolOutput("allow-lossy")).toolContent, RTK_MARKER);
  for (const directive of ["safe", "default", "off"]) {
    assert.doesNotMatch((await sendRepeatedToolOutput(directive)).toolContent, RTK_MARKER);
  }

  const optIn = compressionSettingsUpdateSchema.parse({ allowLossyByDefault: true });
  await compressionDb.updateCompressionSettings(optIn);
  assert.equal((await compressionDb.getCompressionSettings()).allowLossyByDefault, true);
  assert.match((await sendRepeatedToolOutput()).toolContent, RTK_MARKER);
  for (const directive of ["safe", "default", "off"]) {
    assert.doesNotMatch((await sendRepeatedToolOutput(directive)).toolContent, RTK_MARKER);
  }
  await compressionDb.updateCompressionSettings({ enabled: false });
  assert.doesNotMatch((await sendRepeatedToolOutput("allow-lossy")).toolContent, RTK_MARKER);
});

test("a named combo chosen by the compression header is not replaced by the default combo", async () => {
  await storeLegacyStackedSettings();
  compressionCombosDb.createCompressionCombo({
    name: "RTK only",
    pipeline: [{ engine: "rtk", intensity: "standard" }],
  });

  const { toolContent, debugLines } = await sendRepeatedToolOutput("RTK only");

  assert.ok(!debugLines.includes(DEFAULT_COMBO_APPLIED), "the header's combo should run");
  assert.match(toolContent, RTK_MARKER);
});

// A past tool result (before the last assistant turn) longer than lite's 2,000-char cap,
// with unique lines so neither session-dedup nor rtk has anything to remove.
const LONG_TOOL_RESULT = Array.from({ length: 160 }, (_, i) => `row ${i}: value-${i * 7919}`).join(
  "\n"
);

async function sendPastToolResult({
  compressionHeader,
  toolResult = LONG_TOOL_RESULT,
  comboName = null,
  routingComboId,
}: {
  compressionHeader?: string;
  toolResult?: string;
  comboName?: string | null;
  routingComboId?: string;
} = {}) {
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    apiKey: "sk-test-not-real",
    isActive: true,
  });
  let capturedBody: { messages?: Array<{ role?: string; content?: string }> } | null = null;
  globalThis.fetch = async (_url: string | URL | Request, init?: RequestInit) => {
    if (init?.body) capturedBody = JSON.parse(init.body as string) as typeof capturedBody;
    return new Response(
      JSON.stringify({
        choices: [{ message: { role: "assistant", content: "ok" } }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
  const result = await handleChatCore({
    body: {
      model: comboName ? `combo/${comboName}` : "gpt-4",
      stream: false,
      messages: [
        { role: "user", content: "read the table" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "read", arguments: "{}" } },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: toolResult },
        { role: "assistant", content: "read it" },
        { role: "user", content: "what is in row 150?" },
      ],
    },
    modelInfo: { provider: "openai", model: "gpt-4" },
    credentials: { apiKey: "sk-test-not-real" },
    log: { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: compressionHeader ? { "x-omniroute-compression": compressionHeader } : {},
    },
    connectionId: connection.id,
    onCredentialsRefreshed: () => {},
    onRequestSuccess: () => {},
    onStreamFailure: () => {},
    onDisconnect: () => {},
    userAgent: "test-agent",
    isCombo: comboName !== null,
    comboName,
    routingComboId,
  });
  assert.ok(result.success, "request should succeed");
  assert.ok(capturedBody, "the upstream fetch should receive the request body");
  return capturedBody.messages?.find((m) => m.role === "tool")?.content ?? "";
}

test("without an opt-in the default pipeline forwards past tool results untruncated", async () => {
  await storeLegacyStackedSettings();
  const toolContent = await sendPastToolResult();
  assert.equal(toolContent, LONG_TOOL_RESULT);
});

test("allow-lossy still lets lite truncate past tool results", async () => {
  await storeLegacyStackedSettings();
  const toolContent = await sendPastToolResult({ compressionHeader: "allow-lossy" });
  assert.match(toolContent, /\.\.\.\[truncated\]$/);
  assert.ok(toolContent.length < LONG_TOOL_RESULT.length);
});

async function storeToolResultProfile(assignment: "active" | "routing-assigned" | "routing-id") {
  await storeLegacyStackedSettings();
  const profile = compressionCombosDb.createCompressionCombo({
    name: "Tool history profile",
    pipeline: [{ engine: "session-dedup" }, { engine: "lite" }],
  });
  if (assignment === "active") {
    await compressionDb.updateCompressionSettings({ activeComboId: profile.id });
    return {};
  }

  const comboName = "assigned-tool-history";
  const combo = await combosDb.createCombo({
    name: comboName,
    strategy: "priority",
    models: ["openai/gpt-4"],
  });
  assert.equal(compressionCombosDb.assignRoutingCombo(profile.id, combo.id as string), true);
  return assignment === "routing-id" ? { routingComboId: combo.id as string } : { comboName };
}

for (const assignment of ["active", "routing-assigned", "routing-id"] as const) {
  test(`${assignment} profile forwards past tool results without a lossy opt-in`, async () => {
    const routing = await storeToolResultProfile(assignment);

    const toolContent = await sendPastToolResult(routing);

    assert.equal(toolContent.length, LONG_TOOL_RESULT.length, "the upstream lost tool output");
    assert.equal(toolContent, LONG_TOOL_RESULT);
  });

  test(`${assignment} profile still truncates past tool results with allow-lossy`, async () => {
    const routing = await storeToolResultProfile(assignment);

    const toolContent = await sendPastToolResult({ ...routing, compressionHeader: "allow-lossy" });

    assert.match(toolContent, /\.\.\.\[truncated\]$/);
    assert.ok(toolContent.length < LONG_TOOL_RESULT.length);
  });
}

test("a request-selected profile replaces the active profile's pipeline", async () => {
  await storeToolResultProfile("active");
  const profile = compressionCombosDb.createCompressionCombo({
    name: "Dedup only",
    pipeline: [{ engine: "session-dedup" }],
  });

  const toolContent = await sendPastToolResult({ compressionHeader: profile.name });

  assert.equal(toolContent.length, LONG_TOOL_RESULT.length, "the upstream lost tool output");
  assert.equal(toolContent, LONG_TOOL_RESULT);
});

async function storeAdaptiveFloor() {
  await compressionDb.updateCompressionSettings({
    contextBudget: {
      mode: "floor",
      policy: "absolute",
      absoluteBudget: 128,
      outputReserve: 4096,
      safetyMargin: 1024,
      pct: 0.85,
    },
  });
}

test("an active profile still preserves tool output when an adaptive floor is proposed", async () => {
  await storeToolResultProfile("active");
  await storeAdaptiveFloor();

  const toolContent = await sendPastToolResult();

  assert.equal(toolContent.length, LONG_TOOL_RESULT.length, "the upstream lost tool output");
  assert.equal(toolContent, LONG_TOOL_RESULT);
});

test("a request-selected Lite profile remains a lossy opt-in with an adaptive floor", async () => {
  await storeToolResultProfile("active");
  await storeAdaptiveFloor();
  const profile = compressionCombosDb.createCompressionCombo({
    name: "Explicit Lite",
    pipeline: [{ engine: "lite" }],
  });

  const toolContent = await sendPastToolResult({ compressionHeader: profile.name });

  assert.match(toolContent, /\.\.\.\[truncated\]$/);
  assert.ok(toolContent.length < LONG_TOOL_RESULT.length);
});

// openai/gpt-4 resolves to a 128,000-token window: the reserve-output target is 122,880.
// ~640k unique characters (~160k estimated tokens) is over it; LONG_TOOL_RESULT is far under.
const OVER_WINDOW_TOOL_RESULT = Array.from(
  { length: 24_000 },
  (_, i) => `row ${i}: value-${(i * 7919) % 104729}`
).join("\n");
const PRODUCTION_CONTEXT_BUDGET = {
  mode: "replace-autotrigger",
  policy: "reserve-output",
  outputReserve: 4096,
  safetyMargin: 1024,
  pct: 0.85,
  absoluteBudget: 0,
} as const;

async function storeEnginesMapSettings() {
  await compressionDb.updateCompressionSettings({
    enabled: true,
    allowLossyByDefault: false,
    defaultMode: "stacked",
    autoTriggerTokens: 0,
    enginesExplicit: true,
    engines: {
      "session-dedup": { enabled: true },
      lite: { enabled: true },
      rtk: { enabled: true, level: "aggressive" },
    },
    lite: { compressToolResults: true },
    contextBudget: PRODUCTION_CONTEXT_BUDGET,
  });
}

for (const [label, store] of [
  [
    "legacy default combo",
    async () => {
      await storeLegacyStackedSettings();
      await compressionDb.updateCompressionSettings({ contextBudget: PRODUCTION_CONTEXT_BUDGET });
    },
  ],
  ["panel engines map", storeEnginesMapSettings],
] as const) {
  test(`${label}: a request that fits the window keeps its past tool results intact`, async () => {
    await store();
    assert.equal(await sendPastToolResult(), LONG_TOOL_RESULT);
  });

  test(`${label}: a request over the window still gets its past tool results truncated to fit`, async () => {
    await store();
    const toolContent = await sendPastToolResult({ toolResult: OVER_WINDOW_TOOL_RESULT });
    assert.match(toolContent, /\.\.\.\[truncated\]$/);
    assert.ok(toolContent.length < OVER_WINDOW_TOOL_RESULT.length / 10);
  });
}
