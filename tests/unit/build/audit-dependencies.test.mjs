import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  AUDIT_SCOPES,
  evaluateAuditResult,
  auditDependencies,
  auditExitCode,
  isDependencyManifest,
  listPullRequestChangedFiles,
  resolveAuditBlocking,
} from "../../../scripts/quality/audit-dependencies.mjs";

const result = (counts = {}) => ({
  status: counts.critical || counts.high ? 1 : 0,
  stdout: JSON.stringify({
    auditReportVersion: 2,
    metadata: {
      vulnerabilities: {
        info: 0,
        low: 0,
        moderate: 0,
        high: 0,
        critical: 0,
        total: Object.values(counts).reduce((a, b) => a + b, 0),
        ...counts,
      },
    },
  }),
});

test("all five independent package roots are audited", (t) => {
  assert.deepEqual(AUDIT_SCOPES, [
    ".",
    "electron",
    "@omniroute/opencode-plugin",
    "@omniroute/opencode-plugin-v2",
    "@omniroute/opencode-provider",
  ]);
  const root = mkdtempSync(join(tmpdir(), "dependency-audit-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const scope of AUDIT_SCOPES) {
    mkdirSync(join(root, scope), { recursive: true });
    writeFileSync(join(root, scope, "package-lock.json"), "{}");
  }
  const calls = [];
  const report = auditDependencies({
    root,
    run: (_cmd, args, options) => {
      calls.push({ args, cwd: options.cwd });
      return result();
    },
  });
  assert.equal(report.ok, true);
  assert.equal(calls.length, 5);
  assert.deepEqual(
    calls.map((call) => call.cwd),
    AUDIT_SCOPES.map((scope) => join(root, scope))
  );
  for (const { args } of calls) {
    assert.deepEqual(args, ["audit", "--json", "--audit-level=high"]);
  }
  assert.ok(report.results.every((scope) => /^[a-f0-9]{64}$/.test(scope.lockSha256)));
});

for (const severity of ["high", "critical"]) {
  test(`a ${severity} result in a subpackage blocks while retaining the other receipts`, (t) => {
    const root = mkdtempSync(join(tmpdir(), "dependency-audit-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    for (const scope of AUDIT_SCOPES) {
      mkdirSync(join(root, scope), { recursive: true });
      writeFileSync(join(root, scope, "package-lock.json"), "{}");
    }
    const report = auditDependencies({
      root,
      run: (_cmd, _args, options) =>
        result(options.cwd.endsWith("plugin-v2") ? { [severity]: 1 } : {}),
    });
    assert.equal(report.ok, false);
    assert.equal(report.complete, true);
    assert.equal(report.results.length, 5);
    const blocked = report.results.find((receipt) => receipt.scope.endsWith("plugin-v2"));
    assert.equal(blocked.state, "FAIL");
    assert.equal(blocked.counts[severity], 1);
  });
}

test("missing lockfiles are incomplete evidence", () => {
  const report = auditDependencies({
    root: "/nonexistent-audit-root",
    run: () => {
      throw new Error("must not run");
    },
  });
  assert.equal(report.ok, false);
  assert.equal(report.complete, false);
  assert.equal(report.results.length, 5);
});

test("moderate advisories remain visible and pass", () => {
  const r = evaluateAuditResult(result({ moderate: 3 }));
  assert.equal(r.state, "PASS");
  assert.equal(r.counts.moderate, 3);
});

test("invalid audit JSON is incomplete even when npm exits successfully", () => {
  const r = evaluateAuditResult({ status: 0, stdout: '{"auditReportVersion":' });
  assert.equal(r.state, "INCOMPLETE");
});

test("an invocation failure retains the other package receipts and cannot pass", (t) => {
  const root = mkdtempSync(join(tmpdir(), "dependency-audit-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const scope of AUDIT_SCOPES) {
    mkdirSync(join(root, scope), { recursive: true });
    writeFileSync(join(root, scope, "package-lock.json"), "{}");
  }
  const report = auditDependencies({
    root,
    run: (_cmd, _args, options) => {
      if (options.cwd.endsWith("electron")) throw new Error("spawn failed");
      return result();
    },
  });
  assert.equal(report.complete, false);
  assert.equal(report.ok, false);
  assert.equal(report.results.length, 5);
  assert.equal(report.results.filter((receipt) => receipt.state === "PASS").length, 4);
  assert.equal(report.results[1].state, "INCOMPLETE");
});

for (const bad of [
  { status: 0, stdout: "" },
  { status: 1, stdout: '{"error":{"code":"ENOAUDIT"}}' },
  { ...result(), signal: "SIGTERM" },
  { ...result(), status: 2 },
  { ...result(), error: { code: "ETIMEDOUT" } },
  { status: 0, stdout: '{"auditReportVersion":2,"metadata":{"vulnerabilities":{"critical":0}}}' },
]) {
  test("unavailable or malformed audit data cannot pass", () =>
    assert.equal(evaluateAuditResult(bad).state, "INCOMPLETE"));
}

// Owner decision 2026-12-01: high/critical findings block only a pull request that changes a
// dependency manifest; any other pull request gets a warning. Non-PR runs (the nightly
// Release-Green, pushes) keep blocking.
test("a pull request that changes a lockfile is blocked by high findings", () => {
  const decision = resolveAuditBlocking({
    env: { GITHUB_EVENT_NAME: "pull_request" },
    changedFiles: ["src/app/page.tsx", "electron/package-lock.json"],
  });
  assert.equal(decision.blocking, true);
  assert.deepEqual(decision.manifests, ["electron/package-lock.json"]);
  const failing = { complete: true, ok: false };
  assert.equal(auditExitCode(failing, decision), 1);
});

test("a pull request without a dependency manifest change only warns", () => {
  const decision = resolveAuditBlocking({
    env: { GITHUB_EVENT_NAME: "pull_request" },
    changedFiles: ["src/app/page.tsx", "docs/package.json.md", "tests/fixtures/package-lock.json"],
  });
  assert.equal(decision.blocking, false);
  assert.equal(auditExitCode({ complete: true, ok: false }, decision), 0);
  // An incomplete audit still fails: the warning only covers real findings.
  assert.equal(auditExitCode({ complete: false, ok: false }, decision), 2);
});

test("non-PR runs and unknown PR diffs stay blocking", () => {
  for (const env of [{ GITHUB_EVENT_NAME: "schedule" }, { GITHUB_EVENT_NAME: "push" }, {}]) {
    assert.equal(resolveAuditBlocking({ env, changedFiles: [] }).blocking, true);
  }
  const unknown = resolveAuditBlocking({ env: { GITHUB_EVENT_NAME: "pull_request" } });
  assert.deepEqual(unknown, { blocking: true, reason: "changed-files-unknown" });
});

test("only the audited roots' package.json and package-lock.json count as manifests", () => {
  assert.equal(isDependencyManifest("package.json"), true);
  assert.equal(isDependencyManifest("package-lock.json"), true);
  assert.equal(isDependencyManifest("@omniroute/opencode-provider/package-lock.json"), true);
  assert.equal(isDependencyManifest("packages/ui-kit/package.json"), false);
  assert.equal(isDependencyManifest("electron/src/package.json"), false);
});

test("the PR diff is read against origin/<base> and a git failure means unknown", () => {
  const calls = [];
  const files = listPullRequestChangedFiles({
    env: { GITHUB_BASE_REF: "release/v3.8.55" },
    root: "/repo",
    run: (cmd, args) => {
      calls.push([cmd, ...args]);
      return { status: 0, stdout: "package.json\nsrc/a.ts\n" };
    },
  });
  assert.deepEqual(files, ["package.json", "src/a.ts"]);
  // The package.json listed by the diff is checked for a dependency-section change; with no
  // readable base copy the file stays counted as a manifest.
  assert.deepEqual(calls, [
    ["git", "diff", "--name-only", "origin/release/v3.8.55...HEAD"],
    ["git", "show", "origin/release/v3.8.55:package.json"],
  ]);
  assert.equal(
    listPullRequestChangedFiles({
      env: { GITHUB_BASE_REF: "release/v3.8.55" },
      run: () => ({ status: 128, stdout: "" }),
    }),
    null
  );
  assert.equal(listPullRequestChangedFiles({ env: { GITHUB_BASE_REF: "x; rm -rf /" } }), null);
  assert.equal(listPullRequestChangedFiles({ env: {} }), null);
});

const LISTED_TAR = "GHSA-gvrf-jx37-rjv5";
const tarException = (over = {}) => ({
  id: "tar-below-8-dev-tooling",
  package: "tar",
  below: "8.0.0",
  advisories: [LISTED_TAR],
  devParents: ["node-gyp"],
  expiresAt: "2027-01-01T00:00:00Z",
  issue: "https://github.com/cheaper-inference/OmniRoute/issues/21921",
  reason: "test",
  ...over,
});
const tarAuditRun = (severity = "high") => ({
  status: 1,
  stdout: JSON.stringify({
    auditReportVersion: 2,
    vulnerabilities: {
      tar: {
        name: "tar",
        severity,
        via: [
          {
            name: "tar",
            url: `https://github.com/advisories/${LISTED_TAR}`,
            severity,
            range: "<8.0.0",
          },
        ],
        nodes: ["node_modules/node-gyp/node_modules/tar"],
      },
      "node-gyp": { name: "node-gyp", severity, via: ["tar"], nodes: ["node_modules/node-gyp"] },
    },
    metadata: {
      vulnerabilities: {
        info: 0,
        low: 0,
        moderate: 0,
        high: severity === "high" ? 2 : 0,
        critical: severity === "critical" ? 2 : 0,
        total: 2,
      },
    },
  }),
});
function auditWithTar(t, { tarDev = true, severity = "high", now = "2026-12-02T12:00:00Z" } = {}) {
  const root = mkdtempSync(join(tmpdir(), "dependency-audit-exception-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(
    join(root, "package-lock.json"),
    JSON.stringify({
      packages: {
        "": { name: "root", devDependencies: { "node-gyp": "^12.0.0" } },
        "node_modules/node-gyp": { version: "12.4.0", dev: true, dependencies: { tar: "^7.5.4" } },
        "node_modules/node-gyp/node_modules/tar": { version: "7.5.21", dev: tarDev },
      },
    })
  );
  return auditDependencies({
    root,
    scopes: ["."],
    run: () => tarAuditRun(severity),
    exceptions: [tarException()],
    exceptionOptions: { now: new Date(now) },
  });
}

test("tar exception within its validity: the dev-only tar findings pass", (t) => {
  const report = auditWithTar(t);
  assert.equal(report.ok, true);
  assert.equal(report.results[0].state, "PASS");
  assert.deepEqual(report.results[0].excepted, ["node-gyp", "tar"]);
  assert.equal(report.results[0].counts.high, 2);
  assert.equal(report.results[0].effectiveCounts.high, 0);
  assert.equal(auditExitCode(report, { blocking: true }), 0);
});

test("tar exception past its expiry: the findings fail again", (t) => {
  const report = auditWithTar(t, { now: "2027-01-01T00:00:00Z" });
  assert.equal(report.results[0].state, "FAIL");
  assert.equal(report.results[0].exceptions[0].state, "expired");
  assert.equal(auditExitCode(report, { blocking: true }), 1);
});

test("tar on a production path: the exception does not apply and the audit fails", (t) => {
  const report = auditWithTar(t, { tarDev: false });
  assert.equal(report.results[0].state, "FAIL");
  assert.equal(report.results[0].exceptions[0].state, "production-path");
  assert.equal(auditExitCode(report, { blocking: true }), 1);
});

test("a critical tar advisory fails even while the exception is valid", (t) => {
  const report = auditWithTar(t, { severity: "critical" });
  assert.equal(report.results[0].state, "FAIL");
  assert.equal(auditExitCode(report, { blocking: true }), 1);
});

test("a pull request without lockfile changes only warns, even with the exception expired", (t) => {
  const report = auditWithTar(t, { now: "2027-01-01T00:00:00Z" });
  const decision = resolveAuditBlocking({
    env: { GITHUB_EVENT_NAME: "pull_request" },
    changedFiles: ["src/app/page.tsx"],
  });
  assert.equal(decision.blocking, false);
  assert.equal(auditExitCode(report, decision), 0);
});

test("an invalid exceptions file makes the audit incomplete", () => {
  const report = auditDependencies({
    root: "/nonexistent-root",
    scopes: [],
    exceptionErrors: ["tar-below-8-dev-tooling: invalid issue (GitHub issue URL)"],
  });
  assert.equal(report.complete, false);
  assert.equal(auditExitCode(report, { blocking: false }), 2);
});

test("a package.json edit outside the dependency sections is not a manifest change", () => {
  const root = mkdtempSync(join(tmpdir(), "audit-deps-"));
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify({ scripts: { build: "b" }, files: ["a"], dependencies: { left: "1" } })
  );
  const run = (_cmd, args) =>
    args[0] === "diff"
      ? { status: 0, stdout: "package.json\nsrc/tool.ts\n" }
      : {
          status: 0,
          stdout: JSON.stringify({
            scripts: { build: "a" },
            files: [],
            dependencies: { left: "1" },
          }),
        };
  assert.deepEqual(
    listPullRequestChangedFiles({ env: { GITHUB_BASE_REF: "release/x" }, run, root }),
    ["src/tool.ts"]
  );
  rmSync(root, { recursive: true, force: true });
});

test("a package.json dependency change still counts as a manifest change", () => {
  const root = mkdtempSync(join(tmpdir(), "audit-deps-"));
  writeFileSync(join(root, "package.json"), JSON.stringify({ dependencies: { left: "2" } }));
  const run = (_cmd, args) =>
    args[0] === "diff"
      ? { status: 0, stdout: "package.json\n" }
      : { status: 0, stdout: JSON.stringify({ dependencies: { left: "1" } }) };
  assert.deepEqual(
    listPullRequestChangedFiles({ env: { GITHUB_BASE_REF: "release/x" }, run, root }),
    ["package.json"]
  );
  rmSync(root, { recursive: true, force: true });
});
