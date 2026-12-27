/**
 * The refresh PR body, which is also posted as a comment when the PR already exists, lists the
 * (source, locale) units that failed to translate. GitHub refuses a body over 65,536 characters.
 * A run that left 1,350 units behind pushed the branch and then died on `gh pr create` with
 * "Body is too long", so no refresh PR opened. The body now lists the first 100 failed units
 * and counts the rest.
 *
 * These tests run the body block exactly as the workflow has it.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
type Step = { name?: string; run?: string };
const workflow = load(
  fs.readFileSync(path.join(repoRoot, ".github/workflows/i18n-mirror-refresh.yml"), "utf8")
) as { jobs: { refresh: { steps: Step[] } } };
const publishStep = workflow.jobs.refresh.steps.find(
  (step) => step.name === "Commit and open or update the refresh PR"
);

const GITHUB_BODY_LIMIT = 65536;
const LISTED = 100;

function bodyBlock(): string {
  const block = (publishStep?.run ?? "").match(
    /^\{\n[\s\S]+?\n\} > "\$RUNNER_TEMP\/pr-body\.md"$/m
  )?.[0];
  assert.ok(block, "the publish step builds pr-body.md in one { … } block");
  return block;
}

// The step cuts each error at 200 characters: these lines are the longest it can print.
function failedUnits(count: number): string[] {
  return Array.from({ length: count }, (_, index) => {
    const marker = `unit-${String(index + 1).padStart(4, "0")}`;
    return `- \`docs/architecture/CODEBASE_DOCUMENTATION.md\` [zh-TW]: ${marker} ${"x".repeat(190)}`;
  });
}

function buildBody(context: TestContext, failed: string[]): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-refresh-body-"));
  context.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(path.join(dir, "failed.txt"), failed.join("\n"));
  const sources = Array.from(
    { length: 300 },
    (_, index) => `docs/guides/A-LONG-SOURCE-DOCUMENT-NAME-${String(index).padStart(3, "0")}.md`
  );
  // FAILED_UNITS is a shell variable in the workflow, not an environment variable, and it is
  // larger than one environment string may be: load it the same way here.
  const setup = 'set -euo pipefail\nFAILED_UNITS=$(cat "$RUNNER_TEMP/failed.txt")';
  const result = spawnSync("bash", ["-c", `${setup}\n${bodyBlock()}`], {
    encoding: "utf8",
    env: {
      PATH: process.env.PATH ?? "",
      RUNNER_TEMP: dir,
      RUN_URL: "https://github.com/example/repo/actions/runs/1",
      BASE: "release/v0.0.0",
      ENGINE: "google",
      SOURCES: sources.join(","),
      COUNT: "2746",
      REFRESH_BRANCH: "chore/i18n-mirror-refresh",
    },
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 0, result.stderr);
  return fs.readFileSync(path.join(dir, "pr-body.md"), "utf8");
}

test("a run with 1,350 failed units still fits the GitHub body limit", (context) => {
  const failed = failedUnits(1350);
  const body = buildBody(context, failed);

  assert.ok(
    body.length < GITHUB_BODY_LIMIT,
    `body has ${body.length} characters, the limit is ${GITHUB_BODY_LIMIT}`
  );
  assert.ok(body.includes(failed[0]), "the first failed unit is listed");
  assert.ok(body.includes(failed[LISTED - 1]), "the 100th failed unit is listed");
  assert.ok(!body.includes(failed[LISTED]), "the 101st failed unit is not listed");
  assert.match(body, /^1250 more failed unit\(s\) are not listed here/m);
  // The text after the list is still there.
  assert.match(body, /force-reset from the target on every run/);
});

test("a short failure list is printed whole, with no count of unlisted units", (context) => {
  const failed = failedUnits(LISTED);
  const body = buildBody(context, failed);

  for (const line of failed) assert.ok(body.includes(line), line.slice(0, 80));
  assert.doesNotMatch(body, /more failed unit\(s\) are not listed here/);
});

test("the same body file is used to open the PR and to comment on an open one", () => {
  const run = publishStep?.run ?? "";
  assert.match(
    run,
    /gh pr create [^\n]*\\\n\s+--title "\$PR_TITLE" --body-file "\$RUNNER_TEMP\/pr-body\.md"/
  );
  assert.match(
    run,
    /gh pr comment "\$NUM" --repo "\$REPO" --body-file "\$RUNNER_TEMP\/pr-body\.md"/
  );
});
