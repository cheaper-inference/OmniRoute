import assert from "node:assert/strict";
import test from "node:test";

import {
  collectModel,
  parseModelsSpec,
  resolveComboModels,
} from "../../bin/cli/commands/comboModels.mjs";

test("comboModels rejects broken JSON without treating its fragments as CSV", () => {
  assert.throws(() => parseModelsSpec(' ["p/a", '), /--models: invalid JSON array/);
  assert.deepEqual(parseModelsSpec("  "), []);
  assert.deepEqual(resolveComboModels(), []);
});

test("comboModels reports the one-based position and cause of malformed structured entries", () => {
  for (const [entry, reason] of [
    [null, /must be a string or a JSON object/],
    [[], /must be a string or a JSON object/],
    ["  ", /empty model string/],
    [{ kind: "combo-ref", comboName: " " }, /non-empty "comboName"/],
    [{ kind: "combo-ref" }, /non-empty "comboName"/],
    [{ kind: "other" }, /unknown "kind" value "other"/],
    [{ kind: "model", model: " " }, /non-empty "model"/],
    [{ model: "a", providerId: 1 }, /"providerId" must be a string/],
    [{ model: "a", provider: false }, /"provider" must be a string/],
  ] as const) {
    assert.throws(
      () => parseModelsSpec(JSON.stringify(["p/a", entry])),
      (error: unknown) => {
        assert.ok(error instanceof Error);
        assert.match(error.message, /--models entry #2:/);
        assert.match(error.message, reason);
        return true;
      }
    );
  }
});

test("comboModels applies the 300 character limit after trimming in both option forms", () => {
  const limit = "x".repeat(300);
  assert.deepEqual(parseModelsSpec(" , " + limit + " , "), [limit]);
  assert.throws(
    () => parseModelsSpec(limit + "x"),
    /entry #1: model string exceeds 300 characters/
  );
  assert.throws(
    () => resolveComboModels({ model: ["p/a", limit + "x"] }),
    /entry #2: model string exceeds 300 characters/
  );
});

test("comboModels appends repeated model flags after structured combo references in input order", () => {
  const repeated: string[] = [];
  collectModel(" p/a ", repeated);
  collectModel("q/b", repeated);
  const ref = { kind: "combo-ref", comboName: "fallback", weight: 30 };
  assert.deepEqual(resolveComboModels({ models: JSON.stringify([ref]), model: repeated }), [
    ref,
    "p/a",
    "q/b",
  ]);
});
