import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { MockAgent, getGlobalDispatcher, setGlobalDispatcher } from "undici";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "provider-binding-15970-"));
Object.assign(process.env, {
  DATA_DIR: dataDir,
  OMNIROUTE_PLUGINS_DIR: path.join(dataDir, "plugins"),
  APP_LOG_TO_FILE: "false",
  OMNIROUTE_HIDE_HEALTHCHECK_LOGS: "true",
  DISABLE_SQLITE_AUTO_BACKUP: "true",
  API_KEY_SECRET: "provider-binding-fixture-secret",
  JWT_SECRET: "provider-binding-fixture-session-secret",
});
const originalDispatcher = getGlobalDispatcher();
const originalFetch = globalThis.fetch;
const network = new MockAgent();
network.disableNetConnect();
setGlobalDispatcher(network);
const core = await import("../../src/lib/db/core.ts");
const nodes = await import("../../src/lib/db/providers/nodes.ts");
const connections = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/providers/route.ts");
const { waitForCallLogSaves, closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { clearProxyLogs } = await import("../../src/lib/proxyLogger.ts");
const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");
const { waitForConnectionFollowUps } =
  await import("../../src/lib/providers/connectionFollowUps.ts");
// POST starts credential probes in the background after returning 201. A probe
// from a previous test must not be attributed to a later rejected POST.
const requestFetchCalls = new AsyncLocalStorage<string[]>();
const fetchCallsByResponse = new WeakMap<Response, string[]>();
const fetchCallsByPost: string[][] = [];
let probeDelayMs = 0;
globalThis.fetch = async (input) => {
  requestFetchCalls.getStore()?.push(String(input instanceof Request ? input.url : input));
  if (probeDelayMs > 0) {
    await new Promise<void>((resolve) => setTimeout(resolve, probeDelayMs));
  }
  return Response.json({ data: [], models: [] });
};

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(dataDir, { recursive: true });
  fetchCallsByPost.length = 0;
  probeDelayMs = 0;
});
test.afterEach(async (t) => {
  assert.ok(await waitForCallLogSaves(5_000), "call-log writes must settle before DB reset");
  // Discard the queued fixture proxy logs and invalidate any scheduled retries.
  clearProxyLogs();
  const created = await connections.getProviderConnections();
  for (const connection of created) {
    // POST starts inactive and validates in the background. Its DNS lookup can
    // outlive post()'s observation window, so do not reset the next test's fetch
    // counter or database until this connection's validation has activated it.
    // Unsupported probes (the Cloudflare fixture) also activate only on completion.
    await t.waitFor(
      async () => {
        const validated = await connections.getProviderConnectionById(String(connection.id));
        assert.equal(validated?.isActive, true, "background credential validation must finish");
      },
      { timeout: 5000, interval: 10 }
    );
  }
  if (created.length > 0) {
    const fetchCount = fetchCallsByPost.reduce((total, calls) => total + calls.length, 0);
    assert.equal(fetchCount, created.length, "each created connection must be probed once");
  }
});
test.afterEach(async (t) => {
  const created = await connections.getProviderConnections();
  for (const connection of created) {
    // POST starts inactive and validates in the background. Its DNS lookup can
    // outlive post()'s observation window, so do not reset the next test's fetch
    // counter or database until this connection's validation has activated it.
    // Unsupported probes (the Cloudflare fixture) also activate only on completion.
    await t.waitFor(
      async () => {
        const validated = await connections.getProviderConnectionById(String(connection.id));
        assert.equal(validated?.isActive, true, "background credential validation must finish");
      },
      { timeout: 5000, interval: 10 }
    );
  }
  if (created.length > 0) {
    assert.equal(fetchCalls.length, created.length, "each created connection must be probed once");
  }
});
test.after(async () => {
  try {
    await closeCallLogSaves();
  } finally {
    globalThis.fetch = originalFetch;
    setGlobalDispatcher(originalDispatcher);
    core.resetDbInstance();
    await network.close();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

async function makeNode(type = "openai-compatible-chat") {
  return nodes.createProviderNode({
    id: `${type}-${randomUUID()}`,
    type,
    name: "Fixture node",
    prefix: "fixture",
    apiType: "chat",
    baseUrl: "https://first.invalid/v1",
    chatPath: "/chat/completions",
    modelsPath: "/models",
    customHeaders: { "X-Fixture": "first" },
  });
}

async function post(provider: string, providerSpecificData?: Record<string, unknown>, extra = {}) {
  const calls: string[] = [];
  fetchCallsByPost.push(calls);
  const result = await requestFetchCalls.run(calls, async () =>
    POST(
      await makeManagementSessionRequest("http://localhost/api/providers", {
        method: "POST",
        headers: { "X-Skip-Model-Sync": "true" },
        body: {
          provider,
          name: "Binding fixture",
          apiKey: "sk-fixture-only-15970",
          ...(providerSpecificData ? { providerSpecificData } : {}),
          ...extra,
        },
      })
    )
  );
  fetchCallsByResponse.set(result, calls);
  // Accepted requests schedule validation after the response; wait for that specific path
  // through the tracked follow-up registry, not a timing guess. Rejections are checked separately.
  if (result.status === 201) {
    assert.equal(await waitForConnectionFollowUps(10_000), true, "credential probes must settle");
  }
  return result;
}

async function assertRejected(result: Response, reason = /conflict/i) {
  // Anything the request started in the background has run, so every upstream call it made is
  // already recorded below (and an earlier test's follow-ups settled before this test began).
  assert.equal(await waitForConnectionFollowUps(10_000), true);
  const body = JSON.stringify(await result.json());
  assert.equal(result.status, 400, body);
  assert.match(body, reason);
  assert.equal((await connections.getProviderConnections()).length, 0);
  assert.equal(
    fetchCallsByResponse.get(result)?.length,
    0,
    "conflict must not start credential validation upstream"
  );
  assert.doesNotMatch(body, /sk-fixture|first\.invalid|second\.invalid|at \//);
}

for (const type of [
  "openai-compatible-chat",
  "openai-compatible-responses",
  "anthropic-compatible-cc",
]) {
  test(`${type}: sole-node fallback rejects an explicit conflicting endpoint before persistence`, async () => {
    await makeNode(type);
    await assertRejected(await post(type, { baseUrl: "https://second.invalid/v1" }));
  });
}

test("a prior request's delayed probe does not count toward a rejected create", async () => {
  await makeNode();
  const earlierCalls: string[] = [];
  const delayedProbe = new Promise<void>((resolve, reject) => {
    requestFetchCalls.run(earlierCalls, () => {
      setTimeout(() => {
        void fetch("https://first.invalid/v1/models").then(() => resolve(), reject);
      }, 5);
    });
  });
  const rejected = await post("openai-compatible-chat", {
    baseUrl: "https://second.invalid/v1",
  });
  await delayedProbe;
  await assertRejected(rejected);
  assert.equal(earlierCalls.length, 1, "the earlier request's probe was observed separately");
});

test("unsupported bare Anthropic type stays invalid instead of expanding the API", async () => {
  await makeNode("anthropic-compatible");
  await assertRejected(await post("anthropic-compatible"), /Invalid provider/);
});

for (const [key, value] of Object.entries({
  prefix: "other",
  apiType: "responses",
  nodeName: "Other node",
  chatPath: "/different-chat",
  modelsPath: "/different-models",
  customHeaders: { "X-Fixture": "second" },
})) {
  test(`sole-node fallback rejects conflicting ${key}`, async () => {
    await makeNode();
    await assertRejected(await post("openai-compatible-chat", { [key]: value }));
  });
}

test("matching identity preserves unrelated provider data", async () => {
  await makeNode();
  const result = await post("openai-compatible-chat", {
    baseUrl: "https://first.invalid/v1",
    customHeaders: { "X-Fixture": "first" },
    fixtureMetadata: "preserved",
  });
  assert.equal(result.status, 201, await result.clone().text());
  const rows = await connections.getProviderConnections();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].providerSpecificData.fixtureMetadata, "preserved");
  assert.equal(rows[0].providerSpecificData.baseUrl, "https://first.invalid/v1");
});

test("omitted identity retains the unambiguous type fallback", async () => {
  await makeNode();
  assert.equal((await post("openai-compatible-chat")).status, 201);
});

test("equivalent endpoint with a trailing slash is accepted", async () => {
  await makeNode();
  assert.equal(
    (await post("openai-compatible-chat", { baseUrl: "https://first.invalid/v1/" })).status,
    201
  );
});

for (const suffix of ["?tenant=team", "#destination=team"]) {
  test(`a slash inside ${suffix[0] === "?" ? "query" : "fragment"} is not pathname normalization`, async () => {
    const node = await makeNode();
    await nodes.updateProviderNode(String(node.id), {
      baseUrl: `https://first.invalid/v1${suffix}`,
    });
    await assertRejected(
      await post("openai-compatible-chat", { baseUrl: `https://first.invalid/v1${suffix}/` })
    );
  });
}

test("a pathname trailing slash is equivalent while preserving the query", async () => {
  const node = await makeNode();
  await nodes.updateProviderNode(String(node.id), {
    baseUrl: "https://first.invalid/v1?tenant=team",
  });
  assert.equal(
    (await post("openai-compatible-chat", { baseUrl: "https://first.invalid/v1/?tenant=team" }))
      .status,
    201
  );
});

test("concrete node id retains the dashboard's node-owned endpoint precedence", async () => {
  const node = await makeNode();
  const result = await post(String(node.id), { baseUrl: "https://second.invalid/v1" });
  assert.equal(result.status, 201);
  assert.equal(
    (await connections.getProviderConnections())[0].providerSpecificData.baseUrl,
    "https://first.invalid/v1"
  );
});

test("ambiguous bare type still returns404 without creating a connection", async () => {
  await makeNode();
  await makeNode();
  assert.equal((await post("openai-compatible-chat")).status, 404);
  assert.equal((await connections.getProviderConnections()).length, 0);
});

test("Cloudflare rejects top-level accountId instead of silently discarding it", async () => {
  await assertRejected(
    await post("cloudflare-ai", undefined, { accountId: "fixture-account" }),
    /providerSpecificData\.accountId/
  );
});

test("Cloudflare preserves accountId in the documented nested location", async () => {
  const result = await post("cloudflare-ai", { accountId: "fixture-account" });
  assert.equal(result.status, 201);
  assert.equal(
    (await connections.getProviderConnections())[0].providerSpecificData.accountId,
    "fixture-account"
  );
});

test("accepted POST fixture settles a slow automatic credential probe before reuse", async () => {
  probeDelayMs = 100;
  await makeNode();
  const result = await post("openai-compatible-chat");
  assert.equal(result.status, 201);
  const [connection] = await connections.getProviderConnections();
  assert.ok(connection.lastTested, "the automatic probe must persist its result before reuse");
  assert.equal(connection.testStatus, "active");
  assert.equal(fetchCallsByResponse.get(result)?.length, 1, "the probe runs exactly once");
});
