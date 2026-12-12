// omni-queue config: a check is never both advisory and deterministic. A failure of an advisory
// check never makes a candidate red (checks.evaluateChecks), so it is never a failure the queue
// classifies; listing it in deterministicChecks would only say it could be.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { validateConfig } from "../../../scripts/merge-queue/config.mjs";

const raw = JSON.parse(
  readFileSync(new URL("../../../config/merge-queue/config.json", import.meta.url), "utf8")
);
/**
 * The shipped config without its `preflight` block. The tests below rewrite
 * `deterministicChecks`, and every check of `preflight.checks` must be one of those
 * (config-preflight.test.mjs): with the block left in, each would get that refusal too.
 */
const clone = () => {
  const config = structuredClone(raw);
  delete config.preflight;
  return config;
};

test("the shipped config lists no check as both advisory and deterministic", () => {
  assert.deepEqual(validateConfig(raw).errors, []);
  const both = raw.deterministicChecks.filter((name) => raw.advisoryChecks.includes(name));
  assert.deepEqual(both, []);
});

test("a deterministic check that is an advisory check is refused, by index", () => {
  const config = clone();
  config.advisoryChecks = ["Docs Lint", "Prose"];
  config.deterministicChecks = ["Lint", "Prose", "Docs Lint"];
  const result = validateConfig(config);
  assert.equal(result.ok, false);
  assert.deepEqual(result.errors, [
    "deterministicChecks[1]: must not be an advisory check",
    "deterministicChecks[2]: must not be an advisory check",
  ]);
});

test("names are compared as written, like the required and aggregate refusal", () => {
  const config = clone();
  config.advisoryChecks = ["Prose (1/2)"];
  config.deterministicChecks = ["Prose"];
  assert.deepEqual(validateConfig(config).errors, []);
});

test("a deterministic check that is required and advisory reports each refusal", () => {
  const config = clone();
  config.aggregateChecks = [...config.aggregateChecks, "Summary"];
  config.advisoryChecks = ["Summary"];
  config.deterministicChecks = ["Summary"];
  assert.deepEqual(validateConfig(config).errors, [
    "deterministicChecks[0]: must not be a required or aggregate check",
    "deterministicChecks[0]: must not be an advisory check",
  ]);
});

test("advisoryChecks of the wrong type does not break the deterministic checks", () => {
  const config = clone();
  config.advisoryChecks = "Prose";
  config.deterministicChecks = ["Prose"];
  assert.deepEqual(validateConfig(config).errors, ["advisoryChecks: expected array"]);
});
