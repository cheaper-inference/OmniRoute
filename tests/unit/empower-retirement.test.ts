import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// The API address of Empower does not answer anymore, so the provider is retired. The id stays
// reserved: a stale pin fails with 410 and never reaches another provider.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-empower-retirement-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { getProviderById } = await import("../../src/shared/constants/providers.ts");
const { isReservedProviderPrefix } =
  await import("../../src/shared/constants/reservedProviderPrefixes.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");

const ID = "empower";
const originalFetch = globalThis.fetch;
let sent: string[] = [];

// Empower never had a default address: each connection carries its own.
const connect = (provider: string, baseUrl?: string) =>
  providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: `${provider}-fixture`,
    isActive: true,
    testStatus: "active",
    ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}),
  });

async function postChat(model: string) {
  const response = await chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: "hello" }] }),
    })
  );
  const body = (await response.json()) as { error?: { code?: string } };
  return { status: response.status, code: body.error?.code };
}

test.before(async () => {
  await connect(ID, "https://gateway.example.com/v1");
  await connect("openai");
});

test.beforeEach(() => {
  sent = [];
  globalThis.fetch = async (input: string | URL | Request) => {
    sent.push(new URL(String(input instanceof Request ? input.url : input)).host);
    return Response.json({ choices: [{ message: { role: "assistant", content: "hi" } }] });
  };
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the catalog has no Empower entry, and its id stays reserved", () => {
  assert.equal(getRegistryEntry(ID), null);
  assert.equal(getProviderById(ID), undefined);
  assert.equal(isReservedProviderPrefix(ID), true);
});

test("a saved connection is off and a request answers 410 without sending anything", async () => {
  const [stored] = await providersDb.getProviderConnections({ provider: ID });
  assert.equal(stored?.isActive, false);
  for (const model of [`${ID}/some-model`, "EmPower/some-model"]) {
    assert.deepEqual(await postChat(model), { status: 410, code: "PROVIDER_RETIRED" });
  }
  assert.deepEqual(sent, []);
});

test("a custom provider that used the prefix works again with another prefix", async () => {
  const node = await providersDb.createProviderNode({
    id: "openai-compatible-chat-own-server",
    type: "openai-compatible",
    name: "Own server",
    prefix: ID,
    apiType: "chat",
    baseUrl: "https://own.example.org/v1",
  });
  await connect(node.id, "https://own.example.org/v1");
  assert.equal((await postChat(`${ID}/some-model`)).status, 410);
  assert.deepEqual(sent, []);

  await providersDb.updateProviderNode(node.id, { prefix: "own" });
  assert.equal((await postChat("own/some-model")).status, 200);
  assert.deepEqual(sent, ["own.example.org"]);
});

test("a combo skips the retired target and uses the next one", async () => {
  await combosDb.createCombo({
    name: "retired-then-openai",
    strategy: "priority",
    models: [
      { provider: ID, model: "some-model" },
      { provider: "openai", model: "gpt-4o" },
    ],
  });
  assert.equal((await postChat("retired-then-openai")).status, 200);
  assert.deepEqual(sent, ["api.openai.com"]);
});
