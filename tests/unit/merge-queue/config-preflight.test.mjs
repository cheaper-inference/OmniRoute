// omni-queue pre-admission: the optional `preflight` block of config/merge-queue/config.json
// (scripts/merge-queue/config.mjs, validatePreflight). Left out, or `enabled: false`, is off.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_CONFIG_PATH,
  PREFLIGHT_CONCURRENCY_MAX,
  PREFLIGHT_DEFAULTS,
  REUSE_MAX_AGE_LIMIT_MINUTES,
  loadConfig,
  validateConfig,
} from "../../../scripts/merge-queue/config.mjs";
import { ABANDONED_LIMIT } from "../../../scripts/merge-queue/contracts.mjs";

const shipped = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));
const FULL = Object.freeze({
  enabled: false,
  checks: ["Lint", "Candidate Pre-flight (static)"],
  maxAgeMinutes: 60,
  maxPendingMinutes: 30,
  concurrency: 4,
});
const validate = (preflight, extra = {}) => validateConfig({ ...shipped, ...extra, preflight });
const errorsOf = (preflight, extra) => validate(preflight, extra).errors;
const range = (key, min, max) => [`preflight.${key}: expected integer in [${min}, ${max}]`];

test("the shipped config has preflight off", () => {
  const { preflight } = loadConfig();
  assert.ok(preflight === undefined || preflight.enabled === false, JSON.stringify(preflight));
});

test("a config without the block is valid, and its key stays absent", () => {
  const without = { ...shipped };
  delete without.preflight;
  const result = validateConfig(without);
  assert.deepEqual(result.errors, []);
  assert.equal(Object.hasOwn(result.config, "preflight"), false);
});

test("preflight.enabled is required with the block: exactly false, shadow or true", () => {
  for (const enabled of [false, "shadow", true]) {
    const result = validate({ ...FULL, enabled });
    assert.deepEqual(result.errors, [], String(enabled));
    assert.equal(result.config.preflight.enabled, enabled);
  }
  const withoutEnabled = { ...FULL };
  delete withoutEnabled.enabled;
  assert.deepEqual(errorsOf(withoutEnabled), [
    'preflight.enabled: expected false, "shadow" or true',
  ]);
  for (const enabled of ["true", "false", "on", "live", 1, 0, null, []]) {
    assert.deepEqual(
      errorsOf({ ...FULL, enabled }),
      ['preflight.enabled: expected false, "shadow" or true'],
      JSON.stringify(enabled)
    );
  }
});

test("the other keys of the block have defaults", () => {
  assert.deepEqual(PREFLIGHT_DEFAULTS, {
    checks: ["Lint", "Candidate Pre-flight (static)"],
    maxAgeMinutes: 60,
    maxPendingMinutes: 30,
    concurrency: 4,
  });
  const result = validate({ enabled: "shadow" });
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.config.preflight, { enabled: "shadow", ...PREFLIGHT_DEFAULTS });
  // A value that is written wins over its default.
  const own = {
    enabled: true,
    checks: ["Lint"],
    maxAgeMinutes: 90,
    maxPendingMinutes: 45,
    concurrency: 8,
  };
  assert.deepEqual(validate(own).config.preflight, own);
});

test("preflight.checks: not empty, no empty name, no duplicate, every name in deterministicChecks", () => {
  for (const checks of [["Lint"], ["Candidate Pre-flight (static)", "Lint"], ["Quality Ratchet"]]) {
    assert.deepEqual(errorsOf({ ...FULL, checks }), [], JSON.stringify(checks));
  }
  for (const checks of [[], "Lint", null, { 0: "Lint" }]) {
    assert.deepEqual(
      errorsOf({ ...FULL, checks }),
      ["preflight.checks: expected a non-empty array of check names"],
      JSON.stringify(checks)
    );
  }
  for (const empty of ["", "  ", 5, null]) {
    assert.deepEqual(
      errorsOf({ ...FULL, checks: ["Lint", empty] }),
      ["preflight.checks[1]: expected a non-empty check name"],
      JSON.stringify(empty)
    );
  }
  assert.deepEqual(errorsOf({ ...FULL, checks: ["Lint", "Lint"] }), [
    "preflight.checks: duplicate check names",
  ]);
  // Only a check the queue already takes as proof of a red: never a required or aggregate
  // check (Gate / CI), an advisory one (SonarQube), nor a job that is none of them.
  for (const name of ["Gate / CI", "SonarQube", "Fast Quality Gates", "lint"]) {
    assert.deepEqual(
      errorsOf({ ...FULL, checks: ["Lint", name] }),
      [`preflight.checks[1]: ${JSON.stringify(name)} must be one of deterministicChecks`],
      name
    );
  }
  // The default list is held to the same rule. The message names the check: with a block that
  // leaves `checks` out, the index alone would point into a list the file does not have.
  assert.deepEqual(errorsOf({ enabled: false }, { deterministicChecks: ["Lint"] }), [
    'preflight.checks[1]: "Candidate Pre-flight (static)" must be one of deterministicChecks',
  ]);
  const noList = { ...shipped };
  delete noList.deterministicChecks;
  assert.deepEqual(validateConfig({ ...noList, preflight: { enabled: false } }).errors, [
    'preflight.checks[0]: "Lint" must be one of deterministicChecks',
    'preflight.checks[1]: "Candidate Pre-flight (static)" must be one of deterministicChecks',
  ]);
});

