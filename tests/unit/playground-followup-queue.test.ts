import test from "node:test";
import assert from "node:assert/strict";
import { createChatThread, canDispatch } from "../../src/lib/playground/chatThread.ts";

const scope = {
  ownerId: "session",
  accountId: "bound",
  connectionId: "local-1",
  provider: "codex",
  projectId: "demo",
  profileId: "default",
  context: "v1",
};

test("stable order and revision across compaction, reordering and a delayed completion", () => {
  const thread = createChatThread();
  const a = thread.enqueue("پیش\nhttps://example.org", scope);
  assert.ok(thread.begin(a.id));
  const b = thread.enqueue("second", scope);
  thread.update({ messages: [] });
  const c = thread.enqueue("third", scope);
  thread.move(c.id, -1);
  thread.edit(b.id, "edited");
  assert.deepEqual(
    thread.getSnapshot().queue.map((q) => q.sequence),
    [1, 3, 2]
  );
  assert.equal(thread.getSnapshot().queue[2].revision, 2);
  assert.equal(thread.begin(c.id), null);
  thread.finish(a.id, "applied");
  assert.ok(thread.begin(c.id));
  thread.finish(a.id, "unknown");
  assert.equal(thread.getSnapshot().queue[0].status, "sending");
  thread.finish(c.id, "applied");
  assert.ok(thread.begin(b.id));
  thread.finish(b.id, "applied");
  assert.equal(thread.getSnapshot().nextSequence, 4);
  assert.deepEqual(thread.getSnapshot().queue, []);
});

test("a pending item cannot change owner, workspace, account, model, budget or file access", () => {
  const thread = createChatThread();
  const item = thread.enqueue("correction", scope);
  for (const key of Object.keys(scope)) {
    assert.equal(canDispatch(item, { ...scope, [key]: "different" }, true), false, key);
  }
  assert.equal(canDispatch(item, scope, false), false);
  assert.equal(canDispatch(item, scope, true), true);
  const attachment = thread.enqueue("file", scope, [crypto.randomUUID()]);
  assert.equal(canDispatch(attachment, scope, true), false);
  assert.equal(thread.getSnapshot().queue[1].attachmentIds.length, 1);
  thread.withdraw(item.id);
  assert.equal(thread.getSnapshot().queue[0].text, "file");
});

test("denied and uncertain deliveries stay out of retries, definite rejection can be edited", () => {
  for (const outcome of ["unknown", "failed", "denied", "waiting"] as const) {
    const thread = createChatThread();
    const entry = thread.enqueue("do something", scope);
    thread.begin(entry.id);
    thread.finish(entry.id, outcome);
    assert.equal(thread.getSnapshot().suspended, true);
    assert.equal(thread.begin(entry.id), null);
    thread.edit(entry.id, "new text");
    assert.equal(
      thread.getSnapshot().queue[0].text,
      outcome === "failed" ? "new text" : "do something"
    );
  }
});

test("restoring a stalled queue never resends it and keeps the original sequence", () => {
  const current = createChatThread();
  const first = current.enqueue("correction", scope, ["data:text/plain,private"]);
  assert.deepEqual(first.attachmentIds, ["unavailable"]);
  current.begin(first.id);
  current.mark(first.id, "acknowledged");
  const restored = createChatThread(current.getSnapshot());
  assert.equal(restored.getSnapshot().queue[0].status, "unknown");
  assert.equal(restored.getSnapshot().suspended, true);
  assert.equal(restored.enqueue("another", scope).sequence, 2);
  assert.equal(restored.begin(first.id), null);
});
