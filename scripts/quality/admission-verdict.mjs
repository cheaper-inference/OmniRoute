#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const EVENTS = new Set(["pull_request", "push", "workflow_dispatch", "merge_group"]);
const CONDITIONS = new Set([
  "always",
  "code",
  "docs",
  "i18n",
  "code-or-docs",
  "code-or-i18n",
  "code-e2e",
  "pr",
  // Full matrix (2026-10-27): the heavy lanes (Electron, package, ecosystem,
  // protocol clients, Bun) run on push / dispatch / merge_group and on the
  // Mergify merge-queue candidate, not on every push to an ordinary PR. The org's Free
  // plan caps hosted runners at 20 concurrent jobs and those lanes were ~18 of each
  // PR's ~42 CI jobs. A manual pre-merge full run is `gh workflow run ci.yml --ref <branch>`.
  "full-code",
  // Browser E2E (2026-11-29). On the full matrix it applies to every diff with code that is not
  // tests-only, as full-code-e2e did. On an ordinary pull request it applies when the diff
  // touches the E2E surface (changes.outputs.e2eSurface, from classify-pr-changes.mjs: the
  // interface, an entry every page goes through or the suite's own files, read from the PR's
  // merge commit): while E2E ran only on the full matrix, a PR that broke
  // a spec was green on its own and red in the omni-queue batch (#21442, b89). Elsewhere a skip
  // passes, while a failure or a cancel still fails the gate. Must stay identical to the
  // test-e2e job's `if` in ci.yml.
  "e2e-surface",
  // The merge queue's base check only (2026-11-21): quality.yml's base-check-unit shards run the
  // whole unit suite on an omni-queue/** base-check candidate (changes.outputs.candidateSource
  // "self", written by scripts/merge-queue/candidate-base.mjs) and skip on every other event.
  // Not applicable means a skip passes, while a failure or a cancel still fails the gate.
  "omni-queue-base-check",
  // A pull request without code that changes documents or message catalogs (2026-11-28). The
  // unit, Vitest and integration jobs skip it, so ci.yml's test-doc-pinned job runs the tests
  // that read a changed document or catalog. On a code PR and on push / dispatch / merge_group
  // those jobs already run every test, so there a skip passes, while a failure or a cancel
  // still fails the gate. Must stay identical to that job's `if`.
  "pr-without-code",
]);
const RESULTS = new Set(["success", "failure", "cancelled", "skipped"]);
const FLAGS = ["code", "docs", "i18n", "workflow", "testsOnly"];
// Read by the e2e-surface condition alone, so only a profile that uses it must carry the flag:
// ci.yml's changes job exposes it, quality.yml's does not.
const E2E_SURFACE_FLAG = "e2eSurface";
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

// The flags a pull request's change classification must carry for this profile.
function classificationFlags(profile) {
  const rules = isRecord(profile?.jobs) ? Object.values(profile.jobs) : [];
  return rules.some((rule) => rule?.when === "e2e-surface") ? [...FLAGS, E2E_SURFACE_FLAG] : FLAGS;
}

// GitHub event fields, not a user-supplied label or environment override. The bot
// ID is Mergify's GitHub App identity; a fork or a forged prefix is not a queue.
function isMergifyCandidate(context) {
  return (
    context?.event === "pull_request" &&
    context.draft === true &&
    context.author?.id === 37929162 &&
    context.author?.login === "mergify[bot]" &&
    context.author?.type === "Bot" &&
    typeof context.headRef === "string" &&
    context.headRef.startsWith("mergify/merge-queue/") &&
    Number.isSafeInteger(context.repositoryId) &&
    context.repositoryId > 0 &&
    context.headRepositoryId === context.repositoryId &&
    context.baseRepositoryId === context.repositoryId
  );
}

function applies(when, flags, event, context, outputs) {
  const fullMatrix = event !== "pull_request" || isMergifyCandidate(context);
  switch (when) {
    case "omni-queue-base-check":
      return event !== "pull_request" && outputs?.candidateSource === "self";
    case "full-code":
      return fullMatrix && flags.code;
    case "e2e-surface":
      return fullMatrix ? flags.code && !flags.testsOnly : flags.e2eSurface === true;
    case "always":
      return true;
    case "pr":
      return event === "pull_request";
    case "pr-without-code":
      return event === "pull_request" && !flags.code && (flags.docs || flags.i18n);
    case "code-or-docs":
      return flags.code || flags.docs;
    case "code-or-i18n":
      return flags.code || flags.i18n;
    case "code-e2e":
      return flags.code && !flags.testsOnly;
    default:
      return flags[when] === true;
  }
}

