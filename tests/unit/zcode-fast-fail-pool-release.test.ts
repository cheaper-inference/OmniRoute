import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-zcode-ff-pool-"));
process.env.DATA_DIR = TEST_DATA_DIR;
test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

const { ZcodeExecutor } = await import("../../open-sse/executors/zcode.ts");
const { stopZcodeAppServerPool, zcodePooledClientCount } =
  await import("../../open-sse/executors/zcodeClientPool.ts");

// Both serving profiles are loaded and each lists one model, "GLM-5.3".
const VIEW = {
  providers: [
    {
      providerId: "account:zai-individual-coding-plan",
      models: [{ modelId: "GLM-5.3", config: {} }],
    },
    {
      providerId: "builtin:zai-coding-plan",
      models: [{ modelId: "GLM-5.3", config: {} }],
    },
  ],
};
const body = () => ({ messages: [{ role: "user", content: "Reply with a short status." }] });

function fake(generateDelayMs = 0) {
  const stats = { clients: 0, closed: 0, generate: 0 };
  const clientFactory = () => {
    stats.clients += 1;
    return {
      async start() {},
      async close() {
        stats.closed += 1;
      },
      async call(_channel: string, method: string) {
        if (method === "initialize") return { available: true };
        if (method === "getView") return VIEW;
        stats.generate += 1;
        if (generateDelayMs) await new Promise((r) => setTimeout(r, generateDelayMs));
        return { text: "ok", finishReason: "stop" };
      },
    };
  };
  return { clientFactory, stats };
}

const run = async (executor: InstanceType<typeof ZcodeExecutor>, model: string) => {
  const result = await executor.execute({ model, body: body(), stream: false, credentials: {} });
  return "response" in result ? result.response : result;
};

test.beforeEach(async () => {
  delete process.env.ZCODE_APP_SERVER_POOL;
  await stopZcodeAppServerPool();
});
test.after(async () => {
  await stopZcodeAppServerPool();
});

test("a fast-fail 404 closes its pooled client once and leaves nothing in the pool", async () => {
  const { clientFactory, stats } = fake();
  const executor = new ZcodeExecutor({ clientFactory, startupTimeoutMs: 5000 });
  assert.equal((await run(executor, "glm-5.3-flash")).status, 404);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 1, closed: 1 });
  assert.equal(zcodePooledClientCount(), 0);
});

test("after a fast-fail, an enabled model gets a fresh client and later requests reuse it", async () => {
  const { clientFactory, stats } = fake();
  const executor = new ZcodeExecutor({ clientFactory, startupTimeoutMs: 5000 });
  assert.equal((await run(executor, "glm-5.3-flash")).status, 404);
  assert.equal((await run(executor, "glm-5.3")).status, 200);
  assert.equal((await run(executor, "glm-5.3")).status, 200);
  assert.deepEqual(
    { clients: stats.clients, closed: stats.closed, generate: stats.generate },
    { clients: 2, closed: 1, generate: 2 },
    "client 1 was evicted by the fast-fail; client 2 serves both enabled requests"
  );
  assert.equal(zcodePooledClientCount(), 1);
});

test("a fast-fail does not cut a call another request still runs on the same client", async () => {
  const { clientFactory, stats } = fake(150);
  const executor = new ZcodeExecutor({ clientFactory, startupTimeoutMs: 5000 });
  const running = run(executor, "glm-5.3");
  await new Promise((r) => setTimeout(r, 40));
  assert.equal((await run(executor, "glm-5.3-flash")).status, 404);
  assert.equal(stats.closed, 0, "the client still serves the running call");
  assert.equal((await running).status, 200);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 1, closed: 1 });
  assert.equal(zcodePooledClientCount(), 0);
});

test("a registry that never lists the model ends in 502 and evicts the client too", async () => {
  const stats = { clients: 0, closed: 0 };
  const executor = new ZcodeExecutor({
    startupTimeoutMs: 300,
    clientFactory: () => {
      stats.clients += 1;
      return {
        async start() {},
        async close() {
          stats.closed += 1;
        },
        async call(_channel: string, method: string) {
          return method === "initialize" ? { available: true } : { providers: [] };
        },
      };
    },
  });
  assert.equal((await run(executor, "glm-5.3")).status, 502);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 1, closed: 1 });
  assert.equal(zcodePooledClientCount(), 0);
});
