// tests/unit/build/check-secrets.test.ts
// TDD unit tests for scripts/check/check-secrets.mjs — Task 7.18 gitleaks.
//
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseGitleaksJson,
  evaluateSecretsRatchet,
  readBaselineSecretsValue,
  resolveDirTimeoutMs,
  DEFAULT_DIR_TIMEOUT_MS,
  MAX_DIR_TIMEOUT_MS,
  resolveReleaseMergeHead,
  isInheritedFromRelease,
  SECRET_SCAN_DIRS,
  SECRET_SCAN_LOCATIONS,
  ROOT_TRACKED_FILES_LOCATION,
  listTrackedRootFiles,
  // @ts-expect-error — .mjs helper has no type declarations; runtime shape is known.
} from "../../../scripts/check/check-secrets.mjs";

type RatchetVerdict = { regressed: boolean; improved: boolean };
const evaluate = evaluateSecretsRatchet as (current: number, baseline: number) => RatchetVerdict;
const readBaseline = readBaselineSecretsValue as (p?: string) => number | null;

// ---------------------------------------------------------------------------
// Fixtures — synthetic gitleaks --report-format json output
// ---------------------------------------------------------------------------

/** Helper to build a minimal gitleaks finding. */
function makeFinding(
  overrides: {
    ruleId?: string;
    file?: string;
    description?: string;
    startLine?: number;
    secret?: string;
  } = {}
) {
  return {
    Description: overrides.description ?? "GitHub Personal Access Token",
    StartLine: overrides.startLine ?? 42,
    EndLine: overrides.startLine ?? 42,
    StartColumn: 15,
    EndColumn: 50,
    Match: "REDACTED",
    Secret: overrides.secret ?? "ghp_REDACTED",
    File: overrides.file ?? "src/config/secrets.ts",
    SymlinkFile: "",
    Commit: "",
    Entropy: 4.5,
    Author: "Developer",
    Email: "dev@example.com",
    Date: "2026-01-01T00:00:00Z",
    Message: "add config",
    Tags: [],
    RuleID: overrides.ruleId ?? "github-pat",
    Fingerprint: "abc123",
  };
}

// ---------------------------------------------------------------------------
// parseGitleaksJson — input inválido / vazio
// ---------------------------------------------------------------------------

test("parseGitleaksJson: null retorna findingCount=0", () => {
  const result = parseGitleaksJson(null);
  assert.equal(result.findingCount, 0);
  assert.deepEqual(result.byRule, {});
  assert.deepEqual(result.byFile, {});
});

test("parseGitleaksJson: undefined retorna findingCount=0", () => {
  const result = parseGitleaksJson(undefined as unknown as null);
  assert.equal(result.findingCount, 0);
});

test("parseGitleaksJson: array vazio retorna findingCount=0", () => {
  const result = parseGitleaksJson([]);
  assert.equal(result.findingCount, 0);
  assert.deepEqual(result.byRule, {});
  assert.deepEqual(result.byFile, {});
});

test("parseGitleaksJson: objeto (não-array) retorna findingCount=0", () => {
  const result = parseGitleaksJson({ RuleID: "github-pat" } as unknown as null);
  assert.equal(result.findingCount, 0);
});

test("parseGitleaksJson: string retorna findingCount=0", () => {
  const result = parseGitleaksJson("findings" as unknown as null);
  assert.equal(result.findingCount, 0);
});

