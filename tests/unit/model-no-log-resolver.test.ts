import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-model-no-log-"));
process.env.DATA_DIR = TEST_DATA_DIR;

// Per-model noLog resolver: custom row wins, per-protocol wins, unset = undefined.
const core = await import("../../src/lib/db/core.ts");
const compat = await import("../../src/lib/db/models/compat.ts");
const models = await import("../../src/lib/db/models.ts");
const { deepMergeCompatByProtocol, mergeModelCompatOverride, readCompatList } = compat;
const { getModelNoLog } = models;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("deepMergeCompatByProtocol merges noLog per protocol", () => {
  const merged = deepMergeCompatByProtocol(undefined, {
    openai: { noLog: true },
    claude: { noLog: false },
  });
  assert.equal(merged.openai?.noLog, true);
  assert.equal(merged.claude?.noLog, false);
  // null unsets
  const unmerged = deepMergeCompatByProtocol(merged, {
    openai: { noLog: null },
  });
  assert.equal(unmerged.openai?.noLog, undefined);
});

test("mergeModelCompatOverride persists top-level noLog and keeps row", () => {
  // Store contract: `true` persists, `null` unsets and (when empty) drops the row.
  // If the DB layer is unavailable the store functions themselves throw BEFORE
  // any write, so the assertions below are still the only success path.
  mergeModelCompatOverride("openai", "gpt-test-nolog", { noLog: true });
  const list = readCompatList("openai");
  const entry = list.find((e: { id: string }) => e.id === "gpt-test-nolog");
  assert.ok(entry, "compat override row was written");
  assert.equal(entry.noLog, true);
  // null unsets back to the logging default and drops the empty row.
  mergeModelCompatOverride("openai", "gpt-test-nolog", { noLog: null });
  const after = readCompatList("openai");
  assert.equal(after.find((e: { id: string }) => e.id === "gpt-test-nolog")?.noLog, undefined);
});

test("getModelNoLog precedence: custom wins, per-protocol wins, unset = undefined", async () => {
  // No explicit flag anywhere returns undefined (falls through in the OR).
  assert.equal(getModelNoLog("openai", "gpt-nonexistent-model-xyz"), undefined);

  // Per-protocol override wins over top-level compat override.
  mergeModelCompatOverride("openai", "gpt-proto-nolog", {
    noLog: false,
    compatByProtocol: { claude: { noLog: true } },
  });
  assert.equal(getModelNoLog("openai", "gpt-proto-nolog", "openai"), false);
  assert.equal(getModelNoLog("openai", "gpt-proto-nolog", "claude"), true);
  mergeModelCompatOverride("openai", "gpt-proto-nolog", {
    noLog: null,
    compatByProtocol: { claude: { noLog: null } },
  });
  assert.equal(getModelNoLog("openai", "gpt-proto-nolog", "claude"), undefined);
});
