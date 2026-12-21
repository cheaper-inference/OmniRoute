import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const ACCOUNT = "account:zai-individual-coding-plan";
const BUILTIN = "builtin:zai-coding-plan";
const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-zcode-fast-fail-"));
process.env.DATA_DIR = TEST_DATA_DIR;

test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

const { ZcodeExecutor } = await import("../../open-sse/executors/zcode.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { isModelLocked } = await import("../../open-sse/services/accountFallback.ts");
const core = await import("../../src/lib/db/core.ts");

const body = { messages: [{ role: "user", content: "Reply with a short status." }] };
const provider = (providerId: string, ...modelIds: string[]) => ({
  providerId,
  models: modelIds.map((modelId) => ({ modelId, config: {} })),
});

/** An executor whose registry view comes from `views` (the last one repeats). */
function executorFor(views: unknown[], options: Record<string, unknown> = {}) {
  const calls: string[] = [];
  let closed = false;
  const executor = new ZcodeExecutor({
    startupTimeoutMs: 400,
    ...options,
    clientFactory: () => ({
      async start() {},
      async close() {
        closed = true;
      },
      async call(_channel: string, method: string) {
        calls.push(method);
        if (method === "initialize") return { available: true };
        if (method === "getView") {
          const seen = calls.filter((name) => name === "getView").length;
          return { providers: views[Math.min(seen, views.length) - 1] };
        }
        return { text: "ready", finishReason: "stop" };
      },
    }),
  });
  const polls = () => calls.filter((name) => name === "getView").length;
  return { executor, calls, polls, closed: () => closed };
}

async function run(executor: InstanceType<typeof ZcodeExecutor>, model = "glm-5.3-flash") {
  const result = await executor.execute({ model, body, stream: false, credentials: {} });
  return "response" in result ? result.response : result;
}

// Both serving profiles (the account and the builtin Coding Plan one) are loaded and list only
// other models.
const otherModelsOnly = [[provider(ACCOUNT, "GLM-5.3"), provider(BUILTIN, "GLM-5.3")]];

test("a model that neither loaded serving profile lists fails at once with 404 model_not_found", async () => {
  const { executor, calls, polls, closed } = executorFor(otherModelsOnly, {
    startupTimeoutMs: 5000,
  });
  const started = Date.now();
  const response = await run(executor);
  assert.equal(response.status, 404);
  const error = (await response.json()).error;
  assert.equal(error.code, "model_not_found");
  assert.match(error.message, /not enabled/);
  assert.equal(polls(), 1, "no second poll");
  assert.ok(Date.now() - started < 1000, "did not wait for the 5 s startup deadline");
  assert.ok(!calls.includes("generateWorkspaceText"), "no model request was sent");
  assert.equal(closed(), true);
});

test("a pinned provider that lists other models also fails at once", async () => {
  const { executor, polls } = executorFor([[provider("custom:team", "GLM-5.3")]], {
    providerId: "custom:team",
    startupTimeoutMs: 5000,
  });
  const response = await run(executor);
  assert.equal(response.status, 404);
  assert.equal(polls(), 1);
});

test("an empty registry still waits for hydration (the signed-in account is not loaded yet)", async () => {
  const { executor, polls } = executorFor([[], [provider(ACCOUNT, "GLM-5.3-Flash")]]);
  const response = await run(executor);
  assert.equal(response.status, 200);
  assert.equal(polls(), 2);
});

test("another profile that is loaded does not end the wait for the account profile", async () => {
  const { executor, polls } = executorFor([
    [provider(BUILTIN, "GLM-5.3")],
    [provider(BUILTIN, "GLM-5.3"), provider(ACCOUNT, "GLM-5.3-Flash")],
  ]);
  const response = await run(executor);
  assert.equal(response.status, 200);
  assert.equal(polls(), 2);
});

test("with no pin, the account profile listing other models does not end the wait for the builtin profile", async () => {
  const { executor, polls } = executorFor([
    [provider(ACCOUNT, "GLM-5.3")],
    [provider(ACCOUNT, "GLM-5.3"), provider(BUILTIN, "GLM-5.3-Flash")],
  ]);
  const response = await run(executor);
  assert.equal(response.status, 200);
  assert.equal(polls(), 2);
});

test("with no pin and only one serving profile ever loaded, the answer is the 502 at the deadline, not an early 404", async () => {
  const { executor, polls } = executorFor([[provider(ACCOUNT, "GLM-5.3")]], {
    startupTimeoutMs: 300,
  });
  const response = await run(executor);
  assert.equal(response.status, 502);
  assert.match((await response.json()).error.message, /not enabled/);
  assert.ok(polls() >= 2, "polled until the deadline");
});

test("a model that is enabled is served as before", async () => {
  const { executor, polls } = executorFor([[provider(ACCOUNT, "GLM-5.3-Flash")]]);
  const response = await run(executor);
  assert.equal(response.status, 200);
  assert.equal(polls(), 1);
});

test("an empty registry that never loads still answers 502 after the deadline", async () => {
  const { executor, polls } = executorFor([[]], { startupTimeoutMs: 300 });
  const response = await run(executor);
  assert.equal(response.status, 502);
  assert.match((await response.json()).error.message, /not enabled/);
  assert.ok(polls() >= 2, "polled until the deadline");
});

test("the 404 locks only the model: the connection and its sibling models stay usable", async () => {
  const { executor } = executorFor(otherModelsOnly, { startupTimeoutMs: 5000 });
  const message = (await (await run(executor)).json()).error.message as string;
  const conn = (await providersDb.createProviderConnection({
    provider: "zcode",
    authType: "apikey",
    name: "zcode fast fail",
    apiKey: "synthetic-key",
  })) as { id: string };
  const verdict = await markAccountUnavailable(conn.id, 404, message, "zcode", "glm-5.3-flash");
  assert.equal(verdict.shouldFallback, true);
  assert.equal(isModelLocked("zcode", conn.id, "glm-5.3-flash"), true);
  assert.equal(isModelLocked("zcode", conn.id, "glm-5.3"), false, "a sibling model is not locked");
  const db = core.getDbInstance() as unknown as {
    prepare: (sql: string) => { get: (id: string) => { rate_limited_until: unknown } | undefined };
  };
  const row = db
    .prepare("SELECT rate_limited_until FROM provider_connections WHERE id = ?")
    .get(conn.id);
  assert.equal(row?.rate_limited_until, null, "the connection is not cooled");
});

test("a combo moves on to its next target, even another ZCode model", async () => {
  const log = { info() {}, warn() {}, error() {}, debug() {} };
  const { executor } = executorFor(otherModelsOnly, { startupTimeoutMs: 5000 });
  const calls: string[] = [];
  const started = Date.now();
  const result = await handleComboChat({
    body: { messages: body.messages },
    combo: {
      name: "zcode-fast-fail",
      strategy: "priority",
      models: ["zcode/glm-5.3-flash", "zcode/glm-5.3"],
      config: { maxRetries: 0 },
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      calls.push(modelStr);
      return run(executor, modelStr.replace("zcode/", ""));
    },
    isModelAvailable: async () => true,
    log,
    settings: null,
    relayOptions: null as never,
    allCombos: null,
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["zcode/glm-5.3-flash", "zcode/glm-5.3"]);
  assert.ok(Date.now() - started < 2000, "no 5 s wait on the missing model");
});