test("parseGitleaksJson: número retorna findingCount=0", () => {
  const result = parseGitleaksJson(42 as unknown as null);
  assert.equal(result.findingCount, 0);
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — contagem básica
// ---------------------------------------------------------------------------

test("parseGitleaksJson: 1 finding retorna findingCount=1", () => {
  const result = parseGitleaksJson([makeFinding()]);
  assert.equal(result.findingCount, 1);
});

test("parseGitleaksJson: 3 findings retorna findingCount=3", () => {
  const findings = [
    makeFinding({ ruleId: "github-pat", file: "src/a.ts" }),
    makeFinding({ ruleId: "aws-access-key", file: "src/b.ts" }),
    makeFinding({ ruleId: "generic-api-key", file: "src/c.ts" }),
  ];
  const result = parseGitleaksJson(findings);
  assert.equal(result.findingCount, 3);
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — agrupamento por RuleID
// ---------------------------------------------------------------------------

test("parseGitleaksJson: agrupa por RuleID em byRule", () => {
  const findings = [
    makeFinding({ ruleId: "github-pat" }),
    makeFinding({ ruleId: "aws-access-key" }),
    makeFinding({ ruleId: "github-pat" }), // segundo github-pat
  ];
  const result = parseGitleaksJson(findings);
  assert.equal(result.byRule["github-pat"], 2);
  assert.equal(result.byRule["aws-access-key"], 1);
});

test("parseGitleaksJson: RuleID ausente usa 'unknown'", () => {
  const finding = {
    Description: "Some secret",
    StartLine: 1,
    File: "src/x.ts",
    // sem RuleID
  };
  const result = parseGitleaksJson([finding]);
  assert.equal(result.findingCount, 1);
  assert.equal(result.byRule["unknown"], 1);
});

test("parseGitleaksJson: suporta campo ruleId (camelCase) como fallback", () => {
  const finding = {
    ruleId: "lowercase-rule",
    File: "src/x.ts",
    Description: "test",
  };
  const result = parseGitleaksJson([finding]);
  assert.equal(result.byRule["lowercase-rule"], 1);
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — agrupamento por arquivo
// ---------------------------------------------------------------------------

test("parseGitleaksJson: agrupa por File em byFile", () => {
  const findings = [
    makeFinding({ file: "src/config.ts", ruleId: "github-pat" }),
    makeFinding({ file: "src/config.ts", ruleId: "aws-access-key" }), // mesmo arquivo
    makeFinding({ file: "tests/fixtures/token.ts", ruleId: "github-pat" }),
  ];
  const result = parseGitleaksJson(findings);
  assert.equal(result.byFile["src/config.ts"], 2);
  assert.equal(result.byFile["tests/fixtures/token.ts"], 1);
});

test("parseGitleaksJson: File ausente usa 'unknown' em byFile", () => {
  const finding = {
    RuleID: "github-pat",
    Description: "Token",
    StartLine: 1,
    // sem File
  };
  const result = parseGitleaksJson([finding]);
  assert.equal(result.byFile["unknown"], 1);
});

test("parseGitleaksJson: suporta campo file (camelCase) como fallback", () => {
  const finding = {
    RuleID: "generic-api-key",
    file: "src/config.js",
    Description: "test",
  };
  const result = parseGitleaksJson([finding]);
  assert.equal(result.byFile["src/config.js"], 1);
});

test("parseGitleaksJson: normaliza separadores de caminho do Windows", () => {
  const reports = [
    makeFinding({ file: "src\\config\\secrets.ts" }),
    makeFinding({ file: "src/config/secrets.ts" }),
  ];
  assert.deepEqual(parseGitleaksJson(reports).byFile, { "src/config/secrets.ts": 2 });
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — entradas inválidas dentro do array
// ---------------------------------------------------------------------------

test("parseGitleaksJson: entradas null dentro do array são ignoradas", () => {
  const findings = [makeFinding(), null, makeFinding({ ruleId: "aws-access-key" })] as (ReturnType<
    typeof makeFinding
  > | null)[];
  const result = parseGitleaksJson(findings as unknown as ReturnType<typeof makeFinding>[]);
  assert.equal(result.findingCount, 2, "null entries should be skipped");
});

test("parseGitleaksJson: entradas primitivas dentro do array são ignoradas", () => {
  const findings = [
    makeFinding(),
    "string-entry",
    42,
    makeFinding({ ruleId: "aws-access-key" }),
  ] as unknown[];
  const result = parseGitleaksJson(findings as ReturnType<typeof makeFinding>[]);
  assert.equal(result.findingCount, 2, "primitive entries should be skipped");
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — casos de borda do RuleID PascalCase
// ---------------------------------------------------------------------------

test("parseGitleaksJson: RuleID PascalCase como emitido pelo gitleaks", () => {
  // gitleaks emite RuleID com PascalCase nos campos
  const finding = {
    RuleID: "github-fine-grained-pat",
    File: "config/auth.yaml",
    Description: "Fine-grained PAT",
    StartLine: 3,
  };
  const result = parseGitleaksJson([finding]);
  assert.equal(result.byRule["github-fine-grained-pat"], 1);
});

// ---------------------------------------------------------------------------
// parseGitleaksJson — invariantes estruturais
// ---------------------------------------------------------------------------

test("parseGitleaksJson: findingCount == soma de todos os byRule values", () => {
  const findings = [
    makeFinding({ ruleId: "a" }),
    makeFinding({ ruleId: "b" }),
    makeFinding({ ruleId: "a" }),
    makeFinding({ ruleId: "c" }),
  ];
  const result = parseGitleaksJson(findings);
  const sumByRule = Object.values(result.byRule).reduce((s, n) => s + n, 0);
  assert.equal(result.findingCount, sumByRule, "findingCount must equal sum of byRule counts");
});

test("parseGitleaksJson: findingCount == soma de todos os byFile values", () => {
  const findings = [
    makeFinding({ file: "src/a.ts" }),
    makeFinding({ file: "src/b.ts" }),
    makeFinding({ file: "src/a.ts" }),
  ];
  const result = parseGitleaksJson(findings);
  const sumByFile = Object.values(result.byFile).reduce((s, n) => s + n, 0);
  assert.equal(result.findingCount, sumByFile, "findingCount must equal sum of byFile counts");
});

// ---------------------------------------------------------------------------
// evaluateSecretsRatchet — ratchet direction:down (Etapa 2: flip to blocking)
// Regression when measured > baseline; baseline=3 → 4+ findings block, 3 passes.
// ---------------------------------------------------------------------------

test("evaluateSecretsRatchet: medida == baseline passa (3 vs 3)", () => {
  const r = evaluate(3, 3);
  assert.equal(r.regressed, false);
  assert.equal(r.improved, false);
});

test("evaluateSecretsRatchet: uma a mais que o baseline é regressão (4 vs 3)", () => {
  const r = evaluate(4, 3);
  assert.equal(r.regressed, true, "a single new secret finding must block");
  assert.equal(r.improved, false);
});

test("evaluateSecretsRatchet: menos que o baseline é melhoria", () => {
  const r = evaluate(1, 3);
  assert.equal(r.regressed, false);
  assert.equal(r.improved, true);
});

test("evaluateSecretsRatchet: zero contra baseline não-zero é melhoria máxima", () => {
  const r = evaluate(0, 5);
  assert.equal(r.regressed, false);
  assert.equal(r.improved, true);
});

test("evaluateSecretsRatchet: comparação inteira estrita — qualquer aumento regride", () => {
  assert.equal(evaluate(6, 5).regressed, true);
  assert.equal(evaluate(5, 5).regressed, false);
  assert.equal(evaluate(4, 5).regressed, false);
});

// ---------------------------------------------------------------------------
// readBaselineSecretsValue — leitura tolerante do quality-baseline.json
// ---------------------------------------------------------------------------

function withTmpBaseline(content: string | null, fn: (p: string) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "secrets-baseline-"));
  const p = path.join(dir, "quality-baseline.json");
  if (content !== null) fs.writeFileSync(p, content);
  try {
    fn(p);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

test("readBaselineSecretsValue: lê metrics.secretFindings.value", () => {
  withTmpBaseline(JSON.stringify({ metrics: { secretFindings: { value: 3 } } }), (p) => {
    assert.equal(readBaseline(p), 3);
  });
});

test("readBaselineSecretsValue: arquivo ausente retorna null (SKIP gracioso)", () => {
  assert.equal(readBaseline("/tmp/does-not-exist-99999/quality-baseline.json"), null);
});

test("readBaselineSecretsValue: métrica ausente retorna null", () => {
  withTmpBaseline(JSON.stringify({ metrics: {} }), (p) => {
    assert.equal(readBaseline(p), null);
  });
});

test("readBaselineSecretsValue: value não-numérico retorna null", () => {
  withTmpBaseline(JSON.stringify({ metrics: { secretFindings: { value: "3" } } }), (p) => {
    assert.equal(readBaseline(p), null);
  });
});

test("readBaselineSecretsValue: JSON inválido retorna null (não lança)", () => {
  withTmpBaseline("{ not valid json", (p) => {
    assert.equal(readBaseline(p), null);
  });
});

const scanner = fileURLToPath(new URL("../../../scripts/check/check-secrets.mjs", import.meta.url));
const config = fileURLToPath(new URL("../../../.gitleaks.toml", import.meta.url));
const preCommitHook = fileURLToPath(new URL("../../../.husky/pre-commit", import.meta.url));
const hasGitleaks = spawnSync("gitleaks", ["version"]).status === 0;

function withStagedScanRepo(run: (dir: string) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "staged-secret-scan-"));
  try {
    run(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

function scanStaged(dir: string, env = process.env) {
  const result = spawnSync(process.execPath, [scanner, "--staged", "--quiet"], {
    cwd: dir,
    env,
    encoding: "utf8",
  });
  assert.ifError(result.error);
  return result;
}

function runGit(dir: string, ...args: string[]) {
  const result = spawnSync("git", args, { cwd: dir, encoding: "utf8" });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
}

function initScanRepo(dir: string) {
  runGit(dir, "init", "-q");
  fs.copyFileSync(config, path.join(dir, ".gitleaks.toml"));
}

function writeStagedFixture(dir: string, file: string, text: string) {
  const target = path.join(dir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
  runGit(dir, "add", "--", file);
}

test(
  "--staged warns on a changed generic API key line in translated Markdown",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      initScanRepo(dir);
      const file = "docs/i18n/am/README.md";
      const value = createHash("sha256").update(file).digest("hex");
      const line = `const api_key = "${value}";`;
      writeStagedFixture(dir, file, `# Example\n\n${line}\n`);
      runGit(
        dir,
        "-c",
        "user.name=Test",
        "-c",
        "user.email=test@example.com",
        "commit",
        "-qm",
        "Add translated example"
      );
      writeStagedFixture(dir, file, `# Example\n\n${line} \n`);

      const result = scanStaged(dir);
      assert.equal(result.status, 0, result.stderr);
      assert.match(
        result.stderr,
        /AVISO[^\n]*\n[^\n]*\[generic-api-key\] docs\/i18n\/am\/README\.md:3/
      );
      assert.doesNotMatch(result.stderr, /BLOQUEADO/);
      assert.ok(!result.stderr.includes(value));
    });
  }
);

test("--staged --quiet warns and allows commits when Gitleaks is missing", () => {
  withStagedScanRepo((dir) => {
    const result = scanStaged(dir, { ...process.env, PATH: dir });
    assert.equal(result.status, 0);
    assert.match(result.stderr, /gitleaks.*não encontrado/i);
  });
});

test("--staged blocks a synthetic GitHub token in documentation", { skip: !hasGitleaks }, () => {
  withStagedScanRepo((dir) => {
    initScanRepo(dir);
    const file = "docs/example.md";
    const hash = createHash("sha256").update(file).digest("hex");
    const syntheticPat = ["ghp", hash.slice(0, 36)].join("_");
    writeStagedFixture(dir, file, `const api_key = "${hash}";\n${syntheticPat}\n`);

    const result = scanStaged(dir);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /AVISO[^\n]*\n[^\n]*\[generic-api-key\] docs\/example\.md:1/);
    assert.match(result.stderr, /BLOQUEADO[^\n]*\n[^\n]*\[github-pat\] docs\/example\.md:2/);
    assert.ok(!result.stderr.includes(syntheticPat));
  });
});

test("--staged blocks a generic API key in a new source file", { skip: !hasGitleaks }, () => {
  withStagedScanRepo((dir) => {
    initScanRepo(dir);
    const file = "src/config.ts";
    const value = createHash("sha256").update(file).digest("hex");
    writeStagedFixture(dir, file, `const api_key = "${value}";\n`);

    const result = scanStaged(dir);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /BLOQUEADO[^\n]*\n[^\n]*\[generic-api-key\] src\/config\.ts:1/);
    assert.doesNotMatch(result.stderr, /AVISO/);
  });
});

test(
  "pre-commit warns when the staged scanner exits 2",
  { skip: process.platform === "win32" },
  () => {
    withStagedScanRepo((dir) => {
      initScanRepo(dir);
      fs.writeFileSync(path.join(dir, "gitleaks"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
      const env = {
        ...process.env,
        PATH: [dir, process.env.PATH].join(path.delimiter),
        SECRET_SCAN_TEST_NODE: process.execPath,
        SECRET_SCAN_TEST_SCRIPT: scanner,
      };
      const direct = scanStaged(dir, env);
      assert.equal(direct.status, 2, direct.stderr);
      assert.match(direct.stderr, /ERRO ao executar gitleaks/);

      // Execute the real hook with only its unrelated local gates stubbed.
      const hookRunner = `
      npx() { :; }
      npm() { :; }
      sh() { :; }
      node() {
        if [ "$1" = scripts/check/check-secrets.mjs ]; then
          shift
          "$SECRET_SCAN_TEST_NODE" "$SECRET_SCAN_TEST_SCRIPT" "$@"
        fi
      }
      . "$1"
    `;
      const result = spawnSync("sh", ["-c", hookRunner, "pre-commit-test", preCommitHook], {
        cwd: dir,
        env,
        encoding: "utf8",
      });
      assert.ifError(result.error);
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stderr, /\[pre-commit\] AVISO.*gitleaks.*código 2/);
    });
  }
);

test(
  "--staged distinguishes scanner errors from findings",
  { skip: process.platform === "win32" },
  () => {
    withStagedScanRepo((dir) => {
      const binary = path.join(dir, "gitleaks");
      const cases = [
        { status: 1, report: "[]" },
        { status: 0, report: "unexpected output" },
        { status: 0, report: "{}" },
        { status: 99, report: "[]" },
        { status: 99, report: "[{}]" },
      ];
      for (const { status, report } of cases) {
        fs.writeFileSync(binary, `#!/bin/sh\nprintf '%s\\n' '${report}'\nexit ${status}\n`, {
          mode: 0o755,
        });
        const result = scanStaged(dir, {
          ...process.env,
          PATH: [dir, process.env.PATH].join(path.delimiter),
        });
        assert.equal(result.status, 2, `Gitleaks status ${status}, report ${report}`);
        assert.match(result.stderr, /\[check-secrets.*\].*ERRO/);
        assert.doesNotMatch(result.stderr, /BLOQUEADO|unexpected output/);
      }
    });
  }
);

test(
  "--staged blocks new synthetic credentials in source and tests",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      initScanRepo(dir);
      const files = ["src/distributed.ts", "src/coverageHelper.ts", "tests/new.ts"];
      for (const file of files) {
        const body = createHash("sha256").update(file).digest("hex").slice(0, 36);
        const syntheticPat = ["ghp", body].join("_");
        writeStagedFixture(dir, file, `export const value = "${syntheticPat}";\n`);
        fs.writeFileSync(path.join(dir, file), "// Clean unstaged worktree contents\n");
      }
      const result = scanStaged(dir);
      assert.equal(result.status, 1, result.stderr);
      for (const file of files) {
        assert.ok(result.stderr.includes(`[github-pat] ${file}:1`), result.stderr);
      }
      assert.doesNotMatch(result.stderr, /ghp_/);
    });
  }
);

// Unit tests for the release-merge helpers with a fake git: they run without gitleaks, so CI covers them.
type FakeGit = (args: string[]) => string | null;
const resolveMergeHead = resolveReleaseMergeHead as (git: FakeGit) => string | null;
const inheritedFromRelease = isInheritedFromRelease as (
  finding: { File: string; StartLine: number; EndLine?: number },
  mergeHead: string,
  git: FakeGit
) => boolean;

/** Answers git commands from a table keyed by the joined arguments; anything else fails (null). */
function fakeGit(answers: Record<string, string>): FakeGit {
  return (args) => answers[args.join(" ")] ?? null;
}

const MERGE_HEAD_ARGS = "rev-parse -q --verify MERGE_HEAD^{commit}";
const RELEASE_REFS_ARGS = "for-each-ref --format=%(objectname) refs/remotes/origin/release/";

test("resolveReleaseMergeHead: no merge in progress returns null", () => {
  assert.equal(resolveMergeHead(fakeGit({})), null);
});

test("resolveReleaseMergeHead: a MERGE_HEAD no origin/release branch contains returns null", () => {
  const git = fakeGit({
    [MERGE_HEAD_ARGS]: "m1\n",
    [RELEASE_REFS_ARGS]: "r1\nr2\n",
  });
  assert.equal(resolveMergeHead(git), null);
});

test("resolveReleaseMergeHead: no origin/release branch at all returns null", () => {
  assert.equal(resolveMergeHead(fakeGit({ [MERGE_HEAD_ARGS]: "m1\n" })), null);
});

test("resolveReleaseMergeHead: a MERGE_HEAD contained in an origin/release branch is returned", () => {
  const git = fakeGit({
    [MERGE_HEAD_ARGS]: "m1\n",
    [RELEASE_REFS_ARGS]: "r1\nr2\n",
    "merge-base --is-ancestor m1 r2": "",
  });
  assert.equal(resolveMergeHead(git), "m1");
});

test("isInheritedFromRelease: a staged file identical to the release is inherited", () => {
  const git = fakeGit({
    "rev-parse -q --verify m1:tests/a.ts": "blob1\n",
    "rev-parse -q --verify :tests/a.ts": "blob1\n",
  });
  assert.equal(inheritedFromRelease({ File: "tests/a.ts", StartLine: 3 }, "m1", git), true);
});

test("isInheritedFromRelease: every line of the finding present in the release is inherited", () => {
  const git = fakeGit({
    "rev-parse -q --verify m1:src/s.ts": "theirs\n",
    "rev-parse -q --verify :src/s.ts": "ours\n",
    "cat-file blob theirs": "a\nKEY-1\nKEY-2\n",
    "cat-file blob ours": "b\nKEY-1\nKEY-2\nc\n",
  });
  assert.equal(
    inheritedFromRelease({ File: "src/s.ts", StartLine: 2, EndLine: 3 }, "m1", git),
    true
  );
});

test("isInheritedFromRelease: a line the resolution writes is not inherited", () => {
  const git = fakeGit({
    "rev-parse -q --verify m1:src/s.ts": "theirs\n",
    "rev-parse -q --verify :src/s.ts": "ours\n",
    "cat-file blob theirs": "a\nKEY-1\n",
    "cat-file blob ours": "a\nKEY-1\nNEW-KEY\n",
  });
  assert.equal(inheritedFromRelease({ File: "src/s.ts", StartLine: 3 }, "m1", git), false);
  // A multi-line finding with one new line is not inherited either.
  assert.equal(
    inheritedFromRelease({ File: "src/s.ts", StartLine: 2, EndLine: 3 }, "m1", git),
    false
  );
});

test("isInheritedFromRelease: a file the release does not have is not inherited", () => {
  const git = fakeGit({ "rev-parse -q --verify :src/new.ts": "ours\n" });
  assert.equal(inheritedFromRelease({ File: "src/new.ts", StartLine: 1 }, "m1", git), false);
});

test("isInheritedFromRelease: unreadable blobs are not inherited", () => {
  const git = fakeGit({
    "rev-parse -q --verify m1:src/s.ts": "theirs\n",
    "rev-parse -q --verify :src/s.ts": "ours\n",
  });
  assert.equal(inheritedFromRelease({ File: "src/s.ts", StartLine: 1 }, "m1", git), false);
});

test("isInheritedFromRelease: a start line past the end of the file is not inherited", () => {
  const git = fakeGit({
    "rev-parse -q --verify m1:src/s.ts": "theirs\n",
    "rev-parse -q --verify :src/s.ts": "ours\n",
    "cat-file blob theirs": "a\n",
    "cat-file blob ours": "a\n",
  });
  assert.equal(inheritedFromRelease({ File: "src/s.ts", StartLine: 9 }, "m1", git), false);
});

// A merge of a release branch stages every line the release changed since the branch point.
// Findings that come unchanged from the release side must not block; what the resolution writes must.
function commitAll(dir: string, message: string) {
  runGit(
    dir,
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.com",
    "commit",
    "-qm",
    message
  );
}

function mergeNoCommit(dir: string, ref: string) {
  // A conflicting merge exits 1 and leaves MERGE_HEAD in place, which is the state the hook sees.
  const result = spawnSync(
    "git",
    [
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.com",
      "merge",
      "--no-commit",
      "--no-ff",
      ref,
    ],
    { cwd: dir, encoding: "utf8" }
  );
  assert.ifError(result.error);
  assert.ok(fs.existsSync(path.join(dir, ".git", "MERGE_HEAD")), result.stderr + result.stdout);
}

/** feature and release fork from one base; release adds a test fixture and edits src/shared.ts. */
function setUpReleaseMerge(dir: string, { publishRelease }: { publishRelease: boolean }) {
  initScanRepo(dir);
  runGit(dir, "checkout", "-q", "-b", "feature");
  writeStagedFixture(dir, "src/shared.ts", "export const shared = 1;\n");
  commitAll(dir, "base");
  runGit(dir, "checkout", "-q", "-b", "release");
  const value = createHash("sha256").update("release-fixture").digest("hex");
  const fixtureLine = `const api_key = "${value}";`;
  writeStagedFixture(dir, "tests/fixture.test.ts", `${fixtureLine}\n`);
  writeStagedFixture(dir, "src/shared.ts", `export const shared = 2;\n${fixtureLine}\n`);
  commitAll(dir, "release work");
  if (publishRelease) runGit(dir, "update-ref", "refs/remotes/origin/release/v1", "release");
  runGit(dir, "checkout", "-q", "feature");
  writeStagedFixture(dir, "src/shared.ts", "export const shared = 3;\n");
  commitAll(dir, "feature work");
  return { value, fixtureLine };
}

test(
  "--staged release merge with a stub scanner reports inherited findings and blocks the rest",
  { skip: process.platform === "win32" },
  () => {
    withStagedScanRepo((dir) => {
      const { fixtureLine } = setUpReleaseMerge(dir, { publishRelease: true });
      mergeNoCommit(dir, "release");
      writeStagedFixture(
        dir,
        "src/shared.ts",
        `export const shared = 2;\n${fixtureLine}\nnew line\n`
      );
      // The stub stands in for gitleaks so CI, which has no gitleaks, still runs this path.
      const findings = [
        { File: "tests/fixture.test.ts", RuleID: "generic-api-key", StartLine: 1 },
        { File: "src/shared.ts", RuleID: "generic-api-key", StartLine: 2 },
        { File: "src/shared.ts", RuleID: "generic-api-key", StartLine: 3 },
        { File: "docs/guide.md", RuleID: "generic-api-key", StartLine: 1 },
      ];
      const binDir = fs.mkdtempSync(path.join(os.tmpdir(), "gitleaks-stub-"));
      try {
        fs.writeFileSync(
          path.join(binDir, "gitleaks"),
          `#!/bin/sh\nprintf '%s\\n' '${JSON.stringify(findings)}'\nexit 99\n`,
          { mode: 0o755 }
        );
        const result = scanStaged(dir, {
          ...process.env,
          PATH: [binDir, process.env.PATH].join(path.delimiter),
        });
        assert.equal(result.status, 1, result.stderr);
        assert.match(result.stderr, /AVISO[^\n]*\n[^\n]*docs\/guide\.md:1/);
        assert.match(result.stderr, /HERDADO[^\n]*— 2 achado/);
        assert.ok(
          result.stderr.includes("[generic-api-key] tests/fixture.test.ts:1"),
          result.stderr
        );
        assert.ok(result.stderr.includes("[generic-api-key] src/shared.ts:2"), result.stderr);
        assert.match(result.stderr, /BLOQUEADO — 1 achado[^\n]*\n[^\n]*src\/shared\.ts:3/);
      } finally {
        fs.rmSync(binDir, { recursive: true, force: true });
      }
    });
  }
);

test(
  "--staged release merge: a fixture in a file identical to the release does not block",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      const { value, fixtureLine } = setUpReleaseMerge(dir, { publishRelease: true });
      mergeNoCommit(dir, "release");
      // Resolve the conflict by keeping the release's lines.
      writeStagedFixture(dir, "src/shared.ts", `export const shared = 2;\n${fixtureLine}\n`);

      const result = scanStaged(dir);
      assert.equal(result.status, 0, result.stderr);
      assert.doesNotMatch(result.stderr, /BLOQUEADO/);
      assert.match(result.stderr, /HERDADO[^\n]*— 2 achado/);
      assert.ok(result.stderr.includes("[generic-api-key] tests/fixture.test.ts:1"), result.stderr);
      assert.ok(result.stderr.includes("[generic-api-key] src/shared.ts:2"), result.stderr);
      assert.ok(!result.stderr.includes(value));
    });
  }
);

test(
  "--staged release merge: the same secret on a line the resolution writes still blocks",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      const { value, fixtureLine } = setUpReleaseMerge(dir, { publishRelease: true });
      mergeNoCommit(dir, "release");
      writeStagedFixture(
        dir,
        "src/shared.ts",
        `export const shared = 3;\n${fixtureLine}\nconst other_api_key = "${value}";\n`
      );

      const result = scanStaged(dir);
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, /BLOQUEADO[^\n]*\n[^\n]*\[generic-api-key\] src\/shared\.ts:3/);
      assert.match(result.stderr, /BLOQUEADO — 1 achado/);
      assert.match(result.stderr, /HERDADO[^\n]*\n(?:[^\n]*\n)*?[^\n]*src\/shared\.ts:2/);
    });
  }
);

