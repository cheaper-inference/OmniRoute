---
title: Quality Gates Reference
---

# Quality Gates Reference

This document is the authoritative reference for all CI quality gates in OmniRoute.
It describes each gate, what it validates, which CI job it runs in, whether it uses
a ratchet baseline or a pass/fail policy, and whether it blocks the build or is advisory.

For a short summary and the allowlist policy, see the "Quality Gates & Ratchets" section
in `AGENTS.md`. For the critical assessment, maturity classification, and tool-agnostic
replication plan of the same system, see the
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate inventory and execution profiles

### Candidate admission

The CI and Quality Gates workflows each emit a stable verdict: `Gate / CI` and
`Gate / Quality`. Their versioned admission policy enumerates every upstream job
as required or advisory. An applicable required job must succeed: missing,
cancelled, skipped, pending and unknown results cannot establish PASS. A valid
docs-only or catalog-only classification can make a code lane inapplicable;
a PR without code then owes the `test-doc-pinned` job (condition `pr-without-code`) instead;
a draft PR is not an accepted candidate. A `hotfix` label does not waive evidence.

Both workflows cover PRs into main/release branches, pushes to `main`, manual dispatch
and merge-group events. Push, dispatch and merge-group run the full selection. Pushes to
`release/**` do not start them (2026-10-18): each change already ran the matrix on its PR
and the merged combination is Release-Green's job (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks
and merge groups use hosted runners for jobs that otherwise select self-hosted
runners; sufficient hosted capacity must be verified before rollout.

An ordinary PR runs the fast selection. The `full-code` lanes of the admission policy
(package artifact, Electron smoke, Bun SQLite, ecosystem and protocol clients) run only on a
Mergify queue draft or on a full run:
`gh workflow run ci.yml --ref <branch>`. The integration suite (`test-integration`, two
shards) left those lanes on 2026-11-28 and runs on every ready code PR: while it ran only in
the omni-queue batch, a PR that broke an integration test was green on its own and red in the
batch.

Browser E2E (`test-e2e`, nine shards, condition `e2e-surface`) left them on 2026-11-29 for the
same reason: #21442 changed a dashboard modal, skipped E2E on its own CI and failed a spec in
the omni-queue batch. A full run still runs it for every diff with code that is not tests-only.
A ready PR runs it, and `Gate / CI` requires it, when the diff touches the E2E surface; other
PRs skip it. The surface is one classifier output, `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), read by both the job's
`if` and the admission condition. It reads what the PR changes on top of the base tip: the files
of the merge commit the run checks out, against its first parent
(`scripts/quality/pr-merge-files.mjs`, passed with `--e2e-surface-from`). The other flags read
`base.sha..head.sha`, and on a PR behind its base that diff also lists, reversed, what the base
changed since the branch point (#21344, 103 commits behind: 333 files against 8). When the merge
commit's list cannot be read, `e2eSurface` is `true`. The surface:

- the interface: the `ui` change domain (`src/app/(dashboard)/**` and
  `src/shared/components/**`), the rest of `src/app/**` without `src/app/api/**` and without
  the route handlers (the pages outside the dashboard, the layouts, `globals.css`, the error
  pages) and the vendored kit `packages/ui-kit/**`, in each case without their tests and
  documents;
- the entries every page goes through: `src/proxy.ts` and `src/server/authz/**` (the authz
  pipeline decides access to every page, the way to `/login` included), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (a bump of `next`, `react` or `@playwright/test`
  changes the app or the suite's own runner), `src/i18n/request.ts` and
  `src/i18n/routeNamespaces.generated.json`, without their tests and documents;
- the suite's own files: `tests/e2e/**` without the `*.test.*` files there (`ecosystem`,
  `protocol-clients` and `system-failover` belong to other jobs; Playwright's `testMatch` is
  `**/*.spec.ts`, so what counts is the specs and the modules beside them that they import),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` and `scripts/dev/run-next-playwright.mjs` (the server
  Playwright starts).

Left out on purpose, so such a PR still meets the E2E specs first in the omni-queue batch:

- `package.json` alone: its scripts change often and do not change the app (a dependency bump
  also changes `package-lock.json`, which counts);
- `public/**`: static files the server serves as they are;
- `src/i18n/messages/**`: a catalog-only diff is not code, so the build the E2E job needs does
  not run for it, and the translation wave belongs to the release;
- shared hooks and stores outside those paths: no path prefix delimits them without an import
  graph;
- backend code: `src/app/api/**` and every Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) elsewhere under `src/app/**`, such as `src/app/a2a/route.ts`
  and `src/app/healthz/route.ts`. A handler under `src/app/(dashboard)/**` stays in the `ui`
  domain.

PRs that owe the nine shards before `Gate / CI` since this condition, besides feature PRs on the
surface:

- the release PR to `main`, once it leaves draft: its merge commit carries the whole cycle;
- the sync-back PRs (`main` into the next `release/vX.Y.Z`) whose merge brings an interface
  file or one of the entries above;
- the robot PR from `chore/derived-refresh` when it changes `config/quality/e2e-timings.json`.

Each JSON receipt identifies the checked-out SHA, workflow run and attempt.
The CLI rejects a checkout/event SHA mismatch. Workflow tests bind policy membership
to the verdict job's `needs` list so a new or removed lane cannot silently disappear.
The receipts cover their own workflow, not publication, deployment, or the internals
of an existing advisory scanner. Activating both check names in branch rules is a
separate administrative change; adding these jobs does not itself protect a branch.

### Merge queue

> **2026-11-19: the Mergify merge queue is retired** (owner's decision). `.mergify.yml` no
> longer defines a queue and refuses the Mergify commands that merge or rewrite a pull request.
> Release PRs are merged by hand under the repository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) until omni-queue runs in live mode, and through
> omni-queue after that ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). The workflow handling of Mergify drafts described below is still in `ci.yml` and `quality.yml`, but no Mergify draft is opened any more.

The `queue` label sends a PR to the Mergify queue (`.mergify.yml`). Mergify opens a draft PR on
a `mergify/merge-queue/` branch, CI runs the full selection there, and the original PR merges
when `Gate / CI`, `Gate / Quality` and `Merge integrity (changelog + generated skills)` pass.

After a dequeue, a push does not always requeue the PR. Comment `@mergifyio queue` on it.

### PR title/body edits and retargets

`ci.yml`, `quality.yml` and `api-route-typecheck.yml` listen to the `pull_request` `edited`
event, which GitHub sends for two different things:

- **A base change** (a retarget, as at every release-freeze). The event carries
  `changes.base`. The run uses the shared concurrency group, so it cancels the stale run on the
  old base. Like a `synchronize`, it tests GitHub's test merge of the PR, but a retarget does not
  always rebuild that merge: at a release-freeze GitHub keeps one younger than 12 hours, and the
  run tests the old base again. `scripts/release/rehome-open-prs.mjs` waits for those 12 hours,
  and its `--recheck` lists the PRs whose CI last ran on the old base. The rule is in
  `scripts/release/lib/test-merge.mjs`.
- **A title or body edit** (`changes.title` or `changes.body`, no `changes.base`). Bots make
  several per pull request: Mergify writes its queue summary into its drafts, CodeRabbit its
  summary, the Blacksmith app its footer. Such a run takes its own concurrency group
  (`-metadata-edit-<run_id>`), so it cannot cancel the real run on the same head, and every
  job is skipped, `Merge integrity` included. The run concludes `skipped`.

An `edited` event that names neither change runs everything.

The two checks that read the text run again on a title or body edit, in a small workflow of their
own, `pr-metadata-checks.yml` (check `PR metadata checks`): `check-ai-attribution.mjs` on the title
and body, and `check-pr-evidence.mjs` on the body. It skips drafts and closed pull requests. No
branch rule or queue requires it, and it does not change the verdict of `Gate / CI`: a pull request
that is red there because of its body still needs a push after the edit.

A skipped job is named by its unevaluated `name:` expression, so each job whose check a
consumer reads by name (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) has an expression name. The skipped job of an edit run then
never takes the required name, and the real run's check stays the newest of that name for the
branch rules, Mergify and omni-queue. A skipped check with the required name would read as
passed to the branch rules and as failed to Mergify, which dequeued #18961 on one (2026-11-04).
omni-queue does not let a run that concluded `skipped` supersede the real runs
on that head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
The contract is pinned by `tests/unit/ci-mergify-candidate.test.mjs`,
`tests/unit/merge-queue/workflows.test.mjs` and
`tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Retained evidence in the acceptance reducer

`scripts/quality/validate-release-acceptance.mjs` reduces a supplied plan and its
manifests; it does not establish that the plan covers the complete release pipeline.
Its reports explicitly set `releaseAcceptance: false`, even when that plan is
`VERIFIED`. The `release-acceptance.yml` workflow still uses shadow fixtures, not
real build, package, boot or promotion receipts.

The CLI requires `--evidence-root` to verify retained evidence. Files are resolved
as `<evidence-root>/<artifact_id>/<member>` and hashed as SHA-256. A PASS record
without evidence, a missing or changed file, an unsafe path or a symlink prevents
verification. Missing files are not equivalent to empty successful logs. Existing
SHA/run/attempt checks remain independent: matching bytes cannot rescue a stale
receipt. File integrity is not proof of execution authenticity or artifact promotion.

### Static scan inventory

The versioned npm-alias inventory and static-scan membership live in
`config/quality/gate-manifest.json`. Run `npm run check:gate-manifest` to validate
script names and exact commands against `package.json`; additions, removals and
command drift fail both the local hook and the change-classification jobs in CI.
An alias is not a workflow job, matrix instance or test case: these counts must
not be presented as interchangeable.

Use `npm run quality:scan -- --list` or `npm run quality:scan:fast -- --list`
to inspect the selected aliases without executing them. The runner invokes the
npm entrypoint, so its runtime (including Bun where configured) is preserved.
The manifest records aliases outside those profiles as separately invoked, and
maintenance commands are forbidden in read-only scan profiles.

These profiles cover the static scan only. They do not certify product tests,
coverage, packaging, external checks or a candidate's full release acceptance.
Workflow admission uses the linked `config/quality/admission-policy.json` and
`scripts/quality/admission-verdict.mjs`. Release-observer profiles remain separate;
inspect their applicable checks and receipts independently. The full observer's static
commands are declared in `config/quality/release-green-static-profile.json`, including
`audit:deps`, mutation-test selection and translation checks. The loader validates npm
commands against package.json and modeled CI/Quality declarations; it rejects drift
instead of executing shell tokens as arguments. Required scanner SKIP/INCOMPLETE output
cannot establish PASS. The profile records its external exclusions and does not replace
hosted coverage, test matrices, package or deployment evidence. The prose inventory below
is a reference, not proof that a gate actually ran.

Scripts live under `scripts/check/` (policy gates) and `scripts/quality/` (ratchet engine).
The CI source of truth is `.github/workflows/ci.yml`.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` complements CI on main/release PRs, pushes to `main`,
dispatch and merge groups. PRs use path-filtered fast checks. The permanently
disabled duplicate build was removed; the real build/package/boot checks remain in CI.
The unit suite and vitest run only in CI (`Unit Tests (N/16)` and `Vitest`).

