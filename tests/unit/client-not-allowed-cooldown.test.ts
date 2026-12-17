// #22914/#22785 leaf half: a client-allowlist / plan-harness 403 classified as
// PROJECT_ROUTE_ERROR must record lastErrorType/lastError AND park the
// connection (rateLimitedUntil) so routing excludes it — never ban/expire it.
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
const { handleProjectRouteFailure } =
  await import("../../open-sse/handlers/chatCore/projectRouteFailure.ts");
const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");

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
async function makeConn(provider = "command-code") {
  core.resetDbInstance();
  connSeq += 1;
  const conn = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `key-${connSeq}`,
    email: `${provider}-${connSeq}@example.com`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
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

test("relay official-clients 403 on apikey provider records and parks", async () => {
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
  assert.ok(Number(row.rateLimitedUntil) > Date.now());
  assert.notEqual(row.isActive, false);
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

test("isolated probe-origin Go-plan 403 records the error but does not park", async () => {
  const id = await makeConn();
  // Model tests execute the chat route inside runAsProbe() with isolation pinned
  // (#9817): a matching refusal must not take the connection out of normal routing.
  await runAsProbe(
    () =>
      handleProjectRouteFailure({
        provider: "command-code",
        connectionId: id,
        statusCode: 403,
        persistentMessage: GO_PLAN_MSG,
        message: GO_PLAN_MSG,
        upstreamErrorBody: { error: { message: GO_PLAN_MSG } },
        targetModel: "deepseek/deepseek-v4.1-flash",
      }),
    { isolateFailures: true }
  );
  const row = await readRow(id);
  assert.equal(row.lastErrorType, "project_route_error");
  assert.equal(Number(row.errorCode), 403);
  assert.ok(
    !row.rateLimitedUntil,
    `rateLimitedUntil=${row.rateLimitedUntil} must stay unset for a probe-origin failure`
  );
  assert.notEqual(row.isActive, false);
});
