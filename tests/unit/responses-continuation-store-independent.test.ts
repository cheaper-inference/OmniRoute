import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// RESPONSES_CONTINUATION_STORE_ENABLED: a continuation store that does not depend on call logging.
// It keeps, per API key, what is needed to rebuild a Responses chain from `previous_response_id`.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-continuation-store-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const store = await import("../../src/lib/db/responsesContinuationStoreOwn.ts");
const { runAutoCleanup } = await import("../../src/lib/db/cleanup.ts");

const FLAG = "RESPONSES_CONTINUATION_STORE_ENABLED";
const setFlag = (on: boolean) => flagsDb.setFeatureFlagOverride(FLAG, on ? "true" : "false");
const count = (sql = "SELECT COUNT(*) AS n FROM responses_continuations") =>
  Number((core.getDbInstance().prepare(sql).get() as { n: number }).n);

const user = (text: string) => ({
  type: "message",
  role: "user",
  content: [{ type: "input_text", text }],
});
const assistant = (id: string, text = "answer") => ({
  id,
  type: "message",
  role: "assistant",
  status: "completed",
  content: [{ type: "output_text", text, annotations: [] }],
});
const served = (id: string, output: unknown[], status = "completed") => ({
  id,
  object: "response",
  status,
  output,
});

test.beforeEach(() => {
  core.getDbInstance().prepare("DELETE FROM responses_continuations").run();
  setFlag(true);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("store then resolve: input and output come back for the same key", () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  const state = store.resolveContinuation("resp_1", "key-a");
  assert.deepEqual(state?.input, [user("hi")]);
  assert.deepEqual(state?.output, [assistant("msg_1")]);
});

test("a streamed response is read from its summary", () => {
  store.saveContinuation("key-a", [user("hi")], {
    summary: served("resp_s", [assistant("msg_s")]),
  });
  assert.equal(store.resolveContinuation("resp_s", "key-a")?.output.length, 1);
});

test("per-key isolation: another key and a request with no key resolve nothing", () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  assert.equal(store.resolveContinuation("resp_1", "key-b"), null);
  assert.equal(store.resolveContinuation("resp_1", null), null);
  assert.equal(store.resolveContinuation("resp_1", undefined), null);
  store.saveContinuation(null, [user("hi")], served("resp_2", [assistant("msg_2")]));
  assert.equal(
    count("SELECT COUNT(*) AS n FROM responses_continuations WHERE response_id = 'resp_2'"),
    0
  );
});

test("flag off: nothing is stored and nothing resolves", () => {
  setFlag(false);
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  assert.equal(count(), 0);
  setFlag(true);
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  setFlag(false);
  assert.equal(store.resolveContinuation("resp_1", "key-a"), null);
});

test("expiry: a row older than the TTL does not resolve and the sweep deletes it", () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  core
    .getDbInstance()
    .prepare("UPDATE responses_continuations SET created_at = ?")
    .run(Date.now() - store.CONTINUATION_TTL_MS - 1000);
  assert.equal(store.resolveContinuation("resp_1", "key-a"), null);
  assert.equal(store.purgeExpiredContinuations(), 1);
  assert.equal(count(), 0);
});

test("the cleanup run deletes expired rows even when the flag is off", async () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("msg_1")]));
  core.getDbInstance().prepare("UPDATE responses_continuations SET created_at = 1").run();
  setFlag(false);
  await runAutoCleanup();
  assert.equal(count(), 0);
});

test("cap per key: the oldest rows go first and another key is not touched", () => {
  for (let i = 0; i < store.MAX_CONTINUATIONS_PER_KEY + 3; i++) {
    store.saveContinuation("key-a", [user("q")], served(`resp_${i}`, [assistant(`m${i}`)]));
  }
  store.saveContinuation("key-b", [user("q")], served("resp_b", [assistant("mb")]));
  assert.equal(
    count("SELECT COUNT(*) AS n FROM responses_continuations WHERE api_key_id = 'key-a'"),
    store.MAX_CONTINUATIONS_PER_KEY
  );
  assert.equal(store.resolveContinuation("resp_0", "key-a"), null);
  assert.ok(store.resolveContinuation(`resp_${store.MAX_CONTINUATIONS_PER_KEY + 2}`, "key-a"));
  assert.ok(store.resolveContinuation("resp_b", "key-b"));
});

test("size cap: an oversized turn is not stored", () => {
  const big = "x".repeat(store.MAX_CONTINUATION_BYTES);
  store.saveContinuation("key-a", [user(big)], served("resp_big", [assistant("m")]));
  assert.equal(store.resolveContinuation("resp_big", "key-a"), null);
});

test("encrypted reasoning is never stored: the item is dropped from input and output", () => {
  const reasoning = { id: "rs_1", type: "reasoning", summary: [], encrypted_content: "CIPHERTEXT" };
  store.saveContinuation(
    "key-a",
    [user("hi"), reasoning],
    served("resp_1", [reasoning, assistant("msg_1")])
  );
  const state = store.resolveContinuation("resp_1", "key-a");
  assert.equal(JSON.stringify(state).includes("CIPHERTEXT"), false);
  assert.equal(
    JSON.stringify(
      core.getDbInstance().prepare("SELECT * FROM responses_continuations").all()
    ).includes("CIPHERTEXT"),
    false
  );
  assert.deepEqual(state?.output, [assistant("msg_1")]);
});

test("a failed, unfinished or empty response is not stored", () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_f", [assistant("m")], "failed"));
  store.saveContinuation("key-a", [user("hi")], served("resp_e", []));
  store.saveContinuation("key-a", [user("hi")], { output: [assistant("m")] });
  assert.equal(count(), 0);
});

test("the same response id served twice with different content is blanked, never resolved", () => {
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("m1", "one")]));
  store.saveContinuation("key-a", [user("hi")], served("resp_1", [assistant("m1", "two")]));
  assert.equal(store.resolveContinuation("resp_1", "key-a"), null);
});

test("the store never throws: a broken response object is ignored", () => {
  assert.doesNotThrow(() => store.saveContinuation("key-a", "not an object", null));
  assert.doesNotThrow(() => store.saveContinuation("key-a", [user("hi")], { output: "x", id: 3 }));
});
