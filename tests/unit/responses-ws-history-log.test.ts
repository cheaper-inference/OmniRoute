import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ws-history-log-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { persistResponsesWsCallHistory } =
  await import("../../src/app/api/internal/codex-responses-ws/history.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("persisted WebSocket history retains independent usage totals", async () => {
  const model = "fixture-history-model";
  const sessionId = "fixture-history-session";
  const fixture = "sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const providerRequest = { model, input: `hello ${fixture}` };
  await persistResponsesWsCallHistory({
    sessionId,
    provider: "codex",
    model,
    clientRequest: { model, input: "hello" },
    providerRequest,
    responseBody: {
      model,
      output: Array.from({ length: 20_005 }, () => "sample"),
      usage: { input_tokens: 12, output_tokens: 7 },
    },
    status: 200,
  });

  const row = core
    .getDbInstance()
    .prepare("SELECT tokens_input, tokens_output FROM usage_history WHERE model = ?")
    .get(model) as { tokens_input: number; tokens_output: number } | undefined;
  assert.equal(row?.tokens_input, 12);
  assert.equal(row?.tokens_output, 7);
  const detail = await callLogs.getCallLogById(sessionId, true);
  assert.ok(detail);
  const persisted = detail.pipelinePayloads?.providerRequest;
  assert.ok(persisted);
  assert.ok(JSON.stringify(persisted).includes("hello"));
  assert.ok(!JSON.stringify(persisted).includes(fixture));
  assert.equal(providerRequest.input, `hello ${fixture}`);
});
