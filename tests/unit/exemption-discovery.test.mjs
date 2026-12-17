// Runtime-exemption discovery and rule tests.
// Everything entering the repository is written in generic English: no issue
// numbers, no internal labels, no local paths.

import assert from "node:assert/strict";
import test from "node:test";

import {
  checkRuntimeExemptions,
  countRuntimeExemptions,
  discoverRuntimeConstants,
  formatExemptionSummary,
  neutralizationMarker,
  readExemptionRegistry,
} from "../../scripts/check/lib/exemption-proof.mjs";

const ROOT = process.cwd();
const PROOF_TEST = "tests/unit/exemption-neutralization-proof.test.mjs";
const TARGET = "open-sse/services/model.ts#KNOWN_MODEL_IDS";

function registry(overrides = {}) {
  return {
    schemaVersion: 1,
    baseline: { exemptions: 1, constants: 1, files: 0 },
    exemptions: [],
    ...overrides,
  };
}

function runtimeEntry(overrides = {}) {
  return {
    id: "check:gate-manifest/KNOWN_MODEL_IDS",
    kind: "constant",
    target: TARGET,
    surface: "runtime",
    neutralizationProof: {
      test: PROOF_TEST,
      case: "KNOWN_MODEL_IDS rejects an unlisted model",
      neutralValue: "new Set()",
    },
    ...overrides,
  };
}

// Static marker present, deliberately not a behavioural proof.
const present = () => ({ present: true });
const absent = () => ({ present: false, reason: "marker missing" });
const declaration = (name = "KNOWN_MODEL_IDS", file = "open-sse/services/model.ts", line = 80) => [
  { name, file, line },
];

test("discovery anchors declarations across mjs, ts, js and tsx and excludes the diff-scope checks", () => {
  const runtime = discoverRuntimeConstants({ root: ROOT });
  assert.equal(runtime.length, 75);
  assert.equal(new Set(runtime.map((d) => d.name)).size, 71);
  assert.equal(new Set(runtime.map((d) => d.file)).size, 63);

  const tree = discoverRuntimeConstants({ root: ROOT, includeChecks: true });
  assert.equal(tree.length, 90);
  assert.equal(new Set(tree.map((d) => d.name)).size, 86);
  assert.equal(new Set(tree.map((d) => d.file)).size, 73);
});

test("anchoring ignores regex-literal mentions and keeps the tsx and test declarations", () => {
  const tree = discoverRuntimeConstants({ root: ROOT, includeChecks: true });
  const files = new Set(tree.map((d) => d.file));
  const literals = [
    "tests/unit/image-routes-proxy-error-sanitization-15159.test.ts",
    "tests/unit/provider-icon-devin-desktop.test.ts",
  ];
  assert.ok(
    tree.every((d) => !(literals.includes(d.file) && d.name === "KNOWN_MISSING_ERROR_HELPER"))
  );
  assert.ok(!files.has(literals[0]));
  assert.ok(
    tree.some((d) => d.name === "KNOWN_SVGS" && d.file === "src/shared/components/ProviderIcon.tsx")
  );
  assert.ok(
    tree.some(
      (d) =>
        d.name === "KNOWN_WRONG_UNTIL_SKILLS_FACTS_MERGE" &&
        d.file === "tests/unit/agentSkills-route-paths.test.ts"
    )
  );
});

test("a failed declaration scan is reported instead of looking empty", () => {
  assert.throws(
    () => discoverRuntimeConstants({ root: "/no-such-checkout-for-exemption-proof" }),
    /git ls-files failed/
  );
});

