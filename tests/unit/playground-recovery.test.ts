import { test } from "node:test";
import assert from "node:assert/strict";
import { type ChatScope } from "../../src/lib/playground/chatThread.ts";
import {
  createLibrary,
  forkEntry,
  approvedPrefix,
  exportHandoff,
  serializeLibrary,
  restoreLibrary,
  eligibleForRecovery,
} from "../../src/lib/playground/threadArchive.ts";
import { openVault, acquireLease } from "../../src/lib/playground/threadStorage.ts";

const scope: ChatScope = {
  ownerId: "owner",
  accountId: "epoch",
  connectionId: "local",
  provider: "codex",
  projectId: "project",
  profileId: "playground",
  context: "revision",
};
const config = {
  endpoint: "chat.completions" as const,
  baseUrl: "http://localhost",
  model: "cx/gpt-6.2",
  systemPrompt: "private-instructions",
  params: {
    temperature: 1,
    max_tokens: 1024,
    top_p: 1,
    presence_penalty: 0,
    frequency_penalty: 0,
    seed: null,
    effort: "",
    stop: "",
    jsonMode: false,
    thinking: false,
  },
};
function fixture() {
  const library = createLibrary(config, "First", scope);
  const parent = library.entries[0];
  parent.thread.update({
    draft: "private draft",
    messages: [
      { id: "first", role: "user", content: "Approved question" },
      { id: "reply", role: "assistant", content: "پاسخ" },
      { id: "secret", role: "system", content: "keep private" },
      { id: "img", role: "assistant", content: "", images: [{ src: "private-grant" }] },
      { id: "later", role: "user", content: "excluded", delivery: "denied" },
    ],
  });
  parent.thread.enqueue("pending text", scope);
  return { library, parent };
}
test("a fork copies only approved visible turns, preserves lineage and never carries pending authority", () => {
  const { parent } = fixture();
  const before = JSON.stringify(parent.thread.getSnapshot());
  const branch = forkEntry(parent, "reply", "Fork");
  const child = branch.thread.getSnapshot();
  assert.notEqual(child.id, parent.thread.getSnapshot().id);
  assert.equal(branch.parentId, parent.id);
  assert.equal(branch.config.systemPrompt, "");
  assert.deepEqual(JSON.parse(exportHandoff(parent, "reply")), approvedPrefix(parent, "reply"));
  assert.equal(branch.anchorId, "reply");
  assert.equal(child.draft, "");
  assert.deepEqual(child.queue, []);
  assert.deepEqual(
    child.messages.map((m) => m.content),
    ["Approved question", "پاسخ"]
  );
  assert.deepEqual(approvedPrefix(parent, "reply"), {
    version: 1,
    parentId: parent.id,
    anchorId: "reply",
    turns: [
      { id: "first", role: "user", text: "Approved question" },
      { id: "reply", role: "assistant", text: "پاسخ" },
    ],
  });
  assert.throws(() => approvedPrefix(parent, "later"));
  branch.thread.update({ draft: "new" });
  assert.equal(JSON.stringify(parent.thread.getSnapshot()), before);
});
test("only same-scope interrupted work inside the previous day is eligible for UI recovery", () => {
  const now = Date.now(),
    hour = 3600000;
  for (const [hours, expected] of [
    [23, true],
    [24, false],
    [25, false],
    [-1, false],
  ] as const)
    assert.equal(eligibleForRecovery(now - hours * hour, now, scope, scope), expected);
  for (const key of ["ownerId", "accountId", "profileId", "projectId", "connectionId", "provider"])
    assert.equal(eligibleForRecovery(now - 1, now, scope, { ...scope, [key]: "foreign" }), false);
});
test("saving a crash excludes hidden content and restores uncertain deliveries for review", () => {
  const { library, parent } = fixture();
  const first = parent.thread.getSnapshot().queue[0];
  parent.thread.begin(first.id);
  parent.thread.mark(first.id, "acknowledged");
  const encoded = JSON.stringify(serializeLibrary(library));
  assert.doesNotMatch(encoded, /private-grant|private-instructions|keep private/);
  const restored = restoreLibrary(JSON.parse(encoded), config, scope);
  const snapshot = restored.entries[0].thread.getSnapshot();
  assert.equal(snapshot.loading, false);
  assert.equal(snapshot.queue[0].status, "unknown");
  assert.equal(snapshot.suspended, true);
  assert.equal(snapshot.draft, "private draft");
  assert.equal(
    snapshot.messages.some((m) => m.delivery === "denied"),
    true
  );
  assert.throws(() => restoreLibrary(JSON.parse(encoded), config, { ...scope, ownerId: "other" }));
});
test("one encrypted revision, stale writer rejection, scoped deletion and storage failure recovery", async () => {
  const data = new Map<string, string>();
  let full = false;
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (full) throw Error("Browser quota exhausted.");
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
  };
  const first = await openVault(storage, scope),
    second = await openVault(storage, scope);
  const saved = serializeLibrary(fixture().library);
  await first.write(saved);
  assert.ok(!JSON.stringify([...data]).includes("private draft"));
  await assert.rejects(second.write(saved));
  const other = await openVault(storage, { ...scope, accountId: "other" });
  assert.equal(await other.read(), null);
  assert.deepEqual(await second.read(), saved);
  full = true;
  await assert.rejects(first.write({ ...saved, entries: [] }), /quota/);
  assert.deepEqual(await first.read(), saved);
  await first.remove();
  assert.equal(await second.read(), null);
});
test("a lease held by one window prevents a second controller", async () => {
  let held = false;
  const manager = {
    request: async (_name: string, _opts: unknown, fn: (lock: object | null) => Promise<void>) => {
      if (held) return fn(null);
      held = true;
      try {
        await fn({});
      } finally {
        held = false;
      }
    },
  };
  const release = await acquireLease(manager, "workspace");
  assert.ok(release);
  assert.equal(await acquireLease(manager, "workspace"), null);
  release();
  await new Promise<void>((resolve) => queueMicrotask(resolve));
  const again = await acquireLease(manager, "workspace");
  assert.ok(again);
  again();
});
test("restores interrupted output for review at 23 hours, leaves older work as a draft", () => {
  const { parent, library } = fixture();
  const id = parent.thread.getSnapshot().queue[0].id;
  parent.thread.begin(id);
  parent.thread.update({
    messages: [
      { id, role: "user", content: "Request", delivery: "acknowledged" },
      { id: "partial", role: "assistant", content: "Partial response" },
    ],
  });
  const archive = serializeLibrary(library);
  for (const [hours, expected] of [
    [23, "interrupted"],
    [24, "draft"],
    [25, "draft"],
  ] as const) {
    const restored = restoreLibrary(archive, config, scope, parent.updatedAt + hours * 3600000)
      .entries[0];
    assert.equal(restored.recovered, expected);
    const state = restored.thread.getSnapshot();
    assert.equal(state.loading, false);
    assert.equal(state.suspended, true);
    assert.equal(state.messages.at(-1)?.delivery, "unknown");
    assert.throws(() => approvedPrefix(restored, "partial"));
  }
});
test("a disconnect, tool wait, cancelled turn or policy denial never grants authority on reload", () => {
  for (const outcome of ["unknown", "waiting", "stopped", "denied"] as const) {
    const { parent, library } = fixture();
    const id = parent.thread.getSnapshot().queue[0].id;
    parent.thread.begin(id);
    parent.thread.update({
      messages: [{ id, role: "user", content: "Request", delivery: "acknowledged" }],
    });
    parent.thread.finish(id, outcome);
    const restored = restoreLibrary(serializeLibrary(library), config, scope).entries[0];
    const state = restored.thread.getSnapshot();
    assert.equal(state.loading, false);
    assert.equal(state.suspended, true);
    assert.equal(state.messages[0]?.delivery, outcome);
    assert.equal(restored.recovered, outcome === "unknown" ? "interrupted" : undefined);
    assert.equal(restored.thread.begin(id), null);
    assert.throws(() => approvedPrefix(restored, id));
  }
});
test("clearing a saved chat starts a new cache identity without breaking its library binding", () => {
  const { parent, library } = fixture();
  parent.thread.update({ libraryBound: true, queue: [] });
  parent.thread.clear();
  const state = parent.thread.getSnapshot();
  assert.notEqual(state.id, parent.id);
  assert.deepEqual(state.messages, []);
  assert.equal(state.draft, "private draft");
  assert.deepEqual(state.selection, scope);
  const item = parent.thread.enqueue("new message", scope);
  const restored = restoreLibrary(serializeLibrary(library), config, scope).entries[0];
  assert.equal(restored.id, parent.id);
  assert.equal(restored.thread.getSnapshot().id, state.id);
  assert.equal(restored.thread.getSnapshot().queue[0].threadId, item.threadId);
});

