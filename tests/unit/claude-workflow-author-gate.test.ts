/**
 * #21308: `.github/workflows/claude.yml` runs `anthropics/claude-code-action`
 * with `id-token: write` and CLAUDE_CODE_OAUTH_TOKEN. It used to fire on any
 * comment containing `@claude`, which on a public repository is something a
 * drive-by account can write.
 *
 * These guard the gate itself rather than the behaviour of the action: the
 * failure mode is somebody editing this condition later and dropping one of
 * the four branches' author checks, which nothing else would notice.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { load } from "js-yaml";

const WORKFLOW = path.resolve(import.meta.dirname, "../../.github/workflows/claude.yml");
const ALLOWED = ["OWNER", "MEMBER", "COLLABORATOR"];

interface Workflow {
  jobs: Record<string, { if?: string; permissions?: Record<string, string> }>;
}

function claudeCondition(): string {
  const workflow = load(readFileSync(WORKFLOW, "utf8")) as Workflow;
  const condition = workflow.jobs?.claude?.if;
  assert.ok(condition, "the claude job must keep an `if:` gate");
  return condition;
}

/** The slice of the condition belonging to one event's branch. */
function branchFor(condition: string, eventName: string): string {
  const branches = condition.split("github.event_name ==").slice(1);
  const branch = branches.find((part) => part.trimStart().startsWith(`'${eventName}'`));
  assert.ok(branch, `no branch handles ${eventName}`);
  return branch;
}

test("every event that can start Claude also checks who asked", () => {
  const condition = claudeCondition();
  for (const event of [
    "issue_comment",
    "pull_request_review_comment",
    "pull_request_review",
    "issues",
  ]) {
    const branch = branchFor(condition, event);
    assert.match(
      branch,
      /author_association/,
      `${event} can trigger the job without checking the author`
    );
    assert.match(branch, /@claude/, `${event} lost its mention check`);
  }
});

test("the author allowlist is matched as whole values, not as a substring", () => {
  // `contains('OWNER,MEMBER', assoc)` reads as an allowlist and is not one:
  // contains() on a string is a substring test, so it admits any association
  // that happens to be a substring of the joined list.
  const condition = claudeCondition();
  const allowlists = condition.match(/fromJSON\('\[[^\]]*\]'\)/g) ?? [];
  const branches = condition.match(/github\.event_name ==/g) ?? [];
  assert.equal(
    allowlists.length,
    branches.length,
    "each event branch needs its own fromJSON allowlist"
  );
  for (const allowlist of allowlists) {
    const values = JSON.parse(allowlist.slice("fromJSON('".length, -"')".length)) as string[];
    assert.deepEqual([...values].sort(), [...ALLOWED].sort());
  }
});

test("drive-by associations are not in the allowlist", () => {
  // CONTRIBUTOR means "has had a commit merged at some point", which is not
  // the same as having write access now.
  const condition = claudeCondition();
  for (const association of ["NONE", "FIRST_TIME_CONTRIBUTOR", "FIRST_TIMER", "CONTRIBUTOR"]) {
    assert.ok(
      !condition.includes(`"${association}"`),
      `${association} must not be able to spend the OAuth token`
    );
  }
});