test("preflight.maxAgeMinutes: an integer from 5 to 1440", () => {
  assert.equal(REUSE_MAX_AGE_LIMIT_MINUTES, 1440);
  for (const maxAgeMinutes of [5, 60, 1440]) {
    assert.deepEqual(errorsOf({ ...FULL, maxAgeMinutes }), [], String(maxAgeMinutes));
  }
  for (const maxAgeMinutes of [4, 1441, 0, -60, 60.5, "60", null]) {
    assert.deepEqual(
      errorsOf({ ...FULL, maxAgeMinutes }),
      range("maxAgeMinutes", 5, 1440),
      JSON.stringify(maxAgeMinutes)
    );
  }
});

test("preflight.maxPendingMinutes: an integer from 10 to 240", () => {
  for (const maxPendingMinutes of [10, 30, 240]) {
    assert.deepEqual(errorsOf({ ...FULL, maxPendingMinutes }), [], String(maxPendingMinutes));
  }
  for (const maxPendingMinutes of [9, 241, 0, 30.5, "30", null]) {
    assert.deepEqual(
      errorsOf({ ...FULL, maxPendingMinutes }),
      range("maxPendingMinutes", 10, 240),
      JSON.stringify(maxPendingMinutes)
    );
  }
});

test("preflight.concurrency: an integer from 1 to 16, below the abandoned candidates the state keeps", () => {
  assert.equal(PREFLIGHT_CONCURRENCY_MAX, 16);
  // More than 20 abandoned at once would let runs end unread: one tick abandons at most these.
  assert.ok(PREFLIGHT_CONCURRENCY_MAX < ABANDONED_LIMIT);
  for (const concurrency of [1, 4, 16]) {
    assert.deepEqual(errorsOf({ ...FULL, concurrency }), [], String(concurrency));
  }
  for (const concurrency of [0, 17, -1, 2.5, "4", null]) {
    assert.deepEqual(
      errorsOf({ ...FULL, concurrency }),
      range("concurrency", 1, 16),
      JSON.stringify(concurrency)
    );
  }
});

test("any other key inside the block is refused, and the block is an object", () => {
  assert.deepEqual(errorsOf({ ...FULL, check: ["Lint"], lanes: true }), [
    "preflight.check: unknown key",
    "preflight.lanes: unknown key",
  ]);
  for (const block of [false, true, "shadow", null, [], 4]) {
    assert.deepEqual(errorsOf(block), ["preflight: expected object"], JSON.stringify(block));
  }
});

test("preflight on or in shadow is refused together with dependsOn", () => {
  const refused =
    "preflight.enabled: must be false while dependsOn is true " +
    "(a preflight tests a PR alone, without the PRs it depends on)";
  for (const enabled of [true, "shadow"]) {
    assert.deepEqual(
      errorsOf({ ...FULL, enabled }, { dependsOn: true }),
      [refused],
      String(enabled)
    );
    // Without dependsOn, or with it off, the same block is valid.
    assert.deepEqual(errorsOf({ ...FULL, enabled }, { dependsOn: false }), [], String(enabled));
    const without = { ...shipped, preflight: { ...FULL, enabled } };
    delete without.dependsOn;
    assert.deepEqual(validateConfig(without).errors, [], String(enabled));
  }
  // Off is compatible with dependsOn, and so is a config without the block.
  assert.deepEqual(errorsOf({ ...FULL, enabled: false }, { dependsOn: true }), []);
  const noBlock = { ...shipped, dependsOn: true };
  delete noBlock.preflight;
  assert.deepEqual(validateConfig(noBlock).errors, []);
  // A value of `enabled` that is refused anyway gets its own message only.
  assert.deepEqual(errorsOf({ ...FULL, enabled: "on" }, { dependsOn: true }), [
    'preflight.enabled: expected false, "shadow" or true',
  ]);
});