// `needs` must come from toJSON(needs) in this same workflow run. A check-list
// fetched by branch name, a prior run, or a sibling SHA is not interchangeable.
export function evaluateAdmission(policy, profileName, context, needs) {
  const errors = [];
  const jobs = [];
  const profile = policy?.profiles?.[profileName];
  if (
    policy?.schemaVersion !== 1 ||
    !isRecord(profile?.jobs) ||
    !Object.keys(profile.jobs).length
  ) {
    errors.push("invalid admission policy/profile");
  }
  if (!EVENTS.has(context?.event)) errors.push("unsupported event");
  if (!/^[a-f0-9]{40}$/.test(context?.sha || "")) errors.push("invalid candidate SHA");
  if (!/^[1-9][0-9]*$/.test(context?.runId || "")) errors.push("invalid run ID");
  if (!/^[1-9][0-9]*$/.test(context?.runAttempt || "")) errors.push("invalid run attempt");
  if (context?.event === "pull_request" && context.draft !== false && !isMergifyCandidate(context))
    errors.push("draft or unknown PR readiness");
  if (!isRecord(needs)) errors.push("invalid needs payload");
  const outputs = needs?.changes?.outputs;
  let flags = { code: true, docs: true, i18n: true, workflow: true, testsOnly: false };
  if (context?.event === "pull_request") {
    const expected = classificationFlags(profile);
    if (!isRecord(outputs) || expected.some((key) => !["true", "false"].includes(outputs[key]))) {
      errors.push("missing or malformed change classification");
    } else {
      flags = Object.fromEntries(expected.map((key) => [key, outputs[key] === "true"]));
      if ((flags.testsOnly || flags.workflow) && !flags.code)
        errors.push("inconsistent change classification");
    }
  }
  if (isRecord(profile?.jobs) && isRecord(needs)) {
    for (const id of Object.keys(needs)) {
      if (!Object.hasOwn(profile.jobs, id)) errors.push(`unmapped job: ${id}`);
    }
    for (const [id, rule] of Object.entries(profile.jobs)) {
      if (
        !CONDITIONS.has(rule?.when) ||
        !["required", "advisory"].includes(rule?.disposition) ||
        (rule?.disposition === "advisory" && !rule.reason?.trim())
      ) {
        errors.push(`invalid job policy: ${id}`);
        continue;
      }
      const applicable = applies(rule.when, flags, context.event, context, outputs);
      const result = needs[id]?.result ?? "missing";
      jobs.push({
        id,
        disposition: rule.disposition,
        applicable,
        result,
        ...(rule.reason ? { reason: rule.reason } : {}),
      });
      if (rule.disposition === "advisory") continue;
      if (applicable && result !== "success") errors.push(`${id}: required result is ${result}`);
      if (!applicable && (!RESULTS.has(result) || result === "failure" || result === "cancelled")) {
        errors.push(`${id}: non-applicable job reported ${result}`);
      }
    }
  }
  return {
    schemaVersion: 1,
    profile: profileName,
    sha: context?.sha,
    event: context?.event,
    runId: context?.runId,
    runAttempt: context?.runAttempt,
    verdict: errors.length ? "FAIL" : "PASS",
    scope: "This workflow candidate only; not a publication/deployment receipt.",
    errors,
    jobs,
  };
}

function main() {
  const profile = process.argv[2];
  if (!["ci", "quality"].includes(profile)) throw new Error("expected profile ci or quality");
  const policy = JSON.parse(readFileSync(resolve("config/quality/admission-policy.json"), "utf8"));
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  const sha = process.env.GITHUB_SHA;
  const checkedOut = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  if (checkedOut !== sha) throw new Error("checkout SHA does not match this workflow candidate");
  if (process.env.GITHUB_EVENT_NAME === "merge_group" && event.merge_group?.head_sha !== sha) {
    throw new Error("merge-group SHA does not match this workflow candidate");
  }
  const report = evaluateAdmission(
    policy,
    profile,
    {
      event: process.env.GITHUB_EVENT_NAME,
      sha,
      runId: process.env.GITHUB_RUN_ID,
      runAttempt: process.env.GITHUB_RUN_ATTEMPT,
      draft: event.pull_request?.draft,
      headRef: event.pull_request?.head?.ref,
      author: event.pull_request?.user,
      repositoryId: event.repository?.id,
      headRepositoryId: event.pull_request?.head?.repo?.id,
      baseRepositoryId: event.pull_request?.base?.repo?.id,
    },
    JSON.parse(process.env.NEEDS_JSON)
  );
  mkdirSync(".artifacts", { recursive: true });
  writeFileSync(`.artifacts/${profile}-admission.json`, `${JSON.stringify(report, null, 2)}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      `## ${policy.profiles[profile].checkName}: ${report.verdict}\n\nCandidate: \`${sha}\`\n\n${report.errors.map((error) => `- ${error}`).join("\n")}\n`
    );
  }
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.verdict === "PASS" ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  try {
    main();
  } catch (error) {
    console.error(`[admission-verdict] ${error.message}`);
    process.exitCode = 1;
  }
}
