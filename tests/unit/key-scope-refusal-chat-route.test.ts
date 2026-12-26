/**
 * End to end through /v1/chat/completions: a key whose connection limits hide every account of a
 * step gets our 403, and the same step still serves the next key. Model Lockout is on, with 403
 * among its codes, so a refusal read as the provider's would close the step for everyone.
 */
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-key-scope-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "key-scope-route-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getAllModelLockouts, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");

const MODEL = "gpt-4o-mini";
let restrictedKey = "";
let freeKey = "";

test.before(async () => {
  await updateSettings({
    modelLockout: { enabled: true, errorCodes: [403, 429, 502, 503], baseCooldownMs: 120_000 },
  });
  const account = (provider: string, isActive: boolean) =>
    createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-account`,
      apiKey: `sk-test-${provider}`,
      isActive,
      testStatus: "active",
    });
  await account("openai", true);
  // The only account the restricted key may use, on a provider that no step reaches.
  const allowed = await account("deepseek", false);
  const restricted = await createApiKey("Limited to one account", "key-scope-route");
  await updateApiKeyPermissions(restricted.id, { allowedConnections: [String(allowed.id)] });
  restrictedKey = restricted.key;
  freeKey = (await createApiKey("No limits", "key-scope-route")).key;

  const config = { maxRetries: 0, retryDelayMs: 0 };
  await createCombo({
    name: "auto/saved-rotation",
    strategy: "round-robin",
    models: [`openai/${MODEL}`],
    config,
  });
  for (const [name, step] of [
    ["direct-step", `openai/${MODEL}`],
    ["saved-route-step", "auto/saved-rotation"],
  ]) {
    await createCombo({ name, strategy: "priority", models: [step], config });
  }
});

beforeEach(() => clearAllModelLockouts());

test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function chat(model: string, key: string) {
  const response = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: "Reply with OK." }],
        stream: false,
      }),
    })
  );
  return { status: response.status, text: await response.text() };
}

for (const combo of ["direct-step", "saved-route-step"]) {
  test(`${combo}: a key refused by its connection limits leaves the step open`, async (t) => {
    const upstream = t.mock.method(globalThis, "fetch", async () =>
      Response.json({
        id: "chatcmpl-key-scope",
        choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      })
    );
    const refused = await chat(combo, restrictedKey);
    assert.equal(refused.status, 403, refused.text);
    assert.equal(JSON.parse(refused.text).error.code, "blocked_by_key_policy");
    assert.equal(upstream.mock.callCount(), 0, "decided before any upstream call");
    assert.deepEqual(getAllModelLockouts(), []);

    const served = await chat(combo, freeKey);
    assert.equal(served.status, 200, served.text);
  });
}
