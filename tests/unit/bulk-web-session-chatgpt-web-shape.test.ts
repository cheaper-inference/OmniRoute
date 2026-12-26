import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bulk-web-session-shape-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "bulk-web-session-shape-secret";
process.env.INITIAL_PASSWORD = "admin-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const bulkWebSessionRoute = await import("../../src/app/api/providers/bulk-web-session/route.ts");

type ImportBody = {
  success: number;
  failed: number;
  errors: Array<{ index: number; name: string; message: string }>;
};

const STORAGE_STATE = JSON.stringify({
  cookies: [
    {
      name: "session",
      value: "fixture",
      domain: ".chatgpt.com",
      path: "/",
      expires: -1,
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
    },
  ],
  origins: [],
});
const RAW_COOKIE_HEADER = "__Secure-next-auth.session-token=fixture; cf_clearance=fixture";

async function importEntries(provider: string, credentials: string[]): Promise<ImportBody> {
  const response = await bulkWebSessionRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/providers/bulk-web-session", {
      method: "POST",
      body: {
        provider,
        entries: credentials.map((credential, index) => ({ name: `entry ${index}`, credential })),
      },
    })
  );
  assert.equal(response.status, 200);
  return (await response.json()) as ImportBody;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a raw Cookie header for chatgpt-web is refused per entry and no connection is stored", async () => {
  const body = await importEntries("chatgpt-web", [RAW_COOKIE_HEADER]);
  assert.equal(body.success, 0);
  assert.equal(body.failed, 1);
  assert.match(body.errors[0].message, /does not match expected format/);
  assert.equal(body.errors[0].message.includes("fixture"), false);
  assert.equal((await providersDb.getProviderConnections({ provider: "chatgpt-web" })).length, 0);
});

test("text that is not storage-state JSON is refused for chatgpt-web", async () => {
  const body = await importEntries("chatgpt-web", ["not json", '{"cookies":"x"}']);
  assert.equal(body.success, 0);
  assert.equal(body.failed, 2);
});

test("storage state with a foreign cookie domain is refused for chatgpt-web", async () => {
  const foreign = JSON.stringify({
    cookies: [
      {
        name: "session",
        value: "fixture",
        domain: ".example.com",
        path: "/",
        expires: -1,
        httpOnly: true,
        secure: true,
        sameSite: "Lax",
      },
    ],
    origins: [],
  });
  const body = await importEntries("chatgpt-web", [foreign]);
  assert.equal(body.success, 0);
  assert.equal(body.failed, 1);
});

test("one bad entry does not stop a valid storage state in the same import", async () => {
  const body = await importEntries("chatgpt-web", [RAW_COOKIE_HEADER, STORAGE_STATE]);
  assert.equal(body.success, 1);
  assert.equal(body.failed, 1);
  assert.equal(body.errors[0].index, 0);
  const stored = await providersDb.getProviderConnections({ provider: "chatgpt-web" });
  assert.equal(stored.length, 1);
});

test("a raw Cookie header is still accepted for a provider that takes one", async () => {
  const body = await importEntries("zenmux-free", [RAW_COOKIE_HEADER]);
  assert.equal(body.success, 1);
  assert.equal(body.failed, 0);
});