test(
  "--staged merge of a branch no release contains blocks as before",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      const { fixtureLine } = setUpReleaseMerge(dir, { publishRelease: false });
      mergeNoCommit(dir, "release");
      writeStagedFixture(dir, "src/shared.ts", `export const shared = 2;\n${fixtureLine}\n`);

      const result = scanStaged(dir);
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, /\[generic-api-key\] tests\/fixture\.test\.ts:1/);
      assert.doesNotMatch(result.stderr, /HERDADO/);
    });
  }
);

test(
  "--staged outside a merge blocks a fixture even when the release already has it",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      const { fixtureLine } = setUpReleaseMerge(dir, { publishRelease: true });
      writeStagedFixture(dir, "tests/fixture.test.ts", `${fixtureLine}\n`);

      const result = scanStaged(dir);
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, /BLOQUEADO[^\n]*\n[^\n]*tests\/fixture\.test\.ts:1/);
      assert.doesNotMatch(result.stderr, /HERDADO/);
    });
  }
);

test("--staged allows the documented curl placeholder", { skip: !hasGitleaks }, () => {
  withStagedScanRepo((dir) => {
    initScanRepo(dir);
    const placeholder = ["your", "api", "key"].join("-");
    writeStagedFixture(
      dir,
      "docs/reference/API_REFERENCE.md",
      `curl http://localhost:20128/v1/models -H "Authorization: Bearer ${placeholder}"\n`
    );
    const result = scanStaged(dir);
    assert.equal(result.status, 0, result.stderr);
  });
});

