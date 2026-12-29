import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const previous = process.env.DATA_DIR;
const directory = mkdtempSync(join(tmpdir(), "vscode-presentation-"));
process.env.DATA_DIR = directory;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getVscodeModelDisplayName, getVscodeModelGroupingKey, resolveVscodeModelMetadata } =
  await import("../../src/lib/vscode/modelPresentation.ts");

test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(directory, { recursive: true, force: true });
});

test("VS Code presentation keeps an empty catalog entry out of named groups", () => {
  assert.equal(resolveVscodeModelMetadata({}), null);
  assert.equal(getVscodeModelDisplayName({}), "unknown");
  assert.equal(getVscodeModelGroupingKey({}), "");
});

test("VS Code presentation resolves a missing ID from root before the display name", () => {
  const root = "sample-model";
  const entry = { root, name: "unrelated" };
  assert.equal(resolveVscodeModelMetadata(entry)?.model, root);
  assert.equal(getVscodeModelGroupingKey(entry), root);
  assert.equal(getVscodeModelDisplayName({ name: "GitHub Copilot Example" }), "GitHub Example");
  assert.equal(getVscodeModelDisplayName({ name: "OpenAI Codex Example" }), "Codex Example");
});

test("VS Code presentation separates service tier labels while grouping by the canonical model", () => {
  const base = { id: "cx/gpt-5.6-sol" };
  const key = getVscodeModelGroupingKey(base);
  assert.ok(key);
  for (const [tier, label] of [
    ["flex", "Flex"],
    ["priority", "Fast"],
  ]) {
    const entry = { id: "gpt-5.6-sol__provider_cx__tier_" + tier };
    assert.equal(getVscodeModelGroupingKey(entry), key);
    assert.ok(getVscodeModelDisplayName(entry).endsWith(" (" + label + ")"));
  }
});
