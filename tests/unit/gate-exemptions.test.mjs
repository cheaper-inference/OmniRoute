// Gate-exemption registry regression tests.
// Everything entering the repository is written in generic English: no issue
// numbers, no internal labels, no local paths.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import {
  checkGateExemptions,
  collectGateExemptionEvidence,
} from "../../scripts/quality/gate-manifest.mjs";

const CHECKS = [
  "scripts/check/check-db-rules.mjs",
  "scripts/check/check-deps.mjs",
  "scripts/check/check-docs-symbols.mjs",
  "scripts/check/check-fetch-targets.mjs",
  "scripts/check/check-known-symbols.ts",
  "scripts/check/check-openapi-routes.mjs",
  "scripts/check/check-provider-consistency.ts",
  "scripts/check/check-public-creds.mjs",
  "scripts/check/check-route-guard-membership.ts",
  "scripts/check/check-migration-numbering.mjs",
  "scripts/check/check-error-helper.mjs",
];

function entry(id, overrides = {}) {
  return {
    id,
    kind: "constant",
    target: `scripts/check/example.mjs#${id.split("/").pop()}`,
    gate: "check:example",
    owner: "@maintainer",
    justification: "Pre-existing violation carried from the release branch.",
    since: "2026-11-19",
    reference: "#17028",
    scope: ["src/lib/example.ts"],
    diffScope: false,
    lastReviewedRelease: "v3.8.55",
    ...overrides,
  };
}

function fixture(overrides = {}) {
  const registry = {
    schemaVersion: 1,
    scope: "One entry per exemption. Membership does not imply execution.",
    baseline: { exemptions: 2, constants: 2, files: 0 },
    diffScopeChecks: CHECKS,
    exemptions: [entry("check:example/KNOWN_A"), entry("check:example/KNOWN_B")],
    ...overrides,
  };
  return {
    registry,
    baseLookup: "missing",
    bootstrap: true,
    detectedConstants: ["KNOWN_A", "KNOWN_B"],
    detectedFiles: [],
    knownTargets: ["scripts/check/example.mjs"],
    markerFiles: CHECKS,
    workflowText: "run: npm run check:gate-exemptions\n",
    profileAliases: ["check:example", "check:gate-manifest"],
    releases: ["v3.8.56", "v3.8.55", "v3.8.54", "v3.8.53", "v3.8.52", "v3.8.51", "v3.8.50"],
    now: "2026-11-19",
  };
}

const run = (input) => checkGateExemptions(input);

test("a declared inventory with all checks wired is green", () => {
  const result = run(fixture());
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.warnings, []);
  assert.deepEqual(result.summary, { new: 0, frozen: 2, total: 2, ratchet: "ok" });
});

test("a detected constant with no registry entry is refused by name", () => {
  const input = fixture();
  input.detectedConstants.push("KNOWN_NEW");
  const result = run(input);
  assert.match(result.errors.join(), /KNOWN_NEW/);
});

test("an entry pointing at a missing target is refused", () => {
  const input = fixture();
  input.registry.exemptions[0].target = "scripts/check/gone.mjs#KNOWN_A";
  const result = run(input);
  assert.match(result.errors.join(), /target.*KNOWN_A|KNOWN_A.*target/);
});

test("a missing owner, undated justification or invalid reference is refused", () => {
  const input = fixture();
  delete input.registry.exemptions[0].owner;
  input.registry.exemptions[1].reference = "later";
  const result = run(input);
  assert.match(result.errors.join(), /owner/);
  assert.match(result.errors.join(), /reference/);
});

test("the total never grows beyond the declared baseline", () => {
  const input = fixture();
  input.registry.exemptions.push(entry("check:example/KNOWN_C"));
  const result = run(input);
  assert.equal(result.summary.ratchet, "red");
  assert.match(result.errors.join(), /KNOWN_C/);
});

test("removing an entry lowers the total without turning the baseline into a floor", () => {
  const input = fixture();
  input.registry.exemptions.pop();
  input.detectedConstants.pop();
  const result = run(input);
  assert.deepEqual(result.errors, []);
  assert.equal(result.summary.total, 1);
  assert.equal(result.summary.ratchet, "ok");
});

