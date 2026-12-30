import assert from "node:assert/strict";
import test from "node:test";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

useDecollidedMigrationsDir();
process.env.API_KEY_SECRET ||= "systemone-custom-provider-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createAccessToken } = await import("../../src/lib/db/accessTokens.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { waitForConnectionFollowUps } =
  await import("../../src/lib/providers/connectionFollowUps.ts");
const providerNodes = await import("../../src/app/api/provider-nodes/route.ts");
const providerNode = await import("../../src/app/api/provider-nodes/[id]/route.ts");
const providers = await import("../../src/app/api/providers/route.ts");
const systemOne = await import("../../src/app/api/v1/systemone/route.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");

test.after(() => resetDbInstance());

const decision = {
  state: "Classify the request",
  questions: { risk: { type: "choice", choices: ["low", "high"] } },
};

function request(path: string, body: unknown, key?: string, method = "POST") {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (key) headers.set("Authorization", `Bearer ${key}`);
  return new Request(`http://localhost${path}`, {
    method,
    headers,
    body: JSON.stringify(body),
  });
}

const nodeConfig = {
  type: "systemone-compatible",
  name: "Decision runtime",
  prefix: "local-decision",
  baseUrl: "https://decisions.example.test/gateway/v1/",
};

async function registerNode(config = nodeConfig, token?: string) {
  const created = await providerNodes.POST(request("/api/provider-nodes", config, token));
  assert.equal(created.status, 201, await created.clone().text());
  const { node } = await created.json();
  return node as { id: string };
}

async function registerConnection(provider: string, apiKey: string) {
  const created = await providers.POST(
    request("/api/providers", {
      provider,
      name: "Decision key",
      apiKey,
      providerSpecificData: { baseUrl: "https://wrong.example.test" },
    })
  );
  assert.equal(created.status, 201, await created.clone().text());
  const payload = await created.text();
  assert.ok(!payload.includes(apiKey));
  return (JSON.parse(payload) as { connection: { id: string } }).connection;
}

settleConnectionFollowUpsAfterEachTest();

test("a registered System One alias forwards a typed decision using its own connection", async (t) => {
  await updateSettings({ requireLogin: false });
  const node = await registerNode();
  const other = await registerNode({ ...nodeConfig, prefix: "other-decision" });
  const connection = await registerConnection(node.id, "custom-decision-upstream-key");
  const otherConnection = await registerConnection(other.id, "other-decision-upstream-key");
  await waitForConnectionFollowUps();
  const scoped = await createApiKey("custom-decision-allowed", "systemone-test", [], {
    allowedConnections: [connection.id],
    allowedModels: ["local-decision/*"],
  });
  const denied = await createApiKey("custom-decision-denied", "systemone-test", [], {
    allowedConnections: [otherConnection.id],
  });

  const answer = {
    model: "team/Decision-1.0",
    answers: { risk: { type: "choice", choice: "low", confidence: 0.95 } },
    usage: { input_tokens: 12, output_tokens: 2, cost: 0.00001 },
  };
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (url: RequestInfo | URL, init: RequestInit) => {
      assert.equal(String(url), "https://decisions.example.test/gateway/v1/systemone");
      assert.equal(init.method, "POST");
      assert.equal(init.redirect, "error");
      assert.equal(
        new Headers(init.headers).get("authorization"),
        "Bearer custom-decision-upstream-key"
      );
      assert.deepEqual(JSON.parse(String(init.body)), { model: "team/Decision-1.0", ...decision });
      return Response.json(answer);
    }
  );

  const body = {
    model: "local-decision/team/Decision-1.0",
    baseUrl: "https://request.example.test",
    ...decision,
  };
  const unauthorized = await systemOne.POST(request("/v1/systemone", body, denied.key));
  assert.equal(unauthorized.status, 403, await unauthorized.clone().text());
  assert.equal(fetchMock.mock.callCount(), 0);

  const response = await systemOne.POST(request("/v1/systemone", body, scoped.key));
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(await response.json(), answer);
  assert.equal(fetchMock.mock.callCount(), 1);

  fetchMock.mock.mockImplementationOnce(async () =>
    Response.json({ error: { message: "Rejected custom-decision-upstream-key" } }, { status: 401 })
  );
  const upstreamError = await systemOne.POST(request("/v1/systemone", body, scoped.key));
  assert.equal(upstreamError.status, 401);
  const message = await upstreamError.text();
  assert.match(message, /Rejected/);
  assert.doesNotMatch(message, /custom-decision-upstream-key/);
});

test("a node saved before its prefix became built-in keeps it until that provider is connected", async (t) => {
  await updateSettings({ requireLogin: false });
  const node = { ...nodeConfig, id: "systemone-compatible-before-laya", prefix: "laya" };
  await createProviderNode(node);
  await registerConnection(node.id, "node-saved-before-laya-key");
  await waitForConnectionFollowUps();
  const { key } = await createApiKey("before-laya", "systemone-test");
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: RequestInfo | URL) => {
    urls.push(String(url));
    return Response.json({ model: "english", answers: {}, usage: {} });
  });
  const decide = async () => {
    const body = { model: "laya/english", ...decision };
    const response = await systemOne.POST(request("/v1/systemone", body, key));
    assert.equal(response.status, 200, await response.clone().text());
  };

  await decide();
  await createProviderConnection({
    provider: "laya",
    authType: "apikey",
    name: "Laya",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "http://localhost:8000" },
  });
  await decide();

  assert.deepEqual(urls, [
    "https://decisions.example.test/gateway/v1/systemone",
    "http://localhost:8000/v1/systemone",
  ]);
});

test("System One node writes validate admin access, the alias and the stored URL", async () => {
  await updateSettings({ requireLogin: true, setupComplete: true });
  const admin = createAccessToken({ name: "Node admin", scope: "admin" }).secret;
  const writer = createAccessToken({ name: "Node writer", scope: "write" }).secret;
  const configured = { ...nodeConfig, prefix: "managed-decision" };
  const create = (data: typeof configured, token: string) =>
    providerNodes.POST(request("/api/provider-nodes", data, token));

  assert.equal((await create(configured, writer)).status, 403);
  assert.equal((await create({ ...configured, prefix: "jev" }, admin)).status, 400);
  assert.equal((await create({ ...configured, prefix: "TYPESAFE" }, admin)).status, 400);
  // "dashscope" is no provider id, so only the System One built-in list keeps a node off it.
  assert.equal((await create({ ...configured, prefix: "dashscope" }, admin)).status, 400);
  assert.equal(
    (await create({ ...configured, baseUrl: "ftp://runtime.example.test" }, admin)).status,
    400
  );
  assert.equal(
    (await create({ ...configured, baseUrl: "https://user:password@runtime.example.test" }, admin))
      .status,
    400
  );
  assert.equal(
    (await create({ ...configured, baseUrl: "http://metadata.google.internal" }, admin)).status,
    400
  );

  const node = await registerNode(configured, admin);
  assert.equal((await create({ ...configured, prefix: "Managed-Decision" }, admin)).status, 409);
  const edit = (baseUrl: string, token: string) =>
    providerNode.PUT(
      request(`/api/provider-nodes/${node.id}`, { ...configured, baseUrl }, token, "PUT"),
      { params: Promise.resolve({ id: node.id }) }
    );
  assert.equal((await edit("https://runtime.example.test", writer)).status, 403);
  assert.equal((await edit("http://metadata.google.internal", admin)).status, 400);
  assert.equal((await edit("https://runtime.example.test/v1/systemone", admin)).status, 200);
});