test(
  "--staged allows a redaction fixture and detects a new credential at the same path",
  { skip: !hasGitleaks },
  () => {
    withStagedScanRepo((dir) => {
      initScanRepo(dir);
      const file = "tests/fixtures/perplexity-web-stream-error-boundary.fixture.ts";
      const fixture = ["sk", "zone", "secret", "h19rT8"].join("-");
      writeStagedFixture(dir, file, `const api_key = "${fixture}";\n`);
      const clean = scanStaged(dir);
      assert.equal(clean.status, 0, clean.stderr);

      const newValue = createHash("sha256").update(file).digest("hex").slice(0, 32);
      writeStagedFixture(dir, file, `const api_key = "${newValue}";\n`);
      const detected = scanStaged(dir);
      assert.equal(detected.status, 1, detected.stderr);
      assert.ok(detected.stderr.includes(`[generic-api-key] ${file}:1`), detected.stderr);
    });
  }
);

// ---------------------------------------------------------------------------
// Directory scan: one retry on timeout, fail closed on a second timeout
// ---------------------------------------------------------------------------

test("resolveDirTimeoutMs: default 240 s, positive integer override, junk ignored", () => {
  const resolve = resolveDirTimeoutMs as (env: Record<string, string | undefined>) => number;
  assert.equal(DEFAULT_DIR_TIMEOUT_MS, 240_000);
  assert.equal(resolve({}), 240_000);
  assert.equal(resolve({ CHECK_SECRETS_DIR_TIMEOUT_MS: "1500" }), 1500);
  for (const junk of ["", "0", "-5", "1.5", "abc"]) {
    assert.equal(resolve({ CHECK_SECRETS_DIR_TIMEOUT_MS: junk }), 240_000, junk);
  }
});

