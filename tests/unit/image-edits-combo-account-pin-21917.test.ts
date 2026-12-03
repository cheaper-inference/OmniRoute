// #21917: /v1/images/edits must honour a combo target's account pin the same
// way /v1/images/generations does. Before the fix the edit path kept only the
// model string, so credential selection could dispatch to any connection of
// the provider instead of the pinned one.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-image-edits-pin-21917-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "image-edits-pin-21917-secret";
process.env.JWT_SECRET = process.env.JWT_SECRET || "image-edits-pin-21917-jwt";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");

const originalFetch = globalThis.fetch;
const REF_A = `data:image/png;base64,${Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1,
]).toString("base64")}`;

function editRequest(model: string): Request {
  return new Request("http://localhost/api/v1/images/edits", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model, prompt: "add a red hat", images: [REF_A] }),
  });
}

async function resetStorage() {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#21917 edits combo dispatches to the pinned connection, not a higher-priority sibling", async () => {
  const pinned = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "pinned-edit-account",
    apiKey: "sk-or-pinned-21917",
    isActive: true,
    testStatus: "active",
    priority: 50,
  });
  await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "unpinned-edit-account",
    apiKey: "sk-or-unpinned-21917",
    isActive: true,
    testStatus: "active",
    priority: 1,
  });
  await combosDb.createCombo({
    name: "edit-pin-combo-21917",
    strategy: "priority",
    models: [
      {
        kind: "model",
        model: "openrouter/google/gemini-3.1-flash-image-preview",
        connectionId: pinned.id,
      },
    ],
  });

  let seenAuthorization = "";
  globalThis.fetch = async (_url, init) => {
    const headers = new Headers(init?.headers as HeadersInit);
    seenAuthorization = headers.get("authorization") || "";
    return new Response(JSON.stringify({ data: [{ b64_json: "aW1hZ2U=" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };

  const response = await imageEditRoute.POST(editRequest("edit-pin-combo-21917"));
  assert.equal(response.status, 200);
  assert.equal(
    seenAuthorization,
    "Bearer sk-or-pinned-21917",
    "the pinned connection must be the one dispatched"
  );
});
