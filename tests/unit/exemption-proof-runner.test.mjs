// Behavioural-proof runner tests.
// The runner must never treat a green neutralized run as proof: a case that does
// not import the target stays green with the constant neutralized, so it proves
// nothing. Only a green control, a red neutralized run and a marker showing the
// target was actually rewritten count as proved.

import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { runProof } from "../../scripts/check/lib/exemption-proof.mjs";

const ROOT = process.cwd();
const TARGET = "open-sse/services/model.ts#KNOWN_MODEL_IDS";

function entry(overrides = {}) {
  return {
    id: "check:gate-manifest/KNOWN_MODEL_IDS",
    kind: "constant",
    target: TARGET,
    surface: "runtime",
    neutralizationProof: {
      test: "tests/unit/exemption-neutralization-proof.test.mjs",
      case: "KNOWN_MODEL_IDS rejects an unlisted model",
      neutralValue: "new Set()",
    },
    ...overrides,
  };
}

const fixtureDeclaration = {
  name: "PROOF_FLAG",
  file: "",
  line: 1,
};

function fixtureFiles() {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-exemption-proof-"));
  const target = join(dir, "target.mjs");
  writeFileSync(
    target,
    'export const PROOF_FLAG = "real";\nexport const readFlag = () => PROOF_FLAG;\n'
  );
  const behavioural = join(dir, "behavioral.test.mjs");
  writeFileSync(
    behavioural,
    [
      'import assert from "node:assert/strict";',
      'import test from "node:test";',
      'import { readFlag } from "./target.mjs";',
      'test("flag is real", () => assert.equal(readFlag(), "real"));',
      "",
    ].join("\n")
  );
  const noop = join(dir, "noop.test.mjs");
  writeFileSync(
    noop,
    [
      'import assert from "node:assert/strict";',
      'import test from "node:test";',
      'test("unrelated", () => assert.equal(1, 1));',
      "",
    ].join("\n")
  );
  return { dir, target, behavioural, noop };
}

function fixtureEntry(target, proofTest, overrides = {}) {
  return entry({
    target: `${target}#PROOF_FLAG`,
    neutralizationProof: {
      test: proofTest,
      case: "flag is real",
      neutralValue: '"neutral"',
    },
    ...overrides,
  });
}

test("a behavioural fixture is proved: control green and neutralized red with the target loaded", () => {
  const { dir, target, behavioural } = fixtureFiles();
  try {
    const result = runProof({
      entry: fixtureEntry(target, behavioural),
      root: ROOT,
      declaration: { ...fixtureDeclaration, file: target },
    });
    assert.equal(result.proved, true, JSON.stringify(result));
    assert.equal(result.controlStatus, 0);
    assert.notEqual(result.neutralStatus, 0);
    assert.equal(result.targetLoaded, true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a case that never imports the target is not proved even when it stays green", () => {
  const { dir, target, noop } = fixtureFiles();
  try {
    const result = runProof({
      entry: fixtureEntry(target, noop),
      root: ROOT,
      declaration: { ...fixtureDeclaration, file: target },
    });
    assert.equal(result.proved, false, JSON.stringify(result));
    assert.match(result.reason, /never loaded the target/);
    assert.equal(result.targetLoaded, false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a green neutralized run is never accepted as proof", () => {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-exemption-proof-"));
  const marker = join(dir, "marker");
  try {
    let calls = 0;
    const spawn = (_command, _args, options) => {
      calls += 1;
      if (options.env.OMNIROUTE_EXEMPTION_PROOF_MARKER) {
        writeFileSync(options.env.OMNIROUTE_EXEMPTION_PROOF_MARKER, "loaded\n");
      }
      return { status: 0 };
    };
    const result = runProof({
      entry: entry(),
      declaration: { name: "KNOWN_MODEL_IDS", file: "open-sse/services/model.ts", line: 80 },
      root: ROOT,
      spawn,
      markerFile: marker,
    });
    assert.equal(calls, 2);
    assert.equal(result.proved, false);
    assert.equal(result.neutralStatus, 0);
    assert.equal(result.targetLoaded, true);
    assert.match(result.reason, /stayed green/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a proof subprocess never inherits the shard's V8 coverage directory", () => {
  const marker = join(tmpdir(), `omniroute-exemption-proof-env-${process.pid}.marker`);
  const previous = process.env.NODE_V8_COVERAGE;
  process.env.NODE_V8_COVERAGE = "/tmp/coverage-shard";
  const seen = [];
  try {
    const spawn = (_command, _args, options) => {
      seen.push(options.env.NODE_V8_COVERAGE);
      return { status: 1 };
    };
    const result = runProof({
      entry: entry(),
      declaration: { name: "KNOWN_MODEL_IDS", file: "open-sse/services/model.ts", line: 80 },
      root: ROOT,
      spawn,
      markerFile: marker,
    });
    assert.equal(result.proved, false);
    assert.deepEqual(seen, [""]);
  } finally {
    if (previous === undefined) delete process.env.NODE_V8_COVERAGE;
    else process.env.NODE_V8_COVERAGE = previous;
    rmSync(marker, { force: true });
  }
});

test("a red neutralized run without a loaded target is not proof", () => {
  const marker = join(tmpdir(), `omniroute-exemption-proof-absent-${process.pid}.marker`);
  let calls = 0;
  const spawn = () => {
    calls += 1;
    return { status: calls === 1 ? 0 : 1 };
  };
  const result = runProof({
    entry: entry(),
    declaration: { name: "KNOWN_MODEL_IDS", file: "open-sse/services/model.ts", line: 80 },
    root: ROOT,
    spawn,
    markerFile: marker,
  });
  assert.equal(result.proved, false);
  assert.equal(result.targetLoaded, false);
  assert.match(result.reason, /never loaded the target/);
});

test("a failing control run stops before the neutralized run", () => {
  const marker = join(tmpdir(), `omniroute-exemption-proof-control-${process.pid}.marker`);
  let calls = 0;
  const spawn = () => {
    calls += 1;
    return { status: 2 };
  };
  const result = runProof({
    entry: entry(),
    declaration: { name: "KNOWN_MODEL_IDS", file: "open-sse/services/model.ts", line: 80 },
    root: ROOT,
    spawn,
    markerFile: marker,
  });
  assert.equal(calls, 1);
  assert.equal(result.proved, false);
  assert.equal(result.controlStatus, 2);
  assert.match(result.reason, /control run failed/);
});

test("a target without a full identity is refused before any run", () => {
  let calls = 0;
  const result = runProof({
    entry: entry({ target: "KNOWN_MODEL_IDS" }),
    root: ROOT,
    spawn: () => {
      calls += 1;
      return { status: 0 };
    },
  });
  assert.equal(calls, 0);
  assert.equal(result.proved, false);
  assert.match(result.reason, /file#name identity/);
});

test("a declaration that discovery cannot resolve under the exact identity is not proved", () => {
  let calls = 0;
  const result = runProof({
    entry: entry({ target: "open-sse/services/gone.ts#KNOWN_MODEL_IDS" }),
    root: ROOT,
    spawn: () => {
      calls += 1;
      return { status: 0 };
    },
  });
  assert.equal(calls, 0);
  assert.equal(result.proved, false);
  assert.match(result.reason, /declaration not discovered/);
});
