// #22914 leaf half: a plan-harness 403 classified as PROJECT_ROUTE_ERROR must
// record lastErrorType/lastError AND park the connection (rateLimitedUntil) for
// 24h, never ban/expire it. A relay client-allowlist refusal (#22785, #23006)
// depends on the calling client, so it is recorded but never parked.
// Mirrors tests/unit/antigravity-verification-url-persist.test.ts setup.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-client-not-allowed-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");
const { handleProjectRouteFailure } =
  await import("../../open-sse/handlers/chatCore/projectRouteFailure.ts");

const GO_PLAN_MSG =
  "This method is not allowed. The $1 Go plan can only be used in the Command Code harness: the Command Code CLI, the desktop app and the VS Code extension.";
const RELAY_MSG =
  "本站仅支持最新版官方编程客户端使用（Codex、Claude Code）。破坏缓存的客户端及脚本直连暂不支持";
const AUTH_MSG = "invalid api key";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

let connSeq = 0;
async function makeConn(
  provider = "command-code",
  providerSpecificData: Record<string, unknown> = {}
) {
  core.resetDbInstance();
  connSeq += 1;
  const conn = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `key-${connSeq}`,
    email: `${provider}-${connSeq}@example.com`,
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  })) as { id: string };
  return conn.id;
}

async function readRow(id: string) {
  return (await providersDb.getProviderConnectionById(id)) as {
    testStatus?: string;
    isActive?: boolean;
    lastErrorType?: string;
    lastError?: string;
    errorCode?: number | string;
    rateLimitedUntil?: number | string | null;
  };
}

test("Go-plan 403 records error and parks connection for 24h without banning", async () => {
  const id = await makeConn();
  const before = Date.now();
  await handleProjectRouteFailure({
    provider: "command-code",
    connectionId: id,
    statusCode: 403,
    persistentMessage: GO_PLAN_MSG,
    message: GO_PLAN_MSG,
    upstreamErrorBody: { error: { message: GO_PLAN_MSG } },
    targetModel: "deepseek/deepseek-v4.1-flash",
  });
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.equal(Number(row.errorCode), 403);
  assert.match(String(row.lastError), /Go plan/);
  const until = Number(row.rateLimitedUntil);
  assert.ok(until > before + 23 * 3600 * 1000, `rateLimitedUntil=${until} should be ~24h out`);
  assert.ok(until <= Date.now() + 24 * 3600 * 1000 + 5000);
  assert.notEqual(row.testStatus, "banned");
  assert.notEqual(row.testStatus, "expired");
  assert.notEqual(row.isActive, false);
});

test("relay official-clients 403 records but does not park (client-dependent)", async () => {
  const id = await makeConn("openai-compatible");
  await handleProjectRouteFailure({
    provider: "openai-compatible",
    connectionId: id,
    statusCode: 403,
    persistentMessage: RELAY_MSG,
    message: RELAY_MSG,
    upstreamErrorBody: { error: { message: RELAY_MSG } },
    targetModel: "gpt-5",
  });
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.ok(!row.rateLimitedUntil, `rateLimitedUntil=${row.rateLimitedUntil} should stay unset`);
  assert.notEqual(row.isActive, false);
});

test("Go-plan 403 from a dashboard probe records the error but does not park", async () => {
  const id = await makeConn();
  await runAsProbe(() =>
    handleProjectRouteFailure({
      provider: "command-code",
      connectionId: id,
      statusCode: 403,
      persistentMessage: GO_PLAN_MSG,
      message: GO_PLAN_MSG,
      upstreamErrorBody: { error: { message: GO_PLAN_MSG } },
      targetModel: "deepseek/deepseek-v4.1-flash",
    })
  );
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.ok(!row.rateLimitedUntil, `rateLimitedUntil=${row.rateLimitedUntil} should stay unset`);
});

test("non-client PROJECT_ROUTE_ERROR does not park (no behavior change)", async () => {
  const id = await makeConn("antigravity");
  await handleProjectRouteFailure({
    provider: "antigravity",
    connectionId: id,
    statusCode: 403,
    persistentMessage: "Verify your account to continue.",
    message: "Verify your account to continue.",
    upstreamErrorBody: { error: { message: "Verify your account to continue." } },
    targetModel: "gemini-3-pro",
  });
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.ok(!row.rateLimitedUntil, `rateLimitedUntil=${row.rateLimitedUntil} should stay unset`);
});

test("plain auth message via leaf does not park", async () => {
  const id = await makeConn("openai-compatible");
  await handleProjectRouteFailure({
    provider: "openai-compatible",
    connectionId: id,
    statusCode: 403,
    persistentMessage: AUTH_MSG,
    message: AUTH_MSG,
    upstreamErrorBody: { error: { message: AUTH_MSG } },
    targetModel: "gpt-5",
  });
  const row = await readRow(id);
  assert.ok(!row.rateLimitedUntil, `rateLimitedUntil=${row.rateLimitedUntil} should stay unset`);
});

test("plan-gated provider 403 with the opt-in CLI fallback enabled records but does not park (#23672)", async () => {
  const id = await makeConn("command-code", { cliFallback: true });
  await handleProjectRouteFailure({
    provider: "command-code",
    connectionId: id,
    statusCode: 403,
    persistentMessage: GO_PLAN_MSG,
    message: GO_PLAN_MSG,
    // Provider leg shape — the refusal the account is guaranteed to receive there.
    upstreamErrorBody: { error: { message: GO_PLAN_MSG } },
    targetModel: "deepseek/deepseek-v4.1-flash",
  });
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.equal(Number(row.errorCode), 403);
  assert.ok(
    !row.rateLimitedUntil,
    `rateLimitedUntil=${row.rateLimitedUntil} must stay unset: the opt-in CLI fallback may serve the next request`
  );
  assert.notEqual(row.isActive, false);
});

test("plan-harness refusal from the CLI endpoint parks even with the opt-in enabled", async () => {
  const id = await makeConn("command-code", { cliFallback: true });
  const before = Date.now();
  await handleProjectRouteFailure({
    provider: "command-code",
    connectionId: id,
    statusCode: 403,
    persistentMessage: GO_PLAN_MSG,
    message: GO_PLAN_MSG,
    // The CLI endpoint's own envelope: the endpoint that has to serve the plan refused.
    upstreamErrorBody: {
      success: false,
      error: { code: "FORBIDDEN", status: 403, message: GO_PLAN_MSG },
    },
    targetModel: "deepseek/deepseek-v4.1-flash",
  });
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  const until = Number(row.rateLimitedUntil);
  assert.ok(until > before + 23 * 3600 * 1000, `rateLimitedUntil=${until} should be ~24h out`);
  assert.notEqual(row.isActive, false);
});