test("the committed registry marks exactly the runtime entries with named neutralization proofs", () => {
  const data = readExemptionRegistry(ROOT);
  const constants = data.exemptions.filter((e) => e.kind === "constant");
  const runtimeEntries = data.exemptions.filter((e) => e.surface === "runtime");
  assert.equal(data.exemptions.length, 111);
  assert.equal(constants.length, 90);
  assert.equal(runtimeEntries.length, 71);
  assert.equal(constants.filter((e) => e.surface !== "runtime").length, 19);
  const cases = new Set();
  for (const entry of runtimeEntries) {
    assert.equal(typeof entry.neutralizationProof?.test, "string");
    assert.equal(typeof entry.neutralizationProof?.case, "string");
    assert.equal(typeof entry.neutralizationProof?.neutralValue, "string");
    assert.ok(entry.neutralizationProof.test.length && entry.neutralizationProof.case.length);
    assert.ok(
      !cases.has(entry.neutralizationProof.case),
      `duplicate case: ${entry.neutralizationProof.case}`
    );
    cases.add(entry.neutralizationProof.case);
  }
});

test("every runtime entry carries a full file#name identity that discovery can resolve", () => {
  const data = readExemptionRegistry(ROOT);
  const discovered = new Set(
    discoverRuntimeConstants({ root: ROOT, includeChecks: true }).map((d) => `${d.file}#${d.name}`)
  );
  for (const entry of data.exemptions.filter((e) => e.surface === "runtime")) {
    assert.ok(String(entry.target).includes("#"), `no full identity: ${entry.id}`);
    assert.ok(discovered.has(entry.target), `not discovered: ${entry.target}`);
  }
});

test("countRuntimeExemptions reads the runtime surface and returns to its start after add and remove", () => {
  const data = readExemptionRegistry(ROOT);
  const start = countRuntimeExemptions({ root: ROOT, registry: data });
  assert.equal(start, 71);
  data.exemptions.push(
    runtimeEntry({
      id: "check:gate-manifest/KNOWN_SCRATCH",
      target: "open-sse/scratch.ts#KNOWN_SCRATCH",
    })
  );
  assert.equal(countRuntimeExemptions({ root: ROOT, registry: data }), start + 1);
  data.exemptions.pop();
  assert.equal(countRuntimeExemptions({ root: ROOT, registry: data }), start);
});

test("an undeclared discovered identity is refused with its full path and name", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: [...declaration(), { name: "KNOWN_EXTRA", file: "open-sse/extra.ts", line: 1 }],
    proofRunner: present,
  });
  assert.ok(result.errors.some((e) => e.includes("open-sse/extra.ts#KNOWN_EXTRA")));
});

test("a same-named declaration in another file is not covered by name alone", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({
      exemptions: [
        runtimeEntry(),
        runtimeEntry({
          id: "check:gate-manifest/ALLOWED_FIELDS@a.ts",
          target: "open-sse/a.ts#ALLOWED_FIELDS",
          neutralizationProof: {
            test: PROOF_TEST,
            case: "ALLOWED_FIELDS neutralizes in a.ts",
            neutralValue: "new Set()",
          },
        }),
      ],
    }),
    declarations: [
      ...declaration(),
      { name: "ALLOWED_FIELDS", file: "open-sse/a.ts", line: 1 },
      { name: "ALLOWED_FIELDS", file: "open-sse/b.ts", line: 1 },
    ],
    proofRunner: present,
  });
  assert.ok(result.errors.some((e) => e.includes("open-sse/b.ts#ALLOWED_FIELDS")));
  assert.ok(!result.errors.some((e) => e.includes("open-sse/a.ts#ALLOWED_FIELDS")));
});

test("a runtime entry without a full identity is refused", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({
      exemptions: [
        runtimeEntry({ id: "check:gate-manifest/KNOWN_MODEL_IDS", target: "KNOWN_MODEL_IDS" }),
      ],
    }),
    declarations: declaration(),
    proofRunner: present,
  });
  assert.ok(result.errors.some((e) => e.includes("without full identity")));
});

test("a runtime entry whose target file is gone is refused", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({
      exemptions: [runtimeEntry({ target: "open-sse/gone.ts#KNOWN_MODEL_IDS" })],
    }),
    declarations: declaration(),
    proofRunner: present,
  });
  assert.ok(result.errors.some((e) => /target.*gone\.ts|gone\.ts.*target/.test(e)));
});