test("resolveDirTimeoutMs: an override above the ceiling is capped at 600 s", () => {
  const resolve = resolveDirTimeoutMs as (env: Record<string, string | undefined>) => number;
  assert.equal(MAX_DIR_TIMEOUT_MS, 600_000);
  assert.equal(resolve({ CHECK_SECRETS_DIR_TIMEOUT_MS: "600000" }), 600_000);
  assert.equal(resolve({ CHECK_SECRETS_DIR_TIMEOUT_MS: "600001" }), 600_000);
  assert.equal(resolve({ CHECK_SECRETS_DIR_TIMEOUT_MS: "86400000" }), 600_000);
});

// A fake gitleaks that counts its calls in FAKE_GITLEAKS_STATE and appends "<cwd>|<args>" of each
// call to FAKE_GITLEAKS_CALLS. The first FAKE_GITLEAKS_SLOW calls print FAKE_GITLEAKS_PREFIX (when
// set) and then sleep past the limit; later calls print FAKE_GITLEAKS_REPORT and exit
// FAKE_GITLEAKS_EXIT.
const FAKE_GITLEAKS = [
  "#!/bin/sh",
  'calls=$(cat "$FAKE_GITLEAKS_STATE" 2>/dev/null || echo 0)',
  "calls=$((calls + 1))",
  'echo "$calls" > "$FAKE_GITLEAKS_STATE"',
  'printf \'%s|%s\\n\' "$PWD" "$*" >> "$FAKE_GITLEAKS_CALLS"',
  'if [ "$calls" -le "$FAKE_GITLEAKS_SLOW" ]; then',
  '  if [ -n "$FAKE_GITLEAKS_PREFIX" ]; then printf \'%s\\n\' "$FAKE_GITLEAKS_PREFIX"; fi',
  "  exec sleep 5",
  "fi",
  'if [ -n "$FAKE_GITLEAKS_REPORT" ]; then printf \'%s\\n\' "$FAKE_GITLEAKS_REPORT"; fi',
  'exit "$FAKE_GITLEAKS_EXIT"',
  "",
].join("\n");

