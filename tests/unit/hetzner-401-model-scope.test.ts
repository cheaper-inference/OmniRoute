// Hetzner answers 401 both to a bad token and to a model the token cannot use. Its error page
// gives the two texts below (https://docs.hetzner.com/ai/inference-api/troubleshooting/error-codes/).
// Only the first one is about the key.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hetzner-401-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "x".repeat(32);

const db = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { clearAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");

const BAD_TOKEN = "unauthorized";
const BAD_MODEL = "inference error: Unauthorized - unauthorized";
const GOOD_MODEL = "zai-org/GLM-5.3-Flash";

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
});
test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function chat(model: string, stream = false): Promise<Response> {
  return POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: "Hello" }], stream }),
    })
  );
}

/** Refuses every model except GOOD_MODEL, the way the documentation describes. */
function answerWith(refusal: string): string[] {
  const called: string[] = [];
  globalThis.fetch = async (_url, init) => {
    const { model } = JSON.parse(String(init?.body)) as { model: string };
    called.push(model);
    if (model !== GOOD_MODEL) return new Response(refusal, { status: 401 });
    return Response.json({
      id: "chatcmpl-hetzner-fixture",
      choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    });
  };
  return called;
}

let connections = 0;

async function withConnection(provider: string, run: (id: string) => Promise<void>) {
  // Connections of one provider with the same key are merged, so every test gets its own.
  connections += 1;
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `test-key-${connections}`,
    name: `${provider}-fixture-${connections}`,
    isActive: true,
    testStatus: "active",
  });
  const id = String(connection.id);
  try {
    await run(id);
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
}

async function readState(id: string) {
  const row = await getProviderConnectionById(id);
  const health = row?.providerSpecificData?.apiKeyHealth as
    Record<string, { failures?: number }> | undefined;
  return {
    testStatus: row?.testStatus,
    cooling: Boolean(row?.rateLimitedUntil),
    keyFailures: health?.primary?.failures ?? 0,
  };
}

for (const stream of [false, true]) {
  test(`a refused model does not take the Hetzner connection down (stream=${stream})`, async () => {
    await withConnection("hetzner", async (id) => {
      const called = answerWith(BAD_MODEL);
      // Two refusals in a row are what marks a key as invalid.
      for (const model of ["Qwen3.8-27B", "gpt-4o"]) {
        assert.equal((await chat(`hetzner/${model}`, stream)).status, 401);
        assert.equal(isModelLocked("hetzner", id, model), true, `${model} is locked`);
      }
      assert.deepEqual(await readState(id), {
        testStatus: "active",
        cooling: false,
        keyFailures: 0,
      });

      assert.equal((await chat(`hetzner/${GOOD_MODEL}`)).status, 200);
      assert.deepEqual(called, ["Qwen3.8-27B", "gpt-4o", GOOD_MODEL]);
    });
  });
}

for (const [name, provider, refusal] of [
  ["a wrong Hetzner token", "hetzner", BAD_TOKEN],
  ["a Hetzner 401 with a text we do not know", "hetzner", "inference error: something else"],
  ["the same text from another provider", "openai", BAD_MODEL],
]) {
  test(`${name} still marks the connection as expired`, async () => {
    await withConnection(provider, async (id) => {
      answerWith(refusal);
      assert.equal((await chat(`${provider}/gpt-4o`)).status, 401);
      assert.deepEqual(await readState(id), {
        testStatus: "expired",
        cooling: false,
        keyFailures: 1,
      });
      assert.equal(isModelLocked(provider, id, "gpt-4o"), false);
    });
  });
}
