import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-api-repair-regression-"));
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const settings = await import("../../src/lib/db/settings.ts");
const { POST: codexImport } = await import("../../src/app/api/oauth/codex/import/route.ts");
const { decryptApiKeySecret } = await import("../../src/lib/db/apiKeys/secretAtRest.ts");
let externalCalls = 0;
const fetchOriginal = globalThis.fetch;
test.before(async () => {
  await settings.updateSettings({ requireLogin: false });
  globalThis.fetch = async () => {
    externalCalls++;
    throw new Error("Unexpected upstream dispatch");
  };
});
test.after(() => {
  globalThis.fetch = fetchOriginal;
  core.resetDbInstance();
  fs.rmSync(process.env.DATA_DIR!, { recursive: true, force: true });
});
const request = (url: string, body: unknown) =>
  new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
test("codex import rejects a non-object accounts payload with its schema message", async () => {
  const response = await codexImport(
    request("http://localhost/api/oauth/codex/import", { accounts: 42 })
  );
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: "accounts must be an object or an array of objects",
  });
  assert.equal(externalCalls, 0);
});
test("malformed stored key values are absent, not opaque non-string credentials", () => {
  assert.equal(decryptApiKeySecret({}), null);
  assert.equal(decryptApiKeySecret(123), null);
  assert.equal(decryptApiKeySecret("fixture"), "fixture");
});