| Job                                              | Scope                                                                                                              | Blocking             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs and docs-all                                                                          | Yes                  |
| `Fast Quality Gates`                             | Code PRs; the static checks no ci.yml job runs, new-code ratchets, TS7 ratchet, forgotten sibling tests (advisory) | Yes                  |
| `Impacted unit tests (TIA shadow)`               | Code PRs; the unit tests the change impacts, as evidence for #8084 (outside `Gate / Quality`)                      | No                   |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; changelog and generated skill sync                                                                  | Yes, including forks |

#### Forgotten sibling tests report

`npm run check:forgotten-sibling-tests` runs as an advisory step of `Fast Quality Gates` and reuses
the import resolver behind the test-impact map.
For every changed production module, it reports deterministic
`changed module/symbol -> static consumer -> candidate sibling test` chains when the candidate
test is absent from the pull-request diff. The Markdown summary and JSON result are retained as
the `forgotten-sibling-tests` workflow artifact for calibration before any blocking rollout.

Barrel re-exports and dynamic imports are resolution diagnostics only; they never create a
blocking finding. Reviewed exceptions live in
`config/quality/forgotten-sibling-allowlist.json`. Each entry must name the consumer and candidate
test, give a specific rationale, and link a GitHub issue or pull request. Malformed entries fail
closed. Exceptions cannot suppress a deleted candidate test or a diff that adds `.skip`/`.todo`;
assertion weakening and other masking remain owned by the independently blocking
`check:test-masking` gate.

### Job: `lint`

Runs for code changes in admitted PRs to `main` or `release/**`. Blocks merge on failure.

