import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

// SQLite refuses to bind a LIMIT or OFFSET above 2^63 ("datatype mismatch"). These three list routes read
// the value leniently and passed an integer above that straight to the bind, and answered 500.

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-mgmt-list-bind-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "mgmt-list-bind-key-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const keysRoute = await import("../../src/app/api/keys/route.ts");
const providersRoute = await import("../../src/app/api/providers/route.ts");
const callLogsRoute = await import("../../src/app/api/usage/call-logs/route.ts");

after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

await createApiKey("list-bind-key", "test-device", []);

const HUGE = "99999999999999999999"; // 1e20: a plain decimal integer to a client, above what SQLite binds

const get = async (route: { GET: (request: Request) => Promise<Response> }, path: string) =>
  route.GET(await makeManagementSessionRequest(`http://localhost${path}`));

const hugeCases: Array<[string, string, { GET: (request: Request) => Promise<Response> }]> = [
  ["/api/keys", `limit=${HUGE}`, keysRoute],
  ["/api/keys", `limit=1&offset=${HUGE}`, keysRoute],
  ["/api/providers", `limit=${HUGE}`, providersRoute],
  ["/api/providers", `limit=1&offset=${HUGE}`, providersRoute],
  ["/api/usage/call-logs", `limit=${HUGE}`, callLogsRoute],
  ["/api/usage/call-logs", `limit=1&offset=${HUGE}`, callLogsRoute],
];

for (const [path, query, route] of hugeCases) {
  test(`GET ${path}?${query.replace(HUGE, "<1e20>")} answers 200, not 500`, async () => {
    const response = await get(route, `${path}?${query}`);
    assert.equal(response.status, 200, `${path}?${query} -> ${response.status}`);
  });
}

test("a huge offset is past the end: an empty page, not the first page", async () => {
  const keys = (await (await get(keysRoute, `/api/keys?limit=1&offset=${HUGE}`)).json()) as {
    keys: unknown[];
  };
  assert.deepEqual(keys.keys, []);
  const providers = (await (
    await get(providersRoute, `/api/providers?limit=1&offset=${HUGE}`)
  ).json()) as { connections: unknown[] };
  assert.deepEqual(providers.connections, []);
});

test("a huge limit lists everything", async () => {
  const keys = (await (await get(keysRoute, `/api/keys?limit=${HUGE}`)).json()) as {
    keys: unknown[];
    total: number;
  };
  assert.equal(keys.keys.length, keys.total);
  assert.ok(keys.total >= 1);
});
