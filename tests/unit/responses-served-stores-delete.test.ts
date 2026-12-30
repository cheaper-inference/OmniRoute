import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The two Responses stores keep conversation text for up to 7 days. An operator can remove it
// sooner: "Purge Call Logs" clears both tables, and deleting an API key removes that key's rows.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-served-stores-delete-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "served-stores-delete-test-secret";

const core = await import("../../src/lib/db/core.ts");
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const { saveServedResponses } = await import("../../src/lib/db/responsesServedStores.ts");
const { purgeCallLogs } = await import("../../src/lib/db/cleanup.ts");

const FLAGS = ["RESPONSES_ITEM_REFERENCE_RESOLVE", "RESPONSES_CONTINUATION_STORE_ENABLED"];
const TABLES = ["responses_output_items", "responses_continuations"];
const setFlags = (value: string) =>
  FLAGS.forEach((flag) => flagsDb.setFeatureFlagOverride(flag, value));
const owners = (table: string) =>
  (
    core
      .getDbInstance()
      .prepare(`SELECT DISTINCT api_key_id AS id FROM ${table} ORDER BY api_key_id`)
      .all() as { id: string }[]
  ).map((row) => row.id);

const serve = (apiKeyId: string) =>
  saveServedResponses(
    apiKeyId,
    [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
    {
      id: `resp_${apiKeyId}`,
      object: "response",
      status: "completed",
      output: [
        {
          id: `msg_${apiKeyId}`,
          type: "message",
          role: "assistant",
          status: "completed",
          content: [{ type: "output_text", text: "answer", annotations: [] }],
        },
      ],
    }
  );

test.beforeEach(() => {
  for (const table of TABLES) core.getDbInstance().prepare(`DELETE FROM ${table}`).run();
  setFlags("true");
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("purging the call logs clears both stores, also after the flags are turned off", async () => {
  serve("key-a");
  serve("key-b");
  for (const table of TABLES) assert.deepEqual(owners(table), ["key-a", "key-b"], table);
  setFlags("false");

  const result = await purgeCallLogs();

  assert.equal(result.errors, 0);
  for (const table of TABLES) assert.deepEqual(owners(table), [], table);
});

test("deleting an API key removes its stored responses and keeps the ones of other keys", async () => {
  const created = await apiKeys.createApiKey("stores-delete", "machine-1");
  serve(created.id);
  serve("key-b");
  for (const table of TABLES) assert.equal(owners(table).length, 2, table);

  assert.equal(await apiKeys.deleteApiKey(created.id), true);

  for (const table of TABLES) assert.deepEqual(owners(table), ["key-b"], table);
});

test("turning no-log on for an API key removes what was stored for it before", async () => {
  const created = await apiKeys.createApiKey("stores-no-log", "machine-1");
  serve(created.id);
  serve("key-b");

  await apiKeys.updateApiKeyPermissions(created.id, { name: "renamed" });
  for (const table of TABLES) assert.equal(owners(table).length, 2, table);

  await apiKeys.updateApiKeyPermissions(created.id, { noLog: true });
  for (const table of TABLES) assert.deepEqual(owners(table), ["key-b"], table);
});