| Script (`npm run ...`)            | Validates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Blocking                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Node.js version is within the supported range                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes                                      |
| `check:cycles`                    | Circular imports across all of `src/` + `open-sse/` (AST-based, tsconfig `paths` resolved). Bare exits 1 whenever any cycle exists (fail-closed since #15281) and lists the SCCs. `check:cycles:ratchet` (what CI runs) blocks when the count exceeds the `metrics.cycles` ceiling in `quality-baseline.json` — currently 14, `direction: down`, so it can only fall (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes (ratchet)                            |
| `check:boundary`                  | `open-sse → src` coupling: unique file-to-file imports from the engine into the app (`scripts/quality/measure-boundary.mjs`; the edge list is the v4 core/module-split remediation backlog). Bare = advisory report (same as `quality:boundary`). `check:boundary:ratchet` (what CI runs, also in the `quality.yml` fast-gates ratchet loop) blocks when the count exceeds the `metrics.boundaryOpenSseToSrc` ceiling in `quality-baseline.json` — seeded at the measured 771, `direction: down`; `--update` only lowers it; base-relative on PRs (`--base-ref`, see below)                                                                                                                                                                                                                                                                                                                        | Yes (ratchet)                            |
| `check:route-validation:t06`      | Zod schemas present on all routes (Tier 6 policy)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes                                      |
| `check:any-budget:t11`            | `@ts-expect-error // any` count does not exceed budget (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes                                      |
| `check:provider-consistency`      | Every provider in `providers.ts` has a matching entry in `providerRegistry.ts` (and vice-versa, within the allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Yes                                      |
| `check:model-lifecycle`           | The three hand-maintained routing tables stay consistent with the checked-in lifecycle snapshot (#11503): `FITNESS_TABLE` (`taskFitness.ts`) scores no retired id that `REGISTRY` can route; every `BUILT_IN_ALIASES` target is present in `REGISTRY` and absent from the retired-id snapshot; every retired id still in `REGISTRY` is forwarded or listed in `allowedRetiredInCatalog`; and no `DEFAULT_DEGRADATION_MAP` source or target appears retired in that snapshot. This does not prove that a model is currently served by a live upstream. Offline — compares against `config/quality/model-lifecycle.json`, refreshed by hand with `npm run quality:refresh-model-lifecycle` (network; not wired into CI). `allowedRetiredInCatalog` is a burn-down ratchet: add an entry only with a tracking issue.                                                                                  | Yes                                      |
| `check:fetch-targets`             | Every `fetch("/api/...")` in client-side `src/` resolves to a real `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes                                      |
| `check:deps`                      | All `npm install`-able deps across every `package.json` in the repo are in `dependency-allowlist.json`; new unpinned or slopsquatted packages flagged                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Yes                                      |
| `audit:deps`                      | npm audit of all five independent lockfiles (root, Electron, OpenCode plugins v1/v2 and provider). High and critical advisories block a pull request that changes a `package.json` or `package-lock.json` of those roots, and every non-PR run (the nightly Release-Green opens base-red); other pull requests get a warning. Reviewed, expiring exceptions in `config/quality/dependency-audit-exceptions.json` (shared with `check:vuln-ratchet`) can cover listed, non-critical advisories of a dev-only package; see "Dependency advisory exceptions" below. Missing or failed audits are INCOMPLETE and block. Per-scope lock hashes and reports are retained.                                                                                                                                                                                                                                | Yes                                      |
| `check:lockfile`                  | Integrity of every tracked `package-lock.json` (root, Electron and the OpenCode packages) — https registry, integrity hashes, addresses that match the package name, no host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Yes                                      |
| `check:licenses`                  | SPDX license allowlist for production dependencies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Yes                                      |
| `check:tracked-artifacts`         | No build artifacts / committed `node_modules` symlinks (also runs in husky pre-commit; pre-push is intentionally light — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Yes                                      |
| `check:ai-attribution`            | No AI/bot `Co-Authored-By` trailer or AI-generation footer in PR commits, title or body — Hard Rule #16 (in the `quality.yml` fast-gates loop for PR→`release/**` — reads the event payload, no-op off PRs — and a PR-only step in `ci.yml` lint for PR→`main`; also the husky `commit-msg` hook; human co-authors allowed; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Yes (when applicable)                    |
| `check:vitest-exclusions`         | Every Vitest exclusion names a tracking issue and appears in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes                                      |
| `check:file-size`                 | Source files (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) stay within `cap` and test files (`*.test.ts(x)`) within `testCap`; files frozen in `file-size-baseline.json` (`frozen` / `testFrozen`) must not grow past their recorded size                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Yes                                      |
| `check:error-helper`              | Error responses in executors/handlers use `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes                                      |
| `check:migration-numbering`       | Migration file names: the old `001`–`241` series is frozen and new files are `YYYYMMDDHHMMSS_<description>.sql`. Against the PR base it rejects a removed migration, a renamed one without a compatibility entry, and an out-of-order or edited one whose final schema does not commute. Also runs in the husky pre-commit hook when the commit stages a file under `src/lib/db/migrations/` (names, duplicates and the frozen series only; the comparison with the base stays in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                     | Yes                                      |
| `check:public-creds`              | No literal OAuth `client_id`/`client_secret` or Firebase Web keys outside `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Yes                                      |
| `check:db-rules`                  | No raw SQL outside `src/lib/db/` modules; no barrel-imports from `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Yes                                      |
| `check:known-symbols`             | Provider executors, routing strategies, and translators registered in their dispatch tables match the files on disk — no orphaned or undeclared symbols                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes                                      |
| `check:route-guard-membership`    | Every route that spawns a child process is classified by `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes                                      |
| `check:test-discovery`            | Every `*.test.ts` / `*.spec.ts` file in the repo is collected by at least one test runner (ratchet: orphan list in `test-discovery-baseline.json` can only shrink)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Yes                                      |
| `check:test-tla-order`            | No `node:test` file under `tests/unit` registers a test, hits a top-level `await`, then registers more (#18045; ratchet: `test-tla-order-allowlist.json` can only shrink)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Yes                                      |
| `check:agent-skills-sync`         | Generated agent-skills artifacts match their source catalog (no drift). Release mode checks every skill; a feature PR (`pr` mode) checks only the skills whose generated text it edits — see [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Yes (when applicable)                    |
| `check:provider-asset-provenance` | Provider logos/assets carry a recorded provenance entry                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes                                      |
| `lint:json`                       | JSON config files parse and satisfy the repo lint rules                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes                                      |
| `typecheck:core`                  | TypeScript compilation without errors (advisory warnings only)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Yes                                      |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — forward-looking; many pre-existing call sites still need annotations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **Advisory** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s curated 27-file allowlist does not include any dashboard TSX, and `next build` never type-checks it either (`next.config.mjs` sets `ignoreBuildErrors: true`), so orphaned-identifier regressions there (#6625/#6909) were invisible to CI. Diffs against a frozen per-file/per-TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`, same stale-enforcement pattern as `check:known-symbols`) — only NEW errors beyond the baselined count fail the gate; ratchet down with `--update` when a pre-existing error is fixed.                                                                                                                                                                                                                                                                            | Yes                                      |
| `check:build-typecheck`           | Whole-app production type check over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), the surface `typecheck:core`'s 27-file allowlist and the dashboard gate do not cover. Diffs against `config/quality/build-typecheck-baseline.json`; a new or raised per-(file, code) count fails, a lower count asks you to ratchet. `--update` refuses while the run contains a new or raised pair unless `--force-regressions` is passed, and refuses a newly silenced file unless `--force-nocheck` is passed, so widening the baseline to get green and granting a permanent silence are two separate deliberate acts. A bare `--force` is rejected. Also scans the build scope for `@ts-nocheck` against `config/quality/ts-nocheck-baseline.json`, because a file using it reports no diagnostics at all and would otherwise be invisible to every gate. | Yes                                      |

#### Compiler selection

The core, strict core and raw build scripts run TypeScript 7.1.2 through the
`typescript-7` npm alias. The MITM packaging check uses the same CLI. The PR
diagnostic comparison runs the candidate's compiler against both checkouts,
even when the base predates the alias.

The root `typescript` dependency stays on 6.x for tools that call the JavaScript
compiler API, including the config reader in [ratchet.mjs](../../scripts/check/ratchet.mjs).
Both packages expose a `tsc` executable. Use the project scripts to select the
intended compiler.

#### Two typecheck programs answer differently

`typecheck:core` and `check:build-typecheck` compile different programs under different
options, and the same file can be clean in one and full of errors in the other.

`tsconfig.build.json` sets `"strict": false`, so `noImplicitAny` is off. The core
config compiles a curated 27-file allowlist with stricter options and follows each
entry's import graph, so files that never appear in the build program are still
checked there.

The consequence matters when judging whether a file is typed: **zero diagnostics
under `check:build-typecheck` does not mean zero**. Stripping `@ts-nocheck` from 26
files showed 23 of them clean in the build program; sixteen of those surfaced about
120 implicit-any errors in the strict one. Check both before calling a file clean.

### Job: `quality-gate`

Runs after `lint` (it reads the lint job's ESLint report), in parallel with the unit shards and
`test-coverage`: it does not wait for coverage. Blocks merge on failure.

| Script                       | Validates                                                                                                                                                   | Blocking                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Emits `quality-metrics.json` (ESLint warning/error counts from the lint job's report, OpenAPI and i18n UI coverage; no coverage report in this job)         | Yes (upstream of ratchet) |
| `quality:ratchet`            | Each metric in `quality-baseline.json` except `coverage.*` has not regressed (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)             | Yes                       |
| `check:duplication`          | Code duplication (jscpd@4) does not exceed baseline in `quality-baseline.json`                                                                              | Yes                       |
| `check:complexity`           | File-level cyclomatic complexity does not exceed the cap (core ESLint `complexity` + `max-lines-per-function`)                                              | Yes                       |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — separate ESLint pass; CI runs both merged as the single `check:complexity-ratchets` step           | Yes                       |
| `check:dead-code`            | Unused exports / files ratchet (knip) does not regress vs baseline                                                                                          | Yes                       |
| `check:compression-budget`   | Compression benchmark budget — per-engine token-savings floors must not regress                                                                             | Yes                       |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) does not regress; largely subsumes `typecheck:noimplicit:core`                                                      | Yes                       |
| `check:codeql-ratchet`       | Open CodeQL alert count does not regress (reads via `gh api`; graceful-skip without token) — refresh cadence and manual trigger: see "CodeQL ratchet" below | Yes                       |
| `check:type-scale-ratchet`   | Kit type scale: sizes under 12 px and `font-bold` in `src/` only go down (`typeScaleSubFloorSizes`, `typeScaleFontBold`); also in the pre-commit hook       | Yes                       |

#### The coverage ratchet runs in `test-coverage`

The `coverage.*` metrics of `quality-baseline.json` are not judged in `quality-gate`. The
`test-coverage` job ("Coverage") judges them itself, right after the step that builds the merged
report (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` keeps the metrics whose name starts with the prefix, `--except <prefix>`
  keeps every other metric (`scripts/quality/lib/metric-filter.mjs`). With `--only coverage.`
  the collector reads the coverage summary and nothing else: no ESLint walk and no lint
  artifact, so `test-coverage` does not depend on `lint`.
- The run in `test-coverage` is strict: it has no `--allow-missing`, so a `coverage.*` metric of
  the baseline that the report does not carry fails the job. A filter that selects no baseline
  metric (a typo in the prefix) exits 2 instead of passing with zero metrics.
- Every metric of the baseline is judged by exactly one of the two jobs;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` reads the baseline and `ci.yml` and
  fails when the two slices overlap or leave a metric out.

Why the split: `quality-gate` used to wait for `test-coverage` only to read the coverage
summary, which put the whole job at the end of the CI critical path, and its `--allow-missing`
turned an absent coverage report into a skipped coverage ratchet. The deterministic ratchets
now run whatever happens to the unit shards or to the coverage job. A coverage regression fails
the `test-coverage` job (check "Coverage"), no longer "Quality Ratchet".

#### Unit coverage: merged per shard

Each `test-unit` shard folds its own raw V8 coverage, and `test-coverage` folds the 16
results into the report that decides. On every event (a pull request, a push, an omni-queue
candidate, `merge_group`, a dispatch):

- each shard runs the suite with raw V8 coverage, seals it (`prepare-v8-coverage.mjs pack`),
  folds the sealed artifact into one partial aggregate (`prepare-v8-coverage.mjs merge-shard`,
  with the admission, the verification and the fold `prepare` uses) and uploads it as
  `coverage-partial-<attempt>-<shard>`. The partial carries the sealed raw manifest it was folded
  from (`pack-manifest.json`, byte for byte). A green shard uploads nothing else; a red shard
  still uploads its raw files as `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` picks the producer of each shard with
  `select-v8-coverage.mjs <receipt> 16 partial` (the latest attempt of the shard, successful, with its packaging, merge and upload
  steps done: the rule the raw artifacts followed, under its own receipt policy
  `v8-shard-partial-provenance-v1`), downloads those 16 partials by artifact id, folds them
  (`prepare-v8-coverage.mjs combine`) and renders the c8 report with the thresholds and the
  coverage ratchet above.

It fails closed. `combine` stops the job before c8 runs when a partial is missing, is of another
attempt, run or candidate, was altered (its packed or raw hash), is a raw artifact under a
partial's name, is not one the receipt chose, was merged under another checkout root than the
others, or states raw inputs, bytes or candidate sources other than the sealed manifest it
carries. `prepare` and `merge-shard` refuse a partial under a raw artifact's name, and every
expected shard must bring instrumented coverage. The check against the sealed manifest is
declarative: it proves that the partial and the manifest it carries agree, not that the partial
was folded from those raw files, so a partial forged and sealed again with a matching manifest
passes, as a forged raw artifact passed before. `tests/unit/build/v8-shard-partials.test.mjs` and
`tests/unit/build/v8-partial-selection.test.mjs` pin the refusals;
`tests/unit/build/ci-coverage-per-shard.test.mjs` pins the workflow and runs its steps end to end.

Measured on the real runs (46251359087 and 46277472990): a partial weighs 25–29 MB where the raw
artifact of the shard weighed 2.6–2.8 GB. A shard runs 40–70 s longer: `merge-shard` takes
55–90 s and the raw upload it replaces took 15–26 s. The slowest shard measured with the merge
inside took 27.8 minutes, about 7 under the `test-unit` limit of 35 (on every event). The merge
step has two ceilings, so a hung merge fails the step and the shard still keeps its raw files: the
command runs under `timeout --kill-after=30s 300` inside the job's shell, and the step's 6-minute
`timeout-minutes` stays as the runner agent's backstop. The agent's ceiling alone did not fire
when shard 3 of candidate b156 hung (job 142010779551, cancelled at the job limit 30 minutes
later). Its heap is 2048 MB per V8 isolate: the main thread and up to 4 verification threads stay
inside the runner's 16 GB, where 8192 MB each allowed 40 GB. The time comes back in `test-coverage`: it no longer downloads the raw artifacts
(126–259 s; 211 MB of partials instead of 21.8 GB), no longer frees runner disk first (52–147 s;
a hosted runner had 87 GB free before that step ran), and no longer runs the raw fold, which made
Merge + report + gate take 711–764 s; `combine` took 26–29 s.

**One change in the numbers.** The per-shard fold agrees with the full fold of every raw input on
the execution count at every offset of every function (87,079 functions compared on that run,
none with a different count), and so on statements, lines and functions, which were identical.
It does not agree on how adjacent ranges are nested: the merge library joins adjacent ranges of
equal count at every step, so the nesting depends on the order in which samples meet, and c8
counts one branch per range. On that run the per-shard fold counted 1,360 more covered branches
and 1,359 more branches in total: 84.86% became 84.93% (+0.07 point). It is a one-time shift of
the method, not noise: reordering the same inputs of the full fold moved its branch count by at
most 5 in 10,838 on a sample of 159 raw files. The coverage ratchet does not move because of it:
`coverage.branches` (baseline 65.08, direction up) only fails on a drop, and `--require-tighten`
is advisory while `_policy.requireTighten` is `false` (the velocity phase). The baseline is
re-measured by the release, never by this change.

**How the switch was decided.** Until the switch the per-shard merge ran in shadow on pull
requests, next to the full fold, and `scripts/ci/compare-v8-coverage-shadow.mjs` compared the two
(artifact `coverage-shadow-compare`, kept 14 days). Its `acceptable` also required the branch
totals to stay within the measured order noise (0.05% of the reference), which the nesting
difference above exceeds by construction, so the criterion of the switch is `equivalent`: the
same inputs, scripts, functions and source maps, the same count at every offset, and statements,
lines and functions identical. The full fold
(`prepare`, which `select-v8-coverage.mjs` still serves when no kind is named) and the comparison
stay for local use: fold the same sealed raw artifacts both ways and compare.

**Known limit.** A partial carries no transform evidence, so `combine` cannot project one
shard's layout of a source onto another's: it refuses partials merged under different checkout
roots up front (`partial-checkout-roots-differ`). Hosted runners check out under one path, so
shards there never differ. The repository variable that sends the test shards of a pull request
to the self-hosted slots (off since 2026-10-28) runs them under different paths: turned on, the
Coverage job of every such pull request fails with that refusal until partials carry that
evidence (`docs/ops/RUNNER_BOX.md`).

One case is known to change execution counts: a function-level sample (no block detail) that
carries a count. V8 reports functions without block detail only when they never ran, and none
with a count appeared in 171 thousand real function samples; the incremental merge would keep
the count of the first two such samples, so the result would depend on which samples meet first.

### Job: `quality-extended`

Mixed job, with no job-level `continue-on-error`: a step that passes `--ratchet` fails the job
on a measured regression vs `quality-baseline.json`. Only `check:circular-deps` and the scanner
install step are advisory (step-level `continue-on-error: true`). The external scanners install
via `gh release download`; `check:secrets` self-skips (exit 0) when gitleaks is absent, while
`check:vuln-ratchet`, `check:workflows` and `check:openapi-breaking` fail closed when their
measurement is missing.

| Script                   | Validates                                                                                                                                                                                       | Blocking                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | No circular dependencies (dpdm)                                                                                                                                                                 | **Advisory**                                      |
| `check:bundle-size`      | Bundle size does not exceed the cap; an unmeasurable size fails too                                                                                                                             | **Blocking with --ratchet**                       |
| `check:secrets`          | Secret scanning (gitleaks) — skips if binary absent                                                                                                                                             | **Blocking with --ratchet**                       |
| `check:vuln-ratchet`     | Dependency vulnerabilities (osv-scanner) do not regress — `--ratchet` fails as INCOMPLETE (exit 2) if unmeasured                                                                                | **Blocking with --ratchet**                       |
| `check:workflows`        | Workflow lint (actionlint + zizmor); missing/broken scanners, invalid reports or missing ratchet baseline fail as INCOMPLETE. Valid findings follow the selected strict/advisory/ratchet policy | Execution required; zizmor ratchet blocking in CI |
| `check:openapi-breaking` | Public API contract against pinned event commits (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); required measurement fails closed                      | **Blocking with --ratchet**                       |

#### Secret scan coverage and Git history

`check:secrets` scans the bounded directory list (`SECRET_SCAN_DIRS`) plus, in a temporary
directory, the tracked files at the repository root. The list includes `tests/` and `docs/`.
The temporary root directory keeps `node_modules/` and every other directory out of the walk,
so the gate stays inside the job's time budget. A regression test fails when one of these
locations is dropped from the scan. Known fake values in test fixtures and documentation
examples are allowlisted individually in `.gitleaks.toml`, each with its reason; a new value
still counts as a finding.

The full Git history is **not** scanned on a schedule. The CI working-tree scan covers every
tracked location above and the pre-commit `--staged` scan covers each commit's staged files,
but neither claims historical coverage. A recurring `gitleaks git` history walk would rescan
every historical blob on every run, would need its own baseline for test fixtures whose paths
have changed since they were committed, and grows without bound as history grows; that ongoing cost was not accepted for
this gate. If a leak is suspected in history, run `gitleaks git` locally against the affected
range and rotate the credential.

### Job: `docs-sync-strict`

Runs for docs or code changes in admitted PRs to `main` or `release/**`. Blocks merge on failure.
The `docs-gates` job in `quality.yml` also runs `check:docs-all` for those changes.

| Script                         | Validates                                                                                                                                         | Blocking                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Meta-gate that runs the 6 sub-gates below sequentially                                                                                            | Yes                          |
| ↳ `check:docs-sync`            | CHANGELOG and OpenAPI version consistency, strict `llm.txt` mirrors when the PR edits the root, and full mirror checks in release mode            | Yes                          |
| ↳ `check:docs-counts`          | Counts in prose (provider count, migration count, etc.). Two modes: `pr` on feature PRs, `release` elsewhere — see "Derived values" below         | Yes                          |
| ↳ `check:env-doc-sync`         | Every env var in `.env.example` is documented in a docs table, and vice versa                                                                     | Yes                          |
| ↳ `check:deprecated-versions`  | Flags versions explicitly attributed to OmniRoute (3.6.x and earlier). Ignores dates.                                                             | Only with `--strict`         |
| ↳ `check:doc-links`            | Internal markdown links in docs resolve to real files (`[text]`/`(path)` form)                                                                    | Yes                          |
| ↳ `check:fabricated-docs`      | Routes, env vars, CLI commands, hook names, and file paths cited in docs exist in the codebase. Hard gate via `--strict`; soft-fail without flag. | Yes (via `--strict` in CI)   |
| `check:cli-i18n`               | CLI `t()` keys exist in `bin/cli/locales/en.json` (both modes); pt-BR / zh-CN / zh-TW parity with `en.json` in release mode only                  | Yes                          |
| `check:openapi-coverage`       | OpenAPI spec covers at least a ratcheted floor of real routes                                                                                     | Yes                          |
| `check:openapi-security-tiers` | Security tier annotations in `openapi.yaml` are consistent with `routeGuard.ts` classifications                                                   | **Blocking (one direction)** |
| `check:openapi-routes`         | Every path in `openapi.yaml` resolves to a real `route.ts` (anti-hallucination)                                                                   | Yes                          |
| `check:docs-symbols`           | Every `/api/...` reference in `docs/**/*.md` resolves to a real `route.ts` (anti-hallucination)                                                   | Yes                          |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — advisory on PRs (mirrors are refreshed by the translation wave), strict on push and nightly        | **Advisory** on PRs          |

#### Translation mirrors are derived files (PR mode vs release mode)

The translation wave (`docs/i18n-*` / `chore/i18n-*`, including the scheduled
`i18n-mirror-refresh.yml`) and the release refresh rewrite translated mirrors and `.i18n-state.json`.
Feature PRs that change the root `llm.txt` also commit its mechanical copies. The mirror gates
resolve their mode through `scripts/check/lib/gateMode.mjs` in this order, `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, then the Actions event. Local runs default to `release`.

- `check:docs-sync` runs every check in release mode. PR mode checks package.json/OpenAPI
  versions, root CHANGELOG headings and superseded docs. A head branch declared as a translation
  writer in `config/quality/derived-paths/*.json` runs both mirror checks strictly. A PR that edits
  `llm.txt` or its copies runs the strict `llm.txt` check, and a PR that edits translated CHANGELOG
  mirrors runs the strict CHANGELOG check. Both docs jobs use the first parent of the Actions PR
  merge commit as the diff base. When a PR changes the root `llm.txt`, run
  `node scripts/i18n/sync-llm-mirrors.mjs` and commit its output with the root change. For other
  PRs the consistency check tolerates inherited `llm.txt` drift when every mirror exists,
  keeps its `---` separator and carries either the root body or the body most mirrors share.
- `check:pr-derived-paths` permits these mechanical copies alongside a root `llm.txt` change when
  the committed copies match the copier output from the base versions, including their locale
  headers. Other translations follow the existing derived-family rules.
- The pre-commit hook runs `check-docs-sync.mjs --mode=pr` because a plain local run defaults to
  release mode, where a stale mirror inherited from the base would block every subsequent commit
  until the translation wave runs. The same rule applies to any mode-aware gate run by a Husky
  hook, with the hook passing `--mode=pr` and release-mode runs providing the strict verdict.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode asserts every locale. PR mode asserts only the mirrors that are
  current with the English source according to `.i18n-state.json` (whole-file hash, or the recorded
  section hash of the section the test pins) and skips the stale ones with a reason. The
  `target_hash` provenance checks run for every locale in both modes. Freshness is per `##` plus a space
  section, the unit `run-translation.mjs` hashes; a long section (the gate inventory of this file
  is about half of it) means any edit in it leaves those mirrors stale, and their PR-mode
  assertions skip until the next wave. An anchor the English source no longer contains falls back
  to the whole-file comparison.
- `i18n translation drift` — advisory on PRs, strict on push, nightly and the release cut, so a
  stale mirror cannot ship in a release.

`scripts/i18n/sync-llm-mirrors.mjs` (also exported as `syncLlmMirrors()`, with `--dry-run`)
rewrites the `llm.txt` mirrors in the PR that changes their source. The release refresh, the
translation wave and the scheduled `i18n-mirror-refresh.yml` also run it. The scheduled refresh
detects inherited drift with a dry run and syncs copies before `check:docs-all`.

The twelve README SVGs under `docs/diagrams/` are generated (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` regenerates all of them). Each has a byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) that fails when the committed file is
stale in release mode; in a PR, `check:generated-artifacts` judges an SVG the PR edits and the base's
drift is left to the release refresh (see [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — and `check:docs-counts` reads canonical numbers from their `<text>` nodes — which is why the
outlining step keeps every outlined string in the file as invisible `<text>`. The SVG canonical-numbers check reads the files listed in
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` and `tier-flow-light.svg`; the
free-forever, catalog-entry, recurring-pool and scoring-factors claims also read
`promise-pillars.svg`, `free-tier-budget.svg` and `strategies-grid.svg`. The counts these
generators draw (provider total, MCP tools, routing strategies, free-forever providers, …) come
from the facts snapshot `docs/reference/derived-facts.json` through `scripts/docs/readmeFacts.mjs`,
not from literals, so regenerating a diagram on any branch reproduces the committed file.
`free-tier-budget.svg` draws its rows from the same snapshot (`code.freeTierBudget`, the catalog
summary the facts probe records), so a change to `FREE_MODEL_BUDGETS` reaches the card at the
next refresh instead of turning CI red.

### Derived values: the `pr` and `release` gate modes

A feature PR never writes a value that depends on the state of its base: provider, migration,
MCP-tool and strategy counts, the README SVG numbers, the facts snapshot. One step recomputes all
of them, `npm run release:refresh-derived`, run by the release and by the nightly
derived-refresh PR. So **between releases the base is behind the live code by design**, and a
gate or test that compared the tree with the live code would be red on every PR after a sibling
added a provider. The gates that judge derived values therefore run in one of two modes,
resolved by `scripts/check/lib/gateMode.mjs` (first match wins):

1. `--mode=pr|release` on the command line;
2. the `OMNIROUTE_GATE_MODE` environment variable (`pr` or `release`);
3. automatic, from the GitHub Actions event: a `pull_request` whose head is not `release/v*`,
   a `merge_group`, or a push to `omni-queue/**` → `pr`; everything else (push, schedule,
   dispatch, the release PR `release/v* → main`, any local run) → `release`.

What `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) fails in each mode:

| Mode      | Fails                                                                                                                                                                                                                                                                                                                                                                                                 | Needs the live facts |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `release` | Every check, strict equality against the facts collected from the tree (the behaviour the gate always had): a stale count, version, coverage floor or SVG number is a STRICT drift                                                                                                                                                                                                                    | Yes                  |
| `pr`      | Only what the change did, diffed against the PR base with the same claim extractors: (1) a managed value that did not exist in the base for that check and file ("PR edited a managed number — restore the line to the base text"); (2) a required claim the base carried and the head lost. Content invariants that need no facts run as in release mode; release-only checks are listed and skipped | No                   |

The agent-instruction files carry **no** derived count at all: `AGENTS.md`, `llm.txt` (and its
`docs/i18n/*/llm.txt` copies), the bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` and every `skills/*/SKILL.md` point to the
source (for example `ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) and to
`npm run facts` instead. The invariant "No derived counts (agent-instruction file …)" fails a count
there (providers, migrations, MCP tools and scopes, routing strategies, scoring factors, mode packs)
in both modes, so the release refresh never has to rewrite an instruction file.

In `pr` mode the writer branches may edit managed values: `chore/derived-*` (the nightly refresh
PR), `release/v*`, and the translation waves `docs/i18n-*` and `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) are not judged again: they sum PRs the gate already judged one by one.

Exit codes: `0` clean · `1` STRICT drift (or soft drift with `--strict`) or a managed-value
violation · `2` infrastructure — the code facts could not be collected (the tsx probe failed or
timed out; the timeout is `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) or, in CI, the PR diff
base could not be resolved. An exit 2 is never a documentation divergence: re-run the job or fix
the environment.

Where each mode runs:

| Where                                                                                               | Mode                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                    | `pr` (automatic); the job passes the base as `BASE_SHA` and checks out with `fetch-depth: 2`                                                                                                   |
| `merge_group`, `omni-queue/**` candidates, the merge train's full gate list                         | `pr`                                                                                                                                                                                           |
| Release PR (`release/v* → main`), pushes, scheduled and manual runs                                 | `release`                                                                                                                                                                                      |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                        | HARD items run with `OMNIROUTE_GATE_MODE=pr` ("did the base break?"); the DRIFT item `derived-refresh` runs `npm run release:refresh-derived -- --check` (strict view, never opens a base-red) |
| Release (`/generate-release` phases 0a and 1; the skill wiring is a separate owner-approved change) | `npm run release:refresh-derived` writes the derived files; the release PR's own checks then run in `release` mode                                                                             |
| `nightly-derived-refresh.yml` (daily, highest `release/vX.Y.Z`, skipped under release-freeze)       | `npm run release:refresh-derived -- --profile=nightly`; on a diff it keeps ONE PR open from `chore/derived-refresh`; never merges                                                              |

The commands behind it:

- `npm run facts` prints every derived number as JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` prints one value, `--snapshot` reads the committed snapshot instead of
  the live tree. Exit 2 when the facts cannot be collected.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recomputes the derived
  files in one pass, in this order (step ids for `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (the snapshot), `docker-pulls`, `numbers`
  (the counts gate's rewrite plan applied to the docs, then carried to their `docs/i18n/` mirrors),
  `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (skipped until the tree
  ships `syncE2eTimings`), `ui-keys` (prunes keys `en.json` dropped and, with
  `--rewritten-since=<ref>` — default `origin/main` — re-queues English values rewritten since
  the last release; the values are translated in the same run by the backend configured in the
  environment or in `.env` (`OMNIROUTE_TRANSLATION_*`, only those keys are read) or by the
  Google engine. Without a backend it never writes `__MISSING__` markers: the release profile
  fails, the nightly skips the keys, and `--allow-untranslated` writes them on purpose), `llm-mirrors` and `verify-generated` (after a write, `check:generated-artifacts`
  and `check:agent-skills-sync` in release mode must pass; skipped in `--check` and when `--only`
  leaves it out; a failure is exit 2). The
  `changelog` step is opt-in (`--with-changelog`, release profile only). `--profile=nightly`
  never touches a version claim. With `-- --check` it writes nothing and exits 1 when any file
  would change or a managed value needs a manual edit (listing both); exit 2 on an
  infrastructure failure. `--json` prints the result as JSON. The `docker-pulls` step sums the
  pull counts of `diegosouzapw/omniroute` and `cheaperinference/omniroute` on Docker Hub and writes
  the formatted badge to `docs/badges/docker-pulls.json`. The step is skipped in `--check`, and
  the refresh continues with any existing badge file intact if a Docker Hub request fails.
- `docs/reference/derived-facts.json` is the snapshot of the facts the last refresh used. Only
  the refresh writes it. The README SVG generators read it, and PR-time unit tests compare the
  committed docs and generated files with it — never with the live code. The suite's single
  live comparison is "the release refresh closes the cycle" in
  `tests/unit/check-docs-counts-sync.test.ts`: with the live facts, the refresh's rewrite plan
  applied in memory leaves no STRICT drift it does not report, and re-planning changes nothing.

To reproduce locally (a local run defaults to `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Without a resolvable base (no `BASE_SHA`/`BASE_REF`, no local `origin/release/v<version>`) a local
`pr` run prints a warning and skips the diff instead of failing.

### Job: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                | Blocking                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n key coverage is ≥ 65%                                                                                                                                                            | Yes (both modes)        |
| `check:ui-icu`                    | Every message of every UI catalog compiles with `IntlMessageFormat`                                                                                                                      | Yes (both modes)        |
| `check-ui-value-drift` (inline)   | A rewritten English **value** leaves no stale translation behind                                                                                                                         | Yes (release mode only) |
| `check-new-key-coverage` (inline) | A **new** English key is translated in every locale — a `__MISSING__:` marker is rejected                                                                                                | Yes (release mode only) |
| `check-key-completeness` (inline) | Every UI catalog (and, with `--catalog=cli`, every CLI catalog) carries exactly the key set of its `en.json`; in `pr` mode, each catalog the PR changed against itself at the merge base | Yes (both modes)        |
| `check-translation-ratio`         | Real-translation ratio per locale (identical-to-English / placeholder / missing leaves outside the allowlist) must not exceed `config/quality/i18n-translation-baseline.json` + slack    | Yes (release mode only) |

Needs `fetch-depth: 0` — the value-drift gate diffs `en.json` against the merge base.

**Two modes (since 2026-11-13).** A feature PR adds or rewrites keys in `en.json` (and
`bin/cli/locales/en.json`) and touches no other locale; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) fails a feature PR that
does. The other locales are completed once per release by `release:refresh-derived`, which calls
`syncUiKeys()` in `scripts/i18n/sync-ui-keys.mjs` (add missing keys, prune dropped ones, mark
translations of rewritten English with `rewrittenSinceRef`, translate), or by a translation wave.
The gates read the mode from `scripts/check/lib/gateMode.mjs`: in `pr` mode (feature PRs,
`merge_group`, `omni-queue/**`) the release-mode gates above print `SKIP reason=pr-mode` and exit
0; in `release` mode (the release PR, pushes to `main`, `workflow_dispatch`, local runs) they are
strict as before, and on the release PR the diff-aware ones get `BASE_REF=origin/main`, so they
judge every key the cycle added or rewrote. Preview the feature-PR verdict locally with
`--mode=pr`.

A PR that still changes locale catalogs in `pr` mode (a translation wave, the release refresh, a
translation-only fix) is not skipped: `check-key-completeness` judges each catalog it changed
against the same catalog at the merge base (`scripts/i18n/lib/touched-catalogs.mjs`) and fails on
a key the catalog lost, a key `en.json` lacks, a real translation turned into a `__MISSING__:`
marker or into the English text, or a value that no longer interpolates the placeholders/tags of
an English string the PR did not touch. A catalog new in the PR must carry the whole `en.json` key
set. That covers, for the catalogs a PR touches, what the ratio and CLI-parity gates would see.

The locale-parity unit tests (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) follow the same modes through `tests/_helpers/localeParityMode.ts`: in
`pr` mode they skip key-parity assertions and leave to the release refresh the placeholder parity
of keys whose English changed since the merge base (every key when the unit-test job's shallow
checkout cannot read it). That helper is the **only** sanctioned mode-conditional skip:
`check:test-masking` counts `.skip(` and `{ skip: true }` but not the computed
`{ skip: "<reason>" }` it returns, so `tests/unit/locale-parity-mode.test.ts` pins the list of
tests allowed to use it — adding one is a reviewed edit to that list.

#### `check-ui-value-drift` — stale-translation gate

Catches the one i18n regression the other gates structurally cannot see: an English value
is rewritten and the translations derived from the _previous_ English stay behind, so
non-English users keep reading confidently-worded, now-wrong copy.

This shipped for real. `oauthModal.googleOAuthWarning` was rewritten when the Antigravity
login helper landed (#5203); **39 of 43 locales** kept text telling operators to "copy the
full URL and paste it below" — a flow that cannot complete for that provider. It went
unnoticed until #8463 because:

- `sync-ui-keys` only backfills keys that are **absent**, never ones that are **stale**;
- `check-ui-keys-coverage` counts key _presence_, so a stale translation scores as covered;
- `check-translation-drift` tracks the `docs/i18n/<locale>/**.md` documentation mirrors —
  it never reads `src/i18n/messages/*.json`. It runs in job `docs-sync-strict`: advisory on PRs,
  strict on push and nightly; the translation wave refreshes the mirrors, not the feature PR.

**Diff-aware, not baseline-backed.** It compares `en.json` at the merge base against the
working tree; for every key whose English value changed, any locale still holding an
untouched translation is stale. This deliberately **freezes pre-existing debt** — a diff
cannot reveal which old English a long-standing translation came from, so the gate judges
only what the current change touches. The alternative (a per-key hash baseline) would cost
a ~600 KB generated file, 3× the largest existing baseline, churning on every i18n PR.

Two ways to satisfy it:

1. update the affected translations, or
2. set them to `__MISSING__:<new english>` — the runtime then serves the corrected English
   (`src/i18n/request.ts::deepMergeFallback`, #7258) and the key queues for translation.

If the string's **meaning** changed, prefer **renaming the key**: a new key cannot inherit
a stale translation. That is the pattern #8463 used.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Exits 0 with `SKIP reason=base-unresolved` when the base catalog cannot be read (shallow
clone without the base ref), mirroring `check-openapi-breaking`. Release mode only: a feature PR
rewrites the English and stops there; the release refresh marks the translations it left behind
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Job: `i18n`

Full i18n validation matrix (one job per locale). Entire job is advisory.

| Script                          | Validates                           | Blocking                                              |
| ------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | Translation completeness per locale | **Advisory** (`continue-on-error: true` on whole job) |

### Job: `pr-test-policy`

Runs on pull requests only.

| Script                 | Validates                                                                                                                  | Blocking |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | PRs that change production code in `src/`, `open-sse/`, `electron/`, or `bin/` must include or update tests (Hard Rule #8) | Yes      |
| `check:test-masking`   | Changed test files do not reduce net assert count or add `assert.ok(true)` tautologies                                     | Yes      |
| `check:pr-evidence`    | PR body cites test/VPS evidence for the change (mechanizes Hard Rule #18 by grepping PR prose — fragile, see Backlog)      | Yes      |

### Job: `test-vitest`

Runs after `build`. Blocks merge on failure.

| Suite            | Validates                                    | Blocking                                                                                                      |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Yes                                                                                                           |
| `test:vitest:ui` | UI component tests — vitest runner           | **Blocking** — pre-existing failures are explicitly excluded in `vitest.config.ts`; new failures fail the job |

### Job: `test-doc-pinned`

Runs on a pull request without code that changes documents or message catalogs
(`code != 'true'` and `docs == 'true'` or `i18n == 'true'`). Blocks merge on failure
(admission condition `pr-without-code`, which mirrors the job's `if`).

Such a PR skips the unit, Vitest and integration jobs, but some tests read a document or a
catalog as a file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Until 2026-11-28 they ran only in the omni-queue batch, where a
docs PR that broke one turned the whole batch red.

| Script                                        | Does                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lists the tracked test files that name a changed document or catalog, or a directory that contains it                                         |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Runs that list with the commands of `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` and `test:vitest:ui`, read from `package.json` |

The changed files are read from the pull request's merge commit, first parent against the
merge (`git diff --name-only --no-renames HEAD^1 HEAD`): what the PR changes on top of the base
tip, with both paths of a rename. The job names no event SHA and fetches nothing, and it fails
if the checkout is not a two-parent merge.

A test names a file by a path literal, by an import (relative, or through the `@/` and
`@omniroute/open-sse/` aliases), or by a template with interpolation, whose static directory
counts (`docs/i18n/${locale}/...` names `docs/i18n`). One level of helpers is followed: a
non-test module under `tests/` or `scripts/` that names the changed file pins every test that
imports it or names its path. The selection errs on the side of running a test. A file no
suite of this job collects (an e2e spec, a test of a sub-package) is listed in the job summary
and not run.

An empty selection ends the job before any install. With code in the diff the job skips: the
unit, Vitest and integration jobs run every test.

What the selection still cannot see, and so still runs only in the batch:

- a document reached through two or more helper modules (a helper of a helper);
- a document read by a script the test spawns without naming the script's path as a literal,
  or by a module under `src/` or `open-sse/` that the test imports.

### Nightly workflows (scheduled, advisory)

These run on a cron schedule (and `workflow_dispatch`), never on PRs. All are advisory.

| Workflow               | Validates                                                                                                                                           | Blocking     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | fast-check property tests with a random seed + high run count                                                                                       | **Advisory** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                               | **Advisory** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (skipped without a provider secret)                                                           | **Advisory** |
| `nightly-schemathesis` | OpenAPI contract fuzzing (schemathesis) against a live OmniRoute using `docs/openapi.yaml` — surfaces spec violations / unhandled 500s (Fase 8 B.4) | **Advisory** |
| `nightly-mutation`     | Stryker mutation-testing score over the fast unit lane — surviving mutants surface weak asserts                                                     | **Advisory** |
| `nightly-compat`       | Node engine compatibility matrix across the supported `engines.node` ranges                                                                         | **Advisory** |

Release-Green (`nightly-release-green.yml`) also runs `check:fresh-install-natives` in its scheduled
sweeps, never on a push. It resolves our declared dependencies the way `npm install -g omniroute`
does, without our lockfile or `overrides`, and downloads no package. A native package that resolves
to several versions is HARD. A native package newer than `package-lock.json` is only listed. When npm
does not resolve, the item is reported as DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` keeps `ci.yml`, `preview-artifact.yml`,
Release-Green and `preflight-build.sh` on the package that `npm-publish.yml` ships: the same scripts
that change its content, in the same order, and the same boot options. `check:pack-boot` generates
the CLI commands for its own pack and then restores the committed files.

Performance baselines (heap, TTFB, build time) are recorded, not gated: see [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Velocity phase (2026-08-30 → v4.0 LTS): every baseline loosened by 20%

Owner decision (2026-08-30): until the v4.0 modularization, shipping speed matters more
than holding the debt line. Every **numeric** ratchet baseline was loosened by 20% in one
auditable pass, and the phase is declared in `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| What changed                                                                                                                                                                                  | Where                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lower-is-better counts ×1.2, higher-is-better percentages ÷1.2 (coverage floor 60 kept, `eslintErrors` stays 0, `eslintWarnings` 0 → 20% of the frozen suppression count) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note lists every before → after)                 |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                              | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, every `frozen[*]` / `testFrozen[*]` line cap ×1.2                                                                                                                           | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code counts ×1.2                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                           | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` becomes advisory while `_policy.requireTighten === false`                                                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nightly `bank-ratchet-shrinks` pauses (it would bank the measured shrink and undo the headroom)                                                                                               | `.github/workflows/nightly-release-green.yml`                                                          |

Allowlists (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) are **not** budgets and were not touched. Pass/fail policy gates (secrets, SQL rules,
docs/env contract, i18n parity, unit tests) are unchanged — a red test is still a red test.

**Tooling**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — the
  one-shot relaxation (`scripts/quality/relax-baselines.mjs`); refuses to run twice with the
  same note.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  measures every numeric gate the way CI does and prints the remaining headroom per gate
  (`scripts/quality/baseline-headroom.mjs`). The nightly `baseline-headroom` job publishes
  the table in the workflow run summary and uploads its JSON/Markdown report as
  `baseline-headroom-<run_id>`, retained for 90 days. Warning and critical rows identify gates
  within 10% of their cap or already over it. Review these reports as the early warning for
  budgets being consumed; inspect the offending gate's `_rebaseline_*` notes. The job no
  longer creates or updates a permanent issue; #12149 preserves the earlier report history.

**New-code mode (Clean-as-You-Code) — since 2026-08-30, PR fast-path only**

On `pull_request` events `quality.yml` passes `--base-ref <PR base SHA>` to `check:file-size`,
`check:complexity-ratchets` and `check:dead-code`. For `check:complexity-ratchets` and
`check:dead-code` the gate compares HEAD with the merge-base **restricted to the files the PR
touched** (`scripts/check/newCodeMode.mjs`: the merge-base is materialized in a throwaway
`git worktree`, ESLint/knip run there and on HEAD, the per-file counts are diffed):

- **blocking** — the PR added cyclomatic/cognitive violations or dead exports in files it changed
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` in the log);
- **advisory** — the global total vs. the frozen baseline. Inherited drift never reds an
  innocent PR; the drift is re-frozen at release reconciliation and watched by the headroom job.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522):
it checks every source and test file in the tree, reads each one's line count at the PR base
with `git show`, and fails a file only when it grows past the larger of its baseline ceiling
(`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base
size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` applies the same rule to its single number
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): on PR events both
`quality.yml` fast-gates and the `ci.yml` lint job pass the PR base SHA, the base commit is
measured from a `git archive` export, and the PR fails only when its `open-sse → src` edge
count exceeds the larger of `metrics.boundaryOpenSseToSrc` and the count on the base. Base drift
above the ceiling is reported (`base drift herdado`) but never reds an innocent PR; push → main
keeps the absolute ceiling, and an unresolvable base SHA falls back to it with a warning.
On a relative failure, the gate lists up to ten import edges that are absent from the base as
`[boundary] new edge: <from> → <to>` before the verdict and reports how many it omitted. In
GitHub Actions, each listed edge also produces an error annotation, linked to the importing
file when its path fits within the 200-character display limit and contains no legacy `##[` workflow-command marker.

An omni-queue candidate (a push to `omni-queue/**`, see [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))
gets the same treatment as a pull request: both workflows pass the candidate base
(`needs.changes.outputs.candidateBase`) as `--base-ref`, and `check:ts7-diagnostics-ratchet` runs
against it too. For the two new-code gates the comparison base is that SHA itself, not the first
parent of the top merge commit, so every pull request of the batch is judged.

`workflow_dispatch` runs, the release-green sweep and the nightly headroom job have no PR base
and keep the absolute (global) comparison. Coverage, duplication and type-coverage stay global
for now (their tools do not produce a per-file diff cheaply) — candidates for the same treatment.

**Closing the phase at v4.0 (LTS = tighter than before, not "back to normal")**

1. On the pure `release/v4.0.0` tip: `npm run quality:headroom --json` for the record, then
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, each typecheck gate's
   `--update` — every baseline drops to the measured value.
2. Delete `_policy` from `quality-baseline.json` (re-arms `--require-tighten` and the nightly
   banking), restore `THRESHOLD = 36` (or higher) in `check-openapi-coverage.mjs`.
3. Tighten beyond measured where the modularization paid off: file-size `cap` back to 1000
   (or 800), coverage floors +5, dead exports 0 for the modularized packages.

## Ratchet Baseline (`quality-baseline.json`)

The ratchet engine (`scripts/quality/check-quality-ratchet.mjs`) reads `quality-baseline.json`
and compares it against the freshly collected `quality-metrics.json`. Any metric that regresses
beyond its epsilon fails the build. In `ci.yml` the engine runs twice, on disjoint slices of the
baseline: `--only coverage.` in `test-coverage` and `--except coverage.` in `quality-gate` (see
[The coverage ratchet runs in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Current tracked metrics:

| Metric                | Direction | Meaning                            |
| --------------------- | --------- | ---------------------------------- |
| `eslintWarnings`      | `down`    | ESLint warning count must not grow |
| `coverage.statements` | `up`      | Statement coverage must not fall   |
| `coverage.lines`      | `up`      | Line coverage must not fall        |
| `coverage.functions`  | `up`      | Function coverage must not fall    |
| `coverage.branches`   | `up`      | Branch coverage must not fall      |

To update the baseline after a genuine improvement:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

The `--update` flag writes the current measured values into `quality-baseline.json`.
Banking an improvement is release/nightly work, not a feature PR's: `--require-tighten`
(Fase 6A.5) fails an un-banked improvement only in release mode (push, schedule, the release PR,
local runs). In a feature PR (`pr` gate mode) it prints the improvement as information and
passes; a regression fails in both modes. During the velocity phase it is advisory everywhere
(`_policy.requireTighten: false`). See
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: refresh cadence and manual trigger

**Scope.** On a pull request (`CODEQL_RATCHET_SCOPE: auto` in `ci.yml` → `quality-gate` and
`quality.yml` → `lint-guard`) the gate judges what the PR introduces: the open CodeQL alerts of the
PR's own analysis (`refs/pull/N/head`, at the head commit) whose alert number is not open on the
base branch. It fails only when the PR introduces at least one alert and the base count plus the
introduced ones passes `metrics.codeqlAlerts.value`. It waits up to
`CODEQL_RATCHET_WAIT_SECONDS` (900 in both workflows; `--wait` wins over it), polling every 60 s,
for the head's analysis. A 5xx is retried once. With no analysis, or another API error, it falls
back to the release scope below and says so in the log. When the base is already over the
ceiling, the PR scope prints a `::warning` annotation ("release over the CodeQL ceiling: N > M")
on the PR check without failing the PR. Reproduce a PR verdict locally with
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Where the release scope blocks.** The release scope counts the open alerts of the default branch
against the ceiling. It blocks on pushes to `main` only: `ci.yml` and `quality.yml` run on push
only for `main` and `omni-queue/**`, the step is `continue-on-error` on an omni-queue candidate,
and Release-Green records it as a DRIFT item, which never opens a base-red. So before `main`, a
release over the ceiling blocks nothing: two PRs that each add one alert to a base at 5 both pass,
and the release reaches 7 with no red check, only the `::warning` on later PRs. The opt-in
`validate-release-green.mjs --codeql-hard` (off by default; the owner's call) makes a measured count
over the ceiling HARD, so it opens the base-red issue that holds merges. A skipped measurement stays
DRIFT. Turning it on in `nightly-release-green.yml` also needs `security-events: read` and
`GH_TOKEN` on the validation step. Without them the ratchet skips and the item reports "not
measured".

The release scope reads **repo state, refreshed on a schedule — not per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` reports
`state: configured`, `schedule: weekly`: GitHub's default-setup scan, not a per-push
analysis. Consequence: after a PR that FIXES alerts merges, the release scope keeps reading
the old, higher count until the next scheduled scan runs. Open PRs are judged in the PR
scope, so the stale release count no longer reds them.

**Manual refresh**: `gh workflow run codeql.yml --ref release/vX.Y.Z` re-runs the
analysis and republishes alerts within minutes. Read `.github/workflows/codeql.yml`
first — its header explains it is `workflow_dispatch`-only **because it conflicts with
GitHub's "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Restoring `push`/`pull_request`/
`schedule` triggers requires an **owner action first**: Settings → Code security →
CodeQL: Default → Advanced. Do not add a `schedule:` trigger without that switch — it
will only produce failing runs.

**Tighten the baseline after the count drops** — `node scripts/check/check-codeql-ratchet.mjs
--update` writes the new measured count into `quality-baseline.json` →
`metrics.codeqlAlerts.value`, so the ratchet does not silently permit a regression back
up to the old ceiling. Worked example (2026-09-02/03): PR #12502 fixed 7 real alerts
(13 → 6 measured open); PR #12530 tightened the frozen baseline 11 → 6 to match; the
remaining 6 were then dismissed with per-alert justification down to 0 open.

**Dismissals are the operator's call (Hard Rule #14)** — never dismiss a CodeQL alert
without recording the technical justification in the dismissal comment: `won't fix` for
an upstream-protocol requirement, `used in tests` for a test fixture, `false positive`
for a sanitizer CodeQL cannot see (precedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Test Retry Policy (WS5.4, v3.8.49)

Retry is per-runner, never a global blanket — a blanket retry converts real regressions
into invisible flakes:

| Runner           | Policy                                                                                                     | Why                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` in CI only, with `trace: on-first-retry`                                                      | Browser/network timing is genuinely nondeterministic; any retry with a trace turns a flake into a diagnosable artifact |
| Vitest           | NO global retry. A proven-flaky test gets an explicit per-test retry (visible in the diff, reviewed in PR) | Keeps the quarantine list in the repo, never opaque                                                                    |
| node:test (unit) | NO retry, ever                                                                                             | A flaky unit test is a bug in the test — fix it, don't re-roll it                                                      |

Target SLOs once flake telemetry lands (WS5.2/5.3): <1% flake rate per test
("fix now" threshold), ≥95% pass rate per pipeline. Industry reference values —
recalibrate against our own measurements.

## Release-Level Ratchet Drift (WS5.5, v3.8.49)

When a ratchet (file-size, complexity, eslint warnings) regresses on the PURE release
tip — i.e. the COMBINATION of merges regressed it, and no single PR reproduces the
regression on its own branch — the fix belongs to the **release captain, once, on the
release branch**: prefer extraction/refactor; rebaseline only with the documented
justification entry. Never push combination drift onto a contributor PR, and never
rebaseline per-PR (that hides real regressions). Discriminate first: reproduce the
red against the pure tip in a probe worktree before assuming your PR caused it.

## Generated files and derived baselines (written at release)

Plan 2026-11-13 ("derived numbers and texts resolved only at release"): a feature PR changes the
**source** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, the skill catalog, the
free-tier catalog, a new e2e spec. It does not regenerate the files computed from that source, and
it does not bank a measured improvement into a baseline. Those files are rewritten once, by the
release refresh (`release:refresh-derived`) or by a nightly refresh PR. Before this, every sibling
PR carried its own regenerated copy and conflicted with the next merge (2026-11-13: 30 of 321 open
PRs rewrote `PROVIDER_REFERENCE.md`, 26–28 rewrote the README diagrams).

**The guard.** `check:pr-derived-paths` (job `pr-test-policy`) fails a feature PR that touches a
file of a family in `config/quality/derived-paths/`:

| Family      | Files                                                                                                                                                                                                                                                       | Rewritten by                                                                                                                                                                             |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; the twelve generated README SVGs; `skills/*/references/**`; the `SKILL.md` files that have no custom block | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                           | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Writers (`release/v*`, `chore/derived-*`, and `chore/bank-ratchet-*` for baselines) are exempt; so is
a PR that changes only one family plus its companions (for `generated`: the generator scripts, their
tests, the agent-skill inputs — `src/shared/constants/agentSkills.ts`, the hand-written `skills/**`
docs, `docs/openapi.yaml` — and `changelog.d/**`), e.g. a hero layout change with its regenerated SVG,
or a skills fix whose test reads the regenerated `SKILL.md` files. A `SKILL.md` with a
hand-written `<!-- skill:custom-start -->` block is not in the family: its custom block stays
editable next to a feature.

Orphan cleanup is not judged by the families either: a PR may delete `docs/i18n/<locale>/<doc>`
when the merge base had that mirror and `<doc>` no longer exists in the PR's head, and may edit
`.i18n-state.json` only to drop such documents from `sources`. The guard lists those files under
`orphan-cleanup`. Deleting the mirror of a document that still exists stays a violation: no other
pipeline tracks that state, and the `llm.txt` and `CHANGELOG.md` mirrors have their own writers.

**The checks, per gate mode** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                  | `pr` (feature PR, queue batch)                                                                                                                                                                                  |
| --------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | every skill must equal the generator output                    | only the skills whose generated text (outside the custom block) or `references/` the PR edits; otherwise `SKIP reason=pr-mode`                                                                                  |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | every SVG equals its generator; every spec has a timings entry | only the artifacts the PR edits; the rest `SKIP reason=pr-mode`; no diff base → every artifact judged (fail-closed)                                                                                             |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | every SVG                                                      | only an SVG the PR edits, when the base resolves; `test-unit`'s shallow PR checkout has no base, so there the test skips with `SKIP reason=base-unresolved` and `check:generated-artifacts` owns the comparison |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | every spec has an entry                                        | same rule as the SVG tests (a new spec runs with the median weight)                                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                               | un-banked improvement fails (unless `_policy`)                 | improvement reported, never a failure; a regression still fails                                                                                                                                                 |

Release mode keeps the verdicts, exit codes and messages these checks had before the split; at most
one line is added, naming the resolved mode (`[agent-skills-sync] mode=release (auto: local run)`).
The tests skip through node:test's `{ skip: releaseOnlyUnlessTouched(...) }` option, which
`check:test-masking` lists in a report-only block (it is neither `.skip(` nor `{ skip: true }`, so it
does not count as a hard skip). `check:generated-artifacts` runs where the base is resolvable: job
`lint` (`fetch-depth: 0`), right after `check:agent-skills-sync`. Locally,
`npm run check:generated-artifacts -- --mode=pr` shows what that step judges on a PR. The provider-total
cross-check of `check:docs-counts` ("Provider reference total (doc vs live modules)") is part of the
counts gate and follows that gate's own modes.

Not in a family, on purpose: policy files decided by people (`gate-manifest.json`, the allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) and ceilings a
feature PR may have to edit together with code (`quality-baseline.json` metric entries, the
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — pruned by the pre-commit
ESLint run when a PR fixes a frozen violation). `src/i18n/routeNamespaces.generated.json` is also
generated but stays in feature PRs: the app imports it at run time, so it cannot wait for a refresh.

## Banking Ratchet Shrinks — the downward direction (#8584)

The ratchet is only half automatic, and it is the wrong half. **Raising** a cap is a
manual JSON edit that takes ten seconds and is the fastest way to unblock a red PR.
**Lowering** one requires someone to run `--update` and commit the result — and until
the `bank-ratchet-shrinks` job landed, no workflow ran it. The measured consequence
(2026-07-25): 18 frozen files already at or under the 800-line new-file cap, the worst
at 132× (`src/shared/validation/schemas.ts`, 19 lines carrying a 2,523 cap); the
complexity ceiling walked `1794 → 2169` across ~37 rebaseline notes with exactly one
decrease (−1); and "tighten via `--update` next cycle" written 31 times and honoured
once. A cap that outlives the code that earned it silently converts every completed
decomposition into a growth allowance for whoever edits the file next.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** closes that loop:

|          |                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------ |
| Runs on  | `schedule` (3×/day) + `workflow_dispatch` — deliberately **not** `push`                                |
| Measures | the highest `release/vX.Y.Z`, same resolution + injection guard as `release-green`                     |
| Writes   | `check:file-size --update` and `check:complexity-ratchets --update` (both shrink-only by construction) |
| Verifies | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                               |
| Ships    | one always-current PR against the release branch — force-updated, never spammed                        |

Banking is batched rather than per-push because it has no latency requirement (a shrink
banked within 8h is fine) while a per-merge run would rebuild the PR branch repeatedly
during merge campaigns and pay for a full ESLint walk each time. Detection stays on
push (`release-green`); only banking is batched.

### The safety verifier

The job writes to the baselines unattended, so `verify-ratchet-bank.mjs` is what makes
that acceptable. It diffs the post-`--update` tree against `HEAD` and **aborts the job
before any commit exists** — opening no PR — unless every change is one of:

- a `frozen` / `testFrozen` numeric entry **lowered** or **removed**
- `complexity-baseline.json` → `count` **lowered**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **lowered**

Anything else fails: raising a number, adding an entry, changing `cap`/`testCap`, or
deleting/rewriting a `_rebaseline_*` note (those notes are the audit trail for why each
ceiling exists and are stored inside the same `frozen` object as the file entries).
A bot that could raise a cap would be strictly worse than the status quo. Regression
guard: `tests/unit/verify-ratchet-bank.test.ts`.

The job never pushes to `release/*` — a human merges the PR, so a bad measurement
cannot land unreviewed.

## Allowlist Policy

Every gate that cannot fail on pre-existing violations uses a frozen allowlist
(e.g., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). The policy is:

**Fix the root cause; use the allowlist only when the violation is pre-existing and
cannot be fixed in the same PR.**

When adding an entry to an allowlist:

1. Include a comment with the justification.
2. Reference the tracking issue (e.g., `// #3498 — Phase 2 feature, not yet implemented`).
3. Remove the entry in the same PR that fixes the violation — a stale entry that no longer
   suppresses an active violation is itself a defect (6A.3 stale-enforcement will
   fail the gate on an orphaned allowlist entry once implemented).

Do **not** add allowlist entries to make tests pass faster. A green gate with a growing
allowlist is a false sense of quality.

### When a gate fails on your PR

1. **Read the gate output carefully** — it tells you exactly which file or symbol violated
   the rule.
2. **Fix the violation** — most gates are deterministic filesystem checks that pass as soon
   as the code is correct.
3. **If the violation is pre-existing** (i.e., you did not introduce it but the gate now
   covers it): add an allowlist entry with a justification comment and a tracking issue.
4. **If the gate is a ratchet** (coverage, ESLint warnings, duplication, complexity):
   your change made the metric worse. Fix the underlying issue, or (rarely) run
   `npm run quality:ratchet -- --update` if the change is intentional and the metric
   degradation is acceptable — but document why in the PR description.
5. **Advisory gates** (`continue-on-error: true`) are informational — they do not block
   merge but appear in the CI summary. Fix them anyway.

---

## Adding a New Gate

1. Create `scripts/check/check-<name>.mjs` (or `.ts`). Policy gates exit 0/1.
   Ratchet-style gates emit a metric to `quality-metrics.json` via `collect-metrics.mjs`.
2. Add `"check:<name>": "node scripts/check/check-<name>.mjs"` to `package.json`.
3. Wire it in `.github/workflows/ci.yml` under the appropriate job
   (policy → `lint` or `docs-sync-strict`; ratchet → `quality-gate`).
4. If it has an allowlist, apply `reportStaleEntries()` from
   `scripts/check/lib/allowlist.mjs` so stale entries are detected automatically.
5. Write a test in `tests/unit/build/` covering the gate's detection logic.
6. Update this document (add a row to the relevant job table).

---

## Agent tooling: LSP-in-the-loop (opt-in)

Beyond the CI gates, OmniRoute ships an **opt-in** `agent-lsp` scaffold
(a project-level `.mcp.json`, Fase 7 Task 15). Create `.mcp.json`
to expose a TypeScript language server to coding agents, so they resolve symbols /
diagnostics **before** writing code — a compile-before-claim companion to
`typecheck:core` that cuts "invented symbol" errors at the source. It is intentionally
not auto-loaded (you pick and verify the MCP↔LSP bridge); a broken entry only logs a
connection error and never breaks sessions.

---

## Rationalization Backlog (ROI review — Fase 9 Onda 3)

This inventory was reconciled against `ci.yml` on 2026-06-17 (the prior version omitted
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). An ROI review of the reconciled set
identified the following rationalization candidates. **The merges are mechanical CI
changes; the flips/drops are policy decisions reserved for the operator.** Nothing below
is applied yet.

**Also undocumented above** (advisory, low signal): the `docs-lint` job
(markdownlint + Vale, whole job `continue-on-error`) and the standalone scanner workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` is in
`quality-baseline.json` but is not wired to a blocking ratchet in `ci.yml` — the metric is
currently orphaned.

### Merge / dedup (mechanical, lower risk)

Each candidate was validated against the live gate state on 2026-06-17 (trust-but-verify);
several "obvious" merges turned out to hide debt and are **not** clean drop-ins.

- **`check:docs-sync` runs twice** — standalone in the `lint` job and again inside `check:docs-all` (`docs-sync-strict`) and the husky pre-commit hook. ✅ **DONE** — standalone `lint` invocation removed.
- **CVE scanning** — ❌ **NOT a clean merge.** `audit:deps` blocks high and critical advisories (on non-PR runs and on pull requests that change a dependency manifest) and incomplete audits across all five lockfiles. `check:vuln-ratchet` (osv) fails on a _regression_ vs the checked-in baseline and rejects missing measurements when required. Keep both to retain the fixed npm severity threshold, independent package audit receipts, and the OSV baseline check.

### Dependency advisory exceptions

`config/quality/dependency-audit-exceptions.json` holds the advisories that `audit:deps` and
`check:vuln-ratchet` set aside while a fix cannot land (`scripts/lib/dependency-audit-exceptions.mjs`).
An entry names one package below one version, the GHSA ids it covers, the dev parents allowed
to require it, an `expiresAt`, a tracking issue and the reason. An entry applies only while:

- every copy of the package below the fix in that lockfile is `dev: true` and required only by
  the listed dev parents (a production path makes the gate fail);
- the advisory is listed and not critical (a new or critical advisory still blocks);
- it has not expired, and the latest releases in `retireWhenLatest` do not yet depend on the
  fixed major.

Adding or extending an entry is the owner's decision. Current entry: `tar` below 8.0.0 (#21921).

- **Cycle detection** — ✅ **DONE** (#15159 G-01/G-02). The old text here called `check:cycles` "the green, curated" gate and justified keeping it blocking because `check:circular-deps` (dpdm) reported 91 cycles. That green was a **false green**: `check:cycles` scanned 5 subdirectories (450 files), matched only static `import|export … from`, and dropped every `@/` and `@omniroute/open-sse/` specifier, so it could not see the dynamic-import + alias cycles that dominated the repo. Fixed: the gate now walks `src` + `open-sse` (5023 files), collects specifiers from the TypeScript AST (so `import("…")` counts and type-position `typeof import("…")` does not), and resolves tsconfig `paths`. It finds **14** cycles, not 0. Because 14 pre-existing cycles cannot be fixed in a gate PR, `check:cycles` is now a **ratchet** (`--ratchet`, ceiling `metrics.cycles.value = 14` in `quality-baseline.json`, `direction: down`) — it blocks any _regression_ and the count can only fall. CI runs `npm run check:cycles:ratchet`. Burn-down rides with **A-01**. `check:circular-deps` (dpdm) stays advisory as the broader second opinion.
- **Complexity** — ✅ **DONE** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): one ESLint walk, counts by ruleId so cyclomatic+max-lines and cognitive baselines stay independent; individual `check:complexity` / `check:cognitive-complexity` remain for local `--update`.
- **`/api` anti-hallucination** — ✅ **DONE** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): one FS inventory of `src/app/api`, openapi-routes + docs-symbols still report independently; individuals remain for local runs.
- **`check:node-runtime` runs in 11 jobs** — ⚠️ **low ROI.** Each is a separate runner and the check is <1s; total savings ~10s, against losing a cheap per-job guard. Not worth the churn.
- **`typecheck:noimplicit:core` on CI lint** — ✅ **removed from lint job** (was advisory `continue-on-error`); blocking type surface is `typecheck:core` + `check:type-coverage`. Local script retained.

### Flip / decide (operator policy)

- `check:openapi-security-tiers` (advisory) — ❌ **NOT cleanly flippable.** It exits 0 but warns that several `traffic-inspector` routes under `LOCAL_ONLY_API_PREFIXES` lack the `x-loopback-only: true` annotation. Enforcing it requires adding those annotations to `openapi.yaml` first.
- `typecheck:noimplicit:core` (advisory) — largely subsumed by the blocking `check:type-coverage` ratchet. Flip to a ratchet or drop the redundant second `tsc` pass.
- `test:vitest:ui` (now **blocking**) — pre-existing failures are explicitly excluded in `vitest.config.ts` with `// #8618` tracking comments; new failures fail the job.
- `check:secrets` (gitleaks, blocking ratchet frozen at 3 documented false-positives) — allowlist the 3 to reach 0, or demote to advisory. Overlaps GitHub native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (blocking, greps PR-body prose) — high false-positive risk; weakens Hard Rule #18 enforcement if dropped, so this is a genuine policy call.
- `semgrep` (advisory standalone) — overlaps CodeQL for the OWASP families; wire its baseline to a ratchet or drop.

---

## Related Documentation

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
Compares the leaf key set of every `src/i18n/messages/<locale>.json` with `en.json` and fails
on any absent or extra leaf, regardless of when the key was added. `__MISSING__:` placeholders
count as present (their content is the ratio gate's business). It is the absolute complement
of the two diff-based/percentage gates: `check-ui-keys-coverage` enforces an 80 % floor per
locale (43 absent keys out of ~13,000 still read 99.7 %) and `check-new-key-coverage` judges
only the keys a PR adds to `en.json`. A locale batch is generated from the `en.json` of the day
its branch is cut and translates for days while the base keeps adding keys; the batch PR adds no
key itself, so both siblings stayed silent when batch 1 (#13044) landed 43 keys short in nine
locales and batch 2 (#13660) 10 keys short in eight (2026-09-15). Fix a red with
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; an `extra` leaf
means the source dropped it — `sync-ui-keys` drops it (`--prune-extra`, the default). `--warn`
reports without failing.
`--catalog=cli` runs the same comparison over `bin/cli/locales` (`npm run i18n:check-keys:cli`);
both steps live in job `i18n-ui-coverage`. The absolute check is release mode only: a feature PR
sees `SKIP reason=pr-mode` and the fix runs in the release refresh or a translation wave, never in
a feature PR; a PR that changes locale catalogs has each of them judged against the merge base
instead (see "Two modes" under job `i18n-ui-coverage`).

### `check-new-key-coverage` — new-key i18n gate

Sibling of `check-ui-value-drift`. That one catches an English value that was **rewritten**
while its translations were left behind; this one catches an English key that was **added**
while some locales never received it.

`check-ui-keys-coverage` cannot see this class: it enforces a percentage floor per locale, and
eleven absent keys out of ~13,000 leaves coverage at 99.9%. A percentage per language cannot
express "this feature shipped untranslated" — an entire feature can land in a new locale with no
text and never move the number.

The incident it encodes: Phase 3 of the Orchestration Canvas translated its eleven keys across
the 42 locales that existed at the time. Hours later the EU-language batch (#13044) took the repo
to 51 locales, and the nine newcomers (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) never
received them. `deepMergeFallback` substitutes English for an absent key, so the failure mode was
untranslated UI rather than blank UI — real, and silent by construction.

Like its sibling it is **diff-aware**, comparing English at the merge base against the working
tree, so pre-existing gaps stay frozen and the gate needed no migration to turn on.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** It used to be the
documented deferral — the runtime falls back to correct English — until eight feature PRs on
2026-09-16 added 61 keys and stamped the marker into all 65 locales instead of translating: this
gate accepted every one, nothing blocked the PRs, and the blocking real-translation ratio gate
then failed on the release tip for everybody (pt-BR 3.2 % > 2.5 % + 0.5). A marker is now judged
as an absent translation. Release mode only since 2026-11-13: a feature PR sees
`SKIP reason=pr-mode`, and on the release PR (`BASE_REF=origin/main`) the gate judges every key
the cycle added. Fix a red in the release refresh or a translation wave with
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, or
all locales in parallel with `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`,
detached-safe, refuses to start without the `OMNIROUTE_TRANSLATION_*` env). A key that must stay
English (a pinned product/engine/flag name) belongs in `scripts/i18n/untranslatable-keys.json`,
never behind a marker. `vi` bans markers outright (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parked-test gate

A file in `vitest.config.ts`'s `exclude` list is a test that does not run, and it looks like
coverage to whoever reads the tree. Sixty-two files accumulated behind the comment
`// #8618 — pre-existing failure; remove this exclusion when fixed`. Issue #8618 was closed on
2026-08-11 while the list it tracked grew from 45 entries to 62, each new one inheriting a comment
pointing at a dead issue. When the list was finally measured file by file (#13204), **51 of the 62
passed against the current tree with no source change**.

The gate requires every exclusion that resolves to a real file to (a) name a tracking issue and
(b) appear in `config/quality/vitest-exclusions.json` with its measured status, so adding one is a
reviewable diff in a dedicated file rather than one more line in a 60-entry array. It deliberately
does not re-run the excluded tests — that costs ~10 minutes and belongs in a periodic job; the
inventory records when each was last measured.
