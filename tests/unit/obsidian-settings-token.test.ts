// A token that could not be stored must not be reported as saved, and one that could not be
// removed must not be reported as disconnected.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-obsidian-token-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getObsidianToken, setObsidianToken } = await import("../../src/lib/db/obsidian.ts");
const { DELETE, POST } = await import("../../src/app/api/settings/obsidian/route.ts");

const originalFetch = globalThis.fetch;

async function save(token: string) {
  const request = await makeManagementSessionRequest("http://localhost/api/settings/obsidian", {
    method: "POST",
    body: { token },
  });
  const response = await POST(request as never);
  return { status: response.status, body: (await response.json()) as Record<string, unknown> };
}

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("an Obsidian token that cannot be stored answers with an error", async () => {
  globalThis.fetch = (async () => Response.json({ authenticated: true })) as typeof fetch;
  assert.equal((await save("good-token")).status, 200);

  const db = getDbInstance();
  db.exec(`CREATE TRIGGER obsidian_write_fails BEFORE INSERT ON key_value
    WHEN NEW.namespace = 'obsidian' BEGIN SELECT RAISE(ABORT, 'disk is full'); END`);
  try {
    const failed = await save("new-token");
    assert.equal(failed.status, 500);
    assert.equal(failed.body.connected, true, "the saved token still answers");
    assert.match(String(failed.body.error), /could not be saved/i);
    assert.equal(getObsidianToken(), "good-token");
  } finally {
    db.exec("DROP TRIGGER obsidian_write_fails");
  }
});

test("an Obsidian token that cannot be removed is not reported as disconnected", async () => {
  setObsidianToken("good-token");
  const db = getDbInstance();
  db.exec(`CREATE TRIGGER obsidian_delete_fails BEFORE DELETE ON key_value
    WHEN OLD.namespace = 'obsidian' BEGIN SELECT RAISE(ABORT, 'database is locked'); END`);
  try {
    const request = await makeManagementSessionRequest("http://localhost/api/settings/obsidian", {
      method: "DELETE",
    });
    assert.equal((await DELETE(request as never)).status, 500);
    assert.equal(getObsidianToken(), "good-token");
  } finally {
    db.exec("DROP TRIGGER obsidian_delete_fails");
  }
});