function scanWithFakeGitleaks(fake: {
  slow: number;
  report?: string;
  exit?: number;
  githubActions?: string;
  prefix?: string;
}) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "secret-scan-timeout-"));
  try {
    const repo = path.join(work, "repo");
    const binDir = path.join(work, "fake-bin");
    fs.mkdirSync(path.join(repo, "src"), { recursive: true });
    fs.mkdirSync(binDir);
    fs.writeFileSync(path.join(binDir, "gitleaks"), FAKE_GITLEAKS, { mode: 0o755 });
    const state = path.join(work, "calls");
    const callLog = path.join(work, "call-args");
    const result = spawnSync(process.execPath, [scanner], {
      cwd: repo,
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: [binDir, process.env.PATH].join(path.delimiter),
        CHECK_SECRETS_DIR_TIMEOUT_MS: "1000",
        GITHUB_ACTIONS: fake.githubActions ?? "",
        FAKE_GITLEAKS_STATE: state,
        FAKE_GITLEAKS_CALLS: callLog,
        FAKE_GITLEAKS_PREFIX: fake.prefix ?? "",
        FAKE_GITLEAKS_SLOW: String(fake.slow),
        FAKE_GITLEAKS_REPORT: fake.report ?? "[]",
        FAKE_GITLEAKS_EXIT: String(fake.exit ?? 0),
      },
    });
    assert.ifError(result.error);
    const calls = Number(fs.readFileSync(state, "utf8").trim());
    const callArgs = fs.readFileSync(callLog, "utf8").trim().split("\n");
    return { ...result, calls, callArgs, repo: fs.realpathSync(repo) };
  } finally {
    fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const RETRY_LINE = /gitleaks timed out on src after 1 s; retrying once/g;

test(
  "dir scan: a gitleaks run past the limit is retried once and the retry's clean report counts",
  { skip: process.platform === "win32" },
  () => {
    const result = scanWithFakeGitleaks({ slow: 1 });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.calls, 2);
    assert.equal(result.stderr.match(RETRY_LINE)?.length, 1, result.stderr);
    assert.match(result.stdout, /^secretFindings=0$/m);
    assert.doesNotMatch(result.stderr, /infrastructure timeout/);
    // The retry is the same command, from the same directory, as the first attempt.
    assert.equal(result.callArgs.length, 2);
    assert.equal(result.callArgs[1], result.callArgs[0]);
    const [cwd, args] = result.callArgs[0].split("|");
    assert.equal(cwd, result.repo);
    assert.match(args, /^dir src --redact=100 --report-format json --report-path - --no-banner/);
  }
);

