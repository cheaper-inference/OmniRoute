import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-grev-memory-"));
process.env.DATA_DIR = dir;
const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { grevPrefix } = await import("../../open-sse/handlers/chatCore/grevPrefix.ts");
const { injectMemoryAndSkills } =
  await import("../../open-sse/handlers/chatCore/memorySkillsInjection.ts");

test.before(async () => {
  await core.ensureDbInitialized();
  await updateSettings({
    memoryEnabled: true,
    memoryMaxTokens: 2000,
    memoryStrategy: "recent",
    skillsEnabled: false,
  });
  invalidateMemorySettingsCache();
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function chat(owner: string) {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  const add = (key: string, value: string) =>
    db
      .prepare(
        "INSERT INTO memories (id, api_key_id, session_id, type, key, content, metadata, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?)"
      )
      .run(owner + key, owner, "chat", "factual", key, value, "{}", now, now);
  const id = owner + "color";
  add("color", "indigo");
  let calls = 0;
  const inject: typeof injectMemoryAndSkills = (input) => {
    calls++;
    return injectMemoryAndSkills(input);
  };
  const history = [{ role: "user", content: "Which color?" }];
  const send = () =>
    grevPrefix(
      inject,
      { principal: owner, session: "chat", enabled: true },
      {
        body: { model: "local", messages: [...history] },
        provider: "llama-cpp",
        effectiveModel: "local",
        sourceFormat: "openai",
        targetFormat: "openai",
        memoryOwnerId: owner,
        grevCachingEnabled: true,
        backgroundReason: null,
        log: null,
      }
    );
  const first = await send();
  assert.match(first.memoryText ?? "", /indigo/);
  history.push({ role: "assistant", content: "OK" }, { role: "user", content: "Check again" });
  return { first, send, db, id, add, history, calls: () => calls };
}

test("deleting an injected memory removes it on the next turn and later turns", async () => {
  const { send, db, id, calls } = await chat("delete");
  db.prepare("DELETE FROM memories WHERE id = ?").run(id);
  for (const result of [await send(), await send()]) {
    assert.equal(result.memoryText, undefined);
    assert.doesNotMatch(JSON.stringify(result.body), /indigo/);
  }
  assert.equal(calls(), 2);
});

test("adding a memory for the same owner leaves the injected prefix byte-identical", async () => {
  const { send, first, add, calls } = await chat("addition");
  add("shape", "triangle");
  const next = await send();
  const prefix = (next.body.messages as unknown[]).slice(0, -2);
  assert.equal(JSON.stringify(prefix), JSON.stringify(first.body.messages));
  assert.deepEqual(next.body.tools, first.body.tools);
  assert.equal(calls(), 1);
});

test("editing a memory replaces the old text and pins the replacement", async () => {
  const { send, db, id, calls } = await chat("edit");
  db.prepare("UPDATE memories SET content = ?, updated_at = ? WHERE id = ?").run(
    "violet",
    new Date(Date.now() + 1000).toISOString(),
    id
  );
  for (const result of [await send(), await send()]) {
    assert.match(result.memoryText ?? "", /violet/);
    assert.doesNotMatch(JSON.stringify(result.body), /indigo/);
  }
  assert.equal(calls(), 2);
});

test("expiry invalidates a snapshot even when the update time is unchanged", async () => {
  const { send, db, id } = await chat("expire");
  db.prepare("UPDATE memories SET expires_at = ? WHERE id = ?").run("2000-01-01T00:00:00Z", id);
  assert.doesNotMatch(JSON.stringify((await send()).body), /indigo/);
});

test("deletion leaves a client's own copy of the text in the conversation", async () => {
  const { first, send, db, id, history } = await chat("history");
  const clientCopy = { role: "user", content: first.memoryText! };
  history.push(clientCopy);
  db.prepare("DELETE FROM memories WHERE id = ?").run(id);
  const next = await send();
  assert.equal(next.memoryText, undefined);
  assert.deepEqual(next.body.messages, history);
});

test("a reference is invalid when its ID now belongs to a different owner", async () => {
  const { send, db, id } = await chat("transfer");
  db.prepare("UPDATE memories SET api_key_id = ? WHERE id = ?").run("elsewhere", id);
  assert.doesNotMatch(JSON.stringify((await send()).body), /indigo/);
});
