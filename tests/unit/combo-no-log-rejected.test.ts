// A combo with Logging off keeps the request text out of call_logs also when the whole combo
// fails: that row is written by chat.ts through recordRejectedRequestUsage, not by handleChatCore.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-no-log-rejected");
const { buildRequest, combosDb, handleChat, resetStorage } = harness;
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { comboRejectionFields } = await import("../../src/sse/handlers/rejectedRequestUsage.ts");

test.beforeEach(resetStorage);
test.after(async () => {
  await harness.cleanup();
});

type LogDetail = { status?: number; comboName?: string | null; requestBody?: unknown };

/** Every call_logs row, with its stored body, after a request that no combo target could serve. */
async function logsOfFailedCombo(options: {
  combo: string;
  noLog: boolean;
  prompt: string;
  headers?: Record<string, string>;
}): Promise<LogDetail[]> {
  // No provider connection is seeded, so every target is refused before handleChatCore.
  await combosDb.createCombo({
    name: options.combo,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, noLog: options.noLog },
    models: ["openai/gpt-4o-mini"],
  });
  globalThis.fetch = async () => {
    throw new Error("a combo without connections must not reach an upstream");
  };
  const response = await handleChat(
    buildRequest({
      headers: options.headers,
      body: {
        model: options.combo,
        stream: false,
        messages: [{ role: "user", content: options.prompt }],
      },
    })
  );
  assert.equal(response.ok, false, "the combo has to fail for this path to run");
  await response.text();
  await callLogs.waitForCallLogSaves(5_000);

  const rows = (await callLogs.getCallLogs({ limit: 20 })) as Array<{ id: string }>;
  return Promise.all(rows.map(async ({ id }) => (await callLogs.getCallLogById(id)) as LogDetail));
}

test("a failed combo with Logging off is logged without the request text", async () => {
  const prompt = "combo-no-log-secret-prompt";
  const logs = await logsOfFailedCombo({ combo: "quiet-combo", noLog: true, prompt });

  const row = logs.find((log) => log.comboName === "quiet-combo");
  assert.ok(row, "the failure itself is still recorded");
  assert.equal(JSON.stringify(logs).includes(prompt), false, "no row keeps the prompt");
});

test("a failed combo with Logging on keeps the request text, as before", async () => {
  const prompt = "combo-logged-prompt";
  const logs = await logsOfFailedCombo({ combo: "loud-combo", noLog: false, prompt });

  const row = logs.find((log) => log.comboName === "loud-combo");
  assert.ok(JSON.stringify(row?.requestBody ?? null).includes(prompt));
});

test("the x-omniroute-no-log header also covers a failed combo", async () => {
  const prompt = "combo-header-no-log-prompt";
  const logs = await logsOfFailedCombo({
    combo: "header-combo",
    noLog: false,
    prompt,
    headers: { "x-omniroute-no-log": "true" },
  });

  assert.ok(logs.some((log) => log.comboName === "header-combo"));
  assert.equal(JSON.stringify(logs).includes(prompt), false);
});

test("comboRejectionFields opts out through the combo, the key or the header", () => {
  const key = { id: "key-1", name: "laptop", noLog: false };
  const quiet = { name: "main", config: { noLog: true } };
  const loud = { name: "main", config: { noLog: false } };
  const sent = { endpoint: "/v1/messages", headers: {}, body: { model: "main" } };

  assert.deepEqual(comboRejectionFields(loud, key, sent), {
    endpoint: "/v1/messages",
    requestBody: { model: "main" },
    comboName: "main",
    apiKeyId: "key-1",
    apiKeyName: "laptop",
    noLog: false,
  });
  assert.equal(comboRejectionFields(quiet, key, sent).noLog, true);
  assert.equal(comboRejectionFields(loud, { ...key, noLog: true }, sent).noLog, true);
  const header = { ...sent, headers: { "x-omniroute-no-log": "1" } };
  assert.equal(comboRejectionFields(loud, key, header).noLog, true);
  assert.equal(comboRejectionFields({ name: "main" }, null, undefined).noLog, false);
  assert.equal(comboRejectionFields(loud, key, null).requestBody, null);
});