test(
  "dir scan: a report printed before the timeout is not trusted (exit 2, no count)",
  { skip: process.platform === "win32" },
  () => {
    const result = scanWithFakeGitleaks({ slow: 2, prefix: "[]" });
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.calls, 2);
    assert.equal(result.callArgs[1], result.callArgs[0]);
    assert.match(result.stderr, /infrastructure timeout: gitleaks timed out twice on 'src'/);
    assert.doesNotMatch(result.stdout, /secretFindings=/, "a partial report never yields a count");
  }
);

test(
  "dir scan: a second timeout fails closed (exit 2) as an infrastructure timeout",
  { skip: process.platform === "win32" },
  () => {
    const result = scanWithFakeGitleaks({ slow: 2, githubActions: "true" });
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.calls, 2, "no third attempt");
    assert.equal(result.stderr.match(RETRY_LINE)?.length, 1, result.stderr);
    assert.match(result.stderr, /ERRO ao executar gitleaks em 'src'.*ETIMEDOUT/);
    assert.match(
      result.stderr,
      /infrastructure timeout: gitleaks timed out twice on 'src' \(limit 1 s per attempt\)/
    );
    assert.match(result.stdout, /^::error title=check-secrets infrastructure timeout::/m);
    assert.doesNotMatch(result.stdout, /secretFindings=/, "no count without a finished scan");
  }
);

test(
  "dir scan: findings are not retried and still count",
  { skip: process.platform === "win32" },
  () => {
    const report = JSON.stringify([makeFinding({ file: "src/leak.ts" })]);
    const result = scanWithFakeGitleaks({ slow: 0, report, exit: 1 });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.calls, 1);
    assert.doesNotMatch(result.stderr, /retrying once/);
    assert.match(result.stdout, /^secretFindings=1$/m);
  }
);

test(
  "dir scan: a gitleaks crash is not retried and still fails the gate",
  { skip: process.platform === "win32" },
  () => {
    const result = scanWithFakeGitleaks({ slow: 0, report: "", exit: 3 });
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.calls, 1);
    assert.doesNotMatch(result.stderr, /retrying once|infrastructure timeout/);
    assert.match(result.stderr, /ERRO ao executar gitleaks em 'src'/);
  }
);

// ---------------------------------------------------------------------------
// Scan locations: tests, docs and tracked root files
// ---------------------------------------------------------------------------

const scanLocations = SECRET_SCAN_LOCATIONS as string[];
const scanDirsList = SECRET_SCAN_DIRS as string[];
const listRootFiles = listTrackedRootFiles as (root?: string) => string[];

test("SECRET_SCAN_LOCATIONS covers tests, docs and tracked root files", () => {
  for (const location of ["tests", "docs"]) {
    assert.ok(scanDirsList.includes(location), `${location}/ is scanned`);
    assert.ok(scanLocations.includes(location), `${location}/ is a scan location`);
  }
  assert.equal(ROOT_TRACKED_FILES_LOCATION, "root-tracked-files");
  assert.ok(scanLocations.includes(ROOT_TRACKED_FILES_LOCATION));
});

test("listTrackedRootFiles returns only tracked files at the root", () => {
  withStagedScanRepo((dir) => {
    fs.mkdirSync(path.join(dir, "tests"), { recursive: true });
    fs.writeFileSync(path.join(dir, "tracked-root.txt"), "tracked\n");
    fs.writeFileSync(path.join(dir, "untracked-root.txt"), "untracked\n");
    fs.writeFileSync(path.join(dir, "tests", "nested.txt"), "nested\n");
    initScanRepo(dir);
    runGit(dir, "add", "--", "tracked-root.txt", "tests/nested.txt");

    assert.deepEqual(listRootFiles(dir), ["tracked-root.txt"]);
    assert.deepEqual(listRootFiles(path.join(dir, "missing-dir")), []);
  });
});

