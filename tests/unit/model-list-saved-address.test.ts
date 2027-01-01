import assert from "node:assert/strict";
import test from "node:test";

process.env.API_KEY_SECRET ||= "model-list-saved-address";

const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");

const KEY = "test-key-of-this-connection";
const OWN = "https://gateway.example.com/v1";

test.after(() => resetDbInstance());

/** Imports the models of a new connection. Returns the answer and the hosts that got its key. */
async function importModels(
  t: test.TestContext,
  provider: string,
  baseUrl?: string,
  answer: (url: URL) => Response = () => Response.json({ data: [{ id: "model-of-the-server" }] })
) {
  const hosts = new Set<string>();
  const tenants = new Set<string | null>();
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    const headers = new Headers(init?.headers ?? (input as Request).headers);
    if (`${url} ${JSON.stringify([...headers])}`.includes(KEY)) hosts.add(url.host);
    tenants.add(headers.get("x-tenant"));
    return answer(url);
  });
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-${baseUrl ?? "default"}-${Math.random()}`,
    apiKey: KEY,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      ...(baseUrl ? { baseUrl } : {}),
      customHeaders: { "x-tenant": "team-a" },
    },
  });
  const id = String(connection.id);
  const response = await GET(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: Promise.resolve({ id }) }
  );
  const body = (await response.json()) as { source?: string; models?: Array<{ id: string }> };
  return {
    hosts: [...hosts],
    tenants: [...tenants],
    status: response.status,
    source: body.source,
    ids: (body.models ?? []).map((model) => model.id),
  };
}

// One provider for each way the route finds a model list.
const PROVIDERS = {
  groq: "a list URL of its own in the route",
  cerebras: "the list URL of the registry",
  cohere: "a list in another format",
  "ollama-cloud": "a list in the Ollama format",
  dothoosh: "two lists that are merged",
  minimax: "a list and a curated catalog",
  "muse-code": "two lists of the vendor",
  reka: "only the local catalog, by choice",
  nanogpt: "the address of the registry entry",
  openai: "the address of the connection",
  upstage: "no list, only the local catalog",
};

for (const [provider, how] of Object.entries(PROVIDERS)) {
  test(`${provider} (${how}): the models come from the server of the connection`, async (t) => {
    const result = await importModels(t, provider, OWN);

    assert.deepEqual(result.hosts, ["gateway.example.com"]);
    assert.equal(result.source, "api");
    assert.ok(result.ids.includes("model-of-the-server"), result.ids.join(", "));
  });
}

test("the custom headers of the connection go with the request", async (t) => {
  const result = await importModels(t, "groq", OWN);

  assert.deepEqual(result.tenants, ["team-a"]);
});

for (const path of ["/chat/completions", "/chat", "/responses"]) {
  test(`the address may end in ${path}`, async (t) => {
    const result = await importModels(t, "openrouter", OWN + path, (url) =>
      url.pathname === "/v1/models"
        ? Response.json({ data: [{ id: "model-of-the-server" }] })
        : new Response(null, { status: 404 })
    );

    assert.deepEqual(result.hosts, ["gateway.example.com"]);
    assert.equal(result.source, "api");
    assert.ok(result.ids.includes("model-of-the-server"));
  });
}

for (const host of ["chat", "responses"]) {
  test("a server named " + host + " keeps its name", async (t) => {
    const result = await importModels(t, "openrouter", "http://" + host);

    assert.deepEqual(result.hosts, [host]);
    assert.equal(result.source, "api");
  });
}

test("a server without a model list leaves the local catalog, and the provider is not asked", async (t) => {
  const result = await importModels(t, "mistral", OWN, () => new Response(null, { status: 404 }));

  assert.deepEqual(result.hosts, ["gateway.example.com"]);
  assert.equal(result.source, "local_catalog");
  assert.ok(result.ids.length > 0);
});

test("a provider whose chat has a fixed address does not ask the saved one", async (t) => {
  const result = await importModels(t, "oneminai", OWN);

  assert.deepEqual(result.hosts, []);
  assert.equal(result.source, "local_catalog");
});

test("a connection without an address of its own still asks the provider", async (t) => {
  const result = await importModels(t, "groq");

  assert.deepEqual(result.hosts, ["api.groq.com"]);
});

test("an address on one of the provider's own sites still asks the provider", async (t) => {
  const result = await importModels(t, "groq", String(getRegistryEntry("groq")?.baseUrl));

  assert.deepEqual(result.hosts, ["api.groq.com"]);
});
