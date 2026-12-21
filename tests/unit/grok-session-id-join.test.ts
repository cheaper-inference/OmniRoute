/**
 * Grok Build sends `x-grok-session-id` on every turn request: the id of the whole session, not
 * of one request. The conversation tracker reads it as the client session id, so the call-log
 * rows of one session carry the same `client_session_id`. The per-request ids that client also
 * sends must never be read as a session id.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-grok-session-id-"));
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "grok-session-id-join-secret";

const { resolveClientSessionId } = await import("../../open-sse/services/conversationTracker.ts");
const { clientSessionIdFromRawRequest } =
  await import("../../open-sse/handlers/chatCore/clientSessionId.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
});

test("resolveClientSessionId reads x-grok-session-id", () => {
  assert.equal(
    resolveClientSessionId(new Headers({ "x-grok-session-id": "grok-session-1" }), {}),
    "grok-session-1"
  );
});

test("two turns of one Grok Build session resolve to the same client session id", () => {
  const turn = (requestId: string) =>
    new Headers({ "x-grok-session-id": "grok-session-2", "x-grok-req-id": requestId });
  assert.equal(resolveClientSessionId(turn("req-a"), {}), "grok-session-2");
  assert.equal(resolveClientSessionId(turn("req-b"), {}), "grok-session-2");
});

test("the call-log snapshot (plain header record) carries the Grok Build session id", () => {
  assert.equal(
    clientSessionIdFromRawRequest({
      headers: { "x-grok-session-id": "grok-session-3", "content-type": "application/json" },
      body: {},
    }),
    "grok-session-3"
  );
});

test("a long x-grok-session-id is cut to the stored id length", () => {
  const id = resolveClientSessionId(new Headers({ "x-grok-session-id": "g".repeat(300) }), {});
  assert.equal(id?.length, 128);
});

test("per-request Grok Build ids are not session ids", () => {
  assert.equal(
    resolveClientSessionId(
      new Headers({ "x-grok-req-id": "req-only", "x-grok-turn-idx": "4" }),
      {}
    ),
    null
  );
});
