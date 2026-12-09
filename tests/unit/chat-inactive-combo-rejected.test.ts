/**
 * A combo switched off in the dashboard (`isActive: false`) must not serve chat
 * traffic. It was hidden from /v1/models and rejected on the model/web endpoint
 * combos, but the chat path (/v1/chat/completions, /v1/messages, /v1/responses)
 * resolved it by name and dispatched it anyway. It must be rejected explicitly —
 * not treated as "no combo", which would let a same-named provider model answer.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-inactive-combo-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "inactive-combo-test-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { resolveChatCombo } =
  await import("../../src/sse/handlers/chat/reservedAutoComboRouting.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const notAuto = {
  model: "",
  isAutoRouting: false,
  recognizedBuiltInAuto: false,
  response: null,
};

function resolve(model: string) {
  return resolveChatCombo(
    new Request("http://localhost/v1/chat/completions", { method: "POST" }),
    null,
    { ...notAuto, model },
    { modelStr: model, reasoningDecision: null }
  );
}

test("an inactive combo is rejected on the chat path instead of being dispatched", async () => {
  await combosDb.createCombo({
    name: "claude-opus-5-5",
    strategy: "priority",
    models: [{ model: "anthropic/claude-opus-5-5" }],
    isActive: false,
  });
  invalidateDbCache("combos");

  const result = await resolve("claude-opus-5-5");
  assert.ok(result instanceof Response, "a disabled combo must produce a response, not a combo");
  assert.equal(result.status, 400);
  const body = await result.json();
  assert.match(JSON.stringify(body), /inactive/i);
});

test("an active combo still resolves", async () => {
  await combosDb.createCombo({
    name: "active-combo",
    strategy: "priority",
    models: [{ model: "openai/gpt-4.1" }],
  });
  invalidateDbCache("combos");

  const result = await resolve("active-combo");
  assert.ok(!(result instanceof Response));
  assert.equal((result as { combo: { name: string } }).combo.name, "active-combo");
});

test("re-enabling the combo restores routing", async () => {
  const combo = await combosDb.getComboByName("claude-opus-5-5");
  assert.ok(combo);
  await combosDb.updateCombo(String(combo.id), { isActive: true });
  invalidateDbCache("combos");

  const result = await resolve("claude-opus-5-5");
  assert.ok(!(result instanceof Response));
  assert.equal((result as { combo: { name: string } }).combo.name, "claude-opus-5-5");
});
