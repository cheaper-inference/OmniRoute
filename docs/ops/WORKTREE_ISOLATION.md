---
title: "Worktree Isolation Protocol"
version: 3.8.52
lastUpdated: 2026-10-18
---

# Worktree Isolation Protocol

> Operational deep-dive for AGENTS.md → Git Workflow → "Worktree isolation" and Hard Rules
> #19/#22. The normative rules live in `AGENTS.md`; this file carries the step-by-step
> procedure, commands, and incident history.

## Why isolation is mandatory

Multiple sessions/agents work this repo in parallel. The main checkout is **shared**, so a
`git checkout`/branch switch in it silently discards another session's uncommitted work and
yanks the branch out from under whatever else is running (incidents: 2026-06-05, 2026-06-13).

**Rule: never develop on the shared main checkout. Every task gets its own git worktree on its
own dedicated branch, and you MUST confirm the base branch with the operator before creating it.**

## Step-by-step

1. **Ask first — which base branch?** Before creating anything, ask the operator (unless they
   already told you) from which branch the new worktree/branch should be cut. Do NOT assume
   `main` or "whatever I'm on" — the answer is usually the active `release/vX.Y.Z`, but it can
   be another feature/release branch. Get the base explicitly.
2. **Create an isolated worktree + branch off that base** (never reuse the main checkout).
   **🔴 MANDATORY PATH: every worktree lives under `.claude/worktrees/` — and nowhere else.**
   This is the single canonical location. It is gitignored AND in the `tsconfig.json` /
   `.dockerignore` excludes, so worktrees never leak into the build scope. **Never** use
   `.worktrees/`, repo-root, or any other path — a worktree outside `.claude/worktrees/`
   (a) escapes the build-scope excludes and poisons `next build` (the `tsconfig`
   `include: **/*` globs ~70× the codebase → OOM; incident 2026-06-25) and (b) scatters
   worktrees across two dirs.

   ```bash
   BASE_BRANCH="release/vX.Y.Z"          # ← the branch the operator confirmed in step 1
   TASK="feat/your-feature"               # feat/ fix/ refactor/ docs/ test/ chore/
   git fetch origin "$BASE_BRANCH"
   git worktree add ".claude/worktrees/${TASK##*/}" -b "$TASK" "origin/$BASE_BRANCH"
   cd ".claude/worktrees/${TASK##*/}"
   # Reuse the main checkout's node_modules to skip a per-worktree npm install.
   # HARD LINKS (`cp -al`), never a symlink: ~5s for the whole tree and near-zero extra
   # disk (the inodes are shared), and unlike a symlink it does not break the dev server.
   cp -al "$(git -C <main_checkout> rev-parse --show-toplevel)/node_modules" node_modules
   # `.husky/_` is gitignored, so a fresh worktree does NOT have it and
   # `core.hooksPath=.husky/_` then points at a directory that does not exist —
   # every pre-commit gate goes silently mute. Copy it too.
   cp -a "$(git -C <main_checkout> rev-parse --show-toplevel)/.husky/_" .husky/_
   ```

   `scripts/dev/new-worktree.sh <branch> [base]` does all of the above (canonical path,
   hard-linked `node_modules`, `.husky/_`) and then **verifies** the hook is actually
   executable, so prefer it over running the steps by hand.

   **Never `ln -s` node_modules.** Turbopack rejects a symlink that resolves outside the
   project root, so `npm run dev` dies with a FATAL panic (`Symlink [project]/node_modules
is invalid, it points out of the filesystem root`) while typecheck, lint and the test
   runners all keep passing — the error names "filesystem root", not the worktree, so it
   reads like a Next/build bug and costs real time to trace (incident 2026-07-31, #9043).

   **A worktree without `.husky/_` runs NO pre-commit gate — and says nothing.** `git`
   resolves `core.hooksPath` relative to the worktree top; when the directory is missing it
   simply finds no hook and commits. Nothing is printed, the commit succeeds, and the
   identity/lint/docs gates never ran. This is how 59 commits carrying a stale identity
   override (name of a contributor + the maintainer's e-mail) got past
   `scripts/check/check-git-identity.sh` between 2026-08-29 and 09-02 — they were all made in
   `cp -al` worktrees. Verify with `ls .husky/_/pre-commit` inside a new worktree, or just use
   `scripts/dev/new-worktree.sh`, which fails loudly when the hook is not executable.

3. **Work, commit, push, open the PR — all from inside the worktree.** Never `git checkout` a
   different branch inside a worktree another session might share.
4. **Tear down only your own** worktree + branch when done, from the main checkout:
   `git worktree remove .claude/worktrees/<dir>` then `git branch -D <task>`. Never blanket-delete
   `fix/*`/`feat/*` — other sessions keep their own; delete only the branches you created, by name.
5. **Never touch another session's worktree, branch, or uncommitted changes.** If `git worktree
list` shows worktrees you didn't create, leave them alone. End every session with the main
   checkout back on the branch it started on (the active `release/vX.Y.Z`, never `main`).

## Base-green check (PRs must not be born red)

Before cutting a branch, merging the base into a PR branch, mass-retargeting PRs, or opening a
PR: check whether the base tip is green. The `Release-Green (continuous)` workflow
(`.github/workflows/nightly-release-green.yml`) publishes the verdict in a single deduplicated
issue titled `🔴 Release branch not green: <branch>` (label `base-red`). One call replaces any
local suite run for this purpose:

```bash
gh issue list --repo cheaper-inference/OmniRoute --state open \
  --search "Release branch not green: <base> in:title"
```

If the base is red: never treat the inherited failures as your branch's defect; never "fix" them
inside your feature branch (a base-red fix is its own freeze-gated `fix/release-vX.Y.Z-basereds`
PR); and if you must open a PR anyway, add `⚠️ base-red inherited: #<issue>` to the PR body so
reviewers and CI babysitters do not chase ghosts.

## Runner-queue check before a mass operation on pull requests

Run the check before each batch of a mass retarget, mass branch update, or mass reopen that starts
CI on many pull requests at once. On 2026-12-06, a mass retarget started about 1,300 CI runs in a
burst. A merge-queue candidate waited 24.5 minutes for a runner, and its CI took 78 minutes.

```bash
node scripts/ops/actions-queue-guard.mjs --repo cheaper-inference/OmniRoute
```

- `--max-queued-runs N` sets the limit to a positive safe integer (default `10`).
- `--json` prints the result as JSON.

The read-only check requests up to 100 runs per status from the Actions REST API, starting with
`requested` and continuing through `pending`, `waiting`, `queued`, and `in_progress`. For each
candidate ID it reports the `omni-queue/` branch it saw and the status of the last list that showed
the run, and it reads one jobs page for each of up to six candidates, oldest first. Candidates
are runs seen on a branch starting with `omni-queue/`. The budget is 12 requests, or 11 with
`--repo` to skip the lookup.

- `go` (exit `0`) requires that all five lists and every candidate's jobs page pass the checks
  behind the `could not read` reasons below (statuses that match the list, no repeated ID), the
  number of queued runs below the limit, and every candidate in `in_progress` with no job in
  `requested`, `pending`, `waiting`, or `queued`.
- The number of queued runs is the sum of the first four lists (`queuedRuns` in JSON) plus the
  `in_progress` runs that the API counts but leaves out of the page. For each list the check uses
  the higher of the API's count and the number of runs on the page. `unlistedRuns` in JSON, and
  the end of the `go` line, give the runs missing from all five lists.
- `wait` (exit `3`) applies if any of those conditions fails.
- Exit `2` indicates a usage error.

The reason appears after `wait:` in plain text or in the `reason` field with `--json`.

- `at least <N> candidate runs seen, only 6 read`
- `<N> queued runs (limit <N>)`, or
  `<N> queued runs and <N> in-progress runs missing from the list (limit <N>)`
- `candidate run <N> on <branch> is <status>`
- `<N> candidate jobs queued in <branch>` (branches are comma-separated)
- `could not read all <status> workflow runs: only the first 100 requested`
- `could not read <what>: <error>`, where `<what>` is `repository`, `<status> workflow runs`,
  `candidate workflow runs`, or `jobs for candidate run <N>`.
  The `<error>` text can be `gh executable unavailable`, `gh exited with status <N>`,
  `gh command failed`, `invalid JSON`, `missing or invalid nameWithOwner`,
  `missing or invalid total_count`, `missing or invalid workflow_runs array`,
  `runs page is larger than the page size`, `run <N> reports another status`,
  `run <N> listed twice`, `run <N> has no readable head_branch` (the ID may be `<unknown>` in
  all three `run <N>` messages),
  `invalid candidate id or created_at`,
  `invalid candidate workflow name or status`, `missing or invalid jobs array`,
  `jobs page is incomplete`, `total_count is smaller than jobs array length`,
  `jobs page is larger than the page size`, `missing or invalid job id`, `job <N> listed twice`,
  `missing or invalid job status`, or `unknown job status`.

Work in batches of at most 30 pull requests and run the check before each batch. On `wait`, hold
the batch and run the check again after waiting. Never cancel a run to make room. The five lists
are read one after another at different times, so the check can miss a run created during the read
or a run whose status changes against the reading order. Each candidate's jobs page is read
after the lists, at yet another time, so the check misses a job queued after its page was read.
The result reflects what the check observed at the time and provides no guarantee.
The API's count and its page can disagree while runs change status. The check cannot see the branch
of a run missing from the page, so it can miss a candidate there.

## Sync-back landings are merge commits, never squash

A `main → release/vX+1` sync-back (Phase 5 of `/generate-release`, or any later "bring main's
post-release commits over" PR) reaches the release branch through a pull request, and that PR
lands as a **merge commit**. `release/vX+1` is the repository's default branch, and ruleset
21899981 ("Require PR on default branch", no bypass actors) refuses a direct push to it.

After a release that reached `main` by squash, the sync-back is two merges made by hand in an
isolated worktree (`/generate-release` phase 5, step 20.0): first the shipped `release/vX`
branch, then `main` with `-s ours` for the ancestry, with what `main` has beyond the shipped
release applied as a 3-way delta and every path of that delta recorded as taken or not taken in
the PR body. A single `git merge origin/main` after a squash starts from the previous cycle's
merge base: 1,385 conflicting files on v3.8.55, against 237 (none in code) with the release
branch first. The branch is named `chore/derived-sync-back-main-<first 12 hex of the tagged
main commit>`: `check:pr-derived-paths` accepts derived files and translation mirrors only from
a branch that matches a `writers` glob of `config/quality/derived-paths/*.json`.

For a small incremental sync, once `main` is already in the ancestry of `release/vX+1`,
`node scripts/release/sync-next-cycle.mjs <X+1>` does one merge of `origin/main` in a temporary
detached worktree, runs `validate-release-green.mjs --quick` on the merged tree (unless
`--skip-green-gate`), pushes the merge commit to the side branch
`chore/derived-sync-back-main-<first 12 hex of origin/main>` and opens a PR from it into
`release/vX+1`. It never pushes to the release branch and never merges the PR. Re-running it
after the side branch reached origin prints the open PR (or opens it) and stops. Its
`--direct-push` flag keeps the old push to the release branch for a repository without such a
ruleset; this repository refuses it.

Landing the PR:

1. Merge it with **Create a merge commit**, never squash or rebase. A squash drops `main` from
   the release branch's ancestry and the next sync-back re-conflicts on every file main touched
   (551 conflicts on the v3.8.50 → v3.8.51 sync before the two-step merge).
2. The required gates must be green on the PR head before landing.
3. After landing, `git merge-base --is-ancestor origin/main origin/release/vX+1` must be true.
   That proves the ancestry only: after the `-s ours` merge of the two-merge recipe, what proves
   that nothing of `main` was left out is the taken / not-taken table in the PR body. Also check
   that `config/quality/eslint-suppressions.json` / `quality-baseline.json` carried main's
   freezes (they merge as "ours" silently).

A sync-back done by hand follows the same path: the merges on a `chore/derived-sync-back-main-*`
side branch, a PR into `release/vX+1`, landed as a merge commit (#22320 is the v3.8.55 → v3.8.56
example, with the two merges; #20522 is the v3.8.54 → v3.8.55 one).
Details: `.agents/skills/generate-release/phases/phase-5-next-cycle.md`.
