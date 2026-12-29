#!/usr/bin/env node
// Refuse a pull request from a fork that creates, changes, renames or deletes a file under
// .github/workflows/ or .github/actions/.
//
// WHY: a `pull_request` run executes the workflow files of the PR's own merge commit, so a
// workflow that a fork adds runs on our hosted runners on its first push, before anyone reviews
// it. That run gets a read-only token and no secrets, but the same YAML would run with secrets
// once it reached a branch of this repository. Workflow changes come from maintainers. The merge
// queue already refuses these paths without the owner's protected-approved label
// (config/merge-queue/config.json → protectedPaths); this gate turns the PR red right away, so
// triage and whoever applies labels see it before anything else.
//
// Limit: the step lives in ci.yml, which a fork PR can edit too. The merge queue's
// protected-path rule, which runs from the default branch, stays the hard barrier.
//
// Usage (CI, inside a pull_request job, with the base branch fetched):
//   HEAD_REPO=<head repo full name> BASE_REPO=<this repo full name> \
//     node scripts/check/check-fork-workflow-changes.mjs
//   node scripts/check/check-fork-workflow-changes.mjs --files=changed.txt   # explicit change list
// Exit: 1 when a fork PR touches a workflow path (or its diff cannot be read), 0 otherwise.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import process from "node:process";

import { isMainModule } from "../lib/is-main-module.mjs";
import { resolvePrDiffBase } from "./lib/gateMode.mjs";

const TAG = "[fork-workflow-changes]";
export const REFUSAL = "workflow changes from forks are not accepted";
export const WORKFLOW_PATH_PREFIXES = Object.freeze([".github/workflows/", ".github/actions/"]);
const MAX_LISTED = 10;

/** True for a repo-relative path under a directory GitHub reads workflows or actions from. */
export function isWorkflowPath(file) {
  const normalized = String(file ?? "")
    .replaceAll("\\", "/")
    .replace(/^\.\//, "")
    .toLowerCase();
  return WORKFLOW_PATH_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

/**
 * Where the pull request comes from: "fork", "same-repo" or "no-pr-context". A pull_request
 * event whose head repository is gone (a deleted fork) has no head name and counts as a fork.
 */
export function classifyPrOrigin({ eventName, headRepo, baseRepo } = {}) {
  const head = String(headRepo ?? "")
    .trim()
    .toLowerCase();
  const base = String(baseRepo ?? "")
    .trim()
    .toLowerCase();
  if (!head && eventName !== "pull_request") return "no-pr-context";
  if (!head || !base) return "fork";
  return head === base ? "same-repo" : "fork";
}

/** Code-point order, the same on every machine and locale. */
function compareCodePoints(a, b) {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/** Verdict for one pull request: "ok", "skip" or "refused" with the workflow paths it touches. */
export function evaluateForkWorkflowChanges({ origin, files = [] }) {
  if (origin === "no-pr-context") return { verdict: "skip", paths: [] };
  if (origin !== "fork") return { verdict: "ok", paths: [] };
  const paths = [...new Set(files.filter(isWorkflowPath))].sort(compareCodePoints);
  return { verdict: paths.length ? "refused" : "ok", paths };
}

/** Escape the data part of a workflow command, so a path cannot start a new command line. */
export function escapeCommandData(value) {
  return String(value).replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
}

export function formatRefusal(paths) {
  const listed = paths.slice(0, MAX_LISTED).map((p) => JSON.stringify(p));
  const more = paths.length > MAX_LISTED ? `, and ${paths.length - MAX_LISTED} more` : "";
  return (
    `::error title=Workflow change from a fork::${REFUSAL}. ` +
    escapeCommandData(
      `This pull request comes from a fork and touches ${paths.length} file(s) under ` +
        `${WORKFLOW_PATH_PREFIXES.join(" or ")}: ${listed.join(", ")}${more}. ` +
        "Remove those changes from the pull request; a maintainer makes workflow changes."
    ) +
    "\n"
  );
}

/** Paths changed between `base` and HEAD, NUL-separated so no file name is quoted or split. */
export function listChangedPaths(base, cwd) {
  const out = execFileSync("git", ["diff", "--name-only", "--no-renames", "-z", base, "HEAD"], {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 256 * 1024 * 1024,
  });
  return out.split("\0").filter(Boolean);
}

function readFilesOption(argv) {
  const arg = argv.find((a) => a.startsWith("--files="));
  if (!arg) return null;
  return fs
    .readFileSync(arg.slice("--files=".length), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

const DEFAULT_IO = { out: process.stdout, err: process.stderr };

export function main(
  argv = process.argv.slice(2),
  env = process.env,
  cwd = process.cwd(),
  io = DEFAULT_IO
) {
  const origin = classifyPrOrigin({
    eventName: env.GITHUB_EVENT_NAME,
    headRepo: env.HEAD_REPO,
    baseRepo: env.BASE_REPO || env.GITHUB_REPOSITORY,
  });
  if (origin !== "fork") {
    io.out.write(
      origin === "no-pr-context"
        ? `${TAG} no pull request context — skipping.\n`
        : `${TAG} OK — the pull request comes from this repository.\n`
    );
    return 0;
  }

  let files = readFilesOption(argv);
  if (!files) {
    const base = resolvePrDiffBase({ env, cwd, usePrMergeParent: true });
    if (!base) {
      io.err.write(
        `::error title=Workflow change from a fork::cannot resolve the diff base of this fork ` +
          `pull request, so its workflow paths cannot be checked.\n`
      );
      return 1;
    }
    files = listChangedPaths(base.sha, cwd);
  }

  const result = evaluateForkWorkflowChanges({ origin, files });
  if (result.verdict === "refused") {
    io.err.write(formatRefusal(result.paths));
    return 1;
  }
  io.out.write(`${TAG} OK — the fork pull request touches no workflow path.\n`);
  return 0;
}

if (isMainModule(import.meta.url)) {
  process.exit(main());
}
