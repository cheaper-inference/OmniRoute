import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// RESPONSES_ITEM_REFERENCE_RESOLVE: the per-API-key store of served Responses output items.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-responses-items-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const store = await import("../../src/lib/db/responsesOutputItems.ts");
const { runAutoCleanup } = await import("../../src/lib/db/cleanup.ts");

const FLAG = "RESPONSES_ITEM_REFERENCE_RESOLVE";

function setFlag(on: boolean) {
  flagsDb.setFeatureFlagOverride(FLAG, on ? "true" : "false");
}

function rowCount(apiKeyId?: string): number {
  const db = core.getDbInstance();
  const row = apiKeyId
    ? db
        .prepare("SELECT COUNT(*) AS n FROM responses_output_items WHERE api_key_id = ?")
        .get(apiKeyId)
    : db.prepare("SELECT COUNT(*) AS n FROM responses_output_items").get();
  return Number((row as { n: number }).n);
}

const message = (id: string, text = "hello") => ({
  id,
  type: "message",
  role: "assistant",
  status: "completed",
  content: [{ type: "output_text", text, annotations: [] }],
});

const served = (output: unknown[], id = "resp_1", status = "completed") => ({
  id,
  object: "response",
  status,
  output,
});

type Stored = { type: string; content: Array<{ text: string }> };
const ref = (id: string) => ({ type: "item_reference", id });

test.beforeEach(() => {
  core.getDbInstance().prepare("DELETE FROM responses_output_items").run();
  setFlag(true);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the flag is registered and off by default", async () => {
  const { FEATURE_FLAG_DEFINITIONS } =
    await import("../../src/shared/constants/featureFlagDefinitions.ts");
  const flag = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
  assert.equal(flag?.defaultValue, "false");
  flagsDb.removeFeatureFlagOverride(FLAG);
  store.saveServedResponsesOutput("key-a", served([message("msg_1")]));
  assert.equal(rowCount(), 0, "default (flag off) must store nothing");
});

test("flag off: nothing is stored and nothing is expanded", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_1")]));
  assert.equal(rowCount(), 1);
  setFlag(false);
  store.saveServedResponsesOutput("key-a", served([message("msg_2")]));
  assert.equal(rowCount(), 1, "no new row while the flag is off");
  const input = [ref("msg_1")];
  const result = store.resolveItemReferences(input, "key-a");
  assert.equal(result.input, input, "same array: input untouched");
  assert.deepEqual([result.resolved, result.unresolved], [0, 0]);
});

test("flag on: a reference to an item served to the same key is expanded byte-exactly", () => {
  const item = message("msg_1", 'line one\nline two \u2713 "quoted"');
  store.saveServedResponsesOutput("key-a", served([item, message("msg_2")]));
  const user = { type: "message", role: "user", content: "next question" };
  const result = store.resolveItemReferences([ref("msg_1"), user], "key-a");
  assert.equal(JSON.stringify(result.input[0]), JSON.stringify(item));
  assert.deepEqual(result.input[1], user);
  assert.deepEqual([result.resolved, result.unresolved], [1, 0]);
});

test("a streamed response keeps its body under summary", () => {
  store.saveServedResponsesOutput("key-a", {
    _streamed: true,
    summary: served([message("msg_s")]),
  });
  assert.equal(store.resolveItemReferences([ref("msg_s")], "key-a").resolved, 1);
});

test("a reference from another key is not expanded", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_1")]));
  const input = [ref("msg_1")];
  const result = store.resolveItemReferences(input, "key-b");
  assert.deepEqual(result.input, input);
  assert.deepEqual([result.resolved, result.unresolved], [0, 1]);
  // no key at all (unauthenticated) never reads the store either
  const anonymous = store.resolveItemReferences(input, null);
  assert.deepEqual([anonymous.resolved, anonymous.unresolved], [0, 1]);
  assert.deepEqual(anonymous.input, input);
});

test("the same item id under two keys keeps each key's own content", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_1", "for a")]));
  store.saveServedResponsesOutput("key-b", served([message("msg_1", "for b")]));
  const a = store.resolveItemReferences([ref("msg_1")], "key-a").input[0] as Stored;
  const b = store.resolveItemReferences([ref("msg_1")], "key-b").input[0] as Stored;
  assert.equal(a.content[0].text, "for a");
  assert.equal(b.content[0].text, "for b");
});

