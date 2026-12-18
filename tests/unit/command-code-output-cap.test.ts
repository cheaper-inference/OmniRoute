import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

import { getSettledModelCatalogResponse } from "../_setup/modelCatalogFixture.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-command-code-output-cap-"));
process.env.DATA_DIR = dataDir;

const { CommandCodeExecutor } = await import("../../open-sse/executors/commandCode.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");

const KIMI = "moonshotai/Kimi-K3.1-Pro";
const UNSPECIFIED = "vendor/discovered-without-output-limit";
const OVERSIZED_SYNCED = "vendor/discovered-with-oversized-output-limit";
const SHORTER = "gpt-5.4";
const SHORTER_SYNCED = "vendor/discovered-with-shorter-output-limit";

test.before(async () => {
  await updateSettings({ hideAutoCombos: true, blockedProviders: ["aihorde"] });
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function readCatalog() {
  const response = await getSettledModelCatalogResponse(
    catalog,
    new Request("http://localhost/api/v1/models?prefix=dual")
  );
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as {
    data: Array<{ id: string; max_output_tokens?: number }>;
  };
  return new Map(data.map((model) => [model.id, model.max_output_tokens]));
}

async function getChatDispatchLimit(t: TestContext, model: string) {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url, _init) => Response.json({}));
  const { response, url } = await new CommandCodeExecutor().execute({
    model,
    stream: false,
    credentials: { apiKey: "cc_test_key" },
    body: { messages: [{ role: "user", content: "Hi" }], max_tokens: 384_000 },
  });
  assert.equal(response.status, 200);
  assert.equal(new URL(url).pathname, "/provider/v1/chat/completions");
  assert.equal(fetchMock.mock.callCount(), 1);
  const postedBody = fetchMock.mock.calls[0].arguments[1]?.body;
  assert.equal(typeof postedBody, "string");
  const { max_tokens } = JSON.parse(String(postedBody)) as { max_tokens: number };
  assert.equal(max_tokens, 200_000);
  return max_tokens;
}

test("Command Code advertises the Chat Completions limit with static and synced metadata", async (t) => {
  const connection = await createProviderConnection({
    provider: "command-code",
    authType: "apikey",
    apiKey: "cc_test_key",
    isActive: true,
    testStatus: "active",
  });

  await t.test("static capability matches the dispatched ceiling", async (t) => {
    const limits = await readCatalog();
    const dispatchLimit = await getChatDispatchLimit(t, KIMI);
    assert.equal(limits.get(`cmd/${KIMI}`), dispatchLimit);
    assert.equal(limits.get(`command-code/${KIMI}`), dispatchLimit);
    assert.equal(limits.get(`cmd/${SHORTER}`), 128_000);
  });

  await replaceSyncedAvailableModelsForConnection("command-code", connection.id as string, [
    { id: KIMI, name: "Kimi K3.1 Pro", source: "imported", outputTokenLimit: 384_000 },
    {
      id: OVERSIZED_SYNCED,
      name: OVERSIZED_SYNCED,
      source: "imported",
      outputTokenLimit: 384_000,
    },
    { id: UNSPECIFIED, name: UNSPECIFIED, source: "imported" },
    { id: SHORTER_SYNCED, name: SHORTER_SYNCED, source: "imported", outputTokenLimit: 64_000 },
  ]);

  await t.test("synced metadata above the ceiling is capped in both prefixes", async (t) => {
    const limits = await readCatalog();
    const dispatchLimit = await getChatDispatchLimit(t, KIMI);
    assert.equal(limits.get(`cmd/${OVERSIZED_SYNCED}`), dispatchLimit);
    assert.equal(limits.get(`command-code/${OVERSIZED_SYNCED}`), dispatchLimit);
    assert.equal(limits.get(`cmd/${KIMI}`), dispatchLimit);
    assert.equal(limits.get(`command-code/${KIMI}`), dispatchLimit);
  });

  await t.test("discovered models get a fallback and keep narrower limits", async () => {
    const limits = await readCatalog();
    assert.equal(limits.get(`cmd/${UNSPECIFIED}`), 200_000);
    assert.equal(limits.get(`command-code/${UNSPECIFIED}`), 200_000);
    assert.equal(limits.get(`cmd/${SHORTER_SYNCED}`), 64_000);
    assert.equal(limits.get(`cmd/${SHORTER}`), 128_000);
  });
});