test("a crash during preflight keeps the last completed answer in the fork", () => {
  const { parent, library } = fixture();
  parent.thread.update({
    messages: [{ id: "previous", role: "assistant", content: "Already answered" }],
  });
  parent.thread.begin(parent.thread.getSnapshot().queue[0].id);
  const archive = serializeLibrary(library);
  const copy = restoreLibrary(archive, config, scope).entries[0];
  assert.equal(copy.thread.getSnapshot().messages[0].delivery, undefined);
  assert.equal(approvedPrefix(copy, "previous").turns[0].text, "Already answered");
});
test("a vault that expires after discovery can be saved again without trusting the old revision", async () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  };
  const vault = await openVault(storage, scope);
  const archive = serializeLibrary(fixture().library);
  await vault.write(archive);
  storage.setItem(
    vault.key,
    JSON.stringify({ ...JSON.parse(storage.getItem(vault.key)!), expires: 1 })
  );
  const reopened = await openVault(storage, scope);
  assert.equal(await reopened.read(), null);
  await reopened.write(archive);
  assert.deepEqual(await reopened.read(), archive);
  await reopened.remove();
  assert.equal(values.size, 0);
});

test("saving an edit binds only changed settings and cannot authorize a missing file or denied item", () => {
  const { parent } = fixture();
  const thread = parent.thread;
  const first = thread.getSnapshot().queue[0];
  const second = thread.enqueue("needs a file", scope, ["unavailable"]);
  const third = thread.enqueue("denied", scope);
  thread.update({ queue: [first, second, { ...third, status: "denied" }] });
  thread.observeConfiguration("changed");
  thread.edit(first.id, "reviewed");
  thread.edit(second.id, "reviewed file");
  thread.edit(third.id, "retry");
  const [edited, missing, denied] = thread.getSnapshot().queue;
  assert.equal(edited.scope.context, thread.context());
  assert.equal(edited.scope.accountId, scope.accountId);
  assert.deepEqual(missing.attachmentIds, ["unavailable"]);
  assert.equal(denied.status, "denied");
  assert.equal(denied.text, "denied");
});
