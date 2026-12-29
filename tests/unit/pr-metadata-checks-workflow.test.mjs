import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import { expression, renderExpression } from "../_helpers/workflowExpression.mjs";

// #22207: ci.yml and quality.yml skip every job when only the title or body of a pull request
// changes (tests/unit/ci-mergify-candidate.test.mjs pins that). pr-metadata-checks.yml is the small
// job that reads the text again.
const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const workflowOf = (file) => load(readFileSync(join(ROOT, ".github/workflows", file), "utf8"));
const FILE = "pr-metadata-checks.yml";

const RETARGET = { ref: { from: "release/v3.8.54" } };
const edit = {
  "github.event_name": "pull_request",
  "github.event.action": "edited",
  "github.event.pull_request.state": "open",
  "github.event.pull_request.draft": false,
  "github.event.changes.base": null,
  "github.event.changes.body": null,
  "github.event.changes.title": null,
  "github.ref": "refs/pull/20540/merge",
  "github.run_id": "1",
};
const TEXT_EDITS = {
  title: { "github.event.changes.title": { from: "old title" } },
  body: { "github.event.changes.body": { from: "old body" } },
  "empty previous body": { "github.event.changes.body": { from: "" } },
  "null previous body": { "github.event.changes.body": { from: null } },
};

const runsOn = (patch) =>
  Boolean(expression(workflowOf(FILE).jobs.metadata.if, { ...edit, ...patch }));

/** Runs the two check steps, as the runner does, on an `edited` event with this title and body. */
function verdicts(title, body) {
  const dir = mkdtempSync(join(tmpdir(), "pr-metadata-"));
  try {
    const event = join(dir, "event.json");
    writeFileSync(event, JSON.stringify({ action: "edited", pull_request: { title, body } }));
    const env = { ...process.env, GITHUB_EVENT_PATH: event, RUNNER_TEMP: dir };
    // Set by a caller, it would win over the body file.
    delete env.PR_BODY;
    const [attribution, evidence] = workflowOf(FILE)
      .jobs.metadata.steps.filter((step) => step.run)
      .map((step) =>
        spawnSync("bash", ["-e", "-c", step.run], { cwd: ROOT, encoding: "utf8", env })
      );
    return { attribution, evidence };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("a title or body edit runs the metadata job, which ci.yml leaves out", () => {
  const ci = workflowOf("ci.yml");
  for (const [label, changes] of Object.entries(TEXT_EDITS)) {
    assert.equal(runsOn(changes), true, label);
    assert.equal(expression(ci.jobs.changes.if, { ...edit, ...changes }), false, label);
  }
});

test("a base change, a draft and a closed pull request do not run it", () => {
  const body = TEXT_EDITS.body;
  assert.equal(runsOn({ "github.event.changes.base": RETARGET }), false);
  assert.equal(runsOn({ ...body, "github.event.changes.base": RETARGET }), false);
  assert.equal(runsOn({ ...body, "github.event.pull_request.draft": true }), false);
  assert.equal(runsOn({ ...body, "github.event.pull_request.state": "closed" }), false);
});

test("it only listens to edits, with a read-only token, and never cancels a run of ci.yml", () => {
  const wf = workflowOf(FILE);
  assert.deepEqual(Object.keys(wf.on), ["pull_request"]);
  assert.deepEqual(wf.on.pull_request.types, ["edited"]);
  assert.deepEqual(wf.on.pull_request.branches, workflowOf("ci.yml").on.pull_request.branches);
  assert.deepEqual(wf.permissions, { contents: "read" });
  assert.deepEqual(Object.keys(wf.jobs), ["metadata"]);

  const group = (file) => {
    const { name, concurrency } = workflowOf(file);
    return renderExpression(concurrency.group, { ...edit, "github.workflow": name });
  };
  assert.notEqual(group(FILE), group("ci.yml"));
  assert.notEqual(group(FILE), group("quality.yml"));
  // A run cancelled midway would leave a cancelled check on the pull request.
  assert.equal(wf.concurrency["cancel-in-progress"], false);
});

test("no gate the queue reads by name shares this job's name", () => {
  const queue = JSON.parse(readFileSync(join(ROOT, "config/merge-queue/config.json"), "utf8"));
  const { name } = workflowOf(FILE).jobs.metadata;
  assert.ok(!queue.prChecksRequired.includes(name));
  assert.ok(!queue.requiredChecks.includes(name));
});

test("a clean title and body pass both checks", () => {
  const { attribution, evidence } = verdicts(
    "fix(api): answer 400",
    "Answers 400 for a body that is not JSON."
  );
  assert.equal(attribution.status, 0, attribution.stderr);
  assert.equal(evidence.status, 0, evidence.stdout);
});

test("an empty body passes both checks", () => {
  const { attribution, evidence } = verdicts("fix(api): answer 400", null);
  assert.equal(attribution.status, 0, attribution.stderr);
  assert.equal(evidence.status, 0, evidence.stdout);
});

test("an AI footer added to the body, or to the title, fails attribution", () => {
  const footer = "Generated with Claude Code";
  for (const [title, body] of [
    ["fix(api): answer 400", `Answers 400.\n\n${footer}`],
    [`fix(api): answer 400. ${footer}`, "Answers 400."],
  ]) {
    const { attribution, evidence } = verdicts(title, body);
    assert.equal(attribution.status, 1, attribution.stdout);
    assert.equal(evidence.status, 0, evidence.stdout);
  }
});

test("a claim left without evidence fails the evidence check", () => {
  const { attribution, evidence } = verdicts("fix(api): answer 400", "All tests pass.");
  assert.equal(attribution.status, 0, attribution.stderr);
  assert.equal(evidence.status, 1, evidence.stdout);
});

test("a title with shell syntax is read as text", () => {
  const { attribution } = verdicts('fix: "$(exit 7)" `exit 8`; exit 9', "Answers 400.");
  assert.equal(attribution.status, 0, attribution.stderr);
});
