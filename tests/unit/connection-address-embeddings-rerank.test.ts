import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// The chat of a connection with its own base URL goes to that server. Embeddings and rerank of the
// same connection go there too.

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "connection-address-"));
process.env.DATA_DIR = DATA_DIR;
process.env.API_KEY_SECRET ||= "unit-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const embeddingsRoute = await import("../../src/app/api/v1/embeddings/route.ts");
const providerEmbeddingsRoute =
  await import("../../src/app/api/v1/providers/[provider]/embeddings/route.ts");
const rerankRoute = await import("../../src/app/api/v1/rerank/route.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");
const { ownServerEndpoint } = await import("../../src/lib/providers/validation/savedAddress.ts");

const REPLY = {
  object: "list",
  data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
  results: [{ index: 0, relevance_score: 0.9 }],
  usage: { prompt_tokens: 1, total_tokens: 1 },
};

/** A local server that writes down each request it receives and answers with `status`. */
async function startServer() {
  const requests: { path: string; account: string; body: Record<string, unknown> }[] = [];
  const state = { status: 200 };
  const server = http.createServer(async (request, response) => {
    let text = "";
    for await (const chunk of request) text += chunk;
    requests.push({
      path: request.url ?? "",
      account: String(request.headers.authorization).replace("Bearer ", ""),
      body: JSON.parse(text),
    });
    response.writeHead(state.status, { "content-type": "application/json" });
    response.end(
      JSON.stringify(state.status === 200 ? REPLY : { error: { message: "Refused by the test" } })
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return { requests, state, server, origin };
}

const own = await startServer();
const provider = await startServer();

// The provider's public addresses are answered by the second local server.
const PROVIDER_HOSTS = new Set([
  "api.mistral.ai",
  "api.together.xyz",
  "api.cohere.com",
  "api.deepinfra.com",
  "integrate.api.nvidia.com",
]);
const realFetch = globalThis.fetch;
globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  return PROVIDER_HOSTS.has(url.hostname)
    ? realFetch(`${provider.origin}${url.pathname}`, init)
    : realFetch(input, init);
}) as typeof fetch;

test.beforeEach(async () => {
  for (const { requests, state } of [own, provider]) {
    requests.length = 0;
    state.status = 200;
  }
  // Accounts that answered 404 for a model are skipped for two minutes.
  (
    globalThis as { __omnirouteEmbeddingNotFound?: Map<string, unknown> }
  ).__omnirouteEmbeddingNotFound?.clear();
  for (const connection of await providersDb.getProviderConnections({})) {
    await providersDb.deleteProviderConnection(String(connection.id));
  }
});

test.after(() => {
  globalThis.fetch = realFetch;
  for (const { server } of [own, provider]) {
    server.close();
    server.closeAllConnections();
  }
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
});

const post = (body: unknown, key?: string) =>
  new Request("http://localhost/api/v1/test", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(key ? { authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify(body),
  });

type Call = {
  name: string;
  provider: string;
  path: string;
  send: (key?: string) => Promise<Response>;
};

const CALLS: Call[] = [
  {
    name: "/v1/embeddings",
    provider: "mistral",
    path: "/v1/embeddings",
    send: (key) => embeddingsRoute.POST(post({ model: "mistral/mistral-embed", input: "hi" }, key)),
  },
  {
    name: "/v1/providers/{provider}/embeddings",
    provider: "mistral",
    path: "/v1/embeddings",
    send: (key) =>
      providerEmbeddingsRoute.POST(post({ model: "mistral-embed", input: "hi" }, key), {
        params: Promise.resolve({ provider: "mistral" }),
      }),
  },
  {
    name: "/v1/rerank",
    provider: "together",
    path: "/v1/rerank",
    send: (key) =>
      rerankRoute.POST(
        post({ model: "together/Salesforce/Llama-Rank-v1", query: "q", documents: ["a", "b"] }, key)
      ),
  },
];

const FIRST_ACCOUNT = "account-1";
const SECOND_ACCOUNT = "account-2";

const connect = async (
  providerId: string,
  apiKey: string,
  options: { baseUrl?: string; priority?: number; isActive?: boolean } = {}
) => {
  const { baseUrl, ...rest } = options;
  const connection = await providersDb.createProviderConnection({
    provider: providerId,
    authType: "apikey",
    name: apiKey,
    apiKey,
    providerSpecificData: baseUrl ? { baseUrl } : {},
    ...rest,
  });
  return String(connection.id);
};

/** The own server first, then an account of the provider. */
async function connectBoth(providerId: string) {
  const ownId = await connect(providerId, FIRST_ACCOUNT, {
    baseUrl: `${own.origin}/v1`,
    priority: 1,
  });
  const providerAccountId = await connect(providerId, SECOND_ACCOUNT, { priority: 2 });
  return { ownId, providerAccountId };
}

/** Every request that left, as "server path account". */
const sent = () => [
  ...own.requests.map(({ path: url, account }) => `own ${url} ${account}`),
  ...provider.requests.map(({ path: url, account }) => `provider ${url} ${account}`),
];

/** The account state is written after the answer. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 200));

async function chatConnectionId(providerId: string) {
  const chat = await getProviderCredentials(providerId, null, null, "chat-model");
  return (chat as { connectionId?: string } | null)?.connectionId;
}

const GATEWAY = "https://gateway.example.com";
for (const [saved, expected] of [
  [GATEWAY, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/v1`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/v1/`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/api/v3`, `${GATEWAY}/api/v3/embeddings`],
  [`${GATEWAY}/v1/chat/completions`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/v1/chat/completions/`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/llm/chat/completions`, `${GATEWAY}/llm/embeddings`],
  [`${GATEWAY}/v1/responses`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/v1/messages`, `${GATEWAY}/v1/embeddings`],
  [`${GATEWAY}/v1/embeddings`, `${GATEWAY}/v1/embeddings`],
  ["https://api.mistral.ai/v1", null],
  ["  ", null],
] as const) {
  test(`the embeddings address of a saved "${saved}"`, () => {
    assert.equal(ownServerEndpoint("mistral", { baseUrl: saved }, "embeddings"), expected);
  });
}

for (const { name, provider: id, path: endpoint, send } of CALLS) {
  test(`${name}: goes to the connection's own server`, async () => {
    await connect(id, FIRST_ACCOUNT, { baseUrl: `${own.origin}/v1` });
    const response = await send();
    assert.equal(response.status, 200);
    assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);
  });

  test(`${name}: goes to the provider without a base URL`, async () => {
    await connect(id, SECOND_ACCOUNT);
    await send();
    assert.deepEqual(sent(), [`provider ${endpoint} ${SECOND_ACCOUNT}`]);
  });

  for (const status of [401, 403, 429, 500, 503]) {
    test(`${name}: ${status} from the own server stays there and keeps chat`, async () => {
      const { ownId } = await connectBoth(id);
      own.state.status = status;
      const response = await send();
      await settle();
      assert.equal(response.status, status);
      assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);
      assert.equal(await chatConnectionId(id), ownId);
    });
  }

  for (const status of [404, 405, 501]) {
    test(`${name}: ${status} from the own server uses another account of the provider`, async () => {
      const { ownId } = await connectBoth(id);
      own.state.status = status;
      const response = await send();
      await settle();
      assert.equal(response.status, 200);
      assert.deepEqual(sent(), [
        `own ${endpoint} ${FIRST_ACCOUNT}`,
        `provider ${endpoint} ${SECOND_ACCOUNT}`,
      ]);
      assert.equal(await chatConnectionId(id), ownId);
    });
  }

  test(`${name}: with no other account, the answer says where the request went`, async () => {
    const ownId = await connect(id, FIRST_ACCOUNT, { baseUrl: `${own.origin}/v1` });
    // Neither an inactive account nor another own server can take the request.
    await connect(id, "account-off", { isActive: false });
    await connect(id, "account-3", { baseUrl: `${own.origin}/v1`, priority: 9 });
    own.state.status = 404;
    const response = await send();
    await settle();
    assert.equal(response.status, 404);
    const { error } = await response.json();
    assert.match(error.message, /Refused by the test.*own base URL.*without a base URL/);
    assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);
    assert.equal(await chatConnectionId(id), ownId);
  });

  test(`${name}: an API key limited to the own server does not reach the other account`, async () => {
    const { ownId, providerAccountId } = await connectBoth(id);
    own.state.status = 404;
    const limited = await apiKeysDb.createApiKey(`${name} own`, "test-machine", [], {
      allowedConnections: [ownId],
    });
    assert.equal((await send(limited.key)).status, 404);
    assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);

    const both = await apiKeysDb.createApiKey(`${name} both`, "test-machine", [], {
      allowedConnections: [ownId, providerAccountId],
    });
    assert.equal((await send(both.key)).status, 200);
    assert.equal(provider.requests.length, 1);
  });

  test(`${name}: an account that is cooling down does not take the request`, async () => {
    const { providerAccountId } = await connectBoth(id);
    await providersDb.updateProviderConnection(providerAccountId, {
      rateLimitedUntil: new Date(Date.now() + 600_000).toISOString(),
    });
    own.state.status = 404;
    assert.notEqual((await send()).status, 200);
    assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);
  });

  test(`${name}: a model test keeps the account it asked about`, async () => {
    const { ownId } = await connectBoth(id);
    own.state.status = 404;
    const response = await runAsProbe(() => send(), { selectedConnectionId: ownId });
    assert.equal(response.status, 404);
    assert.deepEqual(sent(), [`own ${endpoint} ${FIRST_ACCOUNT}`]);
  });
}

for (const { name, provider: id, send } of CALLS.filter(({ name }) => !name.includes("{"))) {
  test(`${name}: a request that moved to another account is counted once`, async () => {
    await connectBoth(id);
    own.state.status = 404;
    const { key } = await apiKeysDb.createApiKey(`${name} usage`, "test-machine");
    const before = (await getUsageHistory({})).length;
    await send(key);
    await settle();
    assert.equal((await getUsageHistory({})).length - before, 1);
  });
}

const COMBO_CALLS = [
  {
    provider: "mistral",
    model: "mistral/mistral-embed",
    send: (combo: string) => embeddingsRoute.POST(post({ model: combo, input: "hi" })),
  },
  {
    provider: "together",
    model: "together/Salesforce/Llama-Rank-v1",
    send: (combo: string) =>
      rerankRoute.POST(post({ model: combo, query: "q", documents: ["a", "b"] })),
  },
];
for (const { provider: id, model, send } of COMBO_CALLS) {
  test(`a combo step that names its account keeps it: ${model}`, async () => {
    const { ownId } = await connectBoth(id);
    own.state.status = 404;
    await combosDb.createCombo({
      name: `pinned-${id}`,
      strategy: "priority",
      models: [{ id: "s1", model, connectionId: ownId, weight: 50 }],
    });
    assert.notEqual((await send(`pinned-${id}`)).status, 200);
    assert.ok(own.requests.length > 0);
    assert.deepEqual(provider.requests, []);
  });
}

for (const status of [401, 404, 500]) {
  test(`a combo moves to its next model when the own server answers ${status}`, async () => {
    await connect("together", FIRST_ACCOUNT, { baseUrl: `${own.origin}/v1` });
    await connect("cohere", SECOND_ACCOUNT);
    own.state.status = status;
    await combosDb.createCombo({
      name: `two-models-${status}`,
      strategy: "priority",
      models: ["together/Salesforce/Llama-Rank-v1", "cohere/rerank-v3.5"],
    });
    const response = await rerankRoute.POST(
      post({ model: `two-models-${status}`, query: "q", documents: ["a", "b"] })
    );
    assert.equal(response.status, 200);
    assert.deepEqual(
      sent().filter((line) => line.startsWith("provider")),
      [`provider /v2/rerank ${SECOND_ACCOUNT}`]
    );
  });
}

for (const model of ["deepinfra/Qwen/Qwen3-Reranker-8B", "nvidia/nvidia/rerank-qa-mistral-4b"]) {
  test(`an own server gets the common rerank format for ${model}`, async () => {
    await connect(model.split("/")[0], FIRST_ACCOUNT, { baseUrl: `${own.origin}/v1` });
    const response = await rerankRoute.POST(
      post({ model, query: "q", documents: ["a", "b"], top_n: 1 })
    );
    assert.equal(response.status, 200);
    assert.deepEqual(sent(), [`own /v1/rerank ${FIRST_ACCOUNT}`]);
    assert.equal(own.requests[0].body.model, model.slice(model.indexOf("/") + 1));
    assert.equal(own.requests[0].body.query, "q");
    assert.deepEqual(own.requests[0].body.documents, ["a", "b"]);
  });
}

test("rerank refuses a base URL on the cloud metadata address, as chat does", async () => {
  await connect("together", FIRST_ACCOUNT, { baseUrl: "http://169.254.169.254/v1" });
  const response = await CALLS[2].send();
  assert.equal(response.status, 500);
  assert.deepEqual(sent(), []);
});