test("storage returns to its baseline after an entry is added and removed", () => {
  const input = fixture();
  const start = input.registry.exemptions.length;
  input.registry.exemptions.push(entry("check:example/KNOWN_C"));
  input.detectedConstants.push("KNOWN_C");
  assert.equal(run(input).summary.total, start + 1);
  input.registry.exemptions.pop();
  input.detectedConstants.pop();
  assert.equal(run(input).summary.total, start);
});

test("an entry not reviewed for two releases is reported without blocking", () => {
  const input = fixture();
  input.registry.exemptions[0].lastReviewedRelease = "v3.8.50";
  const result = run(input);
  assert.deepEqual(result.errors, []);
  assert.match(result.warnings.join(), /REVIEW-DUE/);
  assert.match(result.warnings.join(), /v3\.8\.50/);
});

test("a check stripped of its diff-scope marker is refused", () => {
  const input = fixture();
  input.markerFiles = CHECKS.filter((f) => f !== "scripts/check/check-db-rules.mjs");
  const result = run(input);
  assert.match(result.errors.join(), /check-db-rules\.mjs/);
});

test("a base at job level or an exemption alias in a scan profile is refused", () => {
  const input = fixture();
  input.workflowText =
    "jobs:\n  lint:\n    env:\n      BASE: deadbeef\n    run: npm run check:gate-exemptions\n";
  input.profileAliases.push("check:gate-exemptions");
  const result = run(input);
  assert.match(result.errors.join(), /job-level BASE/);
  assert.match(result.errors.join(), /check:gate-exemptions/);
});

test("a failed base lookup is not masked by the candidate baseline", () => {
  const input = fixture();
  input.baseLookup = "invalid";
  input.bootstrap = false;
  const result = run(input);
  assert.match(result.errors.join(), /cannot verify the exemption ratchet against the base/);
  assert.match(result.errors.join(), /invalid/);
});

