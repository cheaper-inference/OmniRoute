// Saving a Notion token must replace the stored one, must never report "saved" for a token that
// was not stored, and a token that Notion refuses must leave the stored one in place.

import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-notion-token-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getNotionToken, clearNotionToken } = await import("../../src/lib/db/notion.ts");
const { DELETE, POST } = await import("../../src/app/api/settings/notion/route.ts");

const originalFetch = globalThis.fetch;

function notionAnswers(answer: () => Response | Promise<Response>) {
  globalThis.fetch = (async () => answer()) as typeof fetch;
}

const accepted = () => Response.json({ object: "list", results: [] });

async function save(token: string) {
  const request = await makeManagementSessionRequest("http://localhost/api/settings/notion", {
    method: "POST",
    body: { token },
  });
  const response = await POST(request as never);
  return { status: response.status, body: (await response.json()) as Record<string, unknown> };
}

async function saveSkippingRetryDelays(t: TestContext, token: string) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let settled = false;
  const saving = save(token).finally(() => (settled = true));
  while (!settled) {
    t.mock.timers.tick(1_000);
    await new Promise((resolve) => setImmediate(resolve));
  }
  t.mock.timers.reset();
  return saving;
}

test.beforeEach(() => {
  notionAnswers(accepted);
  clearNotionToken();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("saving a second token replaces the first", async () => {
  assert.equal((await save("first-token")).status, 200);
  const second = await save("second-token");

  assert.equal(second.status, 200);
  assert.equal(second.body.connected, true);
  assert.equal(getNotionToken(), "second-token");
});

test("a token that Notion refuses leaves the saved one in place", async () => {
  await save("good-token");

  for (const refusal of [
    () => Response.json({ object: "error", message: "API token is invalid." }, { status: 401 }),
    () => Response.json({ object: "error", message: "API token is invalid." }),
  ]) {
    notionAnswers(refusal);
    const refused = await save("wrong-token");
    assert.equal(refused.status, 400);
    assert.equal(refused.body.connected, true, "the saved token still answers");
    assert.equal(getNotionToken(), "good-token");
  }
});

for (const [failure, answer] of [
  ["a network failure", () => Promise.reject(new TypeError("fetch failed"))],
  ["a rate limit", () => Response.json({ message: "Rate limited" }, { status: 429 })],
  ["a Notion outage", () => Response.json({ message: "Unavailable" }, { status: 503 })],
] as [string, () => Response | Promise<Response>][]) {
  test(`${failure} during the check leaves the saved token in place`, async (t) => {
    await save("good-token");

    notionAnswers(answer);
    const failed = await saveSkippingRetryDelays(t, "new-token");

    assert.equal(failed.status, 400);
    assert.equal(failed.body.connected, true);
    assert.equal(getNotionToken(), "good-token");
  });
}

test("a first token that Notion refuses is not saved", async () => {
  notionAnswers(() => Response.json({ object: "error", message: "nope" }, { status: 401 }));
  const refused = await save("wrong-token");

  assert.equal(refused.status, 400);
  assert.equal(refused.body.connected, false);
  assert.equal(getNotionToken(), null);
});

test("a token that cannot be stored answers with an error", async () => {
  const db = getDbInstance();
  db.exec(`CREATE TRIGGER notion_write_fails BEFORE INSERT ON key_value
    WHEN NEW.namespace = 'notion' BEGIN SELECT RAISE(ABORT, 'disk is full'); END`);
  try {
    const failed = await save("new-token");
    assert.equal(failed.status, 500);
    assert.equal(failed.body.connected, false);
    assert.match(String(failed.body.error), /could not be saved/i);
    assert.equal(getNotionToken(), null);
  } finally {
    db.exec("DROP TRIGGER notion_write_fails");
  }
});

test("a token that cannot be removed is not reported as disconnected", async () => {
  await save("good-token");
  const db = getDbInstance();
  db.exec(`CREATE TRIGGER notion_delete_fails BEFORE DELETE ON key_value
    WHEN OLD.namespace = 'notion' BEGIN SELECT RAISE(ABORT, 'database is locked'); END`);
  try {
    const request = await makeManagementSessionRequest("http://localhost/api/settings/notion", {
      method: "DELETE",
    });
    assert.equal((await DELETE(request as never)).status, 500);
    assert.equal(getNotionToken(), "good-token");
  } finally {
    db.exec("DROP TRIGGER notion_delete_fails");
  }
});
