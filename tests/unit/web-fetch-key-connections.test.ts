// The built-in web_fetch skill keeps to the connections that the calling key may use.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-web-fetch-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "web-fetch-scope-test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { builtinSkills } = await import("../../src/lib/skills/builtins.ts");

const realFetch = globalThis.fetch;
let authorizations: string[] = [];
let allowedOnly = "";
let open = "";

test.before(async () => {
  const connection = (name: string, apiKey: string, isActive: boolean) =>
    providersDb.createProviderConnection({
      provider: "firecrawl",
      authType: "apikey",
      name,
      apiKey,
      isActive,
    });
  const first = (await connection("first", "sk-test-first", false)) as { id: string };
  await connection("second", "sk-test-second", true);

  const limited = await apiKeysDb.createApiKey("one-connection", "machine-test");
  await apiKeysDb.updateApiKeyPermissions(limited.id, { allowedConnections: [first.id] });
  allowedOnly = limited.id;
  open = (await apiKeysDb.createApiKey("all-connections", "machine-test")).id;
});

test.beforeEach(() => {
  authorizations = [];
  globalThis.fetch = async (_url, init) => {
    authorizations.push(new Headers(init?.headers).get("authorization") || "none");
    return Response.json({ success: true, data: { markdown: "page" } });
  };
});

test.after(() => {
  globalThis.fetch = realFetch;
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function webFetch(requestApiKeyId: string, provider?: string) {
  return builtinSkills.web_fetch(
    { url: "https://example.com/", provider },
    { apiKeyId: requestApiKeyId, sessionId: "test", requestApiKeyId }
  );
}

test("a key limited to another connection does not use the remaining one", async () => {
  await assert.rejects(webFetch(allowedOnly));
  await assert.rejects(webFetch(allowedOnly, "firecrawl"));
  await assert.rejects(webFetch(allowedOnly, "jina-reader"));
  assert.deepEqual(authorizations, []);
});

test("a key without a connection limit uses the active connection", async () => {
  await webFetch(open, "firecrawl");

  assert.deepEqual(authorizations, ["Bearer sk-test-second"]);
});

test("a skill run that no API key started (MCP without a key) is not refused", async () => {
  await builtinSkills.web_fetch(
    { url: "https://example.com/", provider: "firecrawl" },
    { apiKeyId: "mcp", sessionId: "test" }
  );

  assert.equal(authorizations.length, 1);
});

test("a skill run for a limited key keeps to the limit without requestApiKeyId too", async () => {
  await assert.rejects(
    builtinSkills.web_fetch(
      { url: "https://example.com/", provider: "firecrawl" },
      { apiKeyId: allowedOnly, sessionId: "test" }
    )
  );
  assert.deepEqual(authorizations, []);
});

test("a chat request whose key no longer exists is refused", async () => {
  await assert.rejects(webFetch("deleted-key", "firecrawl"), /no longer available/);
  assert.deepEqual(authorizations, []);
});