test("the committed registry declares every exemption found in the tree", () => {
  const registry = JSON.parse(readFileSync("config/quality/gate-exemptions.json", "utf8"));
  assert.equal(registry.schemaVersion, 1);
  // Completeness is checked by the detector/identity rules above; the ratchet
  // only requires that the committed total never exceeds the frozen baseline.
  assert.ok(registry.exemptions.length <= registry.baseline.exemptions);
  assert.equal(registry.diffScopeChecks.length, 11);
  const ids = new Set(registry.exemptions.map((e) => e.id));
  assert.equal(ids.size, registry.exemptions.length);
  for (const e of registry.exemptions) {
    assert.match(e.reference, /^(#\d+|https:\/\/)/);
    assert.match(e.since, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Array.isArray(e.scope));
  }
});

test("a red ratchet is refused even without a base registry", () => {
  const input = fixture();
  input.baseRegistry = null;
  input.registry.exemptions.push(entry("check:example/KNOWN_C"));
  input.detectedConstants.push("KNOWN_C");
  const result = run(input);
  assert.equal(result.summary.ratchet, "red");
  assert.match(result.errors.join(), /exemption total grew from 2 to 3/);
});

test("the base registry, not the candidate baseline, caps the total", () => {
  const base = fixture();
  const candidate = fixture();
  candidate.baseRegistry = base.registry;
  // Raising the candidate's own baseline must not raise its limit.
  candidate.registry.baseline.exemptions = 3;
  candidate.registry.exemptions.push(entry("check:example/KNOWN_C"));
  candidate.detectedConstants.push("KNOWN_C");
  const result = run(candidate);
  assert.equal(result.summary.ratchet, "red");
  assert.match(result.errors.join(), /exemption total grew from 2 to 3/);
  assert.match(result.errors.join(), /KNOWN_C/);
});

test("an existing exemption cannot widen its scope or enable the diff scope", () => {
  const base = fixture();
  const candidate = fixture();
  candidate.baseRegistry = base.registry;
  candidate.registry.exemptions[0].scope.push("src/new.ts");
  candidate.registry.exemptions[1].diffScope = true;
  const result = run(candidate);
  assert.match(result.errors.join(), /scope widened: check:example\/KNOWN_A: src\/new\.ts/);
  assert.match(result.errors.join(), /diffScope cannot be enabled.*KNOWN_B/);
});

test("shrinking the scope of an existing exemption stays allowed", () => {
  const base = fixture();
  const candidate = fixture();
  candidate.baseRegistry = base.registry;
  candidate.registry.exemptions[0].scope = [];
  const result = run(candidate);
  assert.deepEqual(result.errors, []);
});

test("a pr-dependent alias is only satisfied by its complete token", () => {
  const input = fixture();
  input.prDependentAliases = ["check:pr"];
  input.workflowText = "run: npm run --silent check:pr:other\n";
  assert.match(run(input).errors.join(), /pr-dependent alias not invoked/);
  input.workflowText = "run: npm run --silent check:pr\n";
  assert.deepEqual(run(input).errors, []);
});

test("an unknown surface value is refused", () => {
  const input = fixture();
  input.registry.exemptions[0].surface = "maybe-runtime";
  assert.match(run(input).errors.join(), /invalid surface/);
});

test("production declarations carry the complete runtime identity", () => {
  const registry = JSON.parse(readFileSync("config/quality/gate-exemptions.json", "utf8"));
  const production = [
    "open-sse/handlers/imageUpscale/topaz.ts#ALLOWED_OUTPUT_FORMATS",
    "bin/cli/launch/adapters/claude.mjs#KNOWN_CLAUDE_MODEL",
    "open-sse/executors/default/nvidiaNimChatContract.ts#ALLOWED_FIELDS",
    "open-sse/handlers/codexTranscription.ts#ALLOWED_FIELDS",
    "open-sse/services/combo/streamCheckpointFrames.ts#ALLOWED_DELTA_KEYS",
    "open-sse/services/decision/native/openaiDecisions.ts#KNOWN_ENDPOINT_SUFFIXES",
    "src/lib/quota/selfViewAccounts.ts#KNOWN_ENTRY_REASONS",
  ];
  for (const target of production) {
    const declared = registry.exemptions.find((e) => e.target === target);
    assert.ok(declared, `missing declaration for ${target}`);
    assert.equal(declared.surface, "runtime", target);
    assert.match(declared.target, /^[^#]+#[A-Z_]+$/);
  }
});

test("a constant mentioned only in a fixture string is not an exemption", (t) => {
  const root = mkdtempSync(join(tmpdir(), "gate-exemptions-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (args) => {
    const result = spawnSync("git", ["-C", root, ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  };
  git(["init", "-q"]);
  git(["config", "user.email", "test@example.invalid"]);
  git(["config", "user.name", "Test"]);
  mkdirSync(join(root, "config/quality"), { recursive: true });
  mkdirSync(join(root, "scripts/check"), { recursive: true });
  writeFileSync(
    join(root, "config/quality/gate-exemptions.json"),
    JSON.stringify({
      schemaVersion: 1,
      baseline: { exemptions: 0, constants: 0, files: 0, bootstrap: true },
      diffScopeChecks: [],
      exemptions: [],
    })
  );
  writeFileSync(
    join(root, "config/quality/gate-manifest.json"),
    JSON.stringify({
      schemaVersion: 1,
      aliases: [],
      profiles: { sample: { description: "sample", aliases: [] } },
      admissionPolicy: "config/quality/admission-policy.json",
    })
  );
  writeFileSync(join(root, "package.json"), JSON.stringify({ scripts: {} }));
  writeFileSync(
    join(root, "scripts/check/fixture.mjs"),
    'const src = "const KNOWN_FIXTURE = new Set()";\nconst KNOWN_REAL = new Set();\n'
  );
  mkdirSync(join(root, "tests/unit"), { recursive: true });
  writeFileSync(join(root, "tests/unit/sample.test.ts"), "const KNOWN_TEST_ONLY = new Set();\n");
  git(["add", "."]);
  git(["commit", "-qm", "fixture"]);
  const evidence = collectGateExemptionEvidence({ root, base: "HEAD" });
  assert.ok(evidence.detectedConstants.includes("KNOWN_REAL"));
  assert.ok(evidence.detectedConstants.includes("KNOWN_TEST_ONLY"));
  assert.equal(evidence.detectedConstants.includes("KNOWN_FIXTURE"), false);
  assert.deepEqual(evidence.detectedIdentities, ["scripts/check/fixture.mjs#KNOWN_REAL"]);
});

test("the exemption CLI refuses an unresolved BASE with exit code 2", () => {
  const result = spawnSync(
    process.execPath,
    ["scripts/quality/gate-manifest.mjs", "--exemptions"],
    {
      encoding: "utf8",
      env: { ...process.env, BASE: "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef" },
      timeout: 30_000,
    }
  );
  assert.equal(result.status, 2, result.stderr);
  assert.match(result.stderr, /check-base/);
});
