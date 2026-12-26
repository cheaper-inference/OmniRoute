import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-copilot-combo-status-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getCopilotTool } = await import("../../src/lib/copilot/tools.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the copilot combo list marks a combo saved without isActive as active", async () => {
  const list = getCopilotTool("listCombos");
  assert.ok(list);

  // The dashboard create schema has no isActive field, so a new combo is stored without one.
  await combosDb.createCombo({
    name: "dashboard-default",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
  });
  await combosDb.createCombo({
    name: "switched-off",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
    isActive: false,
  });
  await combosDb.createCombo({
    name: "switched-on",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
    isActive: true,
  });

  const output = await list.handler({});

  assert.match(output, /^✅ \*\*dashboard-default\*\*/m);
  assert.match(output, /^⛔ \*\*switched-off\*\*/m);
  assert.match(output, /^✅ \*\*switched-on\*\*/m);
});
