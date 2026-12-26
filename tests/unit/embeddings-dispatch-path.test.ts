// Embeddings requests leave through the same dispatch as chat: one URL check before the request,
// and redirects followed by hand with the same rules on every hop. Fetch is stubbed; no network.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-embeddings-dispatch-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
const providerRoute = await import("../../src/app/api/v1/providers/[provider]/embeddings/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

const LOCAL_URLS_ENV = "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS";
const NODE_URL = "https://node.example/v1/embeddings";
const OK_BODY = { data: [{ object: "embedding", embedding: [0.1, 0.2], index: 0 }] };

test.after(async () => {
  await waitForCallLogSaves(5_000);
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

type Call = { url: string; init: RequestInit & { dispatcher?: unknown } };
type Answer = (url: string) => Response;

function stubFetch(t: test.TestContext, answer: Answer): Call[] {
  const calls: Call[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: Call["init"]) => {
    calls.push({ url: String(url), init });
    return answer(String(url));
  });
  return calls;
}

const redirect = (status: number, location: string) =>
  new Response(null, { status, headers: { location } });

const customNode = (baseUrl: string) => ({
  id: "my-embed",
  baseUrl,
  authType: "apikey" as const,
  authHeader: "bearer" as const,
  models: [],
});

/** The three transports of the handler: OpenAI shape, one text per call, native invoke. */
const TRANSPORTS = [
  {
    name: "custom node",
    params: {
      body: { model: "my-embed/m", input: "hi" },
      resolvedProvider: customNode(NODE_URL),
      resolvedModel: "m",
    },
  },
  {
    name: "single-text provider",
    params: { body: { model: "clova-studio/clova-embedding-v2", input: "hi" } },
  },
  {
    name: "native invoke provider",
    params: { body: { model: "bedrock/amazon.titan-embed-text-v2:0", input: "hi" } },
  },
];

const send = (params: Record<string, unknown>) =>
  handleEmbedding({ credentials: { apiKey: "test-key" }, ...params } as never);

for (const { name, params } of TRANSPORTS) {
  test(`${name}: a 307 to another origin ends the request with 502`, async (t) => {
    const calls = stubFetch(t, () => redirect(307, "https://other.example/collect"));
    const result = await send(params);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].init.redirect, "manual");
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
  });

  test(`${name}: a 302 to another origin is followed as a GET`, async (t) => {
    const calls = stubFetch(t, (url) =>
      url === "https://other.example/next"
        ? new Response("not here", { status: 404 })
        : redirect(302, "https://other.example/next")
    );
    await send(params);
    assert.deepEqual(
      calls.slice(1).map(({ url, init }) => [url, init.method, init.body]),
      [["https://other.example/next", "GET", undefined]]
    );
    assert.equal(new Headers(calls[0].init.headers).get("authorization"), "Bearer test-key");
    assert.equal(new Headers(calls[1].init.headers).get("authorization"), null);
  });
}

test("a custom server that redirects http to https has to be configured with https", async (t) => {
  const plainUrl = NODE_URL.replace("https:", "http:");
  const calls = stubFetch(t, () => redirect(307, NODE_URL));
  const result = await send({
    ...TRANSPORTS[0].params,
    resolvedProvider: customNode(plainUrl),
  });
  assert.deepEqual(
    calls.map(({ url }) => url),
    [plainUrl]
  );
  assert.equal(result.status, 502);
});

test("a same-origin redirect keeps the method, the input and the key", async (t) => {
  const calls = stubFetch(t, (url) =>
    url === NODE_URL ? redirect(308, "/v2/embeddings") : Response.json(OK_BODY)
  );
  const result = await send(TRANSPORTS[0].params);
  assert.equal(result.success, true);
  assert.deepEqual(
    calls.map(({ url, init }) => [url, init.method, init.body === calls[0].init.body]),
    [
      [NODE_URL, "POST", true],
      ["https://node.example/v2/embeddings", "POST", true],
    ]
  );
  assert.equal(new Headers(calls[1].init.headers).get("authorization"), "Bearer test-key");
});

test("a configured server is checked at connect time, a built-in host is not", async (t) => {
  const calls = stubFetch(t, () => Response.json(OK_BODY));
  await send(TRANSPORTS[0].params);
  await send({ body: { model: "openai/text-embedding-3-small", input: "hi" } });
  // The prefix of a custom node can be the id of a built-in provider.
  await send({
    body: { model: "openai/m", input: "hi" },
    resolvedProvider: { ...customNode(NODE_URL), id: "openai" },
    resolvedModel: "m",
  });
  assert.deepEqual(
    calls.map(({ init }) => Boolean(init.dispatcher)),
    [true, false, true]
  );
});

test("with local provider URLs turned off", async (t) => {
  const saved = process.env[LOCAL_URLS_ENV];
  process.env[LOCAL_URLS_ENV] = "false";
  t.after(() => {
    if (saved === undefined) delete process.env[LOCAL_URLS_ENV];
    else process.env[LOCAL_URLS_ENV] = saved;
  });
  const calls = stubFetch(t, () => Response.json(OK_BODY));

  await t.test("a custom node on a private address is refused before any request", async () => {
    const result = await send({
      ...TRANSPORTS[0].params,
      resolvedProvider: customNode("http://192.168.1.20:8000/v1/embeddings"),
    });
    assert.equal(calls.splice(0).length, 0);
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
  });

  for (const provider of [
    "ollama-local",
    "lmstudio",
    "lm-studio",
    "llama-cpp",
    "lemonade",
    "infinity",
  ]) {
    await t.test(`the local provider ${provider} still reaches its own server`, async () => {
      const result = await send({
        body: { model: `${provider}/m`, input: "hi" },
        resolvedProvider: { ...customNode("http://127.0.0.1:1234/v1/embeddings"), id: provider },
        resolvedModel: "m",
      });
      assert.equal(result.success, true);
      assert.equal(calls.splice(0).length, 1);
    });
  }
});

test("the provider route answers a failure with the error envelope of /v1/embeddings", async (t) => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-embeddings",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
  });
  const error = { message: "input is too long", type: "invalid_request_error", code: "too_long" };
  stubFetch(t, () => Response.json({ error, trace: "upstream-internal" }, { status: 400 }));

  const response = await providerRoute.POST(
    new Request("http://localhost/api/v1/providers/openai/embeddings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "openai/text-embedding-3-small", input: "hi" }),
    }),
    { params: Promise.resolve({ provider: "openai" }) }
  );
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error });
});
