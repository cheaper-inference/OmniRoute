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

test("a long WebSocket turn keeps its service tier and model names", async () => {
  const requested = "fixture-long-requested-model";
  const served = "fixture-long-served-model";
  const sessionId = "fixture-long-session";
  await persistResponsesWsCallHistory({
    sessionId,
    provider: "codex",
    clientRequest: {
      input: Array.from({ length: 20_005 }, () => "sample"),
      service_tier: "priority",
      model: requested,
    },
    responseBody: {
      output: Array.from({ length: 20_005 }, () => "sample"),
      model: served,
      usage: { input_tokens: 12, output_tokens: 7 },
    },
    status: 200,
  });

  const row = core
    .getDbInstance()
    .prepare("SELECT model, service_tier FROM usage_history ORDER BY id DESC LIMIT 1")
    .get() as { model: string; service_tier: string } | undefined;
  assert.equal(row?.service_tier, "priority");
  assert.equal(row?.model, served);
  const detail = await callLogs.getCallLogById(sessionId, true);
  assert.equal(detail?.model, served);
  assert.equal(detail?.requestedModel, requested);
});

test("the service tier and model names are stored masked", async () => {
  const fixture = "sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const sessionId = "fixture-masked-fields-session";
  await persistResponsesWsCallHistory({
    sessionId,
    provider: "codex",
    clientRequest: { model: `requested ${fixture}`, input: "hello", service_tier: fixture },
    responseBody: { model: `served ${fixture}`, usage: { input_tokens: 1, output_tokens: 1 } },
    status: 200,
  });

  const row = core
    .getDbInstance()
    .prepare("SELECT model, service_tier FROM usage_history ORDER BY id DESC LIMIT 1")
    .get() as { model: string; service_tier: string } | undefined;
  assert.match(row?.model ?? "", /^served /);
  const detail = await callLogs.getCallLogById(sessionId, true);
  assert.match(detail?.requestedModel ?? "", /^requested /);
  assert.ok(!JSON.stringify([row, detail]).toLowerCase().includes(fixture));
});

test("top-level model, requested and tier scalars are masked", async () => {
  const fixture = "sk-mnpqrstuvwxyz0123456789abcdef";
  const sessionId = "fixture-ws-scalar-branch-session";
  const body = {
    sessionId,
    provider: "codex",
    model: "top " + fixture,
    requestedModel: "req " + fixture,
    providerRequest: { service_tier: "tier " + fixture },
    clientRequest: { model: "client " + fixture, input: "hello" },
    responseBody: { usage: { input_tokens: 2, output_tokens: 3 } },
    status: 200,
  };
  const mod = await import("../../src/app/api/internal/codex-responses-ws/" + "history.ts");
  const ctx = await mod.buildHistoryContext(body);
  assert.ok(ctx.model.startsWith("top ") && !ctx.model.includes(fixture));
  assert.ok(ctx.requestedModel && ctx.requestedModel.startsWith("req "));
  assert.ok(!ctx.requestedModel.includes(fixture));
  assert.ok(ctx.serviceTier && ctx.serviceTier.startsWith("tier "));
  assert.ok(!ctx.serviceTier.includes(fixture));

  await persistResponsesWsCallHistory(body);
  const q = "SELECT model FROM usage_history ORDER BY id DESC LIMIT 1";
  const row = core.getDbInstance().prepare(q).get() as { model: string } | undefined;
  assert.ok(row && row.model.startsWith("top "));
  const detail = await callLogs.getCallLogById(sessionId, true);
  assert.ok(detail?.model?.startsWith("top "));
  assert.ok(detail?.requestedModel?.startsWith("req "));
  assert.equal(JSON.stringify([row, detail]).includes(fixture), false);
});
