import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-zcode-pool-"));
process.env.DATA_DIR = TEST_DATA_DIR;
test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

const { ZcodeExecutor } = await import("../../open-sse/executors/zcode.ts");
const { stopZcodeAppServerPool, zcodePooledClientCount } =
  await import("../../open-sse/executors/zcodeClientPool.ts");
const { requestGracefulShutdown } = await import("../../src/lib/gracefulShutdown.ts");

const VIEW = {
  providers: [
    {
      providerId: "account:zai-individual-coding-plan",
      models: [{ modelId: "GLM-5.3", config: {} }],
    },
  ],
};
const body = () => ({ messages: [{ role: "user", content: "Reply with a short status." }] });

// A fake app-server: counts spawns (start), closes and the RPCs it saw.
function fake(behavior: { crashOnce?: boolean; failGenerate?: boolean; delayMs?: number } = {}) {
  const stats = { clients: 0, started: 0, closed: 0, generate: 0, inFlight: 0, maxInFlight: 0 };
  const calls: string[] = [];
  let crashed = false;
  const clientFactory = () => {
    stats.clients += 1;
    let dead = false;
    return {
      async start() {
        stats.started += 1;
      },
      async close() {
        stats.closed += 1;
        dead = true;
      },
      async call(_channel: string, method: string) {
        calls.push(method);
        if (dead) throw new Error("ZCode app-server closed");
        if (behavior.crashOnce && !crashed && method === "generateWorkspaceText") {
          crashed = true;
          throw new Error("ZCode app-server exited: 1");
        }
        if (method === "initialize") return { available: true };
        if (method === "getView") return VIEW;
        stats.generate += 1;
        stats.inFlight += 1;
        stats.maxInFlight = Math.max(stats.maxInFlight, stats.inFlight);
        if (behavior.delayMs) await new Promise((r) => setTimeout(r, behavior.delayMs));
        stats.inFlight -= 1;
        if (behavior.failGenerate) throw new Error("upstream refused this model request");
        return { text: "ok", finishReason: "stop" };
      },
    };
  };
  return { clientFactory, stats, calls };
}

const run = (executor: InstanceType<typeof ZcodeExecutor>) =>
  executor.execute({ model: "glm-5.3", body: body(), stream: false, credentials: {} });
const statusOf = (result: Awaited<ReturnType<typeof run>>) =>
  ("response" in result ? result.response : result).status;

test.beforeEach(async () => {
  delete process.env.ZCODE_APP_SERVER_POOL;
  await stopZcodeAppServerPool();
});
test.after(async () => {
  delete process.env.ZCODE_APP_SERVER_POOL;
  await stopZcodeAppServerPool();
});

test("two requests reuse one spawned client, which stays open", async () => {
  const { clientFactory, stats } = fake();
  const executor = new ZcodeExecutor({ clientFactory });
  assert.equal(statusOf(await run(executor)), 200);
  assert.equal(statusOf(await run(executor)), 200);
  assert.deepEqual(
    {
      clients: stats.clients,
      started: stats.started,
      closed: stats.closed,
      generate: stats.generate,
    },
    { clients: 1, started: 2, closed: 0, generate: 2 }
  );
  assert.equal(zcodePooledClientCount(), 1);
});

test("ZCODE_APP_SERVER_POOL=0 starts and closes one client per request (old behaviour pinned)", async () => {
  process.env.ZCODE_APP_SERVER_POOL = "0";
  const { clientFactory, stats } = fake();
  const executor = new ZcodeExecutor({ clientFactory });
  await run(executor);
  await run(executor);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 2, closed: 2 });
  assert.equal(zcodePooledClientCount(), 0);
});

test("an idle client is closed after the idle timeout", async () => {
  const { clientFactory, stats } = fake();
  const executor = new ZcodeExecutor({ clientFactory, poolIdleMs: 30 });
  await run(executor);
  assert.equal(stats.closed, 0);
  await new Promise((r) => setTimeout(r, 120));
  assert.equal(stats.closed, 1);
  assert.equal(zcodePooledClientCount(), 0);
  await run(executor); // a new request starts a new client
  assert.equal(stats.clients, 2);
});

test("a crash on a reused client: the dead client is closed and the request is retried once on a fresh one", async () => {
  let armed = false;
  const stats = { clients: 0, closed: 0, generate: 0 };
  const clientFactory = () => {
    stats.clients += 1;
    const id = stats.clients;
    return {
      async start() {},
      async close() {
        stats.closed += 1;
      },
      async call(_channel: string, method: string) {
        // The process is gone: the first call of the next request fails, before any turn is sent.
        if (id === 1 && armed) throw new Error("ZCode app-server exited: 1");
        if (method === "initialize") return { available: true };
        if (method === "getView") return VIEW;
        stats.generate += 1;
        return { text: `from client ${id}`, finishReason: "stop" };
      },
    };
  };
  const executor = new ZcodeExecutor({ clientFactory });
  assert.equal(statusOf(await run(executor)), 200); // client 1 warms up
  armed = true; // client 1 dies while idle
  const result = await run(executor);
  assert.equal(statusOf(result), 200);
  assert.match(
    JSON.stringify(await ("response" in result ? result.response : result).json()),
    /from client 2/
  );
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 2, closed: 1 });
});

