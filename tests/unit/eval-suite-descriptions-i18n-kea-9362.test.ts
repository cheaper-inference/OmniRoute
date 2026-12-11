import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import * as builtinSuites from "../../src/lib/evals/evalRunner/builtinSuites.ts";
import {
  BUILTIN_EVAL_SUITE_DESCRIPTION_KEYS,
  builtinEvalSuiteDescriptionKey,
} from "../../src/app/(dashboard)/dashboard/usage/components/evalSuiteDescriptions.ts";

// KEA-9362: the built-in eval suite descriptions were English literals rendered as-is in every
// locale. The dashboard now shows them through usage.* message keys.
const en = JSON.parse(fs.readFileSync("src/i18n/messages/en.json", "utf8"));

type Suite = { id: string; description?: string };
const suites: Suite[] = Object.values(builtinSuites).filter(
  (value): value is Suite =>
    !!value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    typeof (value as Suite).id === "string"
);

test("every built-in suite has a usage.* description key whose English matches the suite", () => {
  assert.ok(suites.length >= 7, "found " + suites.length + " built-in suites");
  for (const suite of suites) {
    const key = BUILTIN_EVAL_SUITE_DESCRIPTION_KEYS[suite.id];
    assert.ok(key, "no description key for " + suite.id);
    assert.equal(en.usage[key], suite.description, suite.id);
  }
});

test("custom suites keep their own description", () => {
  assert.equal(builtinEvalSuiteDescriptionKey({ id: "golden-set", source: "custom" }), null);
  assert.equal(builtinEvalSuiteDescriptionKey({ id: "my-suite", source: "builtin" }), null);
  assert.equal(
    builtinEvalSuiteDescriptionKey({ id: "golden-set", source: "builtin" }),
    BUILTIN_EVAL_SUITE_DESCRIPTION_KEYS["golden-set"]
  );
});
