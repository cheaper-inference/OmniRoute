import test from "node:test";
import assert from "node:assert/strict";

const { findCatalogRegistryModel } =
  await import("../../src/app/api/v1/models/catalogRegistryLookup.ts");

const rows = [
  { id: "deepseek/deepseek-v4.1-flash" },
  { id: "Qwen/Qwen3.6-Plus" },
  { id: "own:free" },
];

test("an exact registry id returns its row", () => {
  assert.equal(findCatalogRegistryModel(rows, "cmd", "Qwen/Qwen3.6-Plus"), rows[1]);
  assert.equal(findCatalogRegistryModel(rows, "openrouter", "Qwen/Qwen3.6-Plus"), rows[1]);
});

test("a Command Code :free id falls back to its base row", () => {
  assert.equal(findCatalogRegistryModel(rows, "cmd", "deepseek/deepseek-v4.1-flash:free"), rows[0]);
  assert.equal(findCatalogRegistryModel(rows, "cmd", "deepseek/deepseek-v4.1-flash:FREE"), rows[0]);
});

test("an exact :free row wins over the base fallback", () => {
  assert.equal(findCatalogRegistryModel(rows, "cmd", "own:free"), rows[2]);
});

test("other providers never fall back from :free", () => {
  assert.equal(
    findCatalogRegistryModel(rows, "openrouter", "deepseek/deepseek-v4.1-flash:free"),
    null
  );
  assert.equal(
    findCatalogRegistryModel(rows, "command-code", "deepseek/deepseek-v4.1-flash:free"),
    null
  );
});

test("an unknown id returns null", () => {
  assert.equal(findCatalogRegistryModel(rows, "cmd", "missing/model"), null);
  assert.equal(findCatalogRegistryModel(rows, "cmd", "missing/model:free"), null);
  assert.equal(findCatalogRegistryModel([], "cmd", "x:free"), null);
});
