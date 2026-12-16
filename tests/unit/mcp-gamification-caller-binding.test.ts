// gamification_transfer debits the authenticated caller, not the key id written into the
// tool arguments. A caller with manage scope may still move tokens for another key.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-gamification-bind-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "gamification-bind-secret";

const core = await import("../../src/lib/db/core.ts");
const gamificationDb = await import("../../src/lib/db/gamification.ts");
const { gamificationTools } = await import("../../open-sse/mcp-server/tools/gamificationTools.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

type Extra = { authInfo?: { clientId?: string; scopes?: string[] } };
type ToolHandler = (
  args: Record<string, unknown>,
  extra?: Extra
) => Promise<Record<string, unknown>>;

const tool = (name: string) => {
  const found = gamificationTools.find((t) => t.name === name);
  assert.ok(found, `tool ${name} is registered`);
  return found.handler as unknown as ToolHandler;
};

const caller = (clientId: string, scopes: string[] = ["write:gamification"]): Extra => ({
  authInfo: { clientId, scopes },
});

function credit(keyId: string, amount: number) {
  // The ledger has no mint call; a transfer from the sentinel source seeds a balance.
  const instance = core.getDbInstance();
  instance
    .prepare(
      "INSERT INTO token_ledger (from_api_key_id, to_api_key_id, amount, reason, idempotency_key) VALUES (?, ?, ?, ?, ?)"
    )
    .run("seed", keyId, amount, "seed", `seed-${keyId}-${amount}-${Math.random()}`);
}

test.beforeEach(() => {
  core.getDbInstance().prepare("DELETE FROM token_ledger").run();
});

test("a write-scoped caller cannot debit another key", async () => {
  credit("key-A", 100);
  const result = await tool("gamification_transfer")(
    { fromApiKeyId: "key-A", toApiKeyId: "key-B", amount: 50 },
    caller("key-B")
  );
  assert.equal(result.success, false);
  assert.equal(gamificationDb.getBalance("key-A"), 100, "the other key balance is unchanged");
  assert.equal(gamificationDb.getBalance("key-B"), 0);
});

test("the caller can still move its own tokens", async () => {
  credit("key-B", 100);
  const result = await tool("gamification_transfer")(
    { fromApiKeyId: "key-B", toApiKeyId: "key-C", amount: 40 },
    caller("key-B")
  );
  assert.equal(result.success, true);
  assert.equal(gamificationDb.getBalance("key-B"), 60);
  assert.equal(gamificationDb.getBalance("key-C"), 40);
});

test("a manage-scoped caller can move tokens between other keys", async () => {
  credit("key-A", 100);
  const result = await tool("gamification_transfer")(
    { fromApiKeyId: "key-A", toApiKeyId: "key-C", amount: 30 },
    caller("key-admin", ["manage"])
  );
  assert.equal(result.success, true);
  assert.equal(gamificationDb.getBalance("key-A"), 70);
});

test("control: a local call with no authenticated caller keeps the explicit argument", async () => {
  credit("key-A", 100);
  const result = await tool("gamification_transfer")(
    { fromApiKeyId: "key-A", toApiKeyId: "key-C", amount: 10 },
    undefined
  );
  assert.equal(result.success, true);
  assert.equal(gamificationDb.getBalance("key-A"), 90);
});

test("a write-scoped caller cannot create an invite in another key's name", async () => {
  const result = await tool("gamification_invite")(
    { apiKeyId: "key-A", maxUses: 1 },
    caller("key-B")
  );
  assert.ok(result.error, "the call is refused");
  assert.equal(result.code, undefined);
});

test("the caller can create an invite for its own key", async () => {
  const result = await tool("gamification_invite")(
    { apiKeyId: "key-B", maxUses: 1 },
    caller("key-B")
  );
  assert.equal(typeof result.code, "string");
});