const FAKE_LOCATION_GITLEAKS = [
  "#!/bin/sh",
  'printf \'%s|%s\\n\' "$PWD" "$*" >> "$FAKE_GITLEAKS_CALLS"',
  'if [ "$PWD" != "$FAKE_REPO" ] && [ -f root-tracked.txt ]; then',
  "  printf 'root-tracked-present\\n' >> \"$FAKE_GITLEAKS_CALLS\"",
  "fi",
  'if [ "$PWD" != "$FAKE_REPO" ] && [ ! -e node_modules ] && [ ! -d tests ] && [ ! -d docs ] && [ ! -e root-untracked.txt ]; then',
  "  printf 'root-scan-exclusive\\n' >> \"$FAKE_GITLEAKS_CALLS\"",
  "fi",
  "printf '[]\\n'",
  "exit 0",
  "",
].join("\n");

test(
  "dir scan covers tests, docs and only tracked root files",
  { skip: process.platform === "win32" },
  () => {
    withStagedScanRepo((dir) => {
      initScanRepo(dir);
      writeStagedFixture(dir, "tests/unit/example.test.ts", "export const ok = true;\n");
      writeStagedFixture(dir, "docs/example.md", "# Example\n");
      writeStagedFixture(dir, "root-tracked.txt", "tracked root file\n");
      fs.writeFileSync(path.join(dir, "root-untracked.txt"), "untracked root file\n");
      fs.mkdirSync(path.join(dir, "node_modules", "dep"), { recursive: true });
      fs.writeFileSync(path.join(dir, "node_modules", "dep", "index.js"), "module.exports = {};\n");

      const binDir = path.join(dir, ".fake-bin");
      fs.mkdirSync(binDir);
      fs.writeFileSync(path.join(binDir, "gitleaks"), FAKE_LOCATION_GITLEAKS, { mode: 0o755 });
      const callLog = path.join(dir, ".fake-calls");
      const repo = fs.realpathSync(dir);
      const result = spawnSync(process.execPath, [scanner, "--quiet"], {
        cwd: dir,
        encoding: "utf8",
        env: {
          ...process.env,
          PATH: [binDir, process.env.PATH].join(path.delimiter),
          FAKE_GITLEAKS_CALLS: callLog,
          FAKE_REPO: repo,
        },
      });
      assert.ifError(result.error);
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /^secretFindings=0$/m);

      const log = fs.readFileSync(callLog, "utf8").trim().split("\n");
      const calls = log.filter((line) => line.includes("|"));
      const callTo = (dirName: string) =>
        calls.find((line) => line.startsWith(`${repo}|dir ${dirName} `));
      assert.ok(callTo("tests"), "tests/ is passed to gitleaks");
      assert.ok(callTo("docs"), "docs/ is passed to gitleaks");
      const rootCall = calls.find(
        (line) => !line.startsWith(`${repo}|`) && line.includes("|dir . ")
      );
      assert.ok(rootCall, "tracked root files are scanned in a separate directory");
      assert.ok(log.includes("root-tracked-present"), "tracked root file is scanned");
      assert.ok(
        log.includes("root-scan-exclusive"),
        "the root scan reads only tracked root files (no untracked file, node_modules, tests or docs)"
      );
    });
  }
);

// Runs the full scan in a throwaway root with a fake gitleaks that finds nothing, so the exit
// code depends only on whether the tracked root files could be listed.
function scanRootWithEmptyGitleaks(prepare: (repo: string) => void) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "secret-scan-root-"));
  try {
    const repo = path.join(work, "repo");
    const binDir = path.join(work, "fake-bin");
    fs.mkdirSync(path.join(repo, "src"), { recursive: true });
    fs.mkdirSync(binDir);
    fs.writeFileSync(path.join(binDir, "gitleaks"), "#!/bin/sh\nprintf '[]\\n'\n", {
      mode: 0o755,
    });
    prepare(repo);
    const result = spawnSync(process.execPath, [scanner, "--quiet"], {
      cwd: repo,
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: [binDir, process.env.PATH].join(path.delimiter),
        GIT_CEILING_DIRECTORIES: fs.realpathSync(work),
      },
    });
    assert.ifError(result.error);
    return result;
  } finally {
    fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

test(
  "dir scan: a git ls-files failure inside a Git checkout fails the gate (exit 2, no count)",
  { skip: process.platform === "win32" },
  () => {
    const breakages: Record<string, (repo: string) => void> = {
      "unreadable index": (repo) => {
        initScanRepo(repo);
        writeStagedFixture(repo, "root-tracked.txt", "tracked root file\n");
        fs.writeFileSync(path.join(repo, ".git", "index"), "not an index");
      },
      "checkout that git cannot open": (repo) => {
        fs.writeFileSync(path.join(repo, ".git"), "gitdir: ./missing\n");
      },
    };
    for (const [label, prepare] of Object.entries(breakages)) {
      const result = scanRootWithEmptyGitleaks(prepare);
      assert.equal(result.status, 2, `${label}: ${result.stderr}`);
      assert.match(
        result.stderr,
        /ERRO ao listar os arquivos rastreados da raiz \(git ls-files\): \S/,
        label
      );
      assert.doesNotMatch(result.stdout, /secretFindings=/, label);
    }
  }
);

test(
  "dir scan: outside a Git checkout the root files are skipped with a warning (exit 0)",
  { skip: process.platform === "win32" },
  () => {
    const result = scanRootWithEmptyGitleaks(() => {});
    assert.equal(result.status, 0, result.stderr);
    assert.match(
      result.stderr,
      /AVISO: fora de uma cópia do Git; varredura dos arquivos da raiz ignorada/
    );
    assert.match(result.stdout, /^secretFindings=0$/m);
  }
);