test("an expired item is not expanded and the sweep removes it", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_old"), message("msg_new")]));
  const db = core.getDbInstance();
  db.prepare("UPDATE responses_output_items SET created_at = ? WHERE item_id = 'msg_old'").run(
    Date.now() - store.ITEM_TTL_MS - 1000
  );
  const result = store.resolveItemReferences([ref("msg_old"), ref("msg_new")], "key-a");
  assert.deepEqual([result.resolved, result.unresolved], [1, 1]);
  assert.equal((result.input[0] as Stored).type, "item_reference");
  assert.equal(store.purgeExpiredResponsesOutputItems(), 1);
  assert.equal(rowCount(), 1);
});

test("the store is bounded per key: oldest items are evicted, other keys are untouched", () => {
  store.saveServedResponsesOutput("key-b", served([message("keep_b")]));
  const db = core.getDbInstance();
  const base = Date.now() - 100_000;
  const insert = db.prepare(
    "INSERT INTO responses_output_items (api_key_id, item_id, response_id, item_json, created_at) VALUES (?, ?, ?, ?, ?)"
  );
  db.transaction(() => {
    for (let i = 0; i < store.MAX_ITEMS_PER_KEY; i++) {
      insert.run("key-a", `old_${i}`, "resp_0", JSON.stringify(message(`old_${i}`)), base + i);
    }
  })();
  store.saveServedResponsesOutput("key-a", served([message("fresh_1"), message("fresh_2")]));
  assert.equal(rowCount("key-a"), store.MAX_ITEMS_PER_KEY);
  const refs = ["old_0", "old_1", "old_2", "fresh_1", "fresh_2"].map(ref);
  const result = store.resolveItemReferences(refs, "key-a");
  assert.deepEqual([result.resolved, result.unresolved], [3, 2], "old_0 and old_1 are evicted");
  assert.equal(rowCount("key-b"), 1);
});

test("only finished, plain, id-carrying, small items are stored", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_failed")], "resp_f", "failed"));
  store.saveServedResponsesOutput("key-a", served([message("msg_prog")], "resp_p", "in_progress"));
  assert.equal(rowCount(), 0, "failed and unfinished responses store nothing");

  store.saveServedResponsesOutput(
    "key-a",
    served([
      { id: "rs_enc", type: "reasoning", encrypted_content: "ciphertext", summary: [] },
      { id: "rs_plain", type: "reasoning", summary: [{ type: "summary_text", text: "why" }] },
      { type: "message", role: "assistant", content: [] },
      message("msg_big", "x".repeat(store.MAX_ITEM_BYTES)),
      "not an object",
      message("msg_ok"),
    ])
  );
  const result = store.resolveItemReferences(
    ["rs_enc", "rs_plain", "msg_big", "msg_ok"].map(ref),
    "key-a"
  );
  assert.deepEqual([result.resolved, result.unresolved], [2, 2]);
  assert.equal((result.input[0] as Stored).type, "item_reference");
  assert.equal((result.input[2] as Stored).type, "item_reference");

  store.saveServedResponsesOutput(null, served([message("msg_nokey")]));
  store.saveServedResponsesOutput("key-a", { status: "completed" });
  assert.equal(rowCount(), 2);
});

test("an id served twice with different content is never expanded", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_0", "first")], "resp_1"));
  store.saveServedResponsesOutput("key-a", served([message("msg_0", "second")], "resp_2"));
  const result = store.resolveItemReferences([ref("msg_0")], "key-a");
  assert.deepEqual([result.resolved, result.unresolved], [0, 1]);
  // the same content again is harmless and stays expandable
  store.saveServedResponsesOutput("key-a", served([message("msg_9", "same")], "resp_3"));
  store.saveServedResponsesOutput("key-a", served([message("msg_9", "same")], "resp_4"));
  assert.equal(store.resolveItemReferences([ref("msg_9")], "key-a").resolved, 1);
});

test("unknown ids, ids that are not strings and non-reference items pass through", () => {
  store.saveServedResponsesOutput("key-a", served([message("msg_1")]));
  const input = [{ type: "item_reference" }, ref("nope"), "text", { type: "message" }, null];
  const result = store.resolveItemReferences(input, "key-a");
  assert.deepEqual(result.input, input);
  assert.deepEqual([result.resolved, result.unresolved], [0, 2]);
});

test("runAutoCleanup reports the store", async () => {
  const summary = await runAutoCleanup();
  assert.ok(summary.results.responsesOutputItems, "responsesOutputItems missing from results");
  assert.equal(summary.results.responsesOutputItems.errors, 0);
});
