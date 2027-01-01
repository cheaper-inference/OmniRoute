/**
 * Modal has no shared endpoint: a connection must carry the address of the account's own app.
 * A request through a connection without it is refused before anything is sent.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-modal-base-url-"));

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { MODAL_BASE_URL_REQUIRED } = await import("../../open-sse/config/modalBaseUrl.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");

const APP = "https://team--llm.modal.run/v1";
const originalFetch = globalThis.fetch;
let sent: string[] = [];

const connect = (provider: string, baseUrl?: string) =>
  providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: `${provider}-fixture`,
    isActive: true,
    testStatus: "active",
    ...(baseUrl === undefined ? {} : { providerSpecificData: { baseUrl } }),
  }) as Promise<{ id: string }>;

const postChat = (model: string) =>
  chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: "hello" }] }),
    })
  );

const listModels = (id: string) =>
  modelsRoute.GET(new Request(`http://localhost/api/providers/${id}/models?refresh=true`), {
    params: Promise.resolve({ id }),
  });

const modalConnection = async () =>
  (await providersDb.getProviderConnections({ provider: "modal" }))[0] as Record<string, unknown>;

test.beforeEach(() => {
  sent = [];
  globalThis.fetch = async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    sent.push(url);
    if (url.endsWith("/models")) return Response.json({ data: [{ id: "my-model" }] });
    return Response.json({
      choices: [{ message: { role: "assistant", content: new URL(url).host } }],
    });
  };
});

test.afterEach(async () => {
  for (const provider of ["modal", "openai"]) {
    for (const row of await providersDb.getProviderConnections({ provider })) {
      await providersDb.deleteProviderConnection(row.id as string);
    }
  }
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(process.env.DATA_DIR as string, { recursive: true, force: true });
});

test("Modal has no default address", () => {
  const entry = getRegistryEntry("modal");
  assert.equal(entry?.baseUrl, undefined);
  assert.equal(entry?.baseUrls, undefined);
});

for (const baseUrl of [undefined, "", "   "]) {
  test(`a connection with Base URL ${JSON.stringify(baseUrl)} is refused and nothing is sent`, async () => {
    await connect("modal", baseUrl);
    for (const model of ["modal/my-model", "mdl/my-model"]) {
      const response = await postChat(model);
      const body = (await response.json()) as { error: { message: string } };
      assert.equal(response.status, 400);
      assert.ok(body.error.message.includes(MODAL_BASE_URL_REQUIRED), body.error.message);
    }
    assert.deepEqual(sent, []);
    const row = await modalConnection();
    assert.equal(row.testStatus, "active");
    assert.equal(row.rateLimitedUntil ?? null, null);
  });
}

test("the connection test and the request give the same reason", async () => {
  const result = await validateProviderApiKey({
    provider: "modal",
    apiKey: "modal-fixture",
    providerSpecificData: {},
  });
  assert.equal(result.error, MODAL_BASE_URL_REQUIRED);
});

test("a combo moves on from a Modal connection without a Base URL", async () => {
  await connect("modal");
  await connect("openai");
  await combosDb.createCombo({
    name: "modal-then-openai",
    strategy: "priority",
    models: [
      { provider: "modal", model: "my-model" },
      { provider: "openai", model: "gpt-4o" },
    ],
  });
  const response = await postChat("modal-then-openai");
  assert.equal(response.status, 200);
  assert.deepEqual(
    sent.map((url) => new URL(url).host),
    ["api.openai.com"]
  );
});

test("the model list of a connection without a Base URL sends nothing", async () => {
  const { id } = await connect("modal");
  const response = await listModels(id);
  assert.equal(response.status, 200);
  assert.deepEqual(sent, []);
});

test("a connection with its own Base URL works as before", async () => {
  const { id } = await connect("modal", APP);
  const response = await postChat("modal/my-model");
  assert.equal(response.status, 200);
  assert.equal((await listModels(id)).status, 200);
  assert.deepEqual(sent, [`${APP}/chat/completions`, `${APP}/models`]);
});
