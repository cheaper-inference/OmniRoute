// A combo with Logging off stores no agent-session transcript either, streaming or not.
// Real handleChatCore with a mocked upstream, like agent-session-messages-chatcore.test.ts.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-no-log-turn-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const featureFlagsDb = await import("../../src/lib/db/featureFlags.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { readComboNoLogFlag } = await import("../../open-sse/handlers/chatCore/comboNoLog.ts");

const CAPTURE_FLAG = "AGENT_SESSION_MESSAGES_ENABLED";
const originalFetch = globalThis.fetch;

test.before(async () => {
  featureFlagsDb.setFeatureFlagOverride(CAPTURE_FLAG, "true");
  for (const [name, noLog] of [
    ["quiet-combo", true],
    ["loud-combo", false],
  ] as const) {
    await combosDb.createCombo({
      name,
      strategy: "priority",
      config: { noLog },
      models: ["openai/gpt-4o-mini"],
    });
  }
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(5_000);
  featureFlagsDb.removeFeatureFlagOverride(CAPTURE_FLAG);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function upstreamReply(stream: boolean): Response {
  const base = { id: "chatcmpl_turn", created: 1, model: "gpt-4o-mini" };
  if (!stream) {
    return Response.json({
      ...base,
      object: "chat.completion",
      choices: [
        { index: 0, message: { role: "assistant", content: "Answer." }, finish_reason: "stop" },
      ],
      usage: { prompt_tokens: 5, completion_tokens: 3, total_tokens: 8 },
    });
  }
  const chunk = (delta: Record<string, unknown>, finishReason: string | null) =>
    `data: ${JSON.stringify({
      ...base,
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta, finish_reason: finishReason }],
    })}\n\n`;
  return new Response(
    chunk({ role: "assistant", content: "Answer." }, null) + chunk({}, "stop") + "data: [DONE]\n\n",
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

/** Runs one request and returns how many transcript rows hold its prompt. */
async function storedTurnCount(run: {
  prompt: string;
  stream: boolean;
  comboName: string;
  noLogHeader?: boolean;
}): Promise<number> {
  const body = () => ({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: run.prompt }],
    max_tokens: 16,
    stream: run.stream,
  });
  const headers = new Headers({ "x-claude-code-session-id": `session ${run.prompt}` });
  if (run.noLogHeader) headers.set("x-omniroute-no-log", "true");
  globalThis.fetch = async () => upstreamReply(run.stream);
  const combo = await combosDb.getComboByName(run.comboName);
  assert.ok(combo);

  const result = await handleChatCore({
    body: body(),
    modelInfo: { provider: "openai", model: "gpt-4o-mini", extendedContext: false },
    credentials: { apiKey: "sk-test-not-real", providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    apiKeyInfo: { id: "key-turn-id", name: "key-turn", noLog: false },
    clientRawRequest: { endpoint: "/v1/chat/completions", body: body(), headers },
    userAgent: "claude-cli/2.1.0 (external, cli)",
    isCombo: true,
    comboName: run.comboName,
    comboNoLog: readComboNoLogFlag(combo),
    comboStrategy: "priority",
  });
  assert.equal(result.success, true);
  await result.response.text();
  for (let i = 0; i < 10; i++) await new Promise((resolve) => setImmediate(resolve));
  await waitForCallLogSaves(5_000);

  const row = core
    .getDbInstance()
    .prepare("SELECT COUNT(*) AS c FROM agent_session_messages WHERE user_text = ?")
    .get(run.prompt) as { c: number };
  return row.c;
}

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`${mode}: a combo with Logging off stores no session transcript`, async () => {
    const prompt = `quiet ${mode} prompt`;
    assert.equal(await storedTurnCount({ prompt, stream, comboName: "quiet-combo" }), 0);
  });

  test(`${mode}: a combo with Logging on still stores it`, async () => {
    const prompt = `loud ${mode} prompt`;
    assert.equal(await storedTurnCount({ prompt, stream, comboName: "loud-combo" }), 1);
  });

  test(`${mode}: the x-omniroute-no-log header stores no session transcript`, async () => {
    const prompt = `header ${mode} prompt`;
    assert.equal(
      await storedTurnCount({ prompt, stream, comboName: "loud-combo", noLogHeader: true }),
      0
    );
  });
}
