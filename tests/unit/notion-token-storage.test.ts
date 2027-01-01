// The Notion token goes through the shared secret helpers. A value saved before encryption was
// enabled still reads, and is encrypted the next time it is saved.

import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-notion-storage-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.STORAGE_ENCRYPTION_KEY = randomBytes(32).toString("base64");

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getNotionConfig, getNotionToken, setNotionToken } =
  await import("../../src/lib/db/notion.ts");

const WHERE = "WHERE namespace = 'notion' AND key = 'integration_token'";

function storedValue(): string {
  const row = getDbInstance().prepare(`SELECT value FROM key_value ${WHERE}`).get();
  return JSON.parse((row as { value: string }).value);
}

function storeAsIs(value: string) {
  getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("notion", "integration_token", JSON.stringify(value));
}

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("the token is stored encrypted and reads back", () => {
  setNotionToken("sample-token");

  assert.match(storedValue(), /^enc:v1:/);
  assert.ok(!storedValue().includes("sample-token"));
  assert.equal(getNotionToken(), "sample-token");
});

test("a value saved before encryption was enabled still reads, and is encrypted on the next save", () => {
  storeAsIs("earlier-token");
  assert.equal(getNotionToken(), "earlier-token");

  setNotionToken("earlier-token");
  assert.match(storedValue(), /^enc:v1:/);
  assert.equal(getNotionToken(), "earlier-token");
});

test("a stored token that cannot be decrypted counts as no token", () => {
  storeAsIs("enc:v1:00:00:00");
  assert.deepEqual(getNotionConfig(), { token: null, connected: false });
});
