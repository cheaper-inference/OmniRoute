// The Sonar scan of a pull request reads the coverage of both Vitest suites next to the c8 report
// (#22863). Before, a component tested only by Vitest showed 0.0% coverage on new code. The
// Vitest reports feed the scan alone: the coverage gates keep judging the c8 report.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";

const ROOT = new URL("../../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, ROOT), "utf8");
const { jobs } = load(read(".github/workflows/ci.yml"));
const scripts = JSON.parse(read("package.json")).scripts;
const vitestJob = jobs["test-vitest"];
const sonarJob = jobs.sonarqube;

const C8_REPORT = "coverage/lcov.info";
const SUITES = [
  { script: "test:vitest", report: "coverage/vitest-mcp/lcov.info" },
  { script: "test:vitest:ui", report: "coverage/vitest-ui/lcov.info" },
];
const REPORTS = [C8_REPORT, ...SUITES.map((suite) => suite.report)];
const PR_SCAN =
  "github.event_name == 'pull_request' && env.SONAR_TOKEN != '' && env.SONAR_HOST_URL != ''";

const uses = (action) => (step) => String(step.uses ?? "").startsWith(action + "@");
const bare = (expr) => String(expr ?? "").replace(/^\$\{\{\s*|\s*\}\}$/g, "");
const scanIndex = sonarJob.steps.findIndex(uses("SonarSource/sonarqube-scan-action"));
const guardIndex = sonarJob.steps.findIndex((step) =>
  step.run?.includes("0% coverage on new code")
);

test("each Vitest suite writes its lcov report to a directory of its own", () => {
  for (const { script, report } of SUITES) {
    const config = /--config (\S+)/.exec(scripts[script])[1];
    const directory = /reportsDirectory: "([^"]+)"/.exec(read(config))[1];
    assert.equal(directory, dirname(report), config);
    const step = vitestJob.steps.find((s) => s.run?.startsWith(`npm run ${script} -- `));
    assert.match(step.run, / --coverage\.enabled="\$VITEST_LCOV" --coverage\.reporter=lcovonly$/);
  }
});

test("Vitest collects coverage only for a pull request the scan can run on", () => {
  // A fork has no SONAR_TOKEN and an omni-queue candidate never runs the scan: neither one pays
  // for a report nothing reads.
  assert.equal(
    bare(vitestJob.env.VITEST_LCOV),
    "github.event_name == 'pull_request' && vars.SONARQUBE_ENABLED == 'true' && " +
      "github.event.pull_request.head.repo.full_name == github.repository && " +
      "!startsWith(github.head_ref, 'omni-queue/')"
  );
  const upload = vitestJob.steps.find(uses("actions/upload-artifact"));
  assert.equal(bare(upload.if), "env.VITEST_LCOV == 'true'");
  assert.equal(upload.with["if-no-files-found"], "error");
  assert.deepEqual(
    upload.with.path.trim().split(/\s+/),
    SUITES.map((suite) => suite.report)
  );
  assert.equal(upload["continue-on-error"], undefined);
});

test("the scan waits for both reports and reads every one of them", () => {
  assert.deepEqual([sonarJob.needs].flat(), ["test-coverage", "test-vitest"]);
  assert.match(sonarJob.if, /needs\.test-coverage\.result == 'success'/);
  assert.match(sonarJob.if, /needs\.test-vitest\.result == 'success'/);

  const upload = vitestJob.steps.find(uses("actions/upload-artifact"));
  const downloadIndex = sonarJob.steps.findIndex((s) => s.with?.name === upload.with.name);
  const download = sonarJob.steps[downloadIndex];
  assert.ok(uses("actions/download-artifact")(download));
  // The upload strips the prefix its paths share, `coverage/`.
  assert.equal(download.with.path, "coverage/");
  assert.equal(bare(download.if), PR_SCAN);
  assert.equal(download["continue-on-error"], undefined, "a missing report stops the scan");
  assert.ok(downloadIndex < guardIndex && guardIndex < scanIndex, "download, guard, scan");

  const properties = read("sonar-project.properties");
  const paths = /^sonar\.javascript\.lcov\.reportPaths=(.+)$/m.exec(properties)[1].split(",");
  assert.deepEqual(paths, REPORTS);
});

test("the guard stops the scan when any report is missing or empty, and names it", (t) => {
  const guard = sonarJob.steps[guardIndex];
  assert.equal(bare(guard.if), PR_SCAN);
  const cwd = mkdtempSync(join(tmpdir(), "sonar-guard-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const put = (report, text) => {
    mkdirSync(join(cwd, dirname(report)), { recursive: true });
    writeFileSync(join(cwd, report), text);
  };
  const run = () => {
    try {
      const args = ["--noprofile", "--norc", "-eo", "pipefail", "-c", guard.run];
      return { code: 0, out: execFileSync("bash", args, { cwd, encoding: "utf8" }) };
    } catch (error) {
      return { code: error.status, out: error.stdout };
    }
  };
  for (const report of REPORTS) put(report, "TN:\nSF:src/a.ts\nend_of_record\n");
  const complete = run();
  assert.equal(complete.code, 0, complete.out);
  for (const report of REPORTS) {
    assert.ok(complete.out.includes(`${report}: 3 lines`), complete.out);
    put(report, "");
    const empty = run();
    assert.equal(empty.code, 1, `${report} empty`);
    assert.ok(empty.out.includes(`::error::${report} is missing or empty`), empty.out);
    rmSync(join(cwd, report));
    assert.ok(!existsSync(join(cwd, report)));
    assert.equal(run().code, 1, `${report} missing`);
    put(report, "TN:\nSF:src/a.ts\nend_of_record\n");
  }
});

test("the coverage gates do not read the Vitest reports", () => {
  const coverage = JSON.stringify(jobs["test-coverage"]);
  assert.ok(![jobs["test-coverage"].needs].flat().includes("test-vitest"));
  assert.ok(!coverage.includes("coverage/vitest-"));
});

test("test files that live beside the sources stay out of the analysis", () => {
  const exclusions = /^sonar\.exclusions=(.+)$/m
    .exec(read("sonar-project.properties"))[1]
    .split(",");
  for (const pattern of ["**/__tests__/**", "**/*.test.ts", "**/*.test.tsx"]) {
    assert.ok(exclusions.includes(pattern), pattern);
  }
});