test("a crash after the turn was sent is not retried: the same turn is not sent twice", async () => {
  let armed = false;
  const stats = { clients: 0, closed: 0, turns: 0 };
  const clientFactory = () => {
    stats.clients += 1;
    const id = stats.clients;
    return {
      async start() {},
      async close() {
        stats.closed += 1;
      },
      async call(_channel: string, method: string) {
        if (method === "initialize") return { available: true };
        if (method === "getView") return VIEW;
        stats.turns += 1; // the app-server received this turn
        if (id === 1 && armed) throw new Error("ZCode app-server exited: 1");
        return { text: `from client ${id}`, finishReason: "stop" };
      },
    };
  };
  const executor = new ZcodeExecutor({ clientFactory });
  assert.equal(statusOf(await run(executor)), 200); // client 1 warms up
  armed = true; // client 1 dies while the next turn is running
  assert.equal(statusOf(await run(executor)), 502);
  assert.deepEqual(
    { clients: stats.clients, turns: stats.turns, closed: stats.closed },
    { clients: 1, turns: 2, closed: 1 },
    "one warm-up turn and one failed turn: no second client, no repeated turn"
  );
  assert.equal(zcodePooledClientCount(), 0);
});

test("a crash on a client that never served is not retried (one failure, no loop)", async () => {
  const stats = { clients: 0 };
  const clientFactory = () => {
    stats.clients += 1;
    return {
      async start() {},
      async close() {},
      async call(_c: string, method: string) {
        if (method === "initialize") throw new Error("ZCode app-server exited: 1");
        return VIEW;
      },
    };
  };
  const executor = new ZcodeExecutor({ clientFactory });
  assert.equal(statusOf(await run(executor)), 502);
  assert.equal(stats.clients, 1);
});

test("a model error closes the client instead of keeping it", async () => {
  const { clientFactory, stats } = fake({ failGenerate: true });
  const executor = new ZcodeExecutor({ clientFactory });
  assert.equal(statusOf(await run(executor)), 502);
  assert.equal(stats.closed, 1);
  assert.equal(zcodePooledClientCount(), 0);
});

test("concurrent requests share one client and run in parallel", async () => {
  const { clientFactory, stats } = fake({ delayMs: 40 });
  const executor = new ZcodeExecutor({ clientFactory });
  const results = await Promise.all([run(executor), run(executor), run(executor)]);
  assert.deepEqual(results.map(statusOf), [200, 200, 200]);
  assert.equal(stats.clients, 1);
  assert.equal(stats.maxInFlight, 3);
  assert.equal(stats.closed, 0);
});

test("one failing request among concurrent ones closes the client only after the last user is done", async () => {
  let n = 0;
  const stats = { clients: 0, closed: 0 };
  const clientFactory = () => {
    stats.clients += 1;
    return {
      async start() {},
      async close() {
        stats.closed += 1;
      },
      async call(_c: string, method: string) {
        if (method === "initialize") return { available: true };
        if (method === "getView") return VIEW;
        const mine = ++n;
        await new Promise((r) => setTimeout(r, mine === 1 ? 10 : 60));
        if (mine === 1) throw new Error("upstream refused this model request");
        return { text: "ok", finishReason: "stop" };
      },
    };
  };
  const executor = new ZcodeExecutor({ clientFactory });
  const [a, b] = await Promise.all([run(executor), run(executor)]);
  assert.deepEqual([statusOf(a), statusOf(b)], [502, 200]);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 1, closed: 1 });
});

test("at most poolMaxClients clients are kept; another workspace takes a slot from an idle one", async () => {
  const { clientFactory, stats } = fake();
  const a = new ZcodeExecutor({ clientFactory, cwd: join(TEST_DATA_DIR, "a"), poolMaxClients: 1 });
  const b = new ZcodeExecutor({ clientFactory, cwd: join(TEST_DATA_DIR, "b"), poolMaxClients: 1 });
  await run(a);
  await run(b);
  assert.deepEqual({ clients: stats.clients, closed: stats.closed }, { clients: 2, closed: 1 });
  assert.equal(zcodePooledClientCount(), 1);
});

test("graceful shutdown closes every pooled client", async () => {
  const { clientFactory, stats } = fake();
  await run(new ZcodeExecutor({ clientFactory }));
  assert.equal(stats.closed, 0);
  await requestGracefulShutdown("test");
  assert.equal(stats.closed, 1);
  assert.equal(zcodePooledClientCount(), 0);
});