test("a runtime entry without a neutralization-proof field is refused by field name", async () => {
  const proof = { test: PROOF_TEST, neutralValue: "new Set()" };
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry({ neutralizationProof: proof })] }),
    declarations: declaration(),
    proofRunner: present,
  });
  assert.ok(result.errors.some((e) => e.includes("case")));
});

test("a REVIEW-DUE line for a runtime entry is translated and counted in due", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: present,
    now: "2026-11-19",
    warnings: [
      "REVIEW-DUE check:gate-manifest/KNOWN_MODEL_IDS: last reviewed v3.8.53 (2026-11-19)",
    ],
  });
  assert.deepEqual(result.errors, []);
  assert.ok(
    result.warnings.includes(
      "Review due check:gate-manifest/KNOWN_MODEL_IDS: last reviewed v3.8.53 (2026-11-19)"
    )
  );
  assert.ok(!result.warnings.some((w) => w.startsWith("REVIEW-DUE ")));
  assert.match(result.summary.exemptionsRuntime, /1 due for review/);
});

test("a REVIEW-DUE line for a non-runtime entry is left to the registry gate", async () => {
  const warning =
    "REVIEW-DUE check:gate-manifest/KNOWN_VALIDATION: last reviewed v3.8.53 (2026-11-19)";
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: present,
    warnings: [warning],
  });
  assert.ok(result.warnings.includes(warning));
  assert.match(result.summary.exemptionsRuntime, /0 due for review/);
});

test("a missing proof marker is refused and never reported as proved", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: absent,
    now: "2026-11-19",
  });
  assert.ok(result.errors.some((e) => e.includes("missing neutralization proof marker")));
  assert.match(result.summary.exemptionsRuntime, /0 behaviourally proved/);
  assert.match(result.summary.exemptionsRuntime, /1 missing proof markers/);
});

test("a present marker is counted as unverified, not as a behavioural proof", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: present,
  });
  assert.deepEqual(result.errors, []);
  assert.match(result.summary.exemptionsRuntime, /0 behaviourally proved/);
  assert.match(result.summary.exemptionsRuntime, /1 unverified proof markers/);
});

test("behavioural mode refuses an entry whose proof stays green under neutralization", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: () => ({ proved: false, reason: "the neutralized run stayed green" }),
    requireBehavioral: true,
  });
  assert.ok(result.errors.some((e) => e.includes("unproven runtime exemption")));
  assert.ok(result.errors.some((e) => e.includes("stayed green")));
  assert.match(result.summary.exemptionsRuntime, /0 behaviourally proved/);
});

test("behavioural mode accepts only a control-green neutralized-red proof", async () => {
  const result = await checkRuntimeExemptions({
    root: ROOT,
    registry: registry({ exemptions: [runtimeEntry()] }),
    declarations: declaration(),
    proofRunner: () => ({ proved: true }),
    requireBehavioral: true,
  });
  assert.deepEqual(result.errors, []);
  assert.match(result.summary.exemptionsRuntime, /1 behaviourally proved/);
});

test("the static marker refuses a file that only mentions the generator in a comment", () => {
  const result = neutralizationMarker({
    entry: runtimeEntry({
      neutralizationProof: {
        test: "tests/unit/fixtures/neutralization-comment-only.fixture.mjs",
        case: "KNOWN_MODEL_IDS rejects an unlisted model",
        neutralValue: "new Set()",
      },
    }),
    root: ROOT,
    declarations: declaration(),
  });
  assert.equal(result.present, false);
  assert.match(result.reason, /marker missing/);
});

test("the static marker accepts the generator file and reports it as unverified", () => {
  const result = neutralizationMarker({
    entry: runtimeEntry(),
    root: ROOT,
    declarations: declaration(),
  });
  assert.equal(result.present, true);
});

test("the shared summary line is rendered in English", () => {
  assert.equal(
    formatExemptionSummary({
      declared: 72,
      absences: 0,
      unverified: 72,
      missing: 0,
      proved: 0,
      due: 2,
    }),
    "exemptions runtime: 72 declared, 0 undeclared, 0 behaviourally proved, 72 unverified proof markers, 0 missing proof markers, 2 due for review"
  );
});
