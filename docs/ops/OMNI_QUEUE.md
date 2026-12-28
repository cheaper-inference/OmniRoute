---
title: "omni-queue — OmniRoute's own merge queue"
---

# omni-queue: OmniRoute's own merge queue

`omni-queue` is the merge queue OmniRoute runs on its own GitHub Actions minutes, built to replace
the Mergify queue described in [MERGE_TRAIN.md](MERGE_TRAIN.md). It ships **inert**: nothing runs
until the repository variable OMNI_QUEUE_ENABLED is `true` (set it only after the `omni-queue`
environment exists, see [Before OMNI_QUEUE_ENABLED is set](#before-omni_queue_enabled-is-set)), and
the `mode` in `config/merge-queue/config.json` ships as `live` (green candidates land). Since the
cut-over (see [Cut-over and rollback](#cut-over-and-rollback)) the queue label is how a pull
request lands on a release branch, and the status door of the [Ruleset](#ruleset) refuses any
commit there without the land status. `shadow` (compose and test, never land) is still a supported
mode: the queue ran in it before the cut-over, and a switch back to it is a way to stop landing
without stopping the queue (see [Shadow mode and live mode](#shadow-mode-and-live-mode) and
[Before a mode change or a stop](#before-a-mode-change-or-a-stop)).

> **2026-11-19: the Mergify merge queue is retired** (owner's decision; step 1 of
> [Cut-over and rollback](#cut-over-and-rollback)). `.mergify.yml` no longer defines a queue and
> refuses the Mergify commands that merge or rewrite a pull request. From then until omni-queue ran
> in live mode, release PRs were merged by hand under the repository ruleset "Require green gates on
> the active release" (`Gate / CI` + `Gate / Quality`); mentions below of Mergify as the current
> merge path describe the state before 2026-11-19.

## Why

- **Cost.** Mergify bills per active contributor seat, and batching with automatic bisection is a
  paid feature ("Cannot use Merge Queue batch" on the free plan, #7220). omni-queue costs the CI
  minutes it uses and nothing else.
- **Throughput.** One CI run validates a batch of up to `batch.maxSize` PRs (12 in the shipped
  config, where the batch size starts at 6 and adapts; see `batch.adaptive`). With 6 green PRs per
  batch, 30 PRs land in about 5 full CI runs instead of 30. A red batch costs
  roughly log2(N) extra runs to isolate the culprit.
- **The tested tree is the tree that lands.** The default landing mode pushes the exact
  candidate commit that CI validated. No intermediate, untested tree ever reaches the base.
- **PRs stay "Merged" with their contributors' credit.** Every PR head becomes an ancestor of the
  base, so GitHub marks each PR as merged by its own author's commits.
- **House rules no product sees**: release freeze (Hard Rule #21), agent-instruction surfaces,
  `hold` labels and a red base are all part of the eligibility rules below.

## Design at a glance

```text
approver labels the PR `omni-queue`
        │  (pull_request_target: labeled)
        ▼
job "approval" ── approve.mjs writes commit status omni-queue/approval = success
                  on the head SHA of the labeled event, the head the approver saw
                  (App token, creator <appSlug>[bot])
        │
        ▼
job "tick" (every 5 min, on queue-relevant PR events and when a candidate's CI completes;
            one global concurrency group omni-queue-tick: a running tick is never
            cancelled; a newer waiting tick replaces an older waiting one, which shows
            up as a "cancelled" omni-queue run and is harmless)
  1. load state/<base>.json from branch omni-queue-state (compare-and-swap)
  2. nothing in flight, no pause → a hotfix or base-repair PR alone (lanes; past
     lanes.maxConsecutive hotfix batches in a row a FIFO batch goes first), else pick up to
     the batch size (batch.maxSize, or the adaptive window) eligible PRs, FIFO by approval
     time (under a base-red pause: a base-repair PR alone, or nothing)
  3. compose in a scratch bare repository: git merge-tree --write-tree + git commit-tree,
     one merge commit per PR, base first-parent chain
  4. push the candidate as a NEW branch omni-queue/<base>/<batchId>-<sha12>
       → ci.yml + quality.yml run their full profile (as for merge_group today)
  5. later ticks read the candidate's checks:
       green   → check composition, queue-refs protection and base tip, then
                 write omni-queue/land and land (merge-ff push), or record
                 "would-land" (shadow)
       red     → re-run its failed jobs once (flakyReruns; not when a
                 deterministicChecks job failed), then classify:
                 infra retry | base check | bisect | culprit
       timeout → infra path
  6. judge the queue's health, regenerate the dashboard issue, and save state
     (CAS) when it changed or once per hour as a heartbeat
```

The entry points are `scripts/merge-queue/tick.mjs` (one idempotent tick, the only writer of queue
state) and `scripts/merge-queue/approve.mjs` (binds a label to a head SHA), both run by
`.github/workflows/omni-queue.yml`, and `scripts/merge-queue/watchdog.mjs`, run by
`.github/workflows/omni-queue-watchdog.yml` with the default token, limited to `contents: read`,
`issues: write` and `pull-requests: read` (it reads the state files and the open PRs carrying the
queue label, and keeps one issue, `omni-queue: the queue is not making progress`, open while one of
its signals fires: see [Who is told, and when](#who-is-told-and-when)). Every module under
`scripts/merge-queue/` uses Node built-ins only: the queue workflow never runs `npm ci`, so no
third-party install script runs next to the App token.

| File                                     | Responsibility                                                     |
| ---------------------------------------- | ------------------------------------------------------------------ |
| `scripts/merge-queue/contracts.mjs`      | shared names, state shape, ref naming, merge-commit trailers       |
| `scripts/merge-queue/config.mjs`         | loads and validates `config/merge-queue/config.json`               |
| `scripts/merge-queue/eligibility.mjs`    | which PRs may enter a batch, and why not                           |
| `scripts/merge-queue/checks.mjs`         | verdict of a candidate's check runs                                |
| `scripts/merge-queue/classify.mjs`       | infra vs base-red vs PR-red                                        |
| `scripts/merge-queue/compose.mjs`        | builds and pushes candidates without a working tree                |
| `scripts/merge-queue/land.mjs`           | `merge-ff` push and `squash-api` landing with the tree guard       |
| `scripts/merge-queue/bisect.mjs`         | bisection state machine                                            |
| `scripts/merge-queue/state.mjs`          | state document on `omni-queue-state` with compare-and-swap         |
| `scripts/merge-queue/github.mjs`         | minimal REST client (retries, pagination, comment-once)            |
| `scripts/merge-queue/dashboard.mjs`      | the per-base dashboard issue                                       |
| `scripts/merge-queue/candidate-base.mjs` | base SHA of a candidate push, read by `ci.yml` / `quality.yml`     |
| `scripts/merge-queue/cli.mjs`            | `npm run queue -- …` for the owner and the skills                  |
| `scripts/merge-queue/apply-ruleset.mjs`  | applies the release and the queue-refs rulesets                    |
| `scripts/merge-queue/gitexec.mjs`        | the one way the queue runs git (no shell, token in env, redaction) |
| `scripts/merge-queue/refs-guard.mjs`     | reads whether GitHub enforces the queue-refs ruleset               |
| `scripts/merge-queue/history-map.mjs`    | maps landed commits to their PR for the release scripts            |
| `scripts/merge-queue/watchdog.mjs`       | the issue opened when the queue is not making progress             |
| `scripts/merge-queue/preflight.mjs`      | the decisions of the pre-admission: verdict, slots, expiry         |

### Candidates

- **Ref name**: `omni-queue/<sanitized-base>/<batchId>-<sha12>`, for example
  `omni-queue/release-v3.8.55/b42-0123456789ab`. The SHA suffix makes every distinct candidate a
  new branch, so the queue **never force-pushes**. An infra retry of the same SHA gets a new batch
  id (`b42-r1`), a CI run on the bare base gets `omni-queue/<sanitized-base>/basecheck-<sha12>`,
  and its infra retry `basecheck-<sha12>-r1` (the SHA is named once).
- **Preflight ref**: `omni-queue/<sanitized-base>/pf<PR number>-<sha12>`, and
  `pf<PR number>-r1-<sha12>` for a repeat, is the name of a pre-admission run: one PR composed on
  the base tip. The id comes from `preflightIdFor` and is recognised by `isPreflightId`
  (`PREFLIGHT_ID_RE`) in `scripts/merge-queue/contracts.mjs`; no batch id (`b…`) and no base-check
  id (`basecheck-…`) matches it. The ref has the shape of a batch ref, so `candidate-base.mjs`
  holds it to the same rules (the SHA suffix names the pushed commit, the `Omni-Queue-Batch`
  trailer names the same id, the base is proven) and then prints `PREFLIGHT=true`; for a batch
  ref and a base-check ref it prints `PREFLIGHT=false`. The tick creates one only while the
  pre-admission is on or in shadow (see [Preflight](#preflight-preflight)); the shipped config
  has it off, so no preflight ref exists yet. What CI does on such a ref is in [One check profile
  for candidates and Release-Green](#one-check-profile-for-candidates-and-release-green).
- **Merge commits**: one per PR, subject `Merge PR #N: <title> (@author)` (title flattened and
  truncated by `sanitizeTitle`), followed by machine-readable trailers: `Omni-Queue-PR`,
  `Omni-Queue-Head`, `Omni-Queue-Author`, `Omni-Queue-Base`, `Omni-Queue-Target`,
  `Omni-Queue-Batch`. Nothing is written into the tree: CI reads the base SHA from the
  `Omni-Queue-Base` trailer of the top commit (`scripts/merge-queue/candidate-base.mjs`).
- **Skip markers are disarmed**: GitHub skips push workflows when the head commit message carries
  `[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]` or `[actions skip]`. A PR title with one of
  them would silence CI on its candidate, so `sanitizeTitle` puts each marker in parentheses
  (`[skip ci]` → `(skip ci)`) before the title reaches a merge commit.
- **Stacked PRs**: a PR whose head is already contained in another PR of the same batch gets no
  merge commit of its own; it lands with the batch and is reported as merged with it.
- **Merge trains** enter the queue as ordinary pull requests. The queue creates one merge commit
  for the train. Its member heads become reachable from the base, and GitHub marks the member PRs
  as merged. Each member merge on the train's first-parent chain carries `Merge-Train-PR`,
  `Merge-Train-Head`, and `Merge-Train-Author` trailers. `Merge-Train-Carried` identifies a
  stacked member whose head is included in that merge; an entry that names the merge's own head
  is ignored.
- **CI profile**: `ci.yml` and `quality.yml` treat a push to `omni-queue/**` like a `merge_group`
  event (full profile, hosted runners). Deploy and publish workflows never run on that prefix. What
  differs from Release-Green is in [One check profile for candidates and
  Release-Green](#one-check-profile-for-candidates-and-release-green).
- **Never stricter than a pull request**: the gates that are base-relative on a pull request
  (`check:file-size`, `check:complexity-ratchets`, `check:dead-code`, `check:boundary`,
  `check:ts7-diagnostics-ratchet`) compare a candidate with its base (`--base-ref` = the
  candidate base), and the i18n docs drift check is advisory against that base, as it is on a
  pull request. Drift the base picked up mid-cycle therefore never reds a candidate; the absolute
  and strict verdicts stay on `main`, `merge_group` and Release-Green.
- **AI attribution over the whole range**: with `merge-ff` the contributors' own commits land
  unchanged, so `ci.yml` runs `check:ai-attribution` over `<candidate base>..<candidate>` (Hard
  Rule #16), not only over the PR metadata.
- **Release numbers**: `npm run release:reconcile` maps each landed commit to its PR through the
  `Omni-Queue-PR` trailer, writes one changelog bullet per PR, and counts a PR landed by the queue
  as one commit in "Release by the numbers" and in the Top 25 ranking, so `merge-ff` cycles stay
  comparable with squash-only ones (`landingUnits` in `scripts/release/reconcile-changelog.mjs`).
  For merge trains, the release tooling credits and counts each member PR only when the train's
  queue author is listed in `approvers` in `config/merge-queue/config.json`. The train PR gets
  credit for the remaining commits.

### Landing modes (`landing.mode`)

| Mode                 | How                                                                                                                                                                                                                                                               | Trade-off                                                                                                                                                                                                                                                                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `merge-ff` (default) | `git push --force-with-lease=refs/heads/<base>:<tip read> origin <candidateSha>:refs/heads/<base>`, no `+`. The lease is the compare-and-swap: a base moved, rewound or deleted since that read is refused (`stale info` → `land-rejected`); the tick recomposes. | Atomic; the landed tree is the tested tree; PRs become "Merged" automatically. History gains merge commits (`git log --first-parent` stays readable). The land status is written right before the candidate is landed, not when the candidate branch is pushed (see [Who lands](#who-lands-landingactor)). |
| `squash-api`         | Checks that the base tip is still the composed base, then `PUT /repos/{owner}/{repo}/pulls/N/merge` with `merge_method=squash` and `sha=<head>` for each PR in order, then compares the base tree with the candidate tree.                                        | One commit per PR, like Mergify. The writes are not atomic and the intermediate trees were never tested. A tree mismatch pauses the queue (`tree-divergence`) and opens an issue.                                                                                                                          |

### Who lands (`landing.actor`)

The `landing` block of `config/merge-queue/config.json` also says who performs the landing and which
commit status the release rulesets require (`scripts/merge-queue/config.mjs`):

| Key             | Values                                                                           | Meaning                                                                                                                                                                                              |
| --------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actor`         | `app` (the default when absent) or `owner`                                       | `app`: the App's token pushes or merges. `owner`: the owner's token (`OMNI_QUEUE_LAND_TOKEN`) does, and the queue's merge commits carry `landing.identity`.                                          |
| `identity`      | `{name, email}`; the email ends in `@users.noreply.github.com`                   | Required when `actor` is `owner`, refused otherwise.                                                                                                                                                 |
| `statusContext` | `[A-Za-z0-9._/-]{1,100}`, starting with `omni-queue/`; default `omni-queue/land` | The commit status the release ruleset requires. It must not equal a name in `requiredChecks` or `aggregateChecks`, nor an approval context (`omni-queue/approval`, `omni-queue/protected-approval`). |
| `signing`       | `none` (the default when absent) or `ssh`                                        | `ssh`: every merge commit the queue composes is signed with the owner's SSH key (see [Signed merge commits](#signed-merge-commits-landingsigning)). Refused unless `actor` is `owner`.               |

With `actor: "owner"` (the value in the shipped config):

- the merge commits of a candidate carry `landing.identity`;
- right before landing, the tick writes the land status with the **App's** client (never the land
  token), then lands with `OMNI_QUEUE_LAND_TOKEN`: the fast-forward push with `merge-ff`, each
  per-PR API merge with `squash-api`. Everything else the tick does, composing and pushing the
  candidate included, still uses the App token, and the land token reaches only the tick step of the
  workflow;
- the land status is all the App contributes to the landing. The push itself is the owner's, so the
  base's activity shows a push by the owner.

**Identity of the merge commits**, first match wins (`createTickDeps` in
`scripts/merge-queue/tick.mjs`):

1. `OMNI_QUEUE_GIT_NAME` and `OMNI_QUEUE_GIT_EMAIL`, both set (tests and the sandbox only; the
   workflow never sets them);
2. `landing.identity`, when `landing.actor` is `owner`;
3. `OMNI_QUEUE_BOT_NAME` and `OMNI_QUEUE_BOT_EMAIL`, both set: the App's bot user, which the
   workflow resolves in the step "Resolve the bot identity";
4. the bot identity derived from `appSlug` (`<appSlug>[bot]`).

That identity is on the merge commits the queue composes. Only `merge-ff` lands them. With
`squash-api` they never reach the base: GitHub writes one squash commit per pull request and
chooses its author from the pull request author's account, whatever `landing.identity` says
(measured in a sandbox rehearsal: one squash commit per PR, the contributor as author).

**When the queue abandons a landing**, it withdraws the land status by writing `failure`
on the same commits. A `merge-ff` batch in its landing retry window can keep the status while
another attempt remains. Every withdrawal is attempted even when GitHub refuses one, and a
refused withdrawal does not stop the tick from recording what happened. The tick saves the
in-flight stage `landing` before it writes the land status. At the end of every tick (every mode, never in a
dry-run), when a batch that was at that stage is no longer kept there (dropped, recomposed,
retried, isolated as culprit, candidate lost, paused), the tick reads the newest land status the
App created on its commits and turns a `success` into `failure`; this also covers a tick that died
after the blessing. Only the App's statuses count, as for the release ruleset: a later
`omni-queue/land` status posted by anybody else neither hides the App's `success` nor stands for
one. A status whose creator GitHub does not report (missing or null) may be the App's, and may
only add a reason to withdraw, never remove one: the tick writes `failure` when the App's newest
status is `success`, or when the newest of the App's and those statuses is `success` (a
withdrawal only ever writes `failure`, so this side is the safe one). A batch that is **held** at
that stage instead of landed goes back to the stage `testing`, so the same tick withdraws its
status too: a manual pause, a release-freeze that holds the green
batch, or checks that went back to pending. The batch is blessed again only right before it lands
(after the resume, when the freeze lifts, when the checks are green again). A paused base whose
tick does not process the batch in flight sends it back to `testing` the same way, whatever the
pause reason (a base-repair batch blessed under a `base-red` pause whose lane no longer runs, for
example): a paused base never holds a batch at the landing stage.

Before any of this, every tick (every mode, `merge-ff`) first checks whether a batch stored at the
landing stage is already the tip of the base: then it landed and its tick lost the state save. The
tick records it as landed (`landed` event, counters, the green verdict of the new tip, and in live
mode the labels and comments of a landing) and writes no `failure` on the tip. A pause tick or a
shadow tick that meets such a batch records it the same way; shadow mode lands nothing, but it
records a landing a live tick made.

A withdrawal GitHub refuses while the landing withdraws its own blessing (the landing ended with a
verdict other than landed) is tried once more by the pass that runs right after the batch in flight
is handled (below); other refusals wait for the next tick. Every refused write is recorded with an
`error` event, detail
`<batch>: could not withdraw <landing.statusContext> (<why>) on <sha12> (<error>)`, and stored in
the state field `landWithdrawals` (see [State](#state)). Every later tick that visits the base, on a
paused base too, retries the stored withdrawals before it handles the batch in flight: it reads the
land statuses of each stored commit, writes `failure` where the same rule finds a `success` (the
App's newest, or the newest of the App's and those without a readable creator), and drops the entry
once that write succeeds or neither is `success` any more (or there is no status: GitHub answers an
empty list for a commit it does not know, so such an entry leaves at its next retry). A refused
retry keeps the entry and counts an attempt, and so does a failed read. A tick whose only change is
that count does not save the state (the hourly heartbeat, or any other change of the same tick,
writes it), so `attempts` counts the failed retries of the ticks that saved, a lower bound. No count
drops an entry: the queue never gives up on withdrawing a blessing. A stored withdrawal is queue work
(`hasQueueWork` in `scripts/merge-queue/contracts.mjs`): a tick run without a base visits its base
through the base's open dashboard issue even when no labeled PR targets it (`discoverBases` in
`scripts/merge-queue/tick.mjs`; see [State](#state)), and the watchdog judges that base (see [Who is
told, and when](#who-is-told-and-when)). An entry first refused more than 60 minutes ago makes the
queue stalled (`STALL_WITHDRAWAL_MINUTES`, see [Health](#health)): one alert mentions the approvers.
An entry refused for a day (`WITHDRAWAL_ALERT_MINUTES` in `scripts/merge-queue/tick.mjs`, 1,440
minutes from its `since`) adds one `error` event that names the commit and its list and says the
queue keeps retrying. While an entry is stored, the candidate ref of its batch
(`omni-queue/<sanitized-base>/<batchId>-<sha12>`) is kept, so GitHub still knows the commit when a
later tick writes `failure` on it; once the entry is gone, the next cleanup deletes the ref. A read or a write
that fails with a rate limit stops the retries of that tick: the rest of both lists waits for the
next tick. A commit the tick blesses for landing, a commit that lands, or a commit an approver
blesses by hand leaves both lists. Shadow mode retries the stored withdrawals too, and withdraws the
status of a batch stored at the landing stage, so a switch from live to shadow strands no blessing
(see [Before a mode change or a stop](#before-a-mode-change-or-a-stop)); a queue that was never live
has nothing to withdraw.

A batch the tick loaded at the landing stage and no longer keeps there loses its blessing once,
right after the batch in flight is handled, before the queue snapshot and any composition (which
could hang until the job's timeout). The end of the tick runs the same pass again, which writes
only for a batch that left the landing stage later in the tick (a pause that a full withdrawal
list caused, for example).

A tick that throws (any error but a lost compare-and-swap; never in a dry-run) saves no state of its
own after the error; what it saved before (the landing stage and its count, written before a
blessing) stays. Before it fails, it withdraws the land status of the batch it found stored at the
landing stage, unless it landed that batch, the batch's candidate is the base tip (it landed; the
next tick records it), or the tick made its own landing attempt. Then the failure path of `main()`
saves, in the same save as the `error` event (whose detail is the error message, cut at 500
characters) and the failed-tick count (`failedTicks`, see [Health](#health)): that batch back at the
stage `testing` with its `landAttempts` kept, the withdrawals GitHub refused during the tick (stored
as above), and the stored withdrawals the tick settled (dropped). So a run of throwing ticks writes
`failure` once, on the first, and a batch whose blessing such a tick withdrew is never stored at the
landing stage afterwards (a base that moved and whose recomposed candidate cannot be pushed, tick
after tick, ends there). A tick that throws during its own landing attempt (stored at the landing
stage and counted just before its blessing) handles its own status. It ordinarily withdraws the
blessing before failing. A `merge-ff` push error inside the retry window can leave the blessing in
place when another attempt remains. The stored batch keeps its attempt counts even when landing
errors alternate with ticks that fail before landing. A lost compare-and-swap is redone by `main()` up
to three times; after the third, `main()` records the error (and counts a failed tick) without
anything the tick did (no withdrawal record): the next tick reads the stored state again. A tick
whose stored document is invalid cannot record anything: `main()` prints
`could not record the error` and nothing is saved (see [State](#state)).

The list holds at most 20 entries (`LAND_WITHDRAWALS_LIMIT` in `scripts/merge-queue/contracts.mjs`).
Nothing is ever dropped from it. A refusal that finds it full is stored in the state field
`landWithdrawalsOverflow` (same entries, at most 20 more), and both lists are retried by the same
code on every tick that visits the base, in every mode. A full main list means GitHub is refusing
the App's status writes, so a base that is not paused yet is paused with reason `error`; the detail
starts with `landWithdrawals is full` and says how many entries each list holds. Only a NEW entry in
the overflow is that condition: a refusal of a commit the overflow already holds is not. A base
already paused as `manual`, `error`, `infra` or `tree-divergence` keeps its pause (reason, time);
an `error` event records the full list. The new full-list pause uses the `withdrawals-empty`
probe and lifts on a scheduled check after both lists drain. A
`base-red` pause is replaced by the full-list pause, whose detail says the base was also paused as
base-red: under a base-red pause the base-repair lane is still blessed, and the pause lifts by
itself when the base tip moves. Only a refusal that fits in neither list is kept nowhere: its commit
is named in full, after the words `Kept nowhere (both lists full)`, in `paused.detail` whatever the
pause (appended to a kept pause's detail), and in that `error` event, whose detail is cut at 500
characters: it names the commits that fit and how many more `paused.detail` holds (see [Paused:
landWithdrawals is full](#paused-landwithdrawals-is-full)). The state has no bound on
`paused.detail`; the dashboard (300 characters) and `npm run queue -- status` (200) show it cut.

In live mode:

- **No land token** (`actor: "owner"` and `OMNI_QUEUE_LAND_TOKEN` empty): nothing is blessed and the
  base is paused with reason `error`. The message is
  `landing needs OMNI_QUEUE_LAND_TOKEN (landing.actor is "owner")`. The `land-token-present` probe
  resumes the queue when the token is supplied. In shadow mode nothing lands, so the token is not
  needed.
- **The landing is refused for authentication** (expired or revoked token, missing permission: a git
  `Authentication failed` or `Permission to … denied`, or a REST 401, or a 403 that is not a rate
  limit): the base is paused with reason `error`. When the owner lands (`actor: "owner"`), the
  message ends with `(check OMNI_QUEUE_LAND_TOKEN: landing.actor is "owner")`; with `actor: "app"`
  it has no such suffix. Replace the token in the environment
  (see [Installing the GitHub App](#installing-the-github-app)). The `land-credential` probe reads
  the base branch using the same client as the landing. The pause dropped the batch in flight.
  Its PRs keep their labels and can enter a new batch on the tick that resumes the queue. A manual
  resume is also available.
- When a `merge-ff` push returns `rejected`, the batch stays at the landing stage for another tick.
  If `GH013` says the ruleset still expects the land status just written, the tick first waits
  five seconds and retries the push once within that tick. The first tick with a refusal counts
  toward `LANDING_RETRY_TICKS` (3, in `scripts/merge-queue/tick.mjs`). The land status stays while
  another attempt remains. If the base moves, the queue withdraws the old status and recomposes
  on the new tip. After the final refusal, it withdraws the status, parks the PRs, and tries to
  start the next batch in the same tick. See [Quarantine (parked PRs)](#quarantine-parked-prs).
- A landing without a verdict normally fails the tick and withdraws the status. A rate limit
  follows this error path. The GitHub client can mark it from a 429, from a 403 with a
  `Retry-After` header or `x-ratelimit-remaining: 0`, or from a message saying `rate limit`.
  The next tick checks whether the push already landed before trying again. The tick saves
  `inFlight.landAttempts` before each blessing, so an interrupted tick counts too. It also tracks
  the base's run of attempts without a verdict in `landingsWithoutVerdict` (see [Health](#health)).
  After `LANDING_ATTEMPTS_LIMIT` (3) attempts without a verdict, `merge-ff` opens a window of
  up to `LANDING_RETRY_TICKS` more attempts. An unknown push outcome inside that window keeps
  the land status while another attempt remains, except on a rate limit. On the last such
  attempt the tick checks the tip before withdrawing the status and parking the batch.
  `squash-api` pauses with reason `error` at the initial limit. See
  [Landing paused after three attempts](#landing-paused-after-three-attempts).
  Pending checks, holds and failed ticks keep the counts. A new candidate or a manual pause
  or resume resets them. An explicit refusal ends the count of attempts without a verdict.
- **A per-PR merge call of `squash-api` that fails** is a verdict, `merge-failed`, and the base is
  paused with reason `error`, except for a rate limit on the first merge call. The GitHub client
  retries a rate-limited call within its own limits (4 retries, waits of at most 120 seconds); when
  they run out, `landSquashApi` keeps the client's mark on its result. When nothing was merged yet,
  the tick handles it as a landing without a verdict (the item above): the status is withdrawn, the
  tick fails with `landing <batchId> hit a rate limit (<detail>)`, nothing is paused, no token hint
  is added, and the attempt counts. When a PR of the batch was merged before the limit, the base
  holds part of the batch: the base is paused with reason `error`, the `merge-failed` detail and the
  `error` event name the merged PRs, and no token hint is added (the mark says it is a rate limit).
  For any other refused merge, the token hint is decided on the text of the pause detail: with
  `actor: "owner"` a detail that says `rate limit` never gets
  `(check OMNI_QUEUE_LAND_TOKEN: landing.actor is "owner")`; any other 401 or 403 gets it.

The land token is fine-grained and valid for 90 days: write the date it expires next to the secret
and rotate it before then.

### Quarantine (parked PRs)

When a live `merge-ff` batch exhausts its landing retries, the tick records `pr-parked` with the
batch, PR numbers and reason. Each PR gets `parkedLabel` (`omni-queue-parked` by default) and
keeps the queue label. The queue posts one comment per head with the reason and the retry policy.

The dashboard and `npm run queue -- why <PR>` show why the PR is parked. The dashboard's queue
table also says who it waits on, counted from the time it was parked (`at` in `parked`): before
its one retry, `waits, nobody needs to act` (the retry comes when the base moves); once the retry
is spent, `needs the author` (only a new head leaves the quarantine). The same head becomes
eligible for one more composition when the base tip changes and the PR passes the regular
eligibility checks. Once composed again, that head cannot be selected for another batch. A
new head clears the quarantine record and its label. The usual approval and check requirements
apply to the new head. The tick also prunes records for PRs that close, merge, or lose the
queue label.

A PR the landing protected check refused (reason `protected-surface-at-landing`, see
[Eligibility](#eligibility)) has no retry: it stays out of every batch, whatever the base does,
until `protected-approved` is valid on its head, and the dashboard says it `needs an approver`.
The tick that composes it with that approval lifts the record and the parked label. A refusal at
that landing parks it again, under the same rule.

Two consecutive batches parked for the same reason pause the base with reason `error` and
detail `two batches in a row parked for the same reason: <reason>`. The queue compares the
rule text in a `GH013` rejection, excluding candidate-specific push output, or uses
`attempts-limit` for repeated landings without a verdict. The pause uses the `retry` probe:
the next batch can start on the first tick after the backoff. If the same refusal recurs, the
pause keeps the original `since` and increases the delay. A successful landing or a manual
resume clears the episode. See [Automatic pauses](#automatic-pauses).

### Signed merge commits (`landing.signing`)

With the shipped `landing.signing: "ssh"`, the queue signs every merge commit it composes:
batch candidates, bisection halves and recompositions, in shadow and in live mode
(`composeCandidate` in `scripts/merge-queue/compose.mjs`, `git commit-tree -S`). The commits carry
`landing.identity`, so `signing: "ssh"` is refused unless `landing.actor` is `owner`: GitHub
verifies a signature against the signing keys of the committer's account, and the App's bot user
has none.

**Where the key lives.** The private key is the environment secret OMNI_QUEUE_SIGNING_KEY
(environment `omni-queue`, next to the land token). Only the tick job reads it, in one step,
"Write the merge-commit signing key", which writes it to `$RUNNER_TEMP/omni-queue-signing/signing-key`
(directory `0700`, file `0600`); the job's last step, "Remove the merge-commit signing key"
(`if: always()`), deletes the directory whatever happened before it. The tick process never holds
the key: it reads the file's path (`signingKeyPath` in `scripts/merge-queue/compose.mjs`) and
hands it to git as configuration of the `commit-tree` call alone (`gpg.format=ssh`,
`user.signingkey=<path>`), through the environment (`GIT_CONFIG_COUNT`/`KEY`/`VALUE`), never as an
argument. Neither the key nor its path is written to a log line, an event, the state, a comment or
an error message. The step's script, which GitHub prints, names `$RUNNER_TEMP/omni-queue-signing/signing-key`
unexpanded.

**A missing key or a failed signature never blocks the queue.** When signing is configured and the
file is not there (no secret, a write that failed), or git cannot sign (a key that is not a valid
unencrypted SSH private key, for example), the batch is composed unsigned, exactly as without
signing, and one `error` event per batch says so: `<batchId>: <n> merge commit(s) composed
unsigned: <cause>`, where the cause is
`no signing key file in the job (is the OMNI_QUEUE_SIGNING_KEY secret set?)` or
`git could not sign a merge commit (exit <code>)` (see [Merge commits composed
unsigned](#merge-commits-composed-unsigned)). This "degrade and alert" choice keeps the queue
landing when the key breaks; an unsigned queue merge commit then lands without the Verified badge.

**What verifies a candidate does not read signatures.** `verifyComposition` and every other reader
of a candidate (`mergedPrsBetween`, `candidate-base.mjs`, `history-map.mjs`) read trees, parents
and messages (`%B`, which never contains the `gpgsig` header): a signed candidate verifies exactly
as the unsigned composition of the same inputs, and a signed commit with another tree, other
parents or other trailers is refused as before
(`tests/unit/merge-queue/integration/compose-signing.test.mjs` signs with a real ed25519 key and
checks the result with `git verify-commit`).

**The owner's setup**, once, before `signing` is set to `ssh` (GitHub's rules:
[About commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification),
[Adding a new SSH key to your GitHub account](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account),
[Telling Git about your signing key](https://docs.github.com/en/authentication/managing-commit-signature-verification/telling-git-about-your-signing-key)):

1. Generate a dedicated key, used for nothing else, without a passphrase (the job cannot type one):
   `ssh-keygen -t ed25519 -N "" -C "omni-queue merge commits" -f omni-queue-signing`.
2. On the account of `landing.identity` (Settings → SSH and GPG keys → New SSH key), add the public
   key `omni-queue-signing.pub` with the key type **Signing Key**. A key added as an authentication
   key does not verify commits; the same key used for both must be added twice, and this one
   should be a signing key only.
3. Store the full contents of the private key file `omni-queue-signing` as the environment secret
   OMNI_QUEUE_SIGNING_KEY of the environment `omni-queue` (never at repository level).
4. Delete both local files. The key exists only in the secret and, as a public key, on the account.
5. In a separate change, set `landing.signing` to `ssh`.

GitHub shows a commit as **Verified** when its signature verifies against a signing key of the
account; the committer of the queue's merge commits is `landing.identity`, the account's
`@users.noreply.github.com` address. With vigilant mode on (Settings → SSH and GPG keys → "Flag
unsigned commits as unverified"), every unsigned commit with that committer shows **Unverified**: a
batch composed unsigned (above) would land so; GitHub advises vigilant mode only to people who sign
every commit. The badge can only be proven on real GitHub: rehearse a landing in the rehearsal
repository before production turns signing on.

**Rotation.** Generate a new key (step 1), add its public key as a signing key (step 2), replace the
secret (step 3), delete the files, then remove the old public key from the account. GitHub keeps a
verification record of every commit it verified: per the first page above, "once a commit signature
is verified, it remains verified within its repository's network", "even if signing keys are
rotated, revoked". If the key leaks, remove it from the account and rotate at once.

### Who speaks (`voice`)

The top-level `voice` key (shipped `owner`) chooses whose token performs the queue's writes that
people read on GitHub (`scripts/merge-queue/voice.mjs`). With `app`, every one is the App's
(`omni-queue[bot]`). With `owner`, they go out with the owner's `OMNI_QUEUE_LAND_TOKEN`, the token the
tick already holds for the landing (no second token secret), whatever `landing.actor` says. The
full list is in [What appears as the owner and what appears as the App](#what-appears-as-the-owner-and-what-appears-as-the-app).

- **Reads stay the App's.** Every read (comments, issues, pull requests, statuses) uses the App's
  token; the owner's makes only the writes, plus one `GET /user` per run that reads the owner's
  login from the token itself.
- **The queue still recognises its own comments.** A comment marker (the hidden key of
  `commentOnce`, which makes each comment once) counts only when the comment's author is
  `<appSlug>[bot]` or, with `voice: "owner"`, that login read from the token. A marker in anybody
  else's comment never counts. Switching `voice` back to `app` makes the owner's earlier comments
  unknown again: a comment the owner already posted may be posted once more by the App.
- **Never a lost message.** Without `OMNI_QUEUE_LAND_TOKEN`, or when GitHub answers 401 or 403 to
  an owner write (or to the login read), the same write is made with the App's token at once.
  Each such write is a line in the tick's decisions
  (`owner voice: <write> written with the App's token (<cause>)`), and the first of the tick is an
  `error` event, `owner voice unavailable, written with the App's token instead: <cause>`, not
  repeated while the newest such event names the same cause (a token missing for days adds one
  event, not one per tick). A refused owner write never fails the tick. Any other error (a 5xx, a
  timeout) is handled as the App's own errors are: the next tick redoes the write. The failure path
  of a failed tick (the stalled alert, a missing dashboard) writes the same way and logs the
  fallback. See [Owner voice unavailable](#owner-voice-unavailable).
- **A queue comment is the owner's own comment.** With `voice: "owner"` the author of every queue
  comment is the owner's account, mentions of the approvers included. Observed on #21344: the
  queue's comment that `protected-approved` was missing, posted by the owner's account two
  minutes after the queue label, brought the owner no notification, and the label came 18 hours
  later. GitHub's notification settings list "Your own updates, such as when you open, comment
  on, or close an issue or pull request" among the e-mail options an account may turn on. So do
  not count on a queue comment to reach the owner: see
  [Who is told, and when](#who-is-told-and-when).
- **Shadow mode** still writes nothing on a pull request. It writes the dashboard issue, its
  stalled alert and the base-red comments, so with `voice: "owner"` shadow mode uses the token
  too: without it those writes fall back to the App, with the event above.
- **The approval job is the exception**: it never receives the owner's token (it runs on label
  events with minimal permissions), so its "not an approver" comment stays the App's. The tick's
  own `not-approver` comment for the same pull request then finds that one by its marker and posts
  nothing.
- **Dashboard migration.** A tick finds the dashboard issue of a base by its exact title and the
  label `omni-queue-dashboard` among the open issues (the oldest wins), never by its author, and
  the queue never closes or recreates an issue by itself. An open dashboard opened by the App
  stays the App's issue: with `voice: "owner"` the owner edits its body and posts its comments. To
  have a dashboard opened by the owner: set `voice` to `owner`, close the old dashboard issue by
  hand, then dispatch a tick for that base (`workflow_dispatch`, action `tick`, its `base`). That
  tick opens a new dashboard with the configured voice. Dispatch it at once: a tick run without a
  base finds a base with no labeled pull request only through its open dashboard issue
  (`discoverBases` in `scripts/merge-queue/tick.mjs`), so until a tick of that base runs, a base
  whose only work is a pause or stored withdrawals is not visited.

## Eligibility

A PR can enter a batch only when **all** of these hold (`scripts/merge-queue/eligibility.mjs`;
reason codes come from `INELIGIBLE_REASONS` in `scripts/merge-queue/contracts.mjs`):

| Rule                                                                                                                                    | Reason code when it fails                      |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| open and not a draft                                                                                                                    | `not-open`, `draft`                            |
| base matches `bases` (default `^release/v\d+\.\d+\.\d+$`)                                                                               | `base-mismatch`                                |
| carries `label` (shipped `omni-queue`)                                                                                                  | `no-label`                                     |
| no label from `blockLabels` (`hold`, `hold-vps`, `do-not-merge`, `wip`)                                                                 | `blocked-label`                                |
| no open `release-freeze` issue citing the base (Hard Rule #21)                                                                          | `base-frozen`                                  |
| the label was applied by a login in `approvers`                                                                                         | `label-not-by-approver`                        |
| a `success` status `omni-queue/approval`, created by the App bot, exists on the **current** head SHA                                    | `approval-missing`, `head-changed-after-label` |
| when the diff touches `protectedPaths`: also `protected-approved`, bound the same way (`omni-queue/protected-approval`)                 | `protected-approval-missing`                   |
| GitHub does not report the PR as conflicting with its base; with `localConflictCheck`, a conflict it reports is confirmed by git first  | `conflicting`, `conflict-unconfirmed`          |
| every check in `prChecksRequired` (`Gate / CI`, `Gate / Quality`, `API Route Typecheck`) is green on the head, except for a base repair | `pr-checks-not-green`                          |
| not already settled in shadow mode at this exact head, not already in flight                                                            | `shadow-processed`, `in-flight`                |
| with `preflight.enabled` `true`: the preflight of the current head is green or ended without a verdict; a lane PR is not held           | `preflight-pending`, `preflight-red`           |

Right before a green batch lands, the tick reads every PR again and re-runs these rules, except
`prChecksRequired` and the preflight rule: the PR gates are not read again then, so they never
drop a PR from a batch whose candidate is green, and a preflight verdict that is missing or
expired changes nothing for a PR the queue already admitted (see
[Preflight](#preflight-preflight)). A PR
whose head moved, or whose base changed (retargeted to another release branch during CI), is
dropped from the batch, so a retargeted PR never lands on the branch it left.

**Conflicts GitHub reports (`localConflictCheck`).** GitHub computes `mergeable` against one
merge base, so a head that has several with the base tip (a criss-cross of merge trains that
merged the tip and one another) can read as `dirty` while git merges it cleanly: on b108 (#21733)
a green candidate was dropped before landing and the PR's label removed for it. With
`localConflictCheck` on, `conflicting` never drops a PR of a composed candidate (the composition
is the conflict check: the landing recomposes every merge commit, and a recomposition leaves out a
PR that does not merge into the base). For a labeled PR out of flight that GitHub reports as
conflicting, the tick fetches its head and the base tip and runs `git merge-tree --write-tree`
(`probeMerge` in `scripts/merge-queue/compose.mjs`): clean keeps it queued (a log line says so),
a conflict removes it as before, and a check that fails (any exit other than 0 or 1 with a tree, a
head that moved, or more than 8 checks in one tick) gives `conflict-unconfirmed`: no comment,
label kept, checked again next tick. Only the PRs GitHub reports are checked, one fetch and one
merge-tree each. The verdict of each head and base tip pair is kept in the state
(`conflictChecked`, dropped with the PR's label or head): a pair already checked is not checked
again and does not count against the 8, so a PR not checked yet gets the next tick's checks, and
a pair whose check failed waits one tick before its retry.

**Who a PR that is not eligible waits on.** For every labeled PR that is not eligible the tick
works out who must act before it can be batched (`waitsOn` in
`scripts/merge-queue/eligibility.mjs`), from what it already read for the rules above: no extra
request, nothing stored. The dashboard's queue table prints it at the start of the PR's status,
with the time the wait began (see [Dashboard](#dashboard)), and the Health section names the PRs
that have waited on an approver for more than 120 minutes (see [Health](#health)). It only
informs: no rule reads it, and it never applies or removes a label.

| Who                           | Reason codes                                                                                                                                                                                                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| an approver                   | `protected-approval-missing` (the label is absent, or cannot count: applied by someone else, or its status never recorded within 6 hours), `label-not-by-approver`, `base-frozen`, `head-changed-after-label`, `parked` by the landing protected check                                                                    |
| the author                    | `draft`, `blocked-label`, `conflicting`, `base-mismatch`, `pr-checks-not-green` when a gate failed, `parked` once the head had its one retry, `preflight-red`                                                                                                                                                             |
| nobody (it settles by itself) | `pr-checks-not-green` while every gate that is not green is pending or has not reported, `approval-missing`, `conflict-unconfirmed`, `protected-approval-missing` while `protected-approved` is applied and its status is being recorded, `in-flight`, `parked` before the retry, `shadow-processed`, `preflight-pending` |

A PR with reasons of both kinds needs both (`needs an approver and the author`). The time is the
queue label's (the approval is bound to the head, so that label is always the current head's), or
the time the PR was parked when it is in quarantine.

**Truncated file list.** GitHub lists at most 3,000 files of a PR. When the tick receives fewer
files than the PR's `changed_files` (or no count at all), a protected path may be among the
missing ones, so the PR is treated as a protected surface: it needs `protected-approved` too
(`protected-approval-missing`, detail `file list incomplete`).

**Stacked PRs (`protectedSurfaceFromBase`).** GitHub keeps the base a PR was opened on: a PR
stacked on another one still lists the files of the PR below after that one lands, and so
inherits its protected paths (#21572 listed 31 files; the diff from the base tip held 16). The
same list can also miss a file: a stacked PR that undoes a landed change of the PR below does not
list that file, yet landing it changes the file back. With `protectedSurfaceFromBase: true` the
tick reads the base tip and judges `protectedPaths` on the three-dot diff from that tip to the PR
head (`GET /compare/<tip>...<head>`, previous names of renames included), which holds every file
merging that head into the tip can change when the two have one merge base. A protected file that
only the PR below changes still counts while that PR has not landed, since the diff starts at the
old merge base. When GitHub cuts the comparison short (300 files; the derived-refresh PR #20981
changes 680) the tick completes the list, first source that holds:

1. **git** — the diff from the comparison's merge base to the head (the same diff as
   `<tip>...<head>`, with no cap), read in a scratch repository of its own,
   `landing-diff.git` next to the compose repository: the two commits are fetched shallow and
   blobless (`--depth=1`, partial clone), by SHA, with no destination ref, so nothing is
   written to the compose repository; each fetch is stopped after 120 s. The diff is the plumbing
   `git diff-tree -r`, which no gitconfig filters (submodule changes included); `--no-renames`
   lists both names of a rename. The list must hold every file GitHub did list. Measured on #20981: 680 files in 2.2 s on an empty
   repository, 2.7 MB fetched, no API request.
2. **the PR's own file list** (`pulls/N/files`, up to 3,000 files), only when the base GitHub
   pinned the PR to (`base.sha`) is the merge base of the tip and the head: that list is then the
   same diff. Any other pinned base (a stacked PR whose PR below landed) and the list is no
   superset, so it is refused. The list must be whole (`changed_files`), hold every file GitHub's
   comparison listed, and the PR must not move while it is read (one more `GET /pulls/N`).

The tick logs which source it used (`#N: GitHub cut the diff … 680 files read from the git
diff`). When neither holds the surface counts as incomplete and the PR needs
`protected-approved` (`protected-approval-missing`, detail `diff from the base tip
incomplete`); the log line gives each refused source and why. In the re-read before landing, a
git error (a failed or stalled fetch) that the PR's own list cannot stand in for fails the tick
instead, and the next tick retries: a passing network error never refuses a green batch.
`omni-queue why <PR>` has no
scratch repository, so it completes the list from step 2 only. A comparison that
cannot be read, or that GitHub made against another tip than the one just read, skips the PR for
that tick (and fails the tick when it happens while a batch is re-read before landing).
`omni-queue why <PR>` says which diff it judged. Known limit: with two merge bases (criss-cross
history) GitHub compares from one of them, and a head that merges the base by hand can then
change a file the diff does not list.

**At landing (`landingProtectedCheck`).** Both rules above judge a file list GitHub gives. With
`landingProtectedCheck: true` the tick also judges the candidate it is about to land, right before
the blessing and after the composition check: for every PR merge commit M of the candidate's
first-parent chain it lists `git diff-tree -r --no-renames --name-only -z M^1 M` in the scratch
repository (what that PR adds on top of the base and the PRs merged before it; no fetch, the
composition check already needs those commits). A PR whose list holds a `protectedPaths` file
and that does not hold `protected-approved` with its approval status on the tested head (the same
binding as above, read from the snapshot taken when the batch is re-read before landing) does not
land: live mode records a `land-rejected` event naming the PR, the matching globs and the paths
(`protected surface at landing: #<n> …; the other PRs are recomposed`), parks the PR (parked
label and one comment per head naming the globs) and recomposes the other PRs. The parked PR
stays out of the batches until `protected-approved` is valid on its head; the next tick then
picks it up (see [Quarantine](#quarantine-parked-prs)). The check runs after the base-tip check:
a batch whose base moved is recomposed first and judged at its own landing. A stacked PR without
a merge commit of its own lands inside the merge commit of the PR that contains it and is judged
there, under that PR's `protected-approved`: the approver approved the containing head, whose
history includes the stacked PR's commits. A listing that fails or does not add up (a git
error, a merge commit of a PR the batch does not name or at another head) fails the tick: nothing
is blessed and the next tick tries again. Shadow mode lands nothing and names the refusal, or the
check that could not run, on the `would-land` event. Measured on the release history (2026-12-02):
the listing costs 0.04–1.0 s per merge commit on a loaded host (about 2 s for 12, sequential), and
on the last 30 landed PRs it agreed with GitHub's file list on every protected decision.

**What `protectedPaths` covers.** Besides the agent-instruction surfaces, the list holds the
queue's own control plane: `.github/workflows/**`, `.github/actions/**`, `scripts/merge-queue/**`,
`config/merge-queue/**` and `.mergify.yml`. The privileged jobs run that code and read that config
from the default branch, and a candidate runs the workflows of its own tree with repository
secrets, so a PR that changes any of them could add an approver, switch `mode`, empty
`requiredChecks` or read a secret. Such a PR needs `protected-approved` on top of the queue label.
The list also protects the derived-refresh autoland guards in `scripts/release/derived-refresh-*`,
`config/quality/derived-paths/**`, `scripts/check/check-pr-derived-paths.mjs` and
`scripts/docs/freeTierProviderTable.mjs`, the renderer the guard compares the per-provider table
against. These guards determine which changes the robot PR can queue without human approval. It
also protects the
coverage gate's evidence scripts, `scripts/ci/select-v8-coverage.mjs` and
`scripts/ci/prepare-v8-coverage.mjs`: the queue reads the selector's lag refusal
(`V8_EVIDENCE_INCOMPLETE:producer-step-unfinished`) as infrastructure, with no culprit, so a PR
that changed them could print that marker on purpose and avoid blame while the queue retries.

**Label names live in two places.** `label`, `protectedApprovalLabel`, `blockLabels` and the two
`lanes` labels are read from the config by the scripts, but the job filters of
`.github/workflows/omni-queue.yml` (see [Kill switch](#kill-switch)) cannot read a file, so the
same names are repeated there as literals.
Renaming or adding a label means changing both; `tests/unit/merge-queue/workflows.test.mjs` fails
when they differ.

**Why commit statuses.** "The label was applied after the last push" cannot be decided from
commit dates: they are set by the author and trivially forged. Instead, the `approval` job
writes a commit status on the head SHA that was current when an approver applied the label. A
new push creates a new SHA without that status, so the PR silently stops being eligible until an
approver labels it again. In live mode, removing the label writes `failure` on the same context
(approval withdrawn); in shadow mode a removal writes nothing (see
[Shadow mode and live mode](#shadow-mode-and-live-mode)). A class-token rejection is the one
path that removes the queue label while the queue is in shadow; that `unlabeled` follow-up
still writes no status. A label applied by anyone else gets no
status and, in live mode, one comment (in shadow mode it is only logged).

- **The status goes on the head of the event**, not on the head the job finds when it runs: a push
  that lands between the label and the job must not inherit the approval.
- **Level-triggered**: the jobs of a quick label/unlabel pair can run in either order, so the job
  re-reads the PR first. `labeled` writes `success` only while the label is still there, and
  `unlabeled` (live mode) writes `failure` only while it is still absent.
- **Waiting for the status**: a labeled PR without its approval status is simply not eligible
  (`approval-missing`, no action) for up to 6 hours after the label
  (`APPROVAL_STATUS_SKEW_SECONDS`), which absorbs a backed-up Actions queue. After that the queue
  concludes the head changed after the label (`head-changed-after-label`): in live mode it removes
  the label with one comment (in shadow mode, a `would-dequeue` event).
- **Already in the base**: a PR whose head is already reachable from the base (its commits entered
  some other way) leaves the queue for good, with both labels removed and one comment (in shadow
  mode, a `would-dequeue` event).

### Automatic labeling for the derived refresh

Only the `derived-refresh-autoland` workflow may apply the `omni-queue` label automatically.
It labels only the `chore/derived-refresh` robot PR in this repository, targeting the highest `release/vX.Y.Z` branch.
The PR must contain exactly one commit whose only parent is the merge base.
The commit must use the robot email for both the author and the committer.
Every changed path must be unprotected.
Each changed file must match a derived output category or qualify for the digits-only rule.
Files listed only as companions are ineligible.
The rule applies to `README.md` and the other English documents listed in
[`scripts/release/derived-refresh-digit-docs.mjs`](../../scripts/release/derived-refresh-digit-docs.mjs).
Changes to those documents may update only digits.
Link and image targets (except same-document anchors), inline code, fenced code blocks, version
numbers, and mixed alphanumeric tokens of at least 16 characters must stay intact.
In `docs/reference/FREE_TIERS.md`, the per-provider table is also accepted when it is exactly the table generated from the `code.freeTierProviderRows` of the pull request's own `docs/reference/derived-facts.json`, every cell is one the generator can print, and the rest of the file changes only digits.
The hand-drawn SVGs `public/images/tier-flow-dark.svg` and `public/images/tier-flow-light.svg`
permit digit changes only inside single-line text nodes and quoted `aria-label` values.
Lines inside a comment, a CDATA section, a script or a style block of those images are never editable.
The same refusal reasons apply, including `doc-not-digits-only:<path>`, `base-doc-*:<path>`,
`doc-diff-base-mismatch:<path>`, and `doc-diff-base-unavailable`.
The script checks each document against its content at the exact base SHA.
If the merge base differs, the document must have identical content at both SHAs.
Changes to donation addresses and referral links require explicit human approval to land.
The robot publishes regenerated protected files such as `skills/*/SKILL.md` in a separate PR from `chore/derived-refresh-protected`. That PR requires the owner's explicit approval to land.
Any open `release-freeze` issue blocks labeling. An open `base-red` issue blocks its target branch.
`Gate / CI` and `Gate / Quality` must pass on the current head.
The PR must be open and ready for review, with no queue or blocking label.
The script reads the PR again immediately after labeling.
It removes the label if the head or base branch changes, the PR closes, or that read fails.
The workflow fails if that read or the removal fails.
Every other label application requires the owner's approval for that PR.
No other session, script or loop may apply the label on its own.

Set the repository Actions variable `DERIVED_REFRESH_AUTOLAND` to `true` to enable labeling.
Clear it or set a different value to return to dry-run mode.
Labeling requires a queue approver's token. See the [workflow configuration](../../.github/workflows/derived-refresh-autoland.yml).
The workflow reports its decision in the run summary, including in dry-run mode.
In `live` mode the queue can land the labeled PR after its usual checks.
In `shadow` mode the queue reports its verdict and landing is manual.

The nightly refresh leaves either robot PR untouched for up to 72 hours from the tip's committer
date when it has the `omni-queue` label, targets the current base, matches the robot's remote tip,
and has no reported conflicts. The refresh still closes a redundant PR when it finds no files to publish.

### The PR's own gates (`prChecksRequired`)

What the operator sees: a labeled, approved PR that stays on the dashboard with the reason
`pr-checks-not-green` and a detail such as `Gate / CI failure; Gate / Quality missing` (each gate
of `prChecksRequired` that is not green, with its state: `failure`, `pending` or `missing`).

What it means: a PR enters a batch only when each check in `prChecksRequired` (`Gate / CI`,
`Gate / Quality` and `API Route Typecheck` in the shipped config) is green on its current head.
`API Route Typecheck` (`.github/workflows/api-route-typecheck.yml`) runs on every pull request to
`main` and `release/**`, with no path filter, on `opened`, `synchronize`, `reopened`,
`ready_for_review` and a base change (`edited` with `changes.base`, a retarget); a draft pull
request runs it too. A title/body edit (`edited` without a base change) runs no job of it, nor of
`ci.yml` and `quality.yml`, and leaves no check under a gate's name (see
[`docs/architecture/QUALITY_GATES.md`](../architecture/QUALITY_GATES.md#pr-titlebody-edits-and-retargets)).
A head on which it never ran reads `API Route Typecheck missing` and waits like any other gate that
is not green. It stays missing for good in two cases: a fork's run that waits for a maintainer's
approval, and a head with merge conflicts (GitHub runs no `pull_request` workflow then). What to
do: approve the fork's run, or resolve the conflict (or push a commit, or close and reopen the
pull request). Nothing is done about it by the queue: the
label stays, no comment is posted, and the PR becomes eligible by itself once its gates turn green.
The reason is computed by every tick and shown on the dashboard only; it is never stored in the
state. `npm run queue -- why <PR>` reads the PR gates the same way and prints each gate's state, so
it agrees with the dashboard.

How a gate is read, per head (the check runs of the PR's current head SHA):

- only check runs named exactly like the gate count. Of each check suite only its newest run counts
  (a re-run of failed jobs stays in its suite and supersedes the attempt before it);
- a run not completed is `pending`; a `success` counts only from GitHub Actions (a success from
  another app is ignored); any other conclusion (`skipped` and `neutral` included) is `failure`;
- when several suites report the gate (another workflow with a job of the same name, a newer run
  of the same workflow), the worst state wins (failure, then pending, then success);
- only when those suites disagree does the tick list the head's workflow runs
  (`listWorkflowRuns`): a suite that belongs to a run superseded by a newer run of the same
  workflow and the same event on that head (a newer `pull_request` run after a retarget cancelled
  the older one) is dropped. A `workflow_dispatch` run never supersedes a `pull_request` run, nor
  the other way round. A run that concluded `skipped` (every job skipped: the run of a title/body
  edit) supersedes nothing, so the real runs on that head keep counting; while it is still in
  progress it supersedes like any run. Until the newest run's gate job has started, the previous
  run's result is what counts. A listing that fails keeps every suite, the stricter reading.

The PR gates are read when the queue is built, not again right before a green batch lands, and
never for a PR of the base-repair lane (see [Batch selection](#batch-selection)). The candidate's
own CI still decides whether anything lands.

What to do: nothing, unless the gate stays red. Then the author fixes the PR, or a gate that failed
for no reason of the PR's is re-run on the PR.

## Batch selection

A new batch starts only when nothing is in flight and the base is not paused (the one exception is
the base-repair lane under a `base-red` pause, below). The tick then picks, from the eligible PRs:

1. a lane batch of one PR, when a PR is in a lane (below): a hotfix first, then a base repair
   (past the hotfix cap, below, a FIFO batch that can start goes before the hotfix);
2. otherwise a FIFO batch: the eligible PRs ordered by approval time (`labeledAt`, ties by PR
   number), with `preferGreenPrChecks` the PRs whose latest `prGreenCheck` (`Gate / Quality`) run
   is green first. It takes at most the batch size: `batch.maxSize`, or the adaptive window
   (below). A PR of the base-repair lane is never in a FIFO batch.

A FIFO batch waits while fewer PRs than the batch size are eligible and the oldest approval is
younger than `batch.maxWaitMinutes`; it never starts with fewer than `batch.minSize` PRs.
With neither a candidate nor a round in flight, ordinary FIFO selection skips `batch.maxWaitMinutes`
for exactly one eligible PR if `batch.minSize` allows the batch to start.
The dashboard's queue table shows why a PR is not eligible; why eligible PRs wait is a decision
line of the tick's log (`waiting: …`).

### The adaptive batch size (`batch.adaptive`)

With `batch.adaptive` (the shipped config: `true`, `batch.startSize` 6, `batch.maxSize` 12,
`batch.windowFloor` 4, `batch.onRed` `step`, `batch.minSize` 1) the batch size is a window,
stored in the state field `batchWindow`. A state without it uses `batch.startSize`. The window
read is always clamped to `batch.windowFloor` .. `batch.maxSize`, so lowering `batch.maxSize` or
raising `batch.windowFloor` takes effect at once. The dashboard's header line shows
`batch window W (max M), <rule> after a red root batch`, where the rule is `halved` or `one less`
(`batch.onRed`); the `batch-started` event of a FIFO batch names `window W`; a tick that moves it
logs `batch window <before> → <after> (<why>)`.

- **It grows by one** when a root batch (not a bisection segment, not a lane batch) that held at
  least as many PRs as the window lands, or would land in shadow mode, up to `batch.maxSize`.
- **It shrinks** (not below `batch.windowFloor`) when a root batch is red on its own PRs:
  classified PR-red against a base verdict (the bare base is green, or red with other failures).
  A batch of one counts too (its PR is the culprit). `batch.onRed` says by how much: `halve` (the
  default when the key is left out) halves the window, rounded down; `step` takes one off.
- **It does not shrink** for a suspected hang (`hang-suspected`: a job that hit its time limit, not a
  failing test), for a PR-red verdict that rests on a base check that timed out (the parked batch
  that base check settles, and any later batch on that base), for a base-red verdict, for an
  infrastructure failure or a timeout of the candidate, and for a batch that is green after its
  failed jobs were re-run (that batch lands, and grows the window when it was full).
- **It never moves** for a lane batch (hotfix or base repair) or a bisection segment, green or red.

**The floor (`batch.windowFloor`).** Halving alone takes a window of 6 to 3 and then to 1 after two
red batches, and one-PR batches land slowly. With the shipped floor of 4 a window that halves goes
6 → 4 and one that steps goes 6 → 5 → 4; either stays at 4 however many red batches follow.
Without the key the floor is `batch.minSize`. The
floor bounds the window, not the batch. Two or more eligible PRs below the window can start a
smaller batch once the oldest approval has waited `batch.maxWaitMinutes`, down to `batch.minSize`
PRs. An idle queue with exactly one eligible PR in ordinary FIFO selection skips the wait if
`batch.minSize` allows the batch to start. With the window held at 4, two freshly approved PRs wait
up to `batch.maxWaitMinutes` (3 minutes as shipped) for more, where a window of 2 starts them at once.

**The drop (`batch.onRed`, shipped `step`).** A red root batch is not lost: its bisection lands
every PR of it but the culprits. `halve` answers one red batch with a window half the size, and the window comes
back one PR per full green root batch: from 12, six of them in a row. `step` takes one PR off, so
the window stays near what the queue's demand filled: 12 → 11 → 10 after two red batches, 12
again after two full green ones. Only the size of the drop differs: what shrinks the window, what
grows it, the floor and the ceiling are the same with both.

Operating with `step`:

- The window stays high. With one more per full green root batch and one less per red one, it
  settles where roughly half of the root batches are red (near ln 2 / p for a culprit rate p).
  Simulations of this queue calibrated with its history (model estimates, kept outside this
  repository) suggested that `step` lands more PRs per day when authors take a culprit PR out of
  the queue before its bisection isolates it, and about as many when nobody does; in a period when
  nobody does, more of the queue's time goes to bisection and the longest waits can grow. A lower
  `batch.maxSize` (8) helps only while the window sits above 8 (read `batch window W` on the
  dashboard first); it applies from the next root batch on.
- Switching `batch.onRed`, either way, is one edit of `config/merge-queue/config.json` on the
  default branch. The state needs no edit: both rules read and write the same `batchWindow`, and
  the next red root batch moves it by the rule then in force.
- The code before the key refuses `batch.onRed` as unknown, so in a rollback the key leaves the
  config with the code and the state stays as it is: see
  [Rolling the code back](#rolling-the-code-back).

Shadow mode moves the window the same way. Without `batch.adaptive` every FIFO batch takes up to
`batch.maxSize` and no `batchWindow` is written.

### The two lanes (`lanes`)

Two labels put one PR ahead of the FIFO: `lanes.hotfixLabel` (`omni-queue-hotfix` in the shipped
config) and `lanes.baseRepairLabel` (`omni-queue-base-repair`). Without the `lanes` key there are no
lanes.

- **Who can apply them.** Anyone who can label the pull request can add or remove a lane label,
  but a lane label counts only when its latest `labeled` event on the PR is by a login in
  `approvers`. A lane label is not an approval: the PR still needs the queue label, its approval
  status on the current head and every other rule of [Eligibility](#eligibility). A PR that carries
  both valid lane labels is in the base-repair lane.
- **What a lane changes.** At the next batch start the oldest eligible PR of a lane (by approval
  time) is composed alone, ahead of the FIFO, a hotfix before a base repair (one exception: the
  hotfix cap, below). A lane batch never
  waits (`batch.maxWaitMinutes`, `batch.minSize` and the window do not apply), never moves the
  window, and never replaces the batch in flight. Its `batch-started` event names `lane hotfix` or
  `lane base-repair`; the dashboard shows the lane of the batch in flight. A red lane batch follows
  the ordinary red path (re-run, base check, culprit), except a base repair that fails like the base
  (below).
- **Hotfix.** The PR gates (`prChecksRequired`) still apply. Under any pause nothing is composed,
  hotfixes included.
  The lane is for one urgent fix: a merge train never takes it and enters the FIFO like any other
  pull request (owner's decision, 2026-11-27). The queue does not enforce this; the approver who
  applies `omni-queue-hotfix` does.
- **Base repair.** Its PR gates (`prChecksRequired`) are not required. Under a `base-red` pause
  it is the only work of the base: the tick follows a repair in flight (and the base check of a
  red repair) and composes a new repair batch. Under any other
  pause reason (`manual`, `infra`, `error`, `tree-divergence`) nothing is processed, lanes
  included. In live mode a repair that lands lifts the `base-red` pause: a `resumed` event with
  the detail `base repaired by #<n>`. A `base-red` pause loaded together with entries in
  `landWithdrawalsOverflow` is replaced by the full-list pause before the lane runs, so no repair
  is blessed under it. In shadow mode the repair would land only, and the pause lifts when the
  real tip moves. A repair whose CI fails for infrastructure after its `infraRetries` retries
  is dropped and the `base-red` pause stays as it was, with one `error` event
  (`<batchId>: base repair #<n> failed for infrastructure after <k> retry(ies) (<detail>): dropped; the base-red pause stays`);
  the PR keeps its labels, so the lane composes it again, as a new candidate, in the same tick or
  a later one, until that head has been dropped `infraRetries` + 1 times on the base tip the pause
  names (`repairInfraDrops` in the state). Then the lane stops composing it until the PR's head
  changes or the base moves; removing and re-adding the base-repair label does not retry it. The PR
  gets one comment (key `repair-infra:<head12>:<base12>`; not in shadow mode), and the dashboard
  shows `Base repair #<n> stopped: its CI failed for infrastructure <d> times on base <sha12> (head <sha12>); the lane tries it again when its head or the base moves.`
- **A repair that does not repair.** A repair candidate that fails like the base (classified
  base-red) is recorded in the state field `repairTried` (PR number → head SHA), and that head is
  never composed again. A base that was not paused yet is paused as `base-red`. In live mode the PR
  keeps its labels and gets one comment (key `repair-not-fixing:<sha12>`), unless its head moved
  after the candidate was composed. The comment names the two ways out, which are also the
  operator's: push a fix to the PR (a new head is tried again), or remove the base-repair label
  (the PR goes back to the FIFO, where its PR gates apply). An entry of `repairTried` goes away
  when the PR's head changes or the PR is no longer queued for base repair (closed, merged,
  retargeted, the queue label or the base-repair label removed). A repair candidate that is red
  for another reason is a culprit like any batch of one.
- **Labels are read when the batch starts.** A lane label removed while its candidate is in CI
  does not drop the candidate (lane labels, like the PR gates, are not re-read before landing);
  removing the queue label still does.
- **Pre-admission.** With `preflight` on or in shadow, a lane PR gets a preflight like any other
  PR and takes a free slot first, a hotfix before a base repair. It is never held: the rule gives
  `preflight-pending` to no lane PR, so the lane composes it as before, and its candidate, the
  same PR alone on the same tip, is then its verdict (a preflight of it that still waits or runs
  is dropped and its run cancelled by the next tick). With `preflight.enabled` `true`, a red
  verdict removes its queue label like any other PR's (`preflight-red`), which needs a base tip
  with a green verdict: under a `base-red` pause nothing starts, and a red on a tip without a
  green verdict removes no label (see [Preflight](#preflight-preflight)).

**The hotfix cap (`lanes.maxConsecutive`).** Every hotfix batch is a full CI run of one PR, so a
run of hotfixes keeps the FIFO standing. With `lanes.maxConsecutive` (shipped: 2), once that many
hotfix batches start in a row, the next hotfix is held if the eligible PRs outside the lanes can
form a FIFO root batch now, subject to the batch window wait (the held hotfix stays out of that
batch). Links follow `inFlightSnapshot`, so with `batch` a link never waits for
`batch.maxWaitMinutes`. The FIFO root batch goes first, and the hotfix goes at the batch start
after it. When no FIFO batch can start (no eligible PR outside the lanes, a FIFO batch that still
waits for `batch.maxWaitMinutes`, a composition that leaves nothing to test) the hotfix is not held
and starts in the same tick: the queue never idles with a hotfix waiting. The cap changes nothing
for the base-repair lane: a repair is never held and never moved ahead of a hotfix, held or not,
and under a `base-red` pause nothing changes.

The count is the state field `laneStreak`. A hotfix batch the tick starts adds one and a
base-repair batch leaves it. A FIFO batch starts it over, and so does a tick that finds the queue
idle (nothing in flight, no pause, no eligible PR: `queue idle: no eligible PR` in its log); the
field is then removed. So "in a row" means with no FIFO batch and no idle queue in between,
however long that takes. A red hotfix batch counts like a green one. An infra retry, a
recomposition (the base moved, the candidate was lost) and a bisection segment are not counted; a
hotfix PR composed again after a pause was lifted is a new batch and is. A hotfix that goes past
the cap keeps adding, so the next one is held as soon as a FIFO batch can start.

The count starts over when the FIFO batch starts, not when it gets a verdict. If that batch is
then lost to infrastructure and the queue pauses and resumes, up to `lanes.maxConsecutive` hotfix
batches can start again before the FIFO batch gets its turn.

**Merge-train nights: the cap at 3 (owner decision, 2026-11-30).** The shipped cap is 2. On a
night the owner lands merge trains through the hotfix lane, the cap goes to 3 for that night only:
a config pull request that sets `"maxConsecutive": 3` in `config/merge-queue/config.json`, which
the owner approves like any change under `config/merge-queue/**`, and a second one the next day
that sets it back to 2. No code changes in either direction, and the state needs no step: the
tick reads the cap at each batch start, and a `laneStreak` of 3 under a cap of 2 holds the next
hotfix as soon as a FIFO batch can start (a hotfix past the cap keeps adding, as above).

Once that FIFO batch has started the tick's log says
`hotfix lane held: <n> lane batches in a row (lanes.maxConsecutive <m>); FIFO batch first`, and
its `batch-started` event names the same `hotfix lane held: …` text. A hotfix that goes past the
cap logs `hotfix lane not held: …, no FIFO batch can start now` or, when a FIFO batch was selected
and its composition started nothing, `hotfix lane not held: …, the FIFO batch could not start`.
Without the key there is no cap and `laneStreak` is not written; a stored one is removed at the
next batch start or idle tick.

The two lane labels are repeated as literals in the tick's job filter of
`.github/workflows/omni-queue.yml` (see [Eligibility](#eligibility), "Label names live in two
places").

## Accepting a candidate

`scripts/merge-queue/checks.mjs` mirrors the `merge_conditions` the Mergify queue uses today, for
check runs only. Mergify's `#check-failure` and `#check-pending` also count commit statuses; the
queue deliberately reads none (see below):

- every name in `requiredChecks` (`Gate / CI`, `Gate / Quality`,
  `Merge integrity (changelog + generated skills)`) concluded `success` on the candidate SHA;
- no other check run in `failure`, `cancelled`, `timed_out`,
  `action_required`, `startup_failure` or `stale`, except the names in `advisoryChecks`
  (see [Advisory checks](#advisory-checks-advisorychecks));
- nothing pending. Only the latest run per check name counts (re-runs report several). A later run
  of the same name in another check suite never replaces an earlier one (two workflows can have
  jobs of the same name, and a failure of one is never hidden by the other); a re-run of failed
  jobs stays in its run's suite and does;
- a required check counts only as a check run of the `github-actions` app;
- a check run whose name starts with `omni-queue/` is not part of the verdict;
- commit statuses are not part of the verdict at all: the tick does not read them for it, whoever
  created them (another App, a user's token, the queue's own App) and whatever their context or
  state. A status in `failure` or `error` does not make a candidate red, a `pending` one does not
  keep it pending, and a required name that exists only as a status counts as missing. The
  queue's own statuses (`omni-queue/approval`, `omni-queue/protected-approval` and the land
  status) are read by their own code paths, never by the verdict;
- only the check runs produced by the push of the candidate ref are read. The tick lists the
  `push` workflow runs of that branch and SHA (`listWorkflowRuns` in
  `scripts/merge-queue/github.mjs`) and keeps the check runs that belong to their check suites.
  Everything else on the SHA is ignored: a run of the same SHA on another branch (the base's own
  push, the previous ref of an infra retry) and the CI of a pull request somebody opened on the
  candidate commit, from a fork or from a branch of this repository. The candidate SHA is public,
  so without this rule that PR's author could cancel, fail or re-run checks on it at will. Check
  runs that come from no Actions workflow run (other apps) are not read either. Until GitHub
  lists a push run for the ref, the verdict stays pending;
- inside those suites, only the check runs of the push runs' **real jobs** count. The tick lists
  the jobs of each push run of the ref (`listWorkflowRunJobs`:
  `GET /repos/{owner}/{repo}/actions/runs/{run_id}/jobs?filter=all`, every attempt, so the jobs a
  re-run adds still count) and keeps the check runs those jobs name (each job's `check_run_url`),
  but only for a listed entry that is a real job of that run (`isRealWorkflowJob` in
  `scripts/merge-queue/contracts.mjs`). Any token with `checks: write` (the `GITHUB_TOKEN` of any
  workflow run in the repository) can create a check run, with any name and conclusion, on the
  candidate SHA. Measured on 2026-11-19: GitHub files it in one of the commit's Actions suites
  and **lists it among the jobs** of the workflow run that owns that suite, with that run's id and
  workflow name, but with `html_url` `https://github.com/<owner>/<repo>/runs/<check run id>`, no
  runner (`runner_id` null), no labels and no steps. A real job's `html_url` is
  `https://github.com/<owner>/<repo>/actions/runs/<run id>/job/<job id>` (at a re-run's later
  attempt too), and its job id is its check run's id. A real job that was skipped has no runner and
  no steps either, so the runner alone does not tell them apart. The tick counts a listed entry as
  a job only when its `html_url` path ends in `/actions/runs/<run id>/job/<job id>` for the run it
  listed and the entry's own id, and the entry's check run is that id; a `success` also needs a
  runner. Anything else, a missing or unreadable `html_url` included, is not a job. Such a check
  run is ignored for the verdict (neither green nor red: a forged failure takes no PR out, a forged
  success never stands in for a required job nor replaces a real failure as if it were its
  re-run), and the first tick that meets it for a batch records one `error` event,
  ``check runs on the candidate that are not jobs of its push runs, ignored for the verdict: `<name>` (app `<slug>`), …``.
  A job listing that fails fails the tick: nothing is blessed. The listing costs one request per
  push run of the ref and tick (two today: `ci.yml` and `quality.yml`), one more per 100 jobs;
- no GitHub Actions run at all `NO_RUN_TIMEOUT_MINUTES` (45) after the push → `timeout` with
  reason `no-ci-run` (the push triggered nothing), handled like an infra failure;
- not decided after `checksTimeoutMinutes` (120) → `timeout`, handled like an infra failure.

A required check concluded `skipped` or `neutral` is red, not green.

### Advisory checks (`advisoryChecks`)

`advisoryChecks` names the jobs whose result the candidate's own gate ignores. `Gate / CI` and
`Gate / Quality` end in `scripts/quality/admission-verdict.mjs`, which reads
`config/quality/admission-policy.json` and never looks at the result of a job marked
`"disposition": "advisory"` there. The queue's verdict reads check runs, not the gate's reasoning,
and GitHub reports a job that failed under `continue-on-error: true` as a check run in `failure`
while its workflow run, and the gate that needs it, pass (measured on the `dast-smoke` job, run
45704966187 of 2026-11-25: the run concluded `success`, its job and the job's check run
`failure`). Without the list, a pull request the gate accepted would turn its batch red on such a
job, and the bisection would take it out of the queue for a check that blocks no merge.

The shipped list is four of the five advisory jobs of the policy's `ci` profile, by the name of
their check run: `Docs Lint (prose — advisory)`, `i18n Validation (all languages)`, `SonarQube`
and `PR Coverage Comment`, and the one of the `quality` profile:
`Impacted unit tests (TIA shadow)` (an `independentAdvisories` entry: the gate does not need it).
On a candidate the first two run; the last three are skipped there by their own `if:` and are
listed so that the list follows the policy.

Two jobs that run under `continue-on-error` are not in the list, and their check run in `failure`
still makes a candidate red:

- `Protocol Clients E2E (live server, advisory)`, the fifth advisory job of the policy: advisory
  for the gate, deciding for the queue. Ordinary pull requests skip that job (it runs on push,
  dispatch, `merge_group` and queue candidates), so the queue's verdict is today the only place
  where its failure stops a merge, and `ci.yml` keeps it advisory only "until #10049 is resolved",
  an issue closed on 2026-08-13. Leaving it out of the verdict would loosen a guard, and that is
  the owner's decision. When it is made, one of two things changes: the policy requires the job
  (`"disposition": "required"`, and its `continue-on-error` goes), or the queue ignores it too
  (its name joins `advisoryChecks`). Either way its entry in `KEPT_DECIDING` of
  `tests/unit/merge-queue/advisory-contract.test.mjs` goes in the same pull request: the test
  fails on an exception that no longer holds;
- `Bun SQLite Compatibility (windows-latest)`, the Windows leg of `test-bun-sqlite`. The policy
  requires that job, and `ci.yml` runs its Windows leg under
  `continue-on-error: ${{ matrix.os == 'windows-latest' }}`. The list is the policy's advisory
  jobs, so this leg is not in it and keeps deciding.

What a name in the list changes, and what it does not:

- its failure (any conclusion of the second item above) never makes a candidate red, so it starts
  no re-run, no base check and no bisection, and it is never classified: the name cannot also be
  in `deterministicChecks` (the config is refused);
- while it runs it still holds the verdict, like every check run: nothing pending is the rule.
  That costs no time, because the gates need these jobs (`needs:`) and conclude after them;
- the failure is recorded: `checks-green` and `checks-red` carry `advisoryFailures` and end their
  detail with `advisory failure ignored: <checks>` (see [Structured fields](#structured-fields)).
  The dashboard cuts each detail at 160 characters, which on a red candidate with many failed
  jobs takes that ending: the row then adds `· advisory failed: <checks>` after the cut detail,
  from the field;
- a required check stays required: a name in `requiredChecks` cannot be listed (the config is
  refused), and a failure of any check that is not listed is red, as before.

To add or remove a name, change the job's `disposition` in `config/quality/admission-policy.json`
and `advisoryChecks` in the same pull request. `tests/unit/merge-queue/advisory-contract.test.mjs`
fails when the two disagree: an advisory job of a workflow that runs on `omni-queue/**` that the
list does not name (but for the exceptions `KEPT_DECIDING` names, each with its reason), or a name
in the list that is no such job (a job the gate requires, a job that was renamed, the name of no
job). It also fails when a second job of those workflows has the name of a listed check: the
verdict matches a check run by its name alone, so that job's failure would be ignored too. A name
is compared as written with the check run's name, so an advisory job must have a plain `name:` (no
expression, no matrix); the test says so otherwise.

## One check profile for candidates and Release-Green

A candidate runs the same gates as the nightly Release-Green of the release branch; what follows is
where the two differ. For the external-state gates, the `check:test-masking` step and the
candidate's AI-attribution range, a candidate is a `push` to `omni-queue/**` and only that event: a
`workflow_dispatch` on such a ref runs the external-state gates blocking, as any other run does, and
skips the two candidate-only steps (`Detect test-masking against the omni-queue candidate base` and
`AI attribution in the omni-queue candidate range (Hard Rule #16)`).
Older conditions of `ci.yml` and `quality.yml` test the ref alone (the candidate base, the
base-relative ratchets, the advisory i18n drift path), so a dispatch on such a ref takes those.

**External-state gates are advisory on a candidate.** Three gates read state from outside the
tested tree, so their verdict can change while the tree does not. They carry `"externalState": true`
in `config/quality/release-green-static-profile.json`, which is where that is decided:

- `audit:deps` (the npm advisory database);
- `check:vuln-ratchet` (osv-scanner and the OSV database);
- `check:codeql-ratchet` (the repository's open code-scanning alerts; an exclusion of the profile:
  Release-Green does not run it).

Their own steps carry
`continue-on-error: ${{ github.event_name == 'push' && startsWith(github.ref, 'refs/heads/omni-queue/') }}`,
which is true on a candidate only. Each of them has one site (since C7, 2026-11-29, the gate loop
of `Fast Quality Gates` runs only the gates no `ci.yml` job runs, none of them external-state).
What the operator sees when one is red: a failed step inside a green job (`Lint` for
`npm run audit:deps`, `Quality Ratchet` for `CodeQL alerts ratchet (blocking)`,
`Quality Gates (Extended)` for `Vulnerability ratchet (osv-scanner, ratchet, blocking)`). `Gate / CI` and `Gate / Quality` stay
green, so the batch lands and the queue does not pause. On a pull request and on `main` the same
gates still block.

What follows: the nightly Release-Green still holds `audit:deps` and `check:vuln-ratchet` as hard
gates, so it reds the release branch after such a batch lands. The fix is the one a pull request
would need: bump the dependency, or re-baseline `metrics.vulnCount` in
`config/quality/quality-baseline.json` with a justification. Whether Release-Green should treat
these gates as drift instead is an open decision of the owner.

**`check:test-masking` runs against the candidate base.** On a pull request it runs in
`PR Test Policy`, which never runs on a push; on a candidate it runs in `Lint`, step
`Detect test-masking against the omni-queue candidate base` (`GITHUB_BASE_SHA` is the candidate
base). A batch whose changed and renamed test files number more than 300
(`TEST_MASKING_MAX_CHANGED_TESTS`, default 300 in `scripts/check/check-test-masking.mjs`) skips the
per-file diff subchecks and says so in its log; the scan of every tracked test file still runs.

**Derived-content gates judge a candidate in gate mode `pr`.** `scripts/check/lib/gateMode.mjs`
resolves a `push` to `omni-queue/**` to `pr`, as for a pull request: a gate that compares derived
content (translations, generated files, managed counts) judges only what the batch changed (the
i18n completeness gates print `SKIP reason=pr-mode`). Release-Green runs them in `release` mode.

**Scanner versions.** `ci.yml` (`Quality Gates (Extended)`) and `quality.yml`
(`Fast Quality Gates`) install the same pinned versions of gitleaks, osv-scanner and oasdiff, so a
gate cannot give two verdicts on one candidate. Bump them in both files together;
`tests/unit/merge-queue/workflows.test.mjs` fails when they differ.

**A preflight ref runs three jobs of `ci.yml` and nothing of `quality.yml`.** On a push to a
preflight ref ([Candidates](#candidates)) the `Change Classification` job sets its `preflight`
output to `true`, from the `PREFLIGHT=` line of `candidate-base.mjs`. Then:

- `Change Classification`, `Lint` and `Candidate Pre-flight (static)` run, with the candidate
  base and on hosted runners, as on a batch candidate;
- every other job a batch candidate runs is skipped: 20 jobs carry the term
  `needs.changes.outputs.preflight != 'true'` in front of their condition, `Gate / CI` and
  `CI Dashboard` among them, and `Coverage` and `SonarQube` wait for a job that term skips. No
  `Gate / CI` check exists on that commit;
- `quality.yml` does not start: its `push` trigger carries the negative pattern
  `!omni-queue/*/pf*`.

The first two points hold when `Change Classification` succeeds. If it fails at or before the
step that resolves the candidate base, it gives no `preflight` output and the term is true:
`Lint` and `Candidate Pre-flight (static)` are skipped, and the three jobs whose condition starts
with a status function still run, as on any other ref: `Quality Ratchet`, `Gate / CI` and
`CI Dashboard`. A red `Gate / CI` can then exist on a preflight commit. Nothing reads the result
of those three jobs on a preflight ref.

On every other ref the output is `false` (a batch ref, a base-check ref) or empty (the step that
resolves the candidate base does not run), the term is true, and it changes no job. The output
tests the ref alone, like the candidate base, so a `workflow_dispatch` on a preflight ref skips
the same jobs. A job added to `ci.yml` takes the term unless it belongs on a preflight ref;
`tests/unit/merge-queue/workflows.test.mjs` fails on a job that is in neither group.

None of this has run on GitHub: the shipped config has the pre-admission off, so no preflight ref
exists yet, and only the App can push under `omni-queue/`. The skipped jobs and the trigger
pattern are checked by tests that evaluate the two workflow files; the first preflight of the
shadow period is where they are first seen (see [Preflight](#preflight-preflight)).

## Red candidates: classification, base check, bisection

`scripts/merge-queue/classify.mjs` turns every failing run into a signature (the check name with the
matrix shard suffix removed, plus the failing test or gate from its annotations) and decides as
follows. Before items 2 and 4 act on a batch, its failed jobs are re-run once and those items apply
only when it is red again, unless one of its failures is deterministic (see [Re-running the failed
jobs before blaming](#re-running-the-failed-jobs-before-blaming-flakyreruns)):

1. **Infra** — every failure carries positive evidence of infrastructure trouble (runner lost,
   `CreateArtifact` 404, "No space left on device", `startup_failure`, a job that hit its time
   limit, a cancellation without any failure annotation). The aggregate gates in `aggregateChecks`
   (`Gate / CI`, `Gate / Quality`) run with `if: always()` and fail whenever a job they need
   failed, so next to the failure of any other check a gate failure that names no test is left
   out; a gate that fails alone still blocks. The same SHA is retried under a new ref up
   to `infraRetries` times (once in the shipped config); the infra failure that comes after the last
   retry (with `infraRetries: 0`, the first one) pauses the base with reason `infra`, except when
   every run of the candidate only hit a job time limit (see 5), and except for a base repair under
   a `base-red` pause: that batch is dropped and the `base-red` pause stays (see [The two
   lanes](#the-two-lanes-lanes)).
2. **Needs a base check** — the batch is red on a base SHA that has no finished verdict (green, red
   or timeout). The tick pushes a `basecheck-<sha12>` candidate with the bare base SHA (same CI
   profile), records `base-check-started` and parks the red batch in `inFlight.pendingRed`. This
   does not depend on the `🔴 Release branch not green: <base>` issue: the system that writes it does
   not cover every check the queue requires. The tip the queue lands itself is recorded as a green
   verdict, so only a tip that arrived from outside the queue (a hotfix, a sync-back, a manual push)
   starts a red batch without one. While a base check for that SHA is pending, no second one starts.
   A base check whose runs fail for infrastructure reasons follows item 1 (up to `infraRetries`
   retries, then an `infra` pause on the failure after the last one). A base check that ends with no
   verdict after its retries (no CI run at all, or no result within `checksTimeoutMinutes`) is
   stored as `timeout` for that SHA, and the parked batch is then treated as PR-red (item 4). That
   verdict is not redone for the same SHA: the ref is named by the SHA and the queue never
   force-pushes.
3. **Base-red** — the base check is red and every non-infra failure of the batch also fails there:
   same check, and each failing test or gate is compared on its own across all shards of that
   check (shards re-balance, so failures grouped differently still match). The batch is not
   guilty: the base is paused with reason `base-red` and the pause lifts by itself when the base
   tip moves (someone landed the fix), or, in live mode, when a PR of the base-repair lane lands
   (`resumed`, detail `base repaired by #<n>`). A `base-red` pause never stands together with
   entries in `landWithdrawalsOverflow`: a tick that finds both (a hand-edited state) replaces it
   with the full-list pause first (see [Paused: landWithdrawals is
   full](#paused-landwithdrawals-is-full)). While it lasts the queue processes
   only that lane (see [Batch selection](#batch-selection), which also says what happens to a
   base-repair candidate that fails like the base). When a
   `🔴 Release branch not green: <base>` issue is open, the queue comments on it.
4. **PR-red** — anything else: the base is green on this SHA, or its check timed out, or some
   failure of the batch does not fail on the base. A batch of one: that PR is the culprit, loses
   the queue label and gets a comment with the failing checks (in shadow mode it keeps its label
   and gets no comment). If the culprit's head moved after
   the candidate was composed, the label (which may approve the new head) stays and no comment is
   posted; only the `culprit-found` event records it. A larger batch is **bisected**: it is split
   in halves (first half = ceil(n/2), order preserved) and the first half is tested on the base as
   it is at that moment. A green half lands (or would land in shadow) and the next segment is
   tested; a red half is split again. Two culprits in one batch are found the same way. The
   segments still waiting are merged into one after a culprit is isolated or a PR is withdrawn
   (see [A PR withdrawn during a bisection](#a-pr-withdrawn-during-a-bisection)).
5. **Suspected hang** (`hang-suspected`) — a job that hits its time limit (conclusion `timed_out`,
   or `cancelled` with GitHub's "exceeded the maximum execution time" annotation) on **every** run
   of a candidate points at a hanging test, not at the machine, and a retry would only cost another
   full timeout. When the retry is used up the tick records `hang-suspected` and classifies the
   batch like any red batch, with a signature that names the job and no test: a base check first
   when the base has no verdict, then, unless the base explains it, the PR-red path of item 4 (a
   batch of one is the culprit; a larger batch is bisected as a hang bisection). Inside a hang
   bisection a segment whose job times out is not retried: one timeout is enough to treat the
   segment as red. The culprit comment then names the job that timed out. If any run of the
   candidate failed for another infrastructure reason (runner lost, startup failure, a plain
   cancel), nothing of this applies and item 1 does: up to `infraRetries` retries, then an `infra`
   pause on the failure after the last one. Hang evidence on the base only matches a hang of the
   candidate in the same job, never an ordinary test failure. A base check whose job times out on
   every run is recorded as a red verdict with that hang, so a batch that hangs on the same job is
   paused as `base-red` instead of blamed.

### A PR withdrawn during a bisection

A bisection spends fewer candidates than one per half in two cases. After a culprit is isolated,
the segments still waiting are merged into one: the red verdicts that split them are explained by
the culprit, so the rest gets one candidate (a second culprit turns it red and the bisection goes
on from there).

The same happens when a PR is **withdrawn** from the red set by one of three signals: its queue
label was removed, it was closed without being merged, or its head moved since it joined the batch
(a new push). That PR may be what made the set red, so everything that has no verdict yet is
composed as **one candidate**, in the order of the root batch. Any other reason the re-read drops a
PR for is no such withdrawal (see [What does not merge the
leftover](#what-does-not-merge-the-leftover)). The queue looks for a withdrawal at two moments, and
never in between:

1. **When the bisection starts.** The root batch has its red verdict (after its re-run, when one
   was due) and the whole batch is re-read once, before the first split. A PR that left is out
   (`pr-dequeued` with `withdrawn: <why>`, under the root batch's id), and the batch is then not
   split: the first candidate of the bisection is the batch without the PRs that left, as one
   segment. The `bisect-split` event says so
   (`batch of <n> red: #<m> withdrawn, testing … first`). When nobody left, or PRs left only for
   another reason, the rest is split in halves as usual (those PRs are out, with their
   `pr-dequeued`, and named in the same detail) and the first half is not read a second time.
2. **Before each segment is composed.** Only the PRs of that segment are re-read. That segment is
   part of a set known to be red: the red segment it was split from or, when the segments before
   it were green (say, the red came from a flaky run), the root batch alone. When one of its PRs
   left and other segments wait behind it, the queue re-reads those too and composes what is left
   of the segment plus every waiting segment as one candidate. When the PRs that left emptied the
   segment and a single segment waits behind it, there is nothing to merge: that segment is
   composed as it is, with no `mergedAfter`.

An applied [root hint](#root-hint-parallelroothint) keeps the named PRs in separate segments
after a withdrawal when `parallel.rootHint` is `true` on that tick. With the hint off or in
shadow, the ordinary merge of the leftover segments applies.

The `batch-started` event of such a candidate ends with `; merged leftover: #<n> withdrawn` and
carries `mergedAfter`, the numbers of the PRs whose withdrawal caused it (see [Structured
fields](#structured-fields)).

- **Green**: all of it lands and the bisection ends with no culprit. `history --bisections` lists
  the PR under `withdrawn`, the others under `landed`, counts the candidate in `merges`, and the
  outcome is `completed`.
- **Red**: it is split in halves like any red segment. Nothing is merged again unless another PR
  is withdrawn.

For the author and the approver: removing the queue label of a known culprit shortens the
bisection from the next boundary on, and if it is removed before the bisection starts, the first
candidate is already the batch without it. **Removing the queue label of an innocent PR, or pushing
to it, during a bisection makes it longer**: the queue cannot tell it from a culprit, merges the
leftover and searches it again from the top. Example: 8 PRs, culprit #3, #1 unlabelled while
`[1..4]` runs: 8 candidates instead of 6, about 80 minutes each. An innocent PR is best left
alone until the bisection ends.

Example: batch `b64` (2026-11-27, five PRs) was red, and so was its first half of three. The
culprit's author removed its queue label three minutes after the batch's verdict, while that half
ran. The queue saw it when it split the red half, and then tested the four clean PRs in three
candidates (one PR, one PR, two PRs), 247 minutes in all. With the merge those four are one
candidate: three candidates for the whole batch (root, half, leftover) instead of five. Had the
label been removed before the batch's verdict, two: the root and the batch without that PR.

What it costs: one re-read of the root batch for each red root batch, not one for each tick or
each split. Before, only the first half was read at that point, so the extra is the second half:
3 PRs of a batch of 6, each read with 4 requests (the PR, its files, its timeline, the statuses of
its head), 12 requests once. From there on a bisection nobody leaves composes the same candidates
and reads the same PRs as before.

#### What does not merge the leftover

- A PR the re-read drops for any other reason only leaves its segment when that segment is
  composed, as before, and nothing is merged: a block label (`hold`, `hold-vps`, `do-not-merge`,
  `wip`), the queue label applied again by someone who is not an approver
  (`label-not-by-approver`), a conflict (`conflicting`), a retarget (`base changed to …`), a
  PR already merged (in shadow mode, one Mergify merged meanwhile), or any other eligibility
  rule. Before the first split such a PR is out and the rest is split in halves.
- Some reasons do not drop the PR at all, as before: a release freeze on the base (the candidate
  is held, see `base-frozen`), the quarantine (`parked`), and the reasons the batch itself causes
  (`in-flight`, `shadow-processed`).

#### What does not change

- **No candidate is cancelled.** A withdrawal is read at a boundary: when the bisection starts,
  and once the candidate in flight has its verdict and the next segment is composed.
- **A read that fails is no withdrawal.** When GitHub does not answer for a PR, the tick fails,
  nothing is composed or merged, and the next tick reads again.
- **A split reads its first half only.** A PR withdrawn from the second half of a red segment is
  noticed when that half is composed, after the first half has its verdict; then the merge applies.
- **A PR withdrawn from a waiting segment while another set is the red one** is not looked at
  until its own segment is composed, and then it just leaves. Usually nothing waits behind that
  segment by then: a culprit was isolated and the rest was merged already. When something does
  (the other parts of the red set all landed), that segment is what is left of the red set and
  the merge applies.
- **A green candidate that holds a withdrawn PR** does not land (`land-rejected`, detail
  `batch changed before landing: …`) and the same segment is composed again without that PR.
  Nothing is merged: the segment was green with the PR in it, so the withdrawal explains no red.
- A PR is declared the culprit only by a red run of its own, never because another PR left.
- **Hang bisection and shadow mode follow the same rule.** In a hang bisection the merged segment
  is still not retried when its job times out. In shadow mode it is composed on the would-land
  commit of the segments before it, like the segment it replaces.
- The state has no field for the merge: the candidate in flight is stored as a bisection with one
  segment. The batch window, what lands on a green candidate, the re-read before landing, the
  lanes and the re-run of failed jobs are untouched, and there is still one candidate at a time.

### Re-running the failed jobs before blaming (`flakyReruns`)

What the operator sees: a red batch whose `checks-red` event is followed by `flaky-rerun`
(`re-running the failed jobs of <batch> once (<jobs>) before <bisecting|a base check|dequeuing #n>`,
five job names at most), and nothing else for a while. Then either `checks-green` with the detail
`green after re-running <jobs> (flaky)` and an ordinary landing, or a second `checks-red` and the
classification above.

What it means: before the queue tests the base (item 2) or blames a PR (item 4), it re-runs the
failed jobs of the candidate's runs once, so that one flaky test does not cost a base check, a
bisection or a dequeued PR. With `flakyReruns: 1` (the default and the shipped value) this applies
to a batch or a segment of an ordinary bisection, at its first run (not an infra retry, not a base
check, not a segment of a hang bisection), when the verdict would be `needs-base-check` or `pr-red`.
An `infra` verdict keeps the infra path and a `base-red` verdict blames nobody: neither is re-run.
`flakyReruns: 0` turns it off.

#### A deterministic failure is not re-run (`deterministicChecks`)

A job that lints, type-checks, or checks a ratchet, the docs or the translations gives the same
verdict on the same commit: re-running it only delays the classification by the rest of the CI run
plus the re-run. When a failure of the candidate belongs to a check listed in `deterministicChecks`
and concluded `failure`, the tick classifies the candidate in that same tick: it does not wait for
the other jobs, asks GitHub for no re-run and stores no `inFlight.rerun`. One such failure is
enough, whatever else failed, because it alone makes the candidate red. The `checks-red` detail then
ends with `; re-run skipped: deterministic failure in <checks>`, and the tick's log says the same.
What follows is the usual classification (base check, base-red, bisection, culprit) on the failures
known at that moment.

The suffix is written only when a re-run was due and was skipped. A candidate that gets no re-run
anyway does not carry it: an infra retry, a base check, a segment of a hang bisection, any
candidate with `flakyReruns: 0`, and a `base-red` or `infra` verdict. And the rule does not
interrupt a re-run already asked for: while `inFlight.rerun` is stored for the candidate's ref and
that re-run has not concluded, the tick keeps waiting, even when the new attempt already shows a
deterministic failure.

- The check name is compared without its matrix shard suffix, as in the classification.
- A listed check that concluded `cancelled`, `timed_out`, `startup_failure`, `action_required` or
  `stale`, or whose failure the classifier reads as infrastructure (a lost runner), is not
  deterministic: the batch keeps the wait and the re-run.
- Nor is a listed check that failed while the job was being prepared. The tick reads the failed
  steps of the job from the job listing it already makes for the verdict. A failed step that is
  GitHub's own (`Set up job`, `Post …`, `Complete job`), a checkout, a tool setup, a dependency
  install (`npm ci`, `npm-ci-retry`), a cache, an artifact upload or download, a step named
  `Install …`, `Prepare …`, `Restore …`, `Download …` or `Upload …`, or a step that runs a
  container image (its name holds `hadolint` or the word `docker`, like `hadolint (Dockerfile)`
  of the `Lint` job) keeps the wait and the re-run: a network failure there says nothing about the
  code, and a real finding of such a step is re-run once, as before. So does a job whose failed
  step the listing does not name.
- Nor is a listed check whose step hit the step's own `timeout-minutes`. Such a job concludes
  `failure` like any other, and its annotation reads
  `The action '<step>' has timed out after N minutes.`: a slow runner, not the code, so the batch
  keeps the wait and the re-run.
- List only jobs that run no test. Inside a listed job, the preparation steps and the steps that
  pull a container image keep the re-run (the item above); every other step counts as
  deterministic, so a listed job must not reach the network in any other step that can fail it on
  a candidate. A required, aggregate or advisory check cannot be listed: the config is refused.
  `tests/unit/merge-queue/tick-deterministic-red.test.mjs` fails when an entry is not a job name
  of `ci.yml` or `quality.yml`, so a renamed job cannot switch the rule off unnoticed, and when a
  step of a listed job runs tests (the node test runner, vitest, playwright or an npm test script,
  also through an `npm run` script).
- The shipped list: `Lint`, `Quality Ratchet`, `Docs Sync (Strict)`, `i18n UI Coverage`,
  `i18n Glossary (zh-CN, ko)`, `Docs Gates (fast-path)`, `Candidate Pre-flight (static)` and
  `Install-scripts policy`.
  (`No new ESLint warnings` left with its job in C7: its ESLint verdict is a step of `Lint`.)
  The check step of `Install-scripts policy` (`ci.yml` → `install-scripts-policy`) reads only
  the tracked lockfiles and `config/quality/npm-install-scripts.json`, without `npm ci`.
  In a root batch or an ordinary bisection segment, the queue skips an otherwise eligible re-run
  when this check concludes `failure`, the job listing reports at least one failed step, and none
  of the reported failed steps is a preparation step. The classifier must also find neither an
  infrastructure failure nor a step-timeout signature. This includes transient failures that pass
  those filters, as with the other listed jobs. For a parallel round prefix, `probeRerunRefused`
  already refuses a re-run when `Install-scripts policy` fails. The function ignores aggregate
  checks and requires every remaining failure to have conclusion `failure` and belong to
  `confirmedRetryChecks` before a re-run can be considered.
  `Candidate Pre-flight (static)` (`ci.yml` → `candidate-preflight`) also runs on pre-admission refs
  (`omni-queue/<base>/pf<N>-<sha12>`). It runs seven static gates of `Lint` after `npm ci`.
  The three cross-file gates are `typecheck:core`, `check:migration-numbering` and
  `check:known-symbols`. The three whole-tree gates are `check:boundary:ratchet`,
  `check:cycles:ratchet` and `check:feature-flags-index`. The last gate,
  `check:generated-artifacts`, checks only artifacts the candidate edits. For each failed gate,
  the job emits an error annotation that names the gate and the first file that exists in the
  checkout among the first 50 path-like matches in the gate's output, if any. For
  `check:generated-artifacts` that annotation names no file: the gate itself annotates each stale
  artifact (at most 10), and specs that already lacked a timing on the pinned base are not counted
  against the candidate. The job finishes the loop before returning `failure`.
  `Prepare the candidate base commit` fetches a valid base SHA missing from the checkout with
  `--depth=1` and a 60 s limit per attempt. If all three attempts fail, the step emits a warning
  and succeeds.
  The boundary and generated-artifact gates are skipped with a notice when the base SHA is
  empty, or with a warning when the SHA is invalid or its commit is unavailable. With the commit
  present, the boundary gate runs with `--base-ref`. If it fails and reports that it fell back to
  the absolute ceiling because the base could not be measured, the job warns and skips its verdict.
  The generated-artifact gate runs with `--mode=pr --pinned-base=<sha>`, which compares the two
  trees directly. If it cannot read the base or exits with an error before printing a failure
  verdict, the job warns and skips its verdict. In release mode, `Lint` checks every artifact.
  Only gates that read the working tree and the pinned base commit belong there.
  `check:agent-skills-sync` finds its diff base by merge-base, which its depth-1 checkout cannot
  resolve (it would always skip), so it runs in `Lint` only.
  `i18n Validation (all languages)` is not in it: the gate ignores that job, so it is an advisory
  check and its failure is never classified. Two jobs are left out because one of their
  steps runs tests, and a flaky test there would dequeue the PR of a batch of one without a
  re-run: `Build` (two standalone worker tests after the production build) and, until it is
  judged, `Fast Quality Gates`. The impacted unit tests left that job for
  `Impacted unit tests (TIA shadow)`, which runs on pull requests only and outside
  `Gate / Quality`, but `Fast Quality Gates` still reaches the network in its scanner steps.

#### A confirmed retry is not re-run (`confirmedRetryChecks`)

On a candidate, a unit shard runs the test files that failed once more in the same job
(`scripts/ci/run-tests-with-retry.mjs`, "Test failed twice" and "Test passed on retry" annotations)
and prints its verdict as one line of the job log: `[test-retry] result: {...}`. Only a candidate of
two PRs or more that is not a lane batch: the second run used the same runner, so a fault of that
runner (a port held by an orphan process, a slow or full disk, a shared `TMPDIR`) can fail the same
tests again, and only the bisection of a larger batch runs them once more on new runners; a batch of
one, or a lane batch, would be dequeued on that evidence alone. When a failure of such a candidate
belongs to a check listed in `confirmedRetryChecks` (compared without the shard suffix), failed in a
step of the job's own like a `deterministicChecks` failure, carries a "Test failed twice" annotation
and no "Test passed on retry" one, the tick reads that job's log (at most 2 logs per red candidate,
60 s each). The result line counts only when it comes after the log line of every "Test failed
twice" annotation of that job (`##[error]<file> › <test>`), its `failedTwice` names each of those
tests, and the job has no "Test retry inconclusive" annotation: a mark printed earlier, by a test or
by a script that could not finish, is never read as the verdict. When that line says `retried:
true`, `verdict: "confirmed"`, exit code 1, at least one test in `failedTwice` and none in
`passedOnRetry`, the failure is treated as deterministic: the same tick classifies the candidate,
without waiting for its other jobs and without a re-run, the `checks-red` detail ends with `; re-run
skipped: deterministic failure in <check>` and `rerun` is `skipped-deterministic`. The log line is
`<batch>: every failed test of <job> failed twice in its job`. Any other verdict (`mixed`,
`passedOnRetry`, `inconclusive`, `skipped`), a log that cannot be read (`<batch>: log of <job>
unreadable, its retry verdict unknown: <why>`) or no result line keeps the path above: wait for the
runs, re-run the failed jobs. The list is empty by default, and then the tick reads no log for this;
the shipped config lists `Unit Tests`, the 16 unit shards (`Unit Tests (i/16)`, compared without the
suffix). The suspects of the same red candidate read that log again.

#### A confirmed retry as proof (`confirmedRetryProof`)

Off by default (shipped `false`). With `"confirmedRetryProof": true` the same verdict counts for two
more things. A candidate of one PR (a root batch of one, the last PR of a bisection; never a lane
batch) has its log read too, and a `confirmed` verdict dequeues the PR at once: `checks-red` with
`rerun: "skipped-deterministic"`, then `culprit-found`, with no re-run of its failed jobs. And under
`parallel.elimination: true` the confirmed red is a proof like a `deterministicChecks` one, on a
candidate and on a round prefix (see [Culprit by elimination](#culprit-by-elimination-parallelelimination)).
Example (2026-12-02): b169 (#21825, #21463) was red on `Unit Tests (7/16)`, confirmed; #21825 alone
landed green (b170), and #21463 still ran alone (b171), red, re-ran its failed jobs (~17.5 min) and
was red again with the same verdict. With the option on, the red qualifies for elimination of #21463 after b170 lands if the order and tip checks hold. Both runs of the verdict shared one
runner, so a fault of that runner (a port
held by an orphan process, a full disk) that fails the same tests twice blames an innocent PR
without the run on a new runner that would have cleared it. Any other verdict, no result line, a
check not listed in `confirmedRetryChecks` or the option off (or left out): the paths above, with no
extra log read. On a round prefix the verdict is read on any red prefix (one counted red because it
timed out included, when a unit shard of it failed with "Test failed twice"); on a candidate only
when a re-run would be due, so never with `flakyReruns: 0`. It ships `false`. The measurement of
2026-11-30 04:00Z to 2026-12-02 16:34Z found 3 confirmed verdicts (b169, b171 twice) and none
contradicted by a later run, but all three are one real failure
(`tests/unit/news-feed-contract.test.ts`, changed by #21463 itself): turning it on needs at least 20
measured cases and the owner's OK.

#### How a re-run goes, tick by tick

1. A candidate turns red at its first failed job while the rest of its CI still runs, and GitHub
   re-runs the failed jobs of a finished workflow run only. So the tick first waits for every push
   run of the candidate's ref to conclude; its log says
   `waiting for <n> run(s) of <ref> to conclude before re-running the failed jobs`, and nothing is
   classified yet.
2. Then it asks GitHub to re-run the failed jobs of each failed push run that is at its first
   attempt (`POST /repos/{owner}/{repo}/actions/runs/{run_id}/rerun-failed-jobs`, with the App's
   token), records `checks-red` and `flaky-rerun`, and stores `inFlight.rerun` (the ref, the time
   of the request, the runs and the jobs). The red batch is counted once in the red-batch counter,
   however the re-run ends.
3. It waits for the re-run of those runs only (not another run of the ref that someone re-ran
   earlier). A re-run that does not show as a second attempt within `RERUN_START_MINUTES` (30) of
   the request is taken as never started, and the old failure is classified. A second attempt
   that is running is waited for, never cut short by those 30 minutes.
4. Every wait ends at `checksTimeoutMinutes` (120) from the candidate's start: past it, a
   candidate whose runs have not concluded is classified without a re-run, and a re-run that has
   not concluded is classified without its result.
5. Green after the re-run: the batch lands as usual. Red again: it is classified (base check,
   bisection, culprit) and never re-run a second time.

A running second attempt of any push run of the ref (a re-run started by a person, or by a tick
that died before its save) is adopted: stored as `inFlight.rerun` and waited for, without a call
and without a `flaky-rerun` event. A refused call (or a list of runs the tick cannot read) adds
`; re-run refused (<status or reason>)` to that tick's `checks-red`; when no re-run was accepted,
the batch is classified in the same tick, as with `flakyReruns: 0`. A batch at the landing stage
that turns red goes back to `testing` and its land status is withdrawn. Shadow mode re-runs too:
it is one of the few things it writes. A dry-run only says it would.

The cost: a real failure that is not deterministic is blamed later, after the rest of the CI run
plus the re-run. Jobs that often turn green on their re-run are flaky tests to fix. A candidate
classified early for a deterministic failure has its own cost: the queue cancels no workflow run,
so the candidate's other jobs run to their end on GitHub, next to the CI of the segment or batch
that follows. That is runner time; it changes no verdict.

**The App needs Actions: Read and write.** The tick job asks for `permission-actions: write` when
it mints its token. Grant it to the App, and accept it on the installation, before a tick runs with
this version of the workflow (see [Installing the GitHub App](#installing-the-github-app), step 4).
Without it GitHub mints no token at all. Asked for a permission the installation does not hold,
`POST /app/installations/{id}/access_tokens` answers 422, "The level of access for permissions
requested are not granted to this installation.", for the job's whole permission set (measured on
2026-11-17 against an installation with `actions: read`). So every tick fails at the step that
mints the token, not only the re-run, and no state is saved; the watchdog reports each base with
work after 90 minutes. A re-run GitHub refuses for any other reason ends the `checks-red` detail
with `; re-run refused (<status>)`, and the batch is classified in the same tick.

**Known limits.** These are accepted trade-offs of the current design, not bugs to work around:

- **Bisection on an unverified base.** When a base check gives no verdict (`timeout`), the batch
  is bisected although nothing showed that the base passes, so a PR can be removed from the queue
  although the base fails the same check.
- **One timeout removes a PR in a hang bisection.** A single PR is declared the culprit after one
  timeout of its own run, with no retry. Combined with the previous limit, that can happen on an
  unverified base.
- **The land status is not per base.** Every release ruleset requires the same context
  (`landing.statusContext`), so a commit blessed for one release branch, by a landing or by a
  bless, also carries it for every other managed base: a pull request from that commit can be
  merged into another release branch the door protects.
- **The queue-refs check reads rule types, not bypass actors.** Before a blessing the tick reads the
  rules GitHub enforces on `omni-queue-state` and on the batch's candidate ref and requires
  `creation`, `update` and `deletion` on both (`QUEUE_REF_RULES` in
  `scripts/merge-queue/refs-guard.mjs`; see
  [Before the land status is written](#before-the-land-status-is-written)). It does not read who
  may bypass those rules: the App's token has no Administration permission, and anyone who can
  edit a ruleset's bypass list can disable the ruleset as well. A rule that comes from another
  ruleset with the same types counts as protection.
- **A landing that always fails on a base that keeps moving is never paused.** Each time the base
  moves, the batch is recomposed: a new candidate with no landing count. With a landing that fails
  without a verdict every time, each new candidate is blessed once, its tick fails and withdraws
  it, and the next tick finds the base moved and recomposes. No pause: the attempts limit counts
  per candidate. But every blessing also counts in `landingsWithoutVerdict`, the base's run of
  landings without a verdict (ended by a landing that answers, a `landed` batch, or an operator's
  pause or resume), and at 3 the queue is stalled (see [Health](#health)): one alert mentions the
  approvers. The `land-blessed` event of these
  blessings is never stored: the tick records it after its mid-tick save, then fails, and the
  failure path of `main()` saves only its own `error` event (and the failed-tick count) onto the
  stored document, which holds what the mid-tick save wrote. What the stored history shows,
  repeated, is `checks-green`, then `error` (the error the landing threw, such as
  `land: commit <sha> is not available from origin`), then `land-rejected`
  (`base moved: …; recomposing`), then `batch-started`.
- **A base without labeled PRs is found only through its open dashboard issue.** A tick run without
  a base visits a base for its labeled PRs or, through its open dashboard issue, for a batch in
  flight, a pause, a stored withdrawal, a `stalled` episode or a `failedTicks` count (`discoverBases`
  in `scripts/merge-queue/tick.mjs`). Do not close a dashboard issue. Every tick that completes
  creates a new one when none is open, and so does a tick that fails while its state stores
  withdrawals or has an alert to post; but if a person closes it after the last tick, a base with
  work and no labeled PR is not visited until a tick is dispatched for it (workflow `omni-queue`,
  inputs `base` and `action` `tick`). Its state then stops moving, and after 90 minutes the watchdog
  reports the base (see [Who is told, and when](#who-is-told-and-when)).
- **"Already landed" is tip equality, and only with `merge-ff`.** A batch whose landing went
  through while its state save was lost is recognized only when its candidate is still the base
  tip. If the base moved again after that (a merge by hand on top), the batch is taken as not
  landed: the App's `failure` is written on a commit that is in the base but no longer its tip, no
  `landed` event is recorded and the counters are short by one; its PRs are merged, so they are not
  batched again. With `squash-api` such a batch is never recognized: a pause or a later tick writes
  `failure` on its PR heads (merged already) and records no `landed` event.
- **The tree recomposition depends on the runner's git.** The composition check recomposes each
  merge commit of the candidate with `git merge-tree` on the tick's runner. A different git version
  on the runner that composed the candidate and on the runner that checks it could, in principle,
  give another tree for the same merge, and the queue pauses a legitimate batch with a message about
  state tampering or corruption. Shadow mode runs the same check, so it is where the rate of such
  false mismatches is measured before `mode: "live"`.
- **A check that keeps failing to run stalls a live queue without a pause.** In live mode a
  failed rules read or a git error while recomposing fails the tick, and the next tick tries
  again: an error that persists fails every tick, with an `error` event each time. Nothing pauses
  the base; after three failed ticks in a row (`failedTicks` in the state) the `queue-stalled`
  alert is raised (see [Health](#health)). To get out: pause
  the base (`npm run queue -- pause <base>`, a paused base does not check its batch), fix the
  cause, then `npm run queue -- resume <base>`. Removing the queue label from a pull request drops
  it from the batch at the next tick, and the rest is recomposed.
- **Only the candidate's verdict tells a forged check run from a job.** A check run that a
  workflow token creates through the Checks API is from the `github-actions` app, like a real job
  (see [Accepting a candidate](#accepting-a-candidate)). The candidate's verdict ignores it, and
  that verdict is the one that decides a landing. Two other readings cannot make the distinction:
  the PR gates (`prChecksRequired`, read on the PR's head by name and app, see
  [The PR's own gates](#the-prs-own-gates-prchecksrequired)), so a forged `success` there can let a
  PR into a batch and a forged `failure` can keep it waiting; and GitHub's own required status
  checks, which match a check by name and, at most, by the app that created it (`integration_id`).
  A PR let in that way still lands only through a candidate whose real jobs are green.
- **Test-level matching needs a key on both sides.** A failure of the batch matches the base's only
  when the same check fails there and either both failures carry a test-level key (the candidate's
  tests must all fail on the base) or neither does (a match on the check name alone, reported as
  such). When only one side has a key the failures cannot be shown to be the same, and the batch is
  treated as PR-red. In this repository node:test and vitest emit no failure annotations, so the
  check-name match is the usual one.

### Suspects of a red candidate (a hint)

When a candidate is classified red because of its PRs (`pr-red`, after the re-run of its failed
jobs when one was due), the tick names, for each failed job, the PR or PRs the job's failure points
at, and writes them into that candidate's `checks-red` event as `suspects` (see [Structured
fields](#structured-fields)). The rules are in `scripts/merge-queue/suspects.mjs`; the tick calls
them from `requestSuspects` and `attachSuspects` in `scripts/merge-queue/tick.mjs`.

It is a hint and nothing else. No label is added or removed, no PR is withdrawn, and the bisection
runs in its usual order. The dashboard shows it (see [Dashboard](#dashboard)); the person who reads
it decides what to do.

The rules are tried in this order, and the first one that names someone answers for that job, with
every PR it names:

1. **R1**: a repository path that the failure text cites is a file of the PR.
2. **R2**: the PR changes the test file that failed.
3. **R3s**: a path literal that the failing test names in its own source (its module level and the
   top-level test blocks that failed) is a file or a module of the PR. A directory does not count.
4. **R4**: a route literal of a failing Playwright spec resolves to a route folder of `src/app`
   that holds a file of the PR.

When no rule names anyone, the event carries `suspects: []`.

The failing test and its messages come from the job log: the check run annotations only say
`Process completed with exit code 1`. For each red candidate the tick reads at most:

- the log of each failed job, aggregate gates (`aggregateChecks`) left out, for at most 4 jobs
  (with more, it reads nothing). Of each log it keeps the last 512 KiB, read as a stream, and
  gives up past 64 MiB. GitHub answers `GET /actions/jobs/{id}/logs` with a redirect to a
  download URL, which the tick reads without the token: 2 requests per log;
- the source of the failing tests of the jobs that R1 and R2 leave silent, at the candidate SHA
  (contents API), for at most 10 files (with more, it records nothing). Only a path relative to
  the repository, already normalized, without `..` and named like a test file is read; any
  other path the log names is skipped. A file over 1 MB costs a second request for its blob;
- the files of `src/app` at that SHA, once, only when a failing Playwright spec is still silent: 2
  requests (the listing of `src`, then the recursive tree of `src/app`).

The PRs' files come from the snapshot the tick takes of every queued PR anyway, so they cost
nothing. Each read is made once, without a retry, and gets only the time left before a deadline
set 60 s after the tick starts on the suspects. When the deadline passes, the read in flight is
aborted, no other read starts, and the tick goes on only once that read has stopped: no read
outlives the tick. The text the rules read is capped (64 KiB of each log's failure excerpt, 64 KiB
of each job's annotations, 4,096 characters per line; a test source over 256 KiB is left out, so
its test gets no R3s or R4) and the rules take time in proportion to the PRs' files: the deadline cannot interrupt that work, so it is kept under
a second on the largest input it can get (pinned by `tests/unit/merge-queue/suspects.test.mjs`).
A red candidate therefore costs 2 to 8 requests for the logs, up to 10 for the sources and 2 for
`src/app`: 20 at most, plus a blob request per source over 1 MB, all within 60 s. A bisection
segment that turns red costs the same again. A green candidate, an infrastructure red, a base red
and a hang read nothing.

A candidate of one PR never gets suspects: a batch of one, or the last segment of a bisection, is
the culprit already. Nothing is read for it and the tick logs nothing about suspects.

No field is written when a log or a source cannot be read, the budget is exceeded or the deadline
passes. Nor is one written when a PR of the candidate is not in the tick's queue snapshot at the
head the candidate merged, because it left the queue or its head moved. The tick then logs one line
(`<batch>: suspects not computed (hint only): <why>`) and goes on as it would without the hint. A
`src/app` tree that cannot be read (GitHub truncated it, or the request failed) only skips R4: what
R1, R2 and R3s found is written, and the tick's line says R4 was skipped. A red batch parked behind
a base check gets no suspects either: the `pr-red` that settles it records no new `checks-red`
event.

The rules were measured offline on the red jobs of the first attempt of each red root batch from
2026-11-25 to 2026-11-29. Of the 8 jobs that a culprit PR made red, 7 named that PR alone. None
named a wrong PR, and the 4 controls (a flaky test, a red base in two jobs, an infrastructure
failure) stayed silent. The one silent culprit job was an integration test that reaches the
changed module through the server, which would need a dependency map. On the 44 green batches of
the same period, the same failing tests named someone in 31 of 484 pairs (6.4%). A PR that touches
what a test reads has not necessarily broken it, which is why the field is only a hint.

## State

The queue state lives on the branch `omni-queue-state` (`STATE_BRANCH`), one JSON file per base:
`state/<sanitized-base>.json`, for example `state/release-v3.8.55.json`. It holds the pause, the
candidate in flight (refs, SHAs, PRs, stage, attempts, bisection), the last 10 base checks, the
shadow bookkeeping, counters and the last 200 history events. Optional fields, each absent until
it is needed:

| Field                                     | What it holds                                                                                                                                                                                                                 | Explained in                                                             |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `paused.auto`                             | probe, attempts and the next scheduled check                                                                                                                                                                                  | [Automatic pauses](#automatic-pauses)                                    |
| `autoPauseEpisodes`                       | first pause time and attempts carried across automatic resumes until a landing or manual resume                                                                                                                               | [Automatic pauses](#automatic-pauses)                                    |
| `inFlight.landAttempts`                   | landings of the candidate that ended without a verdict                                                                                                                                                                        | below, and [Who lands](#who-lands-landingactor)                          |
| `inFlight.rerun`                          | the re-run of the candidate's failed jobs                                                                                                                                                                                     | [Re-running](#re-running-the-failed-jobs-before-blaming-flakyreruns)     |
| `inFlight.lane`                           | the lane of a lane batch (`hotfix` or `base-repair`)                                                                                                                                                                          | [Batch selection](#batch-selection)                                      |
| `inFlight.freezeHold`                     | a green batch held by a release freeze (`since`, `endedAt`)                                                                                                                                                                   | [Health](#health)                                                        |
| `landWithdrawals`                         | refused `failure` land statuses, retried                                                                                                                                                                                      | below                                                                    |
| `landWithdrawalsOverflow`                 | the same, for refusals that found `landWithdrawals` full                                                                                                                                                                      | below                                                                    |
| `batchWindow`                             | the adaptive batch size                                                                                                                                                                                                       | [Batch selection](#batch-selection)                                      |
| `laneStreak`                              | hotfix batches started in a row since the last FIFO batch or idle queue, for `lanes.maxConsecutive` (absent = 0)                                                                                                              | [The two lanes](#the-two-lanes-lanes)                                    |
| `repairTried`                             | base-repair heads that failed like the base (PR number → head SHA)                                                                                                                                                            | [Batch selection](#batch-selection)                                      |
| `repairInfraDrops`                        | infrastructure drops of a base-repair head under a base-red pause (PR number → `head`, `baseSha`, `drops`)                                                                                                                    | [The two lanes](#the-two-lanes-lanes)                                    |
| `failedTicks`, `failedSince`, `stalled`   | the count of failed ticks in a row, and the open stalled episode (with `stalled.quietTicks` while an episode of failed ticks is held)                                                                                         | [Health](#health)                                                        |
| `landingsWithoutVerdict`                  | the base's run of landings that ended without a verdict (`count`, `since`)                                                                                                                                                    | [Health](#health)                                                        |
| `lastFullReadAt`                          | the time of the last tick that read every labeled PR with a candidate in flight and saved its state, for `parallel.stackReadMinutes` (written only with the key; removed by the first tick with nothing in flight)            | [Stacked batches](#stacked-batches-parallelstacked)                      |
| `round`                                   | a parallel bisection round: its known-red `segment`, the bisection and its prefixes in flight (`probes`); never with `inFlight`                                                                                               | [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes) |
| `round.probes[].rerun`                    | the re-run of a red prefix's failed jobs (only failures of `confirmedRetryChecks`, no `confirmed` retry verdict): the prefix stays `testing` until it concludes                                                               | [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes) |
| `abandoned`                               | candidates taken out of the state whose runs the next tick cancels (`batchId`, `candidateRef`, `candidateSha`, `at`, `why`)                                                                                                   | [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes) |
| `inFlight.bisect.knownRed`                | the PR numbers of a set known red on the current tip (a round narrows it instead of composing it again)                                                                                                                       | [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes) |
| `inFlight.bisect.secondRed`               | the PR numbers of the range a round's second signal marked: known red once it comes up whole, spent by a culprit, a merge of the pending segments or a segment holding part of it                                             | [Second culprit signal](#second-culprit-signal-parallelsecondsignal)     |
| `inFlight.bisect.redProof`                | the last deterministic red of the bisection (ordered PRs, base, SHA and checks), its green landings and the tip they leave. Elimination requires the landings followed by the remaining PR to match the red candidate's order | [Culprit by elimination](#culprit-by-elimination-parallelelimination)    |
| `inFlight.pendingRed.rootHintEvidence`    | Deterministic check names and their annotation paths, saved in an enabled mode so a green base check can resume attribution.                                                                                                  | [Root hint](#root-hint-parallelroothint)                                 |
| `inFlight.bisect.rootHint`                | The root attribution holds `named`, `checks` and `applied` in both enabled modes. It follows the bisection into `round.bisect`.                                                                                               | [Root hint](#root-hint-parallelroothint)                                 |
| `inFlight.bisect.rootRedChecks`           | the `confirmedRetryChecks` jobs (full names) the bisection's root batch failed after the re-run of its failed jobs, or with a `confirmed` retry: a round prefix red on one of them is not re-run                              | [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes) |
| `stack`                                   | the links of the chain above the candidate in flight, each composed on the one below (`baseSha`), with the tip their trailers name (`compareSha`), the PRs below them (`chainPrs`) and their verdict (`status`)               | [Stacked batches](#stacked-batches-parallelstacked)                      |
| `inFlight.stackBase`, `inFlight.chainPrs` | a link that became the candidate in flight: the tip its trailers name and the PRs of the links below it, checked again at its landing                                                                                         | [Stacked batches](#stacked-batches-parallelstacked)                      |
| `preflight`                               | the pre-admission of each labeled PR head: PR number → `head`, `since`, `status`, `attempt` and, once a run exists, its id, ref, commit, base tip and times (at most 200; only while `preflight` is on or in shadow)          | [Preflight](#preflight-preflight)                                        |
| `preflightStats`                          | the counters of the pre-admission since `since`: `started`, `green`, `red`, `infra`, `expired`, `abandoned`, `falseRed`, `caught`, `missed`; they stay when it is turned off                                                  | [Preflight](#preflight-preflight)                                        |
| `rootHintStats`                           | Counters from the first deterministic root red in the current mode. They count `reds`, `hinted`, `culpritNamed`, `culpritUnnamed` and `namedLanded`.                                                                          | [Root hint](#root-hint-parallelroothint)                                 |

Three fields belong to the land status (see [Who lands](#who-lands-landingactor)):

- `inFlight.landAttempts`: the number of ticks that blessed the candidate without reaching a
  verdict. It belongs to the candidate, at either stage: a hold, checks back to pending, a re-run,
  an infra retry and a failed tick keep it; a new candidate (a recomposition, a new batch) and an
  operator's pause or resume start it again. At `LANDING_ATTEMPTS_LIMIT` (3) a live tick pauses
  instead of blessing it again for `squash-api`. In `merge-ff` that limit opens more retries.
  Shadow mode never checks it.
- `landWithdrawals`: present only when it is not empty. Each entry is a commit whose `failure` land
  status GitHub refused to write (`sha`, `batchId`, `candidateSha`, `why`, `since`, `attempts`),
  oldest first, one per SHA, at most 20. Later ticks retry them.
- `landWithdrawalsOverflow`: the same entries, for the refusals that found `landWithdrawals` full;
  at most 20, no SHA of the main list, retried alike, present only when it is not empty.

A document without these fields loads as before, and code that predates them loads a document that
has them (`validateState` ignores fields it does not know), but that code does not act on them (see
[Cut-over and rollback](#cut-over-and-rollback)).

**Where to read what.** The state file is the full record: every field, every stored event, each
detail as the tick wrote it (some event details are cut at 500 characters when they are written;
`paused.detail` has no bound). Every other view cuts:

| Where                          | Events                                         | `paused.detail` | Other text                           |
| ------------------------------ | ---------------------------------------------- | --------------- | ------------------------------------ |
| the dashboard issue            | the last 20, each detail cut at 160 characters | 300 characters  | a PR's reason detail: 120 characters |
| `npm run queue -- status`      | none                                           | 200 characters  | PR titles: 200 characters            |
| `npm run queue -- history`     | the last 20 (`--limit` up to 9999), 200 each   | not shown       |                                      |
| the log of an `omni-queue` run | that tick's decisions, not the stored events   | in its decision | every line cut at 2,000 characters   |

Read `state/<sanitized-base>.json` on `omni-queue-state` whenever a decision depends on the whole
text (a pause detail that names commits, an error that names several PRs).

- **Why not `omni-queue/state`**: `ci.yml` and `quality.yml` run their full matrix on every push
  to `omni-queue/**`. Keeping the state branch outside that prefix means a state write never
  starts CI. No workflow triggers on `omni-queue-state`.
- **Compare-and-swap**: writes go through the Contents API with the blob SHA that was read. A
  concurrent writer makes the save fail, and the tick re-reads and redoes its work (never a force
  push, never last-write-wins). Every network side effect happens before the save that records
  it, and repeating a tick is safe.
- **An unchanged state is not written again**: most ticks change nothing (idle queue, candidate
  checks still pending), and a commit per tick would add hundreds of commits a day to the state
  branch. A tick saves only when the document changed (the `attempts` count of a stored withdrawal
  alone is no change). When it did not, the tick writes a
  heartbeat at most once per hour (`STATE_HEARTBEAT_MINUTES` in `scripts/merge-queue/tick.mjs`),
  which only moves `updatedAt`. A tick run without a base (every tick but a dispatch that names
  one) visits a managed base that has open PRs with the queue label (drafts included), and a base
  whose **open** dashboard issue leads to a state with a candidate in flight, a pause, a stored
  land-status withdrawal, a `stalled` episode or a `failedTicks` count (a completed tick clears the
  count, and the episode once nothing is stalled: at once, or after two completed ticks in a row
  for an episode that failed ticks opened; then a base without work drops out). Do not close a
  dashboard issue (see the known limits in
  [Red candidates](#red-candidates-classification-base-check-bisection)). A dispatch with a base
  visits that base whatever it holds. For a visited base, an `updatedAt` older than an hour plus
  one tick interval means no tick is completing (see [Health](#health)).
- **Invalid documents are never reset silently**: the tick fails loudly, and so does the failure
  path that would record its error (nothing is saved; the watchdog reports the file, see
  [Who is told, and when](#who-is-told-and-when)). Do not edit the state branch while the queue
  is enabled; pause first, then fix it with an ordinary commit. Once the queue-refs ruleset is
  applied (see [Ruleset](#ruleset)), only the App can write that branch: the ruleset has to be
  disabled first for a commit by hand.

### History beyond the last 200 events

The state file keeps the last 200 events, a few days of a busy base. Older events are not stored
anywhere else, and they do not need to be: every save of `state/<sanitized-base>.json` is a commit
of the whole document on `omni-queue-state`, and an event leaves the document only after 200 newer
ones. No save adds that many, so every event ever stored is in at least one commit of that file.
The full history is derived from those commits (`scripts/merge-queue/history-archive.mjs`); the
queue writes nothing extra for it.

```bash
# every stored event of those UTC days, one JSON object per line, oldest first
npm run queue -- history --archive --since 2026-11-20 --until 2026-11-26 --base release/v3.8.55
# one JSON line per bisection found in those events, instead of the events
npm run queue -- history --archive --since 2026-11-20 --base release/v3.8.55 --bisections
```

- `--since` and `--until` are UTC days and both are included; without `--until` the range runs to
  the newest save. Without `--base` the command takes the one managed base that has a state or
  labeled PRs, and asks for `--base` when there are several.
- It only reads: it lists the commits of the state file (GitHub's commit listing for one path, by
  date) and reads the file at each one. An event is printed once however many snapshots hold it;
  two events are the same when their JSON is equal with the keys sorted. Events that are really
  identical (same instant, same fields) have no counter to tell them apart: they are printed as
  many times as the single snapshot that shows them most.
- The commits listed start one hour before the first day (the runner's clock, which dates an
  event, can run ahead of GitHub's, which dates the commit) and end two hours after the last day
  (a tick stores its events when it saves, at most 30 minutes after it emitted them).
- Cost: one request per snapshot, one at a time, plus one per 100 commits listed. The live queue
  saved 22 to 65 times a day in its first ten days, so a day of history costs about 25 to 70
  requests (about 380 snapshots took 141 seconds on 2026-11-29).
- **Budget.** The command runs with your token (`gh auth token`). The tokens of one account share
  its 5,000 requests an hour, and with `landing.actor: "owner"` the live queue lands with the
  owner's account: a long read from that account takes from what the landings need. A range with
  more than 600 snapshots to read is refused after the listing, before any is read, and the
  message says how many requests it would take. Ask for fewer days, or allow it with
  `--max-snapshots <n>`. The client retries a rate-limited request only when GitHub asks for a
  wait of at most 120 seconds; a longer one ends the command with an error.
- It fails instead of printing a history with a hole. A listed commit whose file cannot be read,
  or that is not the state of that base (invalid JSON committed by hand and fixed later, for
  example), is skipped with a warning on stderr only when the readable snapshots before and after
  it overlap: the later one holds the last event of the earlier one, so nothing stored between
  them is missing. Without that proof (it is the first or the last snapshot of the range, or its
  neighbours do not overlap) the command ends with an error and no output; an earlier `--since`
  can give it a neighbour. When a full snapshot does not hold the last event of the one before it
  (more than 200 events between two saves, which a tick never does), it prints a warning on
  stderr and goes on.
- `--bisections` rebuilds each bisection from the structured fields of the events (see
  [Structured fields](#structured-fields)), one JSON line each: `root` (the root batch), `prs`,
  `culprits`, `landed`, `withdrawn` (PRs dequeued or left out on the way), `unresolved` (PRs that
  reached no outcome), `steps` (candidates it cost), `recompositions`, `merges` (candidates that
  held the merged leftover after a withdrawal), `startedAt`, `endedAt`, `durationMs`, `ended`, and:
  - `outcome`: `completed` when every PR of the root landed, was blamed or was withdrawn;
    `abandoned` when the queue left it; `null` while it runs. **Only a `completed` bisection with
    no culprit and an empty `withdrawn` is a red batch that none of its PRs reproduced alone**: a
    PR that left may be what made it red. A bisection whose PRs were all withdrawn before its first
    split is `completed` with no candidate (`steps` 0), and `counters.bisections` counts it all
    the same, as it did before the merge.
  - `abandonReason`: `base-red`, `infra`, `parked` or `composition-mismatch` (the event that
    dropped its candidate, with no segment after it), `superseded` (a new root batch started while
    a segment was in flight), or `unresolved` (it ended with PRs that reached no outcome: segments
    never composed, or a PR left out of a segment without an event, as when its head moved).
  - `partial: true`: its start is outside the range, or its events predate the fields; ask for
    an earlier `--since`.

**The state branch is the archive: never rewrite it.** No force push, no squash, no deletion and
re-creation of `omni-queue-state` "to clean it up": the commits before the cut are the only copy
of the events that left the 200-event window. An ordinary commit by hand (a repair of the state,
the edit a rollback asks for) is fine: the older commits stay. There is no file that grows and
nothing to prune by day. If the branch ever has to be cut, export first
(`npm run queue -- history --archive --since <first day> --base <base> > history.jsonl`) and keep
the export: after the cut the command only sees what the new commits hold.

## Dashboard

One issue per base, titled `🚦 omni-queue: <base>` and labelled `omni-queue-dashboard`. Every tick
that completes renders its body, a paused base's ticks included, and rewrites the issue only when
the body changed (the `Last change` footer line aside). From top to bottom:

- the mode (`Mode: shadow` or `Mode: live`) and one line with the landing mode, the batch size
  (`batch ≤ M`, or `batch window W (max M), <rule> after a red root batch` with `batch.adaptive`) and
  the queue label;
- **Health**: the status (`ok`, `idle`, `waiting` or `stalled`), its reasons, the notice of labeled
  PRs waiting on an approver when there is one, and the heartbeat line (see [Health](#health));
- the pause banner, when the base is paused: reason, since, the detail (cut at 300 characters), the
  base tip when paused, the issue, and what to do. An automatic pause adds
  `auto-resumes: <probe>; next check <time>`. For `base-red` it reads "Resumes automatically
  when the base tip moves.": the pause lifts when the tip moves (see
  [Red candidates](#red-candidates-classification-base-check-bisection), item 3); whether the new
  tip is green is decided by the next red batch, if any. A `base-red` pause never stands together
  with entries in `landWithdrawalsOverflow` (a tick replaces it with the full-list pause). While
  `landWithdrawalsOverflow` holds entries, the banner says a resume is refused and how many
  entries remain;
- under a `base-red` pause, one line per base repair its lane stopped composing (see [The two
  lanes](#the-two-lanes-lanes));
- the stored land-status withdrawals, when either list holds entries:
  `Stored land-status withdrawals (retried on every tick): <n> in landWithdrawals, <m> in landWithdrawalsOverflow.`;
- **In flight**: the batch or base check, its lane, stage, start and infra retries, the candidate
  with a link to its checks, the base, the PRs, a parked red batch and a bisection. Under a
  bisection, one line with the suspects of the newest `checks-red` event of that bisection, when
  it names someone: `Suspects: #N (rule R2: changes the test: …) in Unit Tests (3/8)`, without the
  PRs that already landed in that bisection (see
  [Suspects of a red candidate](#suspects-of-a-red-candidate-a-hint)). A hint, printed without any
  mention. With the pre-admission on or in shadow, one more line:
  `Preflight: <n> testing (#<pr> <id>, …) · <m> queued` (see [Preflight](#preflight-preflight));
- **Queue**: every labeled PR, eligible first. The status of a PR that is not eligible says who
  must act and since when, then its reasons: `needs an approver, since <time>: …`,
  `needs the author, since <time>: …`, `needs an approver and the author, since <time>: …` or
  `waits, nobody needs to act, since <time>: …` (see [Eligibility](#eligibility)). Fixed words,
  never a login: the dashboard notifies nobody;
- **Recent events**: the last 20, newest first;
- **Metrics**: PRs landed, CI runs per merged PR, red batches, bisections, and the median and p90
  time from approval to landing (to `would-land` in shadow mode). With the pre-admission on or in
  shadow, and once it counted something, one line from `preflightStats`:
  `Preflight (shadow) since <date>: <n> run · <n> green · <n> red · <n> infra · <n> false red · <n> caught · <n> missed`
  (without `(shadow)` when it is on; "run" is the counter `started`). With the root hint on
  or in shadow, it also shows the attribution counters from `rootHintStats`.

A tick that fails creates the dashboard issue only when none is open and it has a stalled alert to
post or its state stores land-status withdrawals (so the next scheduled tick finds the base); that
body says the queue was not read and its heartbeat line is
`Heartbeat: none: a tick that failed wrote this dashboard`. A dashboard that stopped changing is
an incident (see [Dashboard stopped updating](#dashboard-stopped-updating)).

## Health

Each tick judges whether its base is making progress (`assessHealth` in
`scripts/merge-queue/dashboard.mjs`) and writes the verdict in the dashboard's Health section.

**The heartbeat line.** `Heartbeat: ticks completing as of <YYYY-MM-DD HH>:00Z` names the hour of
the last tick that completed. It changes once per hour, so it is the one line of an idle queue's
dashboard that moves; an hour that stopped moving means no tick of that base has completed since.

**Stalled.** The queue is stalled when any of these holds (each limit exclusive):

| Rule       | Holds when                                                                                                                                                                                                                                       | Constant                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| paused     | the base has been paused for more than 120 minutes, whatever the reason (a manual pause too: it may be forgotten); a pause with reason `error` or `tree-divergence` at once, from the first tick, including when an automatic probe is scheduled | `STALL_PAUSED_MINUTES`, `STALL_AT_ONCE_PAUSE_REASONS` |
| in flight  | a candidate has been in flight for more than `checksTimeoutMinutes` + 60 (180 in the shipped config), counted from its start                                                                                                                     | `STALL_INFLIGHT_GRACE_MINUTES`                        |
| waiting    | eligible PRs, nothing in flight and no pause, for more than `batch.maxWaitMinutes` + 30, counted from the oldest eligible approval or the last event that is not `error` or `queue-stalled`, whichever is later                                  | `STALL_WAITING_GRACE_MINUTES`                         |
| ticks fail | 3 ticks in a row failed (`failedTicks`)                                                                                                                                                                                                          | `STALL_ERROR_STREAK`                                  |
| withdrawal | an entry of `landWithdrawals` or `landWithdrawalsOverflow` was first refused more than 60 minutes ago (since: the oldest such entry's `since`)                                                                                                   | `STALL_WITHDRAWAL_MINUTES`                            |
| landings   | 3 landings in a row ended without a verdict and none landed since (`landingsWithoutVerdict`, counted before each blessing whatever the candidate)                                                                                                | `STALL_LANDINGS_WITHOUT_VERDICT`                      |

A green batch held by a release freeze is waiting, not stalled: `inFlight.freezeHold` records the
hold (`since`, set by the first held tick; `endedAt`, set by the first tick that does not hold it
again: the freeze lifted, its checks run again, a pause, or its landing). An infra retry drops the
record: the retry is a new run with a new start. While the hold is open the in-flight rule does not
apply; after it ends, the in-flight rule counts from `endedAt`.

**Waiting on a preflight.** Labeled PRs whose only reason is `preflight-pending`, with nothing in
flight, no pause and no eligible PR, make the queue `waiting`, not stalled:
`<n> labeled PR(s) waiting for a preflight verdict with nothing in flight: nobody needs to act`.
None of the rules above counts that wait: such a PR is not eligible, and the tick ends the wait of
each entry within `preflight.maxPendingMinutes` (see [Preflight](#preflight-preflight)). An
eligible PR next to them is the waiting rule's business, as before, and that rule can stall.

**`failedTicks`.** A tick that throws is recorded by `main()`, which adds one to `failedTicks` (and
sets `failedSince` on the first) in the save of its `error` event. A tick that completes deletes
both. The count starts again at 1 when the stored state was last saved more than 90 minutes before
(`WATCHDOG_LIMIT_MINUTES`). Ticks that complete and append `error` events (a landing pause, a
refused withdrawal) do not count.

**One alert per episode.** The first stalled verdict opens an episode: the state field `stalled`
(`since`, `reasons`, `openedAt`), one `queue-stalled` event whose detail lists the reasons, and one
comment on the dashboard issue that mentions the approvers. Until that comment is posted
(`notified` in `stalled`), every tick, completed or failed, tries again; a failed tick creates the
dashboard issue when there is none. While the episode lasts, a reason that only changes its words or
numbers raises nothing. A cause of another kind (the rule that fired: a pause of a given reason, a
candidate in flight, eligible PRs waiting, failed ticks, a stored withdrawal, landings without a
verdict; `kinds` in `stalled`) that begins after the episode opened opens a new episode: its own
`queue-stalled` event and comment, keyed by that cause's start (an error pause during an episode of
failed ticks, a withdrawal refused for an hour during a long pause). A completed tick whose verdict is not stalled ends it (the field goes), except an
episode that failed ticks opened (its reasons name `ticks in a row failed`): that one ends only after
two completed ticks in a row found no stall (`STALL_CLEAR_COMPLETED_TICKS` in
`scripts/merge-queue/tick.mjs`; `quietTicks` in `stalled` counts them, and a failed tick or a
stalled verdict in between starts the count again), so failures broken by one completed tick are
one episode with one comment. A failed tick never ends one. A base whose queue stalls again later
gets a new episode and a new comment.

**Notice: labeled PRs waiting on an approver.** This is not one of the rules above: it never
changes the status, opens no episode, raises no `queue-stalled` event and posts no comment or
e-mail, because the queue does not wait for such a PR. After the verdict's lines, whatever the
status, the Health section prints one more line when a labeled PR that is not eligible has waited
on an approver for more than 120 minutes (`APPROVER_WAIT_NOTICE_MINUTES`) since its queue label:

`<n> labeled PR(s) waiting on an approver for more than 120 min: #<pr> (<reason codes>) since <time>; … (not a stall: the queue does not wait for them)`

All such PRs share the line, oldest first, at most 10 named (`and <n> more`). Two reasons count,
`protected-approval-missing` and `label-not-by-approver`, and only while an approver's label is
all the PR lacks and the need is as old as the queue label. A PR is not counted:

- when its author must act too (a draft, a blocking label, a failed gate, a conflict);
- while its base is frozen, while it is in flight, in quarantine, or in the tick that removes its
  queue label;
- while `protected-approved` is applied and its status is being recorded;
- while its head has no approval of the queue label yet (`approval-missing`): that is a status
  still being written or a head pushed after the label, and a pushed head may touch a protected
  path since minutes ago;
- when it needs `protected-approved` only because GitHub cut its file list short (no listed file
  is protected).

What to do for a PR it names: for `protected-approval-missing`, review the protected files and
apply `protected-approved`; for `label-not-by-approver`, apply the queue label yourself; to
decline, remove the queue label. The line goes when the label arrives or the PR leaves the queue.
It is read from the labeled PRs, so the dashboard a failed tick writes has none. Nothing is
stored for it, and the code before it simply prints no such line: a rollback needs nothing.

**`landingsWithoutVerdict`.** The tick counts each landing attempt in the save before its blessing
(`count`, and `since` at the first) and deletes the field when a landing answers (any verdict: landed,
refused, the base moved), when a batch lands (also one the next tick finds landed), and on an
operator's pause or resume. A landing that throws or a tick that dies after the blessing leaves it
counted, whatever the candidate, so a base that keeps moving under a landing that keeps failing is
reported although each new candidate starts its own `landAttempts`.

Who else is told, and when: the watchdog workflow and its issue, see [Who is told, and
when](#who-is-told-and-when). What to do for each reason: see [The queue
stalled](#the-queue-stalled).

## Events

Every event of a base's history (`npm run queue -- history`, the dashboard's last events) has one
of the types of `EVENT_TYPES` in `scripts/merge-queue/contracts.mjs`. A state document whose
history holds a type the code does not know is refused, which matters for a rollback (see
[Cut-over and rollback](#cut-over-and-rollback)). `tests/unit/merge-queue/runbook.test.mjs` fails
when this table and `EVENT_TYPES` differ.

| Event                  | When it happens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | What the operator does                                                                                                                                                                                                                            |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `batch-started`        | A candidate was composed and pushed: a new batch, a recomposition or a bisection segment. The detail names the PRs and the base, and for a root batch with `batch.adaptive` the window it was cut to (`window W`). A lane batch names its lane instead of a window (`lane hotfix` or `lane base-repair`). A FIFO batch started ahead of a held hotfix adds `; hotfix lane held: <n> lane batches in a row (lanes.maxConsecutive <m>)`. A bisection segment that holds the merged leftover adds `; merged leftover: #<n> withdrawn` (field `mergedAfter`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Nothing. Its CI is linked from the dashboard.                                                                                                                                                                                                     |
| `pr-skipped-conflict`  | A PR conflicts with an earlier PR of the same batch. It is left out of this candidate and stays queued for a later batch.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Nothing. If it repeats, the author rebases the PR over the one it conflicts with.                                                                                                                                                                 |
| `pr-parked`            | A live merge-ff batch exhausted its landing retries. The PRs stay queued, marked with `parkedLabel`. (A PR the landing protected check parks is named on `land-rejected` instead.)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Read the refusal reason in the event detail.                                                                                                                                                                                                      |
| `pr-dequeued`          | A PR left the queue: `base-conflict` (it no longer merges into the base: label removed, comment), `already-in-base` (both labels removed, comment), or `withdrawn: <why>` before composition (label, head or approval changed). In shadow mode the first two are `would-dequeue` events instead.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | For `base-conflict` the author updates the branch and an approver labels it again; the other cases need nothing.                                                                                                                                  |
| `checks-green`         | Every required check of the candidate (or of a base check) concluded `success`. The detail says `green after re-running <jobs> (flaky)` after a re-run that passed, and ends with `advisory failure ignored: <checks>` when a check of `advisoryChecks` failed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Nothing. The landing (or `would-land`) follows.                                                                                                                                                                                                   |
| `checks-red`           | A check of the candidate failed. The detail names the failing checks; on a base check it starts with `base-check red`. It ends with `; re-run refused (<status or reason>)` when the re-run of the failed jobs was refused, or with `; re-run skipped: deterministic failure in <checks>` when a `deterministicChecks` job failed. A batch red again after its re-run records a second one. After all of that comes `; advisory failure ignored: <checks>` when a check of `advisoryChecks` failed too.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Nothing yet: classification follows (a re-run of the failed jobs, infra retry, base check, bisection or culprit).                                                                                                                                 |
| `flaky-rerun`          | A red batch or bisection segment that would be bisected, tested against the base or dequeued: its failed jobs are re-run once after its runs end (`flakyReruns`). Detail: `re-running the failed jobs of <batch> once (<jobs>) before <bisecting\|a base check\|dequeuing #n>` (five jobs at most). A green re-run's `checks-green` reads `green after re-running <jobs> (flaky)`. A round prefix red only on `confirmedRetryChecks` without a `confirmed` verdict: `re-running the failed jobs of <batch> (prefix <k> of <m>, parallel round of <root>) once (<jobs>) before the round decides` (see [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Nothing. A real failure is blamed later: after the rest of the CI run and the re-run. Jobs that often turn green on the re-run are flaky tests to fix.                                                                                            |
| `checks-timeout`       | No verdict after `checksTimeoutMinutes`, or no CI run at all after 45 minutes (`no CI run for candidate`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | For `no CI run`, check the Actions policies and the `omni-queue/**` triggers of `ci.yml` / `quality.yml` (see [Infra failure or timeout](#infra-failure-or-timeout)).                                                                             |
| `land-blessed`         | Live mode: the App wrote the land status (`landing.statusContext`, `success`) on the commits about to land, right before the landing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Nothing. A `landed` event should follow; if a pause follows, the status was withdrawn.                                                                                                                                                            |
| `manual-bless`         | An approver's `bless`: the App wrote the land status on one chosen commit. The detail names who and why.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Push or merge that commit yourself (see [Land status and manual bless](#land-status-and-manual-bless)).                                                                                                                                           |
| `landed`               | Live mode: the batch reached the base (the `merge-ff` push or every `squash-api` merge).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Nothing.                                                                                                                                                                                                                                          |
| `would-land`           | Shadow mode: a green batch that live mode would have landed. The detail can add `merged meanwhile by another path`, `live mode would pause: queue refs unprotected (…)`, `live mode would refuse #<n> (protected surface at landing: …)` (`landingProtectedCheck`) and, after the name of a check, `could not run (…): live mode would fail the tick`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Compare with what Mergify merged. Both notes must be gone before `mode: "live"`: apply the queue-refs ruleset, or fix the check that could not run.                                                                                               |
| `would-dequeue`        | Shadow mode: live mode would have removed this PR from the queue (label kept, no comment). The detail gives the reason code(s).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Nothing during shadow.                                                                                                                                                                                                                            |
| `composition-mismatch` | The stored candidate failed the composition check. The first consecutive mismatch triggers a fresh composition and the second pauses the base.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Inspect the mismatch detail and candidate.                                                                                                                                                                                                        |
| `land-rejected`        | The batch was not landed: the base moved (`base moved…; recomposing`: the same PRs are recomposed on the tip), the batch changed before landing (`batch changed before landing: …`: the PRs left are recomposed), a PR's merge commit changes protected paths without `protected-approved` on the tested head (`protected surface at landing: …; the other PRs are recomposed`, with `landingProtectedCheck`: that PR is parked), or a release-freeze holds it (`base-frozen: …; <batch> waits for the freeze to lift`, once per batch: it stays in flight, not recomposed, and lands after the freeze).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Nothing for an occasional one; frequent ones mean something else merges into the base (see [Recomposition when the base moves](#recomposition-when-the-base-moves)).                                                                              |
| `bisect-split`         | A red batch (or a red segment of a bisection) is split; the detail names the segment tested next, and the PRs withdrawn before the first split (`#<n> withdrawn, testing … first`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Nothing.                                                                                                                                                                                                                                          |
| `root-hint`            | One deterministic red root batch had one to three PRs named by check-run annotations. Records `batchId`, `prs`, `named`, `checks`, up to ten `paths` and a `detail`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Nothing (telemetry only).                                                                                                                                                                                                                         |
| `culprit-found`        | Bisection or a batch of one isolated the PR that fails. Live: label removed, comment. Shadow, or a head that moved: label kept.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | The author fixes the PR and an approver labels it again.                                                                                                                                                                                          |
| `base-check-started`   | A red batch on a base with no verdict: the bare base is pushed as a `basecheck-<sha12>` candidate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Nothing.                                                                                                                                                                                                                                          |
| `base-red-paused`      | The base check is red with the same failures as the batch: the base is paused with reason `base-red`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Fix the base (see [Base-red](#base-red)). The pause lifts when the tip moves.                                                                                                                                                                     |
| `hang-suspected`       | A job hit its time limit on every run of the candidate: treated as a hanging test (base check, then bisection) instead of an infra pause.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Nothing yet; look at the culprit comment when one is named.                                                                                                                                                                                       |
| `infra-retry`          | Every failure is infrastructure (or the checks timed out): the same SHA is retried under a new ref (`-r1`, `-r2`, …), while retries of `infraRetries` are left. The detail reads `retry <n>/<infraRetries>: …`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Nothing.                                                                                                                                                                                                                                          |
| `infra-paused`         | An infrastructure failure (or a timeout) with no retry of `infraRetries` left: the base is paused with reason `infra`. With the shipped `infraRetries: 1` that is the second failure; with `0`, the first. When every run only hit a job time limit, the outcome is `hang-suspected` instead (see its row). A base repair under a `base-red` pause is dropped instead, with an `error` event, and the `base-red` pause stays.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Check the Actions status and the candidate's run. The queue tries a new batch after the backoff. A manual resume is available.                                                                                                                    |
| `paused`               | A manual pause (`npm run queue -- pause`, or `action=pause`). The detail is the reason, on one line, cut at 200 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `npm run queue -- resume <base>` when ready.                                                                                                                                                                                                      |
| `resumed`              | A scheduled probe passed (`auto: <probe> (was <reason>)`), a manual resume (`manual resume (was <reason>)`, followed by `; the pause it cleared named commits kept nowhere (both lists full), check their <landing.statusContext> by hand: <sha> (<batchId>), …` when that pause named such commits), a `base-red` pause lifted because the base tip moved (`base moved <sha12> → <sha12> after a base-red pause`), or, in live mode, a `base-red` pause lifted because a PR of the base-repair lane landed (`base repaired by #<n>`). Neither automatic lift happens while `landWithdrawalsOverflow` holds entries: a tick replaces such a `base-red` pause with the full-list pause.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | For a detail that names commits kept nowhere: check their land status by hand (see [Paused: landWithdrawals is full](#paused-landwithdrawals-is-full)). Otherwise nothing.                                                                        |
| `tree-divergence`      | `squash-api` only: the base tree after the merges differs from the candidate tree, or an open divergence issue stops a landing. The base is paused with reason `tree-divergence`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Compare the trees, fix the base, close the issue, resume (see [Tree divergence](#tree-divergence-squash-api-only)).                                                                                                                               |
| `error`                | A tick failed (the detail is its error message); a landing pause with reason `error` (for example, a token refusal, repeated batch discard, unprotected queue refs or no base); a land-status withdrawal GitHub refused (`<batchId>: could not withdraw …`); a stored withdrawal refused for a day (`… has been refused for more than 24 h, since …; the queue keeps retrying it`); a refused withdrawal that found the `landWithdrawals` list (20) full, kept in `landWithdrawalsOverflow` (`landWithdrawals is full …`; it pauses a base that is not paused, or replaces a `base-red` pause, also one a tick loads together with overflow entries); a refused resume (`resume refused: …`, the pause stays); a candidate gone from origin (`… is gone from origin; recomposing …`), whose PRs are recomposed; check runs on the candidate that are no job of its push runs (`check runs on the candidate that are not jobs of its push runs, ignored for the verdict: …`, once per batch); a base repair dropped after an infrastructure failure under a `base-red` pause (`… failed for infrastructure after … dropped; the base-red pause stays`); a batch composed unsigned although `landing.signing` is `ssh` (`<batchId>: <n> merge commit(s) composed unsigned: …`, once per batch); the owner voice falling back to the App's token (`owner voice unavailable, written with the App's token instead: …`, at most once per tick). A tick that hit a rate limit while landing fails with `landing <batchId> hit a rate limit (…)`. The detail says which. | Read the detail: each pause detail, and each other `error` detail an operator must act on, has an entry in [Incidents](#incidents). For the three-attempt limit, see [Landing paused after three attempts](#landing-paused-after-three-attempts). |
| `queue-stalled`        | The queue stopped making progress: paused for more than 120 minutes (with reason `error` or `tree-divergence`, at once), a candidate in flight for more than `checksTimeoutMinutes` + 60, eligible PRs and nothing started for more than `batch.maxWaitMinutes` + 30, three ticks in a row that failed, a stored withdrawal refused for more than 60 minutes, or three landings in a row without a verdict. One per episode, with one comment on the dashboard issue that mentions the approvers (see [Health](#health)). The detail lists the reasons.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | See [The queue stalled](#the-queue-stalled).                                                                                                                                                                                                      |
| `preflight-red`        | Pre-admission (`preflight` on or in shadow): the run of one PR composed alone on the base tip failed a check of `preflight.checks` deterministically, on a base with a green verdict. `batchId` is the preflight id (`pf<N>`, or `pf<N>-r1` for the repeat), `sha` the preflight commit, `head` the PR head it tested, `failedChecks` the checks, and the detail `<checks>; base <sha12>`, followed by `; shadow: label kept, no comment` when the label stays (`preflight.enabled` `shadow`, or the queue's shadow mode). With `preflight.enabled` `true` in live mode the same tick removes the queue label and comments once (key `preflight-red:<head12>:<base12>`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | The author fixes the PR and an approver labels it again. For a red that looks wrong, label the same head again: a new run starts (see [Preflight](#preflight-preflight)).                                                                         |
| `preflight-infra`      | Pre-admission: a PR is admitted without a verdict. The detail is the reason: the outcome of a run that ended without a verdict for the second time (`Lint: cancelled`, say), `base <sha12> has no green verdict` (a red that was not trusted), `no verdict within <N> min` (`preflight.maxPendingMinutes`), or `could not start: <cause>`. `batchId` is the preflight id when a run existed. A composition that leaves the PR out (`not composable on …`) writes no event.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Nothing: the PR enters a batch as without the pre-admission. When there are many, read the causes in `npm run queue -- preflight --base <base>` (see [Preflight](#preflight-preflight)).                                                          |

### Structured fields

Some events carry, next to the text of `detail`, the same facts as fields a program can read
(`HistoryEvent` in `scripts/merge-queue/contracts.mjs`). All are optional: an event written before
they existed has none, and a reader must not require them. `validateState` checks the shape of a
field (a non-empty string, a boolean, a whole number of at least 1, a list), on every event type,
and never its value: the values below are what this version writes, and a value it does not know
loads. The tick leaves out a field whose value would not pass (it says so in its log) rather than
write an event that fails the save.

- `checks-red`:
  - `failedChecks`: the failed checks as `{name, conclusion}`, named without shard suffix
    (`Unit Tests (3/8)` is `Unit Tests`), each name and conclusion once;
  - `rerun`: what the queue did about re-running the failed jobs when it classified that red:
    - `requested`: every failed run was asked to re-run (a `flaky-rerun` event follows);
    - `partly-refused`: some were asked and GitHub refused others (a `flaky-rerun` follows too);
    - `refused`: none was re-run: GitHub refused every call, or the candidate's workflow runs
      could not be listed;
    - `skipped-deterministic`: a failure of `deterministicChecks` made the re-run pointless;
    - `gave-up`: a re-run was asked for, or found in flight, and the queue stopped waiting for it
      (it never started within 30 minutes, or had not concluded by `checksTimeoutMinutes`). The
      failure classified is the one from before the re-run;
    - `none`: nothing was asked now. No re-run was due (a base check, `flakyReruns` 0, an infra
      retry, a hang bisection, an `infra` or `base-red` verdict, a candidate whose runs were
      re-run already), or it was due and the candidate's other runs had not concluded by
      `checksTimeoutMinutes`.
- `preflight-red`:
  - `failedChecks`: the checks of `preflight.checks` that failed, as `{name, conclusion}`;
  - `head`: the PR head the run tested (40 hex), so the event names it after the entry is gone;
  - `outcome`: `landed` or `culprit-found` when the same tick had already landed that head, or
    blamed it, before it read the red (the tick lands and classifies first, and reads the
    preflights after): the event of that type that names the PR is then the one BEFORE this one,
    and the red was counted as a false red, or as caught, at once. Absent when nothing was decided
    in that tick: a later landing or blame is a later event.
- `checks-red` of a candidate classified red because of its PRs: `suspects`, one
  `{job, rule, prs, evidence}` per failed job that points at someone (see [Suspects of a red
  candidate](#suspects-of-a-red-candidate-a-hint)). `rule` is `R1`, `R2`, `R3s` or `R4`, `prs`
  the PRs that rule names, and `evidence` a short reason of at most 160 characters. `[]` means
  computed and nobody named; no field means not computed (another verdict, a failed read, the
  budget). A hint: nothing in the queue acts on it.
- `checks-green` and `checks-red`, when the verdict read the result of a re-run of the candidate's
  jobs: `afterRerun: true`, and `rerunChecks` (the checks that were re-run, without shard suffix)
  when the queue knows which. A `checks-green` with `afterRerun` is a false red: the jobs that
  failed first passed on their re-run. The field follows the re-run, not who asked for it: a
  re-run adopted in flight, one that had already concluded when the tick first saw the candidate
  (a tick that died after asking for it), and one a person started all count, although they leave
  no `flaky-rerun` event. A red classified after the queue gave up on a re-run never carries it.
- `checks-green` and `checks-red`, when a check of `advisoryChecks` failed: `advisoryFailures`,
  those checks as `{name, conclusion}`, named and listed like `failedChecks`. The verdict ignored
  them (see [Advisory checks](#advisory-checks-advisorychecks)), and on a `checks-red` they are
  not in `failedChecks`. Absent when none failed.
- `land-rejected`: `held: true` when the candidate stays in flight (a green batch held by a release
  freeze), `held: false` when it was dropped to be composed again (the base moved, the batch
  changed before landing). An event written before the field says neither.
- `batch-started`:
  - `kind`: `root` (a batch cut from the queue, a lane batch included) or `segment` (a bisection
    segment); an infra retry and a base check have their own events and no `batch-started`;
  - `root`: for a segment, the batch id of its root batch. The other events of a segment
    (`checks-red`, `checks-green`, `culprit-found`, `landed`, `would-land`) carry the segment's
    own `batchId` (`<id>-r<n>` after an infra retry), which ties them to the root through this
    field;
  - `window`: for a root batch with `batch.adaptive`, the window in force when it was composed;
  - `lane`: for a lane batch, `hotfix` or `base-repair`;
  - `recomposed: true`: the same PRs composed again (the base moved, the batch changed before
    landing, the candidate was lost, or the candidate was discarded for a composition mismatch:
    that one keeps `kind: segment` and its `root` when the discarded candidate was a segment,
    although its bisection is not continued). A lost segment composed again after a withdrawal
    carries `mergedAfter` as well, and then its PRs differ: it holds the merged leftover;
  - `mergedAfter`: for a segment that holds everything its bisection had left without a verdict
    as one candidate, the numbers of the PRs whose withdrawal (queue label removed, closed
    unmerged, head moved) caused it (see [A PR withdrawn during a
    bisection](#a-pr-withdrawn-during-a-bisection)). No other candidate carries it.

No event ends a bisection. `npm run queue -- history --archive … --bisections` derives it (see
[History beyond the last 200 events](#history-beyond-the-last-200-events)).

## Parallel bisection rounds (`parallel.prefixes`)

With `parallel.prefixes` above 1, a red set of more than 2 PRs (a red root batch nobody left, or
a red bisection segment) is not split in halves: one round composes its first c1 < c2 < … PRs
(cumulative prefixes, never independent halves; for 8 PRs and 3 prefixes: 2, 4 and 6), each on
the same tip, and their runs go at the same time. The round is stored as `round`; nothing is in
`inFlight` meanwhile, and the dashboard shows the round as the batch in flight.

- The first red prefix decides at once (all smaller ones green); with all green, the largest
  prefix decides. The largest green prefix below the first red one lands: the prefix commit
  itself, through the usual landing (re-read of its PRs, composition check, blessing), so the
  tree that lands is the tree its run tested.
- The culprit is between that prefix and the first red one. That range is known red on the tip
  the landing leaves (`inFlight.bisect.knownRed`): with more than 2 PRs a new round narrows it,
  with 2 it is split without a run, with 1 it is composed alone. A PR is dequeued as culprit
  only after its own red run (with the usual re-run of its failed jobs), never from a prefix
  verdict. After it, the rest is composed as one segment, as in the serial bisection.
- A prefix that timed out or failed on infrastructure counts as red: it only narrows the range
  (more runs), it never lands an untested tree or blames a PR.
- The prefixes the decision no longer needs are abandoned: `abandoned` keeps them, and the next
  tick, after the save that took them out of the round, cancels their runs still in progress and
  deletes their refs. A dry-run cancels nothing.
- A hang bisection, a set a PR left, and `parallel.prefixes: 1` stay on the serial halves. A
  paused queue leaves a round as it is.

### A prefix red only on a flaky unit test is re-run once

A unit shard runs its failed test files once more in its own job
(`scripts/ci/run-tests-with-retry.mjs`), but keeps the exit code of the first run: a test that
passed on that retry still leaves the job, and the prefix, red. With `flakyReruns: 1` a red prefix
gets its failed jobs re-run once before the round decides on it, as a red root batch does, when:

- every failure but the aggregate gates (`aggregateChecks`, which fail with any job) concluded
  `failure` on a check of `confirmedRetryChecks` (compared without the shard suffix);
- none of them is a job the bisection's root batch failed too, after the re-run of its own failed
  jobs or with a `confirmed` retry verdict that skipped that re-run (`bisect.rootRedChecks`, the
  same job name, shard suffix included): that red is the
  bisection's strongest evidence against a PR of the set, and a re-run would only give an
  intermittent culprit one more chance to land on a lucky green;
- none of them is a `deterministicChecks` failure; and
- no such job printed the retry verdict `confirmed` (every failed test failed twice). Any other
  verdict (`passedOnRetry`, `mixed`, `inconclusive`, `skipped`), no result line or a log that
  cannot be read gets the re-run.

The tick waits for the prefix's runs to end (GitHub re-runs the failed jobs of a completed run
only; a `confirmed` or `deterministicChecks` red is read first and decides at once, without that
wait, as for a root batch), asks for the re-run, stores it as `round.probes[].rerun` and records `flaky-rerun`
(`re-running the failed jobs of <batch> (prefix <k> of <m>, parallel round of <root>) once (<jobs>)
before the round decides`). The prefix stays `testing` meanwhile: the round decides nothing on it
and abandons no larger prefix because of it. Green after the re-run: the prefix is green
(`checks-green` with `green after re-running <jobs> (flaky)` and `afterRerun`). Red again, whatever
the verdict: the prefix is red (`checks-red` with `afterRerun`) and the round decides as before. A
prefix is re-run at most once. A `confirmed` red, a red on any other check (Lint, a ratchet, an
integration or E2E job), a timeout, runs that cannot be listed, a re-run GitHub refuses and
`flakyReruns: 0` decide at once, as before. The waits are bounded as for a root batch: the re-run
is given up after `checksTimeoutMinutes` from the prefix's start, or when it has not started after
the re-run start limit, and the red from before it decides.

Example (2026-12-02 ~23:50Z): b183's round (b184, b185, b186). b185 (#21974, #21977, #21751) was
red only on `Unit Tests (10/16)`, verdict `passedOnRetry`
(`tests/unit/nonstream-blocked-reply-usage.test.ts`); the round decided on it and abandoned b186,
while b183's culprit was #21713 (`Unit Tests (1/16)`, `confirmed`) further on. With this rule b185
is re-run, turns green and the round decides on the real red. Measured on the fake GitHub
(`tests/unit/merge-queue/tick-round-flaky-rerun.test.mjs`): 8 PRs, culprit #5, prefixes 2, 4 and 6, prefix 4 red only by `passedOnRetry`. Deciding on prefix 4 narrows the range to #3, #4 (no culprit there): 12 candidates pushed before #5 is found. With the re-run, prefix 4 lands green and the range is #5, #6: 6 candidates pushed, no innocent PR run alone, for one more re-run of the failed jobs of one prefix.

Rollback: `"flakyReruns": 0` on the default branch turns it off together with the root batch's
re-run (no code rollback). A code rollback needs nothing else: an older engine ignores
`round.probes[].rerun` (its state check accepts the extra key), reads the prefix as it is (red while
the re-run has not reported, so it decides as before) and abandons the round's other prefixes as
usual; a re-run still running on an abandoned prefix is cancelled with its runs. Coming back, a
round stored by the older engine has no `rerun` and goes on as above. The root batch's
`bisect.rootRedChecks` (set only with `parallel.prefixes` above 1 and `flakyReruns: 1`, when its
red was read after its re-run or decided by a `confirmed` retry) is carried along unread by an older engine; a bisection started by
it has none, so its prefixes get the re-run without that guard.

Rollback to an engine without rounds: it ignores `round`, `abandoned` and `knownRed`, sees
nothing in flight, starts a new root batch from the labelled PRs (the serial bisection then
finds the culprit), and its cleanup deletes the probe refs no state names. Only the round's
runs are lost.

Rolling back the engine alone (the code under `scripts/merge-queue/`, not `config.json`): the
previous `config.mjs` refuses the unknown `parallel` key, so the same revert removes the
`parallel` block from `config/merge-queue/config.json` (without it the new engine reads 1 for
both counts). Coming back, the new engine drops on load a `round`, a `stack` or `abandoned` the
previous engine carried along while it changed `inFlight` (a note names each one), instead of
refusing the document.

## Second culprit signal (`parallel.secondSignal`)

A round is decided by its first red prefix. With `parallel.secondSignal: true` (and
`parallel.prefixes` above 1) the queue also reads its larger red prefixes: when one of them
failed a check that the first red prefix ran and passed, something between the two prefixes
breaks that check, a second culprit the first one does not explain. Example (b127, 2026-11-30):
10 PRs, prefixes 3, 5 and 8; prefix 5 red on `Lint`, prefix 8 red on `Lint` and the module
boundary gate, which prefix 5 passed. The first culprit is within #4 and #5, a second within #6
to #8.

- The range between the two prefixes becomes its own segment, marked as `inFlight.bisect.secondRed`
  (the `bisect-split` event names it, with the checks that failed only in the larger prefix).
- When the first culprit is dequeued, what is left up to the end of that range is known red on the
  tip (it holds the whole range; everything before it but the culprit has landed), so a round
  narrows it at once instead of one run of the whole leftover finding it red again. The rest is
  one more segment. Without a culprit, the range is known red when it comes up whole.
- Only the check names are compared (aggregate gates such as `Gate / CI` left out; only a plain
  `failure` counts as failed). A larger prefix still running when the round is decided is read
  once more; so is the first red prefix when it had not concluded the check yet. Anything
  doubtful gives no signal and the round settles as without the option: a larger red prefix that
  timed out or failed without a plain failure, a check the first red prefix neither failed nor
  passed, a second culprit breaking the same check as the first.
- A mark only orders the next candidates. Nothing lands that its own run did not test, a PR is
  dequeued as culprit only after its own red run, and a wrong mark (the range green on the new
  tip) costs runs, never a blame. A culprit inside the range, a PR of the range gone from the
  leftover, a withdrawal that merges the pending segments, or a segment holding part of the range
  spends the mark: the serial rules apply as before.

Measured on the fake GitHub (`tests/unit/merge-queue/tick-round-second-signal.test.mjs`): the
b127 scenario (culprit #4 on `Lint`, #6 and #8 on the boundary gate) lands every innocent PR
in 10 CI cycles and 15 runs instead of 12 and 17.

Rollback: `"secondSignal": false` on the default branch (no code rollback; a mark already stored
is spent by the rules above or ignored). An engine without the option refuses the unknown key, so
rolling the code back removes the key from `config/merge-queue/config.json` in the same revert;
it ignores a stored `secondRed` and its round probes' `failedChecks` and `passedChecks`.

## Culprit by elimination (`parallel.elimination`)

Shipped `false` since 2026-12-06. A deterministic check that compares against the candidate's
base can give a different verdict on the same tree, so the proof can dequeue a PR whose own run
would be green. From enablement on 2026-11-30 through the switch off, the stored queue history
holds 4 culprits, each found by its own red run and none by elimination, so it saved no runs.
Turning it on again requires a list of checks that judge the tree alone.

Without elimination, a range narrowed down to one PR needs its own red run before the queue
blames it. In b127 (2026-11-30), the round (2, 3, 5) over six PRs narrowed the red to #20885 and #21696. After #20885 ran green and landed (b136), the queue ran #21696 alone in b137 (~12 min
of CI).

With `parallel.elimination: true`, the queue can skip that run. **The proof is sound only where
every check that can prove a red judges the candidate's tree alone.** The shipped
`deterministicChecks` include gates that use the candidate's base. In `ci.yml`, **Lint** runs
`check:boundary:ratchet` with `--base-ref`, `check:ai-attribution` over the candidate's commit
range, and `check:test-masking` against the candidate base. In PR mode, **Lint** also runs
`check:agent-skills-sync` and `check:generated-artifacts`, which use the diff against the
resolved base to choose which generated skill text and generated artifacts to check.
**Candidate Pre-flight (static)** runs `check:boundary:ratchet` with `--base-ref` when it has
the candidate base commit. In PR mode, **i18n UI Coverage** also checks changed UI and CLI
catalogs against the merge base when it resolves.

On a base with 770 `open-sse → src` dependencies and a ceiling of 774, A adds one and passes,
then B lowers the ceiling to 770 and `[A, B]` fails with 771 > `max(770, 770)`.
After A lands, B alone has the same tree with 771 dependencies and passes against `max(770, 771)`.

The engine checks the red verdict, landing mode, tip and landing order.

- **The red is deterministic.** A check of `deterministicChecks` that failed in a step of its own
  can prove a red on a batch candidate or on a round prefix. A rerun with the same inputs
  yields the same verdict. A test that failed twice in its job
  (`confirmedRetryChecks`, M11) can do so only with `"confirmedRetryProof": true` (off by default),
  because the two runs shared one runner and can fail due to the same runner fault.
  Timeouts, infrastructure failures and failures only on other checks leave the PR on the
  ordinary path. See [A confirmed retry as proof](#a-confirmed-retry-as-proof-confirmedretryproof).
- **Landing mode is `merge-ff`.** Config validation refuses elimination with any other landing
  mode. Fast-forward landings keep the landed heads in the base ancestry. A `squash-api` landing
  can change the merge base for the PR left alone, so composing in the same order can yield a
  different tree.
- **The tip matches the proof.** The proof (`inFlight.bisect.redProof`) starts at the tip the
  red set was composed on. Each green landing of PRs from that set extends the proof if it was
  composed on the expected tip. A landing outside the set breaks the chain, and a newer red or
  a culprit replaces or clears the proof. A tip that moved outside the queue fails the tip check
  once the move is observed.
- **Every other PR of the set landed green on that chain, in the original composition order.**
  The landed PRs, in landing order, followed by the PR left alone must match the red candidate's
  PR list exactly. A red round prefix of one PR has already run on its own.

The PR is then dequeued without a candidate: its `culprit-found` event and its comment name the
red candidate, its deterministic checks and the green landings ("by elimination: b7 (#20885, #21696) red on …, deterministic (Module Boundaries); every other PR landed green on that chain:
b10 (#20885); #21696 on … rebuilds that set, no run of its own"). Before removing the label in
live mode, the queue makes one request that returns the base tip and the pull request's head,
state and base ref together (`repository { ref { target { oid } } pullRequest { headRefOid state
baseRefName } }` on `POST /graphql`). Shadow mode and a dry-run do not make that request. If the
pull request's base ref changed, the queue keeps its label, drops the proof and advances the
bisection past that PR in the same tick, as it does for a head move. The log names both bases.
The PR stays out of selection, composition and publication on the old base for the rest of that tick.
If the request fails or the tip is missing, the queue drops the proof, keeps the label and
continues on the ordinary bisection path, and the log says the base tip could not be read.
If the tip moved, the log names both SHAs, the proof is dropped and the same path runs.
If the head moved, the queue keeps the label for the new head. A pull request that is not open is
dequeued as it is for any other culprit. If the tip read that checks the chain, before that
request, already sees another base, the proof is dropped there too, so the candidate composed
next does not carry it.

An HTTP 200 or 403 can carry a GraphQL rate-limit error. A rate-limited read takes the
ordinary path without the proof and activates the client's shared rate-limit pause. New GraphQL
and REST requests on that client wait until the later usable deadline from `Retry-After` or a
future primary reset plus one second when `x-ratelimit-remaining` is `0`.
The pause is one minute when the response gives no usable delay.
A request whose wait exceeds the client's retry budget fails before it is sent.
[GitHub GraphQL rate limits](https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api#exceeding-the-rate-limit)

What that one request leaves uncovered is the instant between the answer and the label removal.
GitHub does not document a GraphQL query as a transaction over the ref and the pull request.
With `voice: "owner"`, a label removal GitHub refuses for the owner is retried as the App
without another read.

The ordinary path also applies if the proof is absent, the tip chain broke, another PR is still
unlanded, or the composition order differs. For an order mismatch, a changed tip or an unreadable
tip on that read, the log records why the queue skipped elimination and says it will continue
on the ordinary bisection path. That path attempts to compose the remaining PR under the usual
checks. A head that moves before the fetch can leave the attempt without a candidate.

## Suspect-first order (`parallel.suspectFirst`)

With `parallel.suspectFirst: true` (and `parallel.prefixes` above 1), a known-red range of 2 or 3
PRs whose suspects (M14, the `suspects` of the newest `checks-red` event of the bisection that
held the whole range) name exactly one PR of the range tests the other PRs first, as one
candidate. If that candidate is green it lands. The shipped configuration gives the
suspect its own run. With `parallel.elimination: true`, the queue may skip that run if the
suspect was already last in the proof's order and the other conditions for elimination hold. Moving a suspect to the end can change the tree even when both
orders merge cleanly. A suspect moved out of the proof's order takes the ordinary bisection path,
which attempts to compose it alone on the new tip.
With two PRs and the suspect second, the ordinary split already tests it last. With zero or more
than one named suspect, or with `dependsOn` enabled, the queue keeps the batch order. A red
candidate of the other PRs is bisected as any red segment.

Measured on the fake GitHub (`tests/unit/merge-queue/tick-round-elimination.test.mjs`): the b127
batch in its live order (#21610 on `Lint`, #21696 and #21700 on the boundary gate, #20885
innocent before #21696) lands every innocent PR in 12 CI cycles and 17 runs with both options
off, and in 10 cycles and 15 runs with `elimination` alone or both options enabled. With
`suspectFirst`, #20885 runs before #21610, which is then tested alone. In the replay, #21696
runs alone if the boundary gate is left out of `deterministicChecks` or the base move while #20885 was in flight breaks the proof.

Rollback: `"elimination": false` and `"suspectFirst": false` on the default branch (no code
rollback). A green landing can still update a stored `redProof`. With elimination off, the last
PR gets its own run. An engine
without the options refuses the unknown keys, so rolling the code back removes them from
`config/merge-queue/config.json` in the same revert; it ignores a stored `redProof` and its round
probes' `deterministic`.

## Root hint (`parallel.rootHint`)

The shipped value is `"shadow"`. Omitting the key leaves the hint off. Both enabled values
require `parallel.prefixes` above 1. With `"shadow"`, the queue records the hint and its
outcome counters and uses the ordinary bisection order. With `true`, it tests the unnamed
PRs together first, then the named PRs individually in batch order.

At the first split of a red batch of two or more PRs, the queue matches the paths from already
read annotations to the PR file lists from the batch re-read. Only annotations of check runs
classified as deterministic failures can name a PR. The hint needs one to three named PRs.
A withdrawal at the re-read, a hang, or `dependsOn` keeps the ordinary order. If the queue can
decide immediately, it compares every annotation's full path. If the root red waits for a base
check, either enabled mode saves the deterministic check names and up to 50 check/path pairs,
with full paths. More than 50 pairs or any path longer than 1,024 characters leaves only an
overflow marker. When the queue resumes with a PR-red verdict, that marker counts the root red
in `reds` and leaves the ordinary order. Complete parked evidence is used for attribution on
resume. Preflight refs use their own verdict path.

If the unnamed segment is red, the queue bisects it with the existing prefix rounds or halves.
After a withdrawal with `parallel.rootHint: true`, any unnamed PRs left to test are grouped.
The remaining named PRs still follow in their own segments, in batch order. A candidate records a
merge only when PRs from separate segments were joined. That candidate carries `mergedAfter` and the `merged leftover`
wording, and `history --bisections` counts it as a merge. A named PR that passes its run can land. A
culprit needs its own red run or the [elimination proof](#culprit-by-elimination-parallelelimination).
That proof requires the green landings followed by the remaining PR to match the order of the red set.

The b127 replay uses 17 candidates with the hint off or in shadow and 5 with it on. The b198
replay uses 5 off or in shadow and 3 with it on. In b198, the root goes red, the other nine
PRs run together, and #20739 runs alone because it was sixth in the root batch.

The `root-hint` event records the root batch, the named PRs, the checks and up to ten matched
paths. For example, shadow writes `shadow, order unchanged: #21696, #21700 named by Candidate Pre-flight (static)`.
In flight shows the PRs named by the applied hint in the active bisection. The root's
`bisect-split` detail can read
`batch of 10 red: #21610, #21696, #21700 named; testing the other 7 first`.

Metrics reports the deterministic root reds and how many had a hint. A culprit counts when
its failing checks include a check that supplied the hint. A named PR landing in the bisection
counts separately. Both counts come from the hint stored with the bisection. The queue uses its
stored state to decide the metrics period. Changing between `true` and `"shadow"` resets the
counters. Re-enabling the same mode starts a new period only if the queue saved state while the
hint was off. An idle queue saves at the hourly heartbeat (60 minutes). An idle off interval
without a save keeps the period and its counters. The next deterministic root red starts a new
period after a reset, and outcomes from bisections started in earlier periods are excluded.
Shadow uses the annotations the queue already reads to classify the failure and keeps the same
queue actions as off. The dashboard updates its body to show or remove the Metrics line when
the setting changes and to reflect changed counters.
For example:

```text
Root hint (shadow) since 2026-12-10: 4 red · 3 hinted · 4 culprits named · 0 not named · 1 named landed
```

Set `"rootHint": false` in the `parallel` block on the default branch or omit the key. Turning
it off does not itself write the state. An in-flight candidate can finish in the order already
built. The queue leaves parked evidence and stored hints unread until the pending red is resolved
or the bisection ends, respectively. `rootHintStats` is removed at the next state save for another
reason, including the heartbeat. For a code rollback, follow
[Cut-over and rollback](#cut-over-and-rollback) for the key and the event history.

## Stacked batches (`parallel.stacked`)

With `parallel.stacked` K above 1 (live mode, `landing.mode` merge-ff), up to K candidates are in
flight as one chain. While the candidate in flight is a root batch under test, the tick composes
the next batch on that candidate's commit (then on the top link's), and runs its CI at once. The
links are stored in `stack`, in order.

- Base of comparison: every link's merge commits name in `Omni-Queue-Base` the tip the chain
  started from (the landed tip), not the link below. Its CI compares the whole chain with that
  tip, so the base-relative gates (ratchets, AI attribution, test masking) judge everything the
  chain brings: a regression split over two links is seen by the upper one, and a green link
  proves the links below it with it.
- Landing in order only: a link lands after the one below it landed, when the tip is the commit
  it was composed on (merge-ff keeps the tested commit as the tip). It becomes the candidate in
  flight (`inFlight.stackBase`, `inFlight.chainPrs`) and lands through the usual landing, one
  landing per tick. Its composition check walks the whole chain from the tip its trailers name,
  every PR of every link included; its own PRs are re-read before the blessing.
- The chain rolls on: a link composed on a promoted link names the same tip as the links below it
  (the promoted link's `stackBase`), so the landing check walks one chain naming one tip. A chain
  holds at most 4 × `batch.maxSize` PRs from that tip (the walk of a chain of 4 full links); past
  that the tick logs `chain not extended`, and the next root batch starts a new chain on the
  landed tip.
- A red link (or one with no verdict in time) stays where it is with `status: "red"`, and the
  links above it are abandoned (`abandoned`: their runs are cancelled by the next tick): they hold
  its PRs. Nothing is stacked on a red link. Its red says something about its own PRs only once the
  link below lands, because it was tested on top of that link: then it becomes the candidate in
  flight, and the next tick classifies its red as any red candidate's (re-run, infrastructure
  retry, base check, bisection), with no new run of its batch. When the link below leaves instead,
  the red link is abandoned with the chain (its runs still going are cancelled): its red says
  nothing new about its PRs.
- A candidate in flight that leaves without landing (red, recomposed, parked, base check) abandons
  the whole chain, with two readings of a green first link above it:
  - The candidate in flight failed on infrastructure (`infra-retry`, or no verdict in time) and the
    first link above it is green: that link holds every PR of the candidate, tested on the same
    tip with all its required checks, so it becomes the candidate in flight with the PRs below it
    and lands as one batch. The retry run is abandoned. This is the only case where PRs land on a
    link above them.
  - The candidate in flight is red on its PRs (`pr-red`) and the first link above it is green: the
    `checks-red` event names it (`flake signal: <batch> above it ... is green (not landed on it)`).
    Nothing lands on that link; the red is bisected as usual.
- A hotfix is the next link of the chain, never its head; a base repair waits for an idle queue.
- With `inFlightSnapshot` `batch`, a link never waits for `batch.maxWaitMinutes`: it takes the
  eligible PRs up to the window at once (`batch.minSize` still applies), because it can only form
  on a tick that reads every labeled PR: the one that opens the root batch, a promotion, or the
  periodic read of `parallel.stackReadMinutes` (see
  [below](#a-pr-labeled-during-the-flight-parallelstackreadminutes)). With `full`, a FIFO link uses
  the batch window wait, since every tick reads every PR. When the tick does not extend the chain,
  its log says why (`chain not extended: …`).
- A chain is never built on a bisection segment, a base check or a parallel round.

### A PR labeled during the flight (`parallel.stackReadMinutes`)

With `inFlightSnapshot` `batch` and without this key, the ticks between the one that opens a root
batch and the next promotion or landing read only the PRs of the chain. A PR labeled in between is
not read, so the chain does not take it even when it has room: it waits for that promotion or
landing.

`parallel.stackReadMinutes` N (an integer of at least 1; shipped at 5) adds a
periodic full read. A tick whose chain can take one more link reads every labeled PR once N
minutes have passed since the last tick that read them all, and stacks a link at once when a PR
is eligible.

- Only while the chain can grow: a root batch under test (no bisection segment, no base check, no
  parallel round, no base repair, no pause) and fewer links than `parallel.stacked` allows, none
  of them red. Every other tick with a candidate in flight stays lean.
- A chain that can grow makes the read even when the tick then stacks nothing: no eligible PR
  outside the chain, a link that would take the chain past its limit of 4 × `batch.maxSize` PRs,
  a base repair that waits for an idle queue, or eligible PRs below `batch.minSize`. For the
  last three the tick log says why (`chain not extended: …`).
- The tick that makes the read logs
  `periodic full read: the chain can take one more link (parallel.stackReadMinutes N)`. A lean
  tick does not log it, and neither does a promotion that reads every labeled PR.
- A tick whose client has received a rate-limited response in its run stays lean. One client
  serves every base a run visits, so a response another base's tick received earlier in the run
  counts too. The next run starts a new count and reads.
- The time of the last full read is the state field `lastFullReadAt`. It is written only with
  this key, by a tick that read every labeled PR with a candidate in flight (a promotion that can
  grow the chain, or a periodic read), and removed once nothing is in flight. Until one is
  written, the minutes count from the start of the candidate in flight (`inFlight.startedAt`):
  the tick that composes a root batch or a link reads every labeled PR, and a batch composed
  again in flight (a retry, a recomposition) waits N minutes from its new start.
- The time changes with each such read, so that tick saves the state (one commit on
  `omni-queue-state`), where a lean tick that changed nothing saves nothing.
- The time is stored by the tick's state save, at its end. A tick that fails after the read
  stores nothing, and the read is due again on the next run; a tick redone on a state conflict
  (in the same run, up to 3 attempts) reads again when it is redone. At worst every tick reads
  every labeled PR, as with `inFlightSnapshot` `full`; a run that met a rate limit still stays
  lean.
- A full read does for the PRs outside the chain what the tick that opens a batch does: their
  eligibility comments and label removals, the dashboard's queue table and the approver-wait
  notice. It costs the reads of every labeled PR outside the chain, as one tick with
  `inFlightSnapshot` `full` does.
- Without the key nothing changes: no tick reads more than before and no state field is written.
  With `inFlightSnapshot` `full` the key does nothing, since every tick reads every PR.

Rollback: delete `stackReadMinutes` from `parallel` on the default branch (no code rollback;
nothing reads a stored `lastFullReadAt` then, and the first tick with nothing in flight removes
it). An engine without the option refuses the unknown key, so rolling the code back removes the
key from `config/merge-queue/config.json` in the same revert; it ignores a stored
`lastFullReadAt` and carries it along.

Rollback to an engine without chains: it ignores `stack` (its cleanup deletes those refs) and
`inFlight.stackBase`; at the landing of a promoted link its composition check reads the trailers
against `inFlight.baseSha` and refuses it (composition mismatch), so the PRs are recomposed on
the tip: nothing untested lands. An older engine with chains but without the kept red link reads
a stored `status: "red"` link like a green one: it is promoted when the link below lands and its
red is classified then, as here; it may stack a link on it, whose run is red and wasted. Turning
chains off needs no rollback: `"stacked": 1` in `parallel` on the default branch (a chain in
flight finishes as stored; no new link is composed).

## Preflight (`preflight`)

The pre-admission. Before a labeled PR may enter a batch, the tick composes it **alone** on the
base tip, pushes it as a preflight ref (`omni-queue/<sanitized-base>/pf<PR number>-<sha12>`, see
[Candidates](#candidates)) and `ci.yml` runs three jobs on it (see [One check profile for
candidates and Release-Green](#one-check-profile-for-candidates-and-release-green)). A later tick
reads the check runs of `preflight.checks` (shipped: `Lint` and `Candidate Pre-flight (static)`)
on that commit:

- **green**: every listed check concluded `success`. The PR may be chosen for a batch.
- **red**: a listed check failed deterministically, by the test the queue already uses to blame a
  PR without a re-run (a `failure` in a step of the job itself; see
  [Re-running](#re-running-the-failed-jobs-before-blaming-flakyreruns)), with the annotations of
  the failed job read, and the queue holds a green verdict for the base tip the run was composed
  on (`baseChecks` in the state). With `preflight.enabled` `true` the queue label goes and the
  PR gets one comment.
- **no verdict**: everything else that ended. The PR is admitted as without the pre-admission.

A preflight has the tree a batch of that one PR would have on the same tip, and the same job
definitions, so its red is the red that batch would have had. It is not a batch: it moves no
counter of the batches and no batch window, sets nothing in flight, its commit is never signed
and never gets the land status. A green preflight grants nothing: the candidate's CI, the
composition check, the re-read before landing and the land status all still stand between the PR
and the base. It fails open: it takes a PR out only on a failure the queue already accepts as
proof, and whatever a step of it throws is a line in the tick's log, never a failed tick.

The decisions are in `scripts/merge-queue/preflight.mjs`; the tick's steps are `readPreflights`
(before the labeled PRs are read, so a verdict decides eligibility in the same tick) and
`startPreflights` in `scripts/merge-queue/tick.mjs`; the rule is `preflightReason` in
`scripts/merge-queue/eligibility.mjs`.

**It ships off, and has not run on GitHub.** The shipped `preflight` block has
`"enabled": false`.

### The three values of `preflight.enabled`

| Value             | What a tick does                                                                                                                                                                                                                                                    | Eligibility                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `false` (shipped) | Nothing: no ref, no request, no state field, no log line. Entries a config with it on left in the state are deleted at the next tick (`preflight off: stored entries dropped`), and the tick after it cancels their runs and deletes their refs; the counters stay. | Unchanged.                                                                                                                                       |
| `"shadow"`        | Starts a run for each labeled PR that is eligible, reads the verdicts, counts them and writes the `preflight-red` and `preflight-infra` events.                                                                                                                     | Unchanged: no PR is held, no label is removed, no comment is posted. The detail of a `preflight-red` ends with `shadow: label kept, no comment`. |
| `true`            | The same, for each labeled PR whose only reason is `preflight-pending`, and for each eligible lane PR.                                                                                                                                                              | A PR in no lane is held (`preflight-pending`) until its verdict; a red one loses its queue label (`preflight-red`).                              |

`"shadow"` and `true` are refused while `dependsOn` is `true`, with the message
`preflight.enabled: must be false while dependsOn is true (a preflight tests a PR alone, without the PRs it depends on)`:
a PR that needs another one could get a deterministic red that it does not deserve. This
`"shadow"` is not the queue's `mode: "shadow"` ([Shadow mode and live mode](#shadow-mode-and-live-mode));
in that mode, with `preflight.enabled` `true`, a red is recorded as a `would-dequeue` event and
the label stays, as for every other removal.

Every check of `preflight.checks` must be one of `deterministicChecks`, with `enabled: false`
too: a pull request that takes `Lint` out of `deterministicChecks` must change `preflight.checks`
with it, or the config is refused
(`preflight.checks[0]: "Lint" must be one of deterministicChecks`).

### Which PRs get a run, and in what order

A run starts only for a PR that this tick read and that could be put in a candidate by this same
tick if the rule did not exist: the queue label by an approver, the approval status on the
current head, `protected-approved` when it needs it, green PR gates, no freeze, no blocking label
(see [Eligibility](#eligibility)). A PR with any other reason gets none. Nothing starts on a
paused base or in a dry run, nor for a lane PR that is already in flight.

At most `preflight.concurrency` runs test at once (shipped: 4). A free slot goes to a lane PR
first (a hotfix, then a base repair), then to the oldest wait, then to the lowest PR number.

On a tick that reads only the batch in flight (`inFlightSnapshot` `batch`, see
[Configuration keys](#configuration-keys)) the tick also reads, for the pre-admission:

- with `preflight.enabled` `true`, the PRs whose preflight it read as red in this tick, so that
  their label goes in the same tick;
- as many labeled PRs as slots are free, never more, in this order: the PRs that carry a lane
  label (a hotfix before a base repair), then the PRs whose entry waits for a slot (the oldest
  wait first), then the PRs without an entry, in ascending order from a starting point that
  changes from tick to tick (it is derived from the tick's clock), so that PRs that cannot get an
  entry do not take the reads of every such tick.

Such a tick writes one log line, `preflight: lean tick read #<n>, … for a slot; started #<n>, …`
(`none` for an empty list): a PR that is read tick after tick and never starts, or one that is
never read, shows there. The order is statistical, not a bound, and a lane-labeled PR that cannot
start holds one of those reads on every such tick.

### The life of an entry

The state keeps one entry per PR head in `preflight` (see [State](#state)):

| Status    | Meaning                                                                                                            | What ends it                                                                                                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queued`  | The head needs a verdict and waits for a free slot.                                                                | A slot (`testing`); `preflight.maxPendingMinutes` since the wait began (`infra`); the PR put in a candidate, or a pause (the entry is dropped).                                                    |
| `testing` | The ref is pushed and CI runs. Only this status has a ref and a run.                                               | The verdict; a first run that ends without one is cancelled and repeated once as `pf<N>-r1`; `preflight.maxPendingMinutes` since the wait began (`infra`).                                         |
| `green`   | The listed checks passed on that head and base tip.                                                                | On that tip, nothing: it holds without a time limit. Once the tip moved, `preflight.maxAgeMinutes` after its base was read: a new run (the counter `expired`), unless the PR is in flight by then. |
| `red`     | A deterministic failure on that head, on a base with a green verdict.                                              | A new approval label on the same head: a new run. The entry stays when the label is removed, so the same label cannot queue the same head again.                                                   |
| `infra`   | No verdict the queue trusts: the PR is admitted. An entry admitted before any run has none of the fields of a run. | Nothing until the head changes.                                                                                                                                                                    |

Every entry is dropped when its PR is closed or retargeted, shows another head, or loses the queue
label while it is not `red`; the run of a `testing` one is then cancelled by the next tick. A red
verdict waits when it cannot be proven yet: while the annotations of the failed job could not be
read, or while a listed check has no check run and a push run of the ref still runs, the entry
stays `testing` and the next tick reads again.

A PR admitted without a verdict has one of five causes. The report (below) counts them apart:

| Cause                                 | The reason, as stored and printed                                                                                                           | `preflight-infra` event | Counter `infra` |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | --------------- |
| could not start                       | `could not start: <cause>` (the composition or the push threw for this PR; the others still start)                                          | yes, without `batchId`  | yes             |
| not composable on the tip             | `not composable on <sha12>: it conflicts with the tip`, `… its head is already in the base`, `… its head moved` or `… nothing was composed` | no                      | no              |
| no verdict in time                    | `no verdict within <N> min` (`preflight.maxPendingMinutes`, the wait for a slot included)                                                   | yes                     | yes             |
| red on a base without a green verdict | `base <sha12> has no green verdict` (no repeat: a red base tip would otherwise turn every preflight red)                                    | yes                     | yes             |
| run ended without a verdict           | the outcome of the second run, per check: `Lint: cancelled`, `Lint: failure, not deterministic`, `Lint: no check run`                       | yes                     | yes             |

A PR that is not composable on the tip is admitted so that the rule that owns its case decides, as
without the pre-admission: a `pr-dequeued` event for a conflict with the base or a head already in
the base (see [Events](#events)).

**Under a pause** nothing starts. A run that is `testing` is still read, and still ends as
`no verdict within <N> min` when its time passes. Every `queued` entry is dropped, with no event
and no count: its PR starts a new wait after the resume.

**The lanes.** A lane PR gets a run, first in line for a slot, and is never held (see
[The two lanes](#the-two-lanes-lanes)).

### Reading it

**`npm run queue -- why <PR>`** prints one `preflight:` line after `lane:`, from the stored entry
of the PR's current head:

| Line                                                                                 | Means                                                                                                 |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `preflight: off`                                                                     | no `preflight` block, or `enabled: false`                                                             |
| `preflight: no entry for this head yet`                                              | no tick stored one: the PR is not labeled, another rule holds it, or no tick read it since the label  |
| `preflight: queued since <time>`                                                     | it waits for a free slot                                                                              |
| `preflight: testing on <base12> since <time> (<id>, attempt <n>)`                    | its run is in CI; attempt 2 is the one repeat                                                         |
| `preflight: green on <base12>, <n> min old (holds until <time> if the tip moves)`    | admitted; the time is `preflight.maxAgeMinutes` after its base was read                               |
| `preflight: red on <base12>: <checks>`                                               | the verdict that removes the label (with `enabled: true`)                                             |
| `preflight: red on <base12>: <checks>; labeled again at <time>: waits for a new run` | an approver labeled the red head again: the red no longer counts                                      |
| `preflight: no verdict (<reason>): admitted without it`                              | one of the five causes above                                                                          |
| `preflight: red without its base or its commit: it holds nothing`                    | a stored red that names no base tip or no preflight commit proves nothing: no reason, the label stays |
| `preflight: status <status>, which this version does not read: it holds nothing`     | an entry a later version of the engine wrote: no reason either                                        |

For a lane PR the `queued` and `testing` lines end with `; lane hotfix: not held` (or
`lane base-repair`). In shadow every value starts with `shadow, changes nothing:` followed by a space. The reasons of
the verdict come from the same rule as in the tick: `preflight-pending` (detail
`<checks> on the base tip: waiting for a slot` or `… running since <time> (<id>)`) and
`preflight-red` (`<checks> failed on base <sha12> (<id>)`, with the two actions of the next tick).
`why` builds no link to the checks page: only the tick's comment has it.

**`npm run queue -- status`** and the dashboard's In flight section print
`Preflight: <n> testing (#<pr> <id>, …) · <m> queued` while the pre-admission is on or in shadow
(at most 16 runs are named, then `and <k> more`). The dashboard's Metrics section adds one line
from the counters once something was counted (see [Dashboard](#dashboard)), its queue table shows
a held PR as `waits, nobody needs to act, since <time>: preflight-pending …`, and a queue whose
labeled PRs all wait on a preflight is `waiting`, never stalled (see [Health](#health)).

**`npm run queue -- preflight --base <branch>`** is the report of one base, read from its state
document alone (it lists no pull request and writes nothing). The counters are printed whatever
the mode: they outlive a turn-off.

```text
== release/v3.8.56
preflight: shadow · checks Lint, Candidate Pre-flight (static) · concurrency 4 · maxAgeMinutes 60 · maxPendingMinutes 30
counters since 2026-12-08 08:00Z:
  started 37 · abandoned 5 (dropped before a verdict: runs, and waits whose PR went into a candidate)
  verdicts: green 33 · red 3 · with a verdict 36
  admitted without a verdict, with a preflight-infra event: 4
  greens re-run on a moved tip after maxAgeMinutes (expired): 2
  against the queue: false red 1 · caught 1 · missed 0
entries now: 1 testing · 2 queued · 1 green · 1 red · 6 without a verdict
  without a verdict, by cause: could not start 1 · not composable on the tip 2 (no event, not counted) · no verdict in time 1 · red on a base without a green verdict 1 · run ended without a verdict 1
preflight-infra events in the stored history: 5
  by cause: could not start 1 · no verdict in time 2 · red on a base without a green verdict 1 · run ended without a verdict 1
preflight-red events in the stored history: 3
  2026-12-08 09:01Z  #21340 pf21340  head 7c1d0e9f8a7b  commit 3e4f5a6b7c8d  base 91822567e3d4  Lint, Candidate Pre-flight (static)  →  culprit in b230-r1
  2026-12-08 09:02Z  #21342 pf21342  head 9a8b7c6d5e4f  commit 0f1e2d3c4b5a  base 91822567e3d4  Lint  →  landed in b231
  2026-12-08 09:03Z  #21345 pf21345  head 1a2b3c4d5e6f  commit 6b5a4c3d2e1f  base 91822567e3d4  Lint  →  open
      first error: [boundary] RATCHET FAIL: 775 > 774
  what became of a red: the event of the stored history that names its PR after the red, or before it in the same tick (landed, culprit-found); a landing at the head of the red is what false red counts
the stored history holds the last 200 events; older ones: npm run queue -- history --archive --since <YYYY-MM-DD> --base release/v3.8.56
```

- `started` counts every pushed run, the repeat too. `abandoned` counts a run dropped before its
  verdict (a new head, the label removed, the PR closed, a lane PR composed) **and** a wait that
  ended because its PR went into a candidate before a slot was free. In shadow on an idle queue
  that second kind is the share of PRs the pre-admission did not measure: read `abandoned` next
  to `started`.
- `false red`: a PR landed at a head whose preflight was red, in either order: the landing found
  the entry red for the landed head, or the red was read later in the tick of the landing. Also a
  red head labeled again whose new run ended green. `caught`: the queue blamed, on its own, a head
  whose preflight was red, in either order too. `missed`: the queue blamed a PR on a job of
  `preflight.checks` while its entry was green for that head.
- Each `preflight-red` line is read from the event, so it is whole after the entry is gone: the
  PR, the preflight id, the head the run tested, the preflight commit (its checks page shows the
  failed step), the base tip and the failed checks. The first error is printed only while the
  stored entry is still the red of that run. The lane is not recorded.
- What became of a red is `landed in <batch>` or `culprit in <batch>`: the first such event that
  names the PR after the red, or, when the event says that the same tick had already landed or
  blamed that head (`outcome`), the one before it. `open` means neither. A `landed` line of a
  later tick does not prove the landed head was the red one (an approver may have labeled a new
  head in between): compare the head on the line with the head the PR merged at, or read
  `false red`, which counts exactly those.

**In the log of an `omni-queue` run**, the lines of the pre-admission start with the preflight id
or with `preflight`: `pf<N>: pushed #<n> as <ref> (preflight on <sha12>)`,
`pf<N>: #<n> green on <sha12>`, `pf<N>: #<n> red on <sha12> (<checks>)`,
`pf<N>: no verdict yet (<why>)`, `pf<N>: no verdict (<why>); #<n> waits for one repeat`,
`preflight of #<n>: admitted without a verdict (<why>)`, the line of a lean tick above, and
`preflight: <step> failed (<error>); the pre-admission is off for this tick`.

### Cost

Counted on the code, with the fake GitHub of the tests, not measured on GitHub: each `testing`
entry costs 4 API requests per tick (check runs, check suites, the runs of its ref, the jobs of
its CI run), plus one read of annotations per failed listed job on every tick until the verdict;
each start costs one read of the new ref, and the read of the pull request (several requests)
when the tick read it only for this. On top of those: one read of a CI run by its id on each tick
while GitHub's filtered listing of runs does not show it yet; one read of the base tip per tick
while a green older than `preflight.maxAgeMinutes` waits out of flight; and, for each abandoned
run, three reads and one cancel per run still going in the tick that cancels it. With
`"enabled": false` the tick makes no request for it.

### Turning it off

One line, `"enabled": false` in the `preflight` block of `config/merge-queue/config.json` on the
default branch, with no code rollback. The next tick deletes the entries from the state, and the
PRs that were held are eligible in that same tick. The runs still testing are abandoned by it:
the tick after it cancels what still runs of them and deletes their refs. The counters stay. A code rollback is in
[Rolling the code back](#rolling-the-code-back).

### Before it is turned on

Nothing of the pre-admission has run on GitHub, and no one but the queue's App can push a
preflight ref. The shadow period (`"enabled": "shadow"`, one line, in a pull request the owner
approves) is where it is first seen. What it has to show before `true`:

- on the first preflight: its CI run has exactly three jobs that ran (`Change Classification`,
  `Lint`, `Candidate Pre-flight (static)`), no `Quality Gates` run exists for the ref, the
  `omni-queue refs protection` ruleset covers the ref ([Ruleset](#ruleset)), and the ref is gone
  after the verdict;
- from the report: runs started, green, red, without a verdict (by cause), expired, abandoned,
  and false reds, caught and missed;
- from the events and the run logs: the minutes from a start to its verdict, how many PRs a hold
  would have delayed on an idle queue and for how long (a lane PR is never held), and the lean
  ticks that read a PR without starting it;
- the API requests per tick and the queue wait of the candidates' jobs, before and after.

The report covers the stored history only, the last 200 events, and prints no minutes from a start
to its verdict: for the shadow period the whole history comes from
`npm run queue -- history --archive --since <YYYY-MM-DD> --base <base>`, and the minutes from the
preflight runs themselves.

From the first `preflight-red` or `preflight-infra` event in the state, the queue CLI of a
checkout older than this change refuses the state (`state of <base> is invalid`, for `status`,
`why` and `history` alike): operators update every checkout they run `npm run queue` from before
the shadow period starts.

The criterion to turn it on (design of 2026-12-04): at least 50 preflights with a verdict, no
false red, at least one caught. Turning it on is the owner's decision.

### Known limits

- A start that fails once is not tried again for that head: the PR is admitted without a verdict
  (`could not start: …`).
- A pause drops the mark of a red head that was labeled again and still waited for a slot: after
  the resume the head gets a new run, and a green there is not counted as a false red.
- A step of the pre-admission that throws turns it off for the rest of that tick, the rule
  included; only the tick's log says so, not the dashboard nor the history.
- Stored entries are not queue work: a base whose last labeled PR left is no longer visited, so an
  entry of that PR, and the ref of a `testing` one, stay until the base has a labeled PR again or
  a tick is dispatched for it.
- `missed` is compared only at the blame: a green read later in the tick of the blame is not
  counted (a red in that order is: `false red` and `caught` count in either order).

## Configuration keys

`config/merge-queue/config.json`, validated by `validateConfig` in `scripts/merge-queue/config.mjs`.
The workflow reads the copy on the default branch. Every key without a default is required, except
`landing.identity`, which is required or refused depending on `landing.actor` (see its row), and
`landing.signing: "ssh"`, which needs `landing.actor: "owner"`. An unknown key, top-level or in
`batch`, `landing`, `landing.identity`, `lanes` or `approvalClasses`, is refused. Rolling the engine back past the change that
added `reuse` and `dependsOn` reverts `config.json` with it: the older `validateConfig` refuses both
as unknown keys.
"Shipped" is the value in the config file of this repository.
`tests/unit/merge-queue/runbook.test.mjs` fails when this table and the keys `validateConfig` reads
differ.

| Key                           | Type                                                                  | Default                                                                    | Effect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schemaVersion`               | `1`                                                                   | none; shipped `1`                                                          | Version of the config format.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `mode`                        | `shadow` or `live`                                                    | none; shipped `live`                                                       | `shadow` composes and tests but never lands or changes a PR; `live` lands (see [Shadow mode and live mode](#shadow-mode-and-live-mode)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `label`                       | label name                                                            | none; shipped `omni-queue`                                                 | The queue label. Repeated as a literal in the job filters of `omni-queue.yml` (see [Eligibility](#eligibility)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `parkedLabel`                 | label name, distinct from other configured labels                     | `omni-queue-parked`                                                        | Marks the PRs of a batch that exhausted its landing retries, and the PRs the landing protected check refused (`landingProtectedCheck`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `snapshotConcurrency`         | integer 1 to 10                                                       | `4`; shipped `4`                                                           | Labeled PRs a tick reads at once (`scripts/merge-queue/pool.mjs`). The tick decides from the reads in queue order, so the result is the same as with `1` (one PR at a time); only the waits overlap. A rate-limited response pauses every request of the client for the wait GitHub asks for, and the tick reads one PR at a time until it ends.                                                                                                                                                                                                                                                                                                                              |
| `inFlightSnapshot`            | `full` or `batch`                                                     | `full`; shipped `batch`                                                    | What a tick reads while a candidate is in flight. `full` reads every labeled PR. `batch` reads only the PRs of the candidate (and those of a red batch whose suspects it names): their removed label, closed PR or new head is handled as with `full`. The other PRs wait for the next tick that composes: their eligibility comments and label removals, the dashboard's queue table (kept from the last full read) and the approver-wait notice. With `parallel.stacked` above 1 it reads the chain's PRs too, and every labeled PR on a tick that promotes a link while the chain can take one more link (and, with `parallel.stackReadMinutes`, on a periodic full read). |
| `localConflictCheck`          | boolean                                                               | `false`; shipped `true`                                                    | `true`: a conflict GitHub reports (`mergeable` false or `dirty`) no longer drops a PR of a composed candidate, and on a PR out of flight it is confirmed with `git merge-tree` of the base tip and the head before the comment and the label removal (see [Eligibility](#eligibility)). Needs `landing.mode` `merge-ff`: `squash-api` lands through GitHub's own merge, which refuses such a PR.                                                                                                                                                                                                                                                                              |
| `protectedApprovalLabel`      | label name, different from `label`                                    | none; shipped `protected-approved`                                         | Second label a PR that touches `protectedPaths` needs. Also repeated in the job filters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `approvers`                   | list of logins, at least one                                          | none; shipped `["diegosouzapw"]`                                           | Whose queue, protected-approval and lane labels count; also who may dispatch a `bless`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `appSlug`                     | App slug                                                              | none; shipped `omni-queue`                                                 | The App whose bot (`<appSlug>[bot]`) must have created the approval statuses.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `bases`                       | anchored RegExp source                                                | none; shipped `^release/v\d+\.\d+\.\d+$`                                   | Which base branches the queue manages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `blockLabels`                 | list of label names                                                   | none; shipped `hold`, `hold-vps`, `do-not-merge`, `wip`                    | A PR with one of them is not eligible (`blocked-label`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `batch.maxSize`               | integer 1 to 32                                                       | none; shipped `12`                                                         | Most PRs in one batch. With `batch.adaptive` the ceiling the window can grow to.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `batch.adaptive`              | boolean                                                               | `false`; shipped `true`                                                    | The batch size is a window (`batchWindow` in the state): shrunk after a root batch whose own PRs made it red (`batch.onRed`), one more after a full root batch lands or would land. A lane batch or a bisection segment never moves it; nor does a suspected hang (a job that hit its time limit) or a red verdict that rests on a base check that timed out (see [Batch selection](#batch-selection)). `false`: every batch takes up to `batch.maxSize`.                                                                                                                                                                                                                     |
| `batch.startSize`             | integer from `batch.minSize` to `batch.maxSize`                       | `batch.maxSize`; shipped `6`                                               | With `batch.adaptive`, the window of a state that has none yet.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `batch.windowFloor`           | integer from `batch.minSize` to `batch.startSize`                     | `batch.minSize`; shipped `4`                                               | With `batch.adaptive`, the smallest window: a red root batch shrinks the window no lower than this. At a floor of 4, two freshly approved PRs wait up to `batch.maxWaitMinutes`, where a window of 2 starts them at once. On an idle queue, ordinary FIFO selection with exactly one eligible PR skips the wait if it meets `batch.minSize`.                                                                                                                                                                                                                                                                                                                                  |
| `batch.onRed`                 | `halve` or `step`                                                     | `halve`; shipped `step`                                                    | With `batch.adaptive`, what a root batch that is red on its own PRs does to the window: `halve` halves it, rounded down; `step` takes one off. Never below `batch.windowFloor` either way, and nothing else about the window depends on it (see [Batch selection](#batch-selection)).                                                                                                                                                                                                                                                                                                                                                                                         |
| `batch.minSize`               | integer 1 to 32, not above `batch.maxSize`                            | none; shipped `1`                                                          | Fewest eligible PRs to start a batch. Below it the queue waits, whatever `batch.maxWaitMinutes` says.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `batch.maxWaitMinutes`        | integer 0 to 1440                                                     | none; shipped `3`                                                          | With fewer eligible PRs than the batch size (`batch.maxSize`, or the window with `batch.adaptive`), how long the oldest approval waits for more before a smaller batch starts. An idle queue skips this wait when ordinary FIFO selection has exactly one eligible PR and `batch.minSize` allows the batch to start.                                                                                                                                                                                                                                                                                                                                                          |
| `landing.mode`                | `merge-ff` or `squash-api`                                            | none; shipped `merge-ff`                                                   | How a green batch lands (see [Landing modes](#landing-modes-landingmode)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `landing.actor`               | `app` or `owner`                                                      | `app`; shipped `owner`                                                     | Whose token lands: the App's, or `OMNI_QUEUE_LAND_TOKEN` (see [Who lands](#who-lands-landingactor)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `landing.identity`            | `{name, email}`, the email a `@users.noreply.github.com` one          | none; required with `actor: "owner"`, refused otherwise                    | Identity of the queue's merge commits when the owner lands.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `landing.signing`             | `none` or `ssh`                                                       | `none`; shipped `ssh`                                                      | `ssh` signs every merge commit the queue composes with the key of the secret OMNI_QUEUE_SIGNING_KEY; refused unless `landing.actor` is `owner` (see [Signed merge commits](#signed-merge-commits-landingsigning)).                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `landing.statusContext`       | `omni-queue/<name>`, `[A-Za-z0-9._/-]{1,100}`                         | `omni-queue/land`; shipped `omni-queue/land`                               | The land status the release ruleset requires. Must not be a required, aggregate or approval context.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `requiredChecks`              | list of check names, at least one                                     | none; shipped three checks                                                 | Checks that must conclude `success` on a candidate (see [Accepting a candidate](#accepting-a-candidate)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `advisoryChecks`              | list of check names, none in `requiredChecks`                         | none; shipped five advisory jobs of the admission policy                   | Checks whose failure does not make a candidate red (see [Advisory checks](#advisory-checks-advisorychecks)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `aggregateChecks`             | list of check names                                                   | none; shipped `Gate / CI`, `Gate / Quality`                                | `if: always()` gates left out of the classification next to another failure (see [Red candidates](#red-candidates-classification-base-check-bisection)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `checksTimeoutMinutes`        | integer 10 to 1440                                                    | none; shipped `120`                                                        | A candidate without a verdict after this long is a `checks-timeout`, handled like an infra failure.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `infraRetries`                | integer 0 to 5                                                        | none; shipped `1`                                                          | Retries of the same SHA after an infrastructure failure before the `infra` pause.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `reuse.enabled`               | boolean                                                               | none (required with `reuse`); shipped `false`                              | `true`: a batch composed again on the same base tip with the same PR heads lands the candidate already green for them, without a new CI run, once the proofs hold (same tree, ref and commit, push runs re-read green with the recorded job list, same `requiredChecks`). Left out or `false`: every batch runs its own CI.                                                                                                                                                                                                                                                                                                                                                   |
| `reuse.maxAgeMinutes`         | integer 1 to 1440                                                     | none (required with `reuse`); shipped `120`                                | Oldest green verdict `reuse.enabled` reuses.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `dependsOn`                   | boolean                                                               | `false`; shipped `false`                                                   | `true`: a PR whose body has a `Depends-On: #N` line enters a batch only with or after PR N, which must be eligible on its own; the chain is stored with the heads and read again before landing (a moved head or a changed list takes the chain out).                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `flakyReruns`                 | `0` or `1`                                                            | `1`; shipped `1`                                                           | Re-runs of a red batch's failed jobs before it is bisected, tested against the base or dequeued, and of a round prefix red only on `confirmedRetryChecks` before the round decides (`flaky-rerun`); `0` turns them off.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `deterministicChecks`         | distinct check names, none required, aggregate or advisory            | `[]`; shipped the lint, ratchet, docs and i18n jobs                        | Checks whose `failure` a re-run cannot change. A red batch with one is classified at once: no wait for its other jobs and no re-run (see [Re-running](#re-running-the-failed-jobs-before-blaming-flakyreruns)).                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `confirmedRetryChecks`        | same rules as `deterministicChecks`                                   | `[]` (off); shipped `["Unit Tests"]`                                       | Test jobs that run their failed files once more in the job (`scripts/ci/run-tests-with-retry.mjs`, "Unit Tests"). A failure of one whose log ends with the verdict `confirmed` is classified like a `deterministicChecks` one (see [A confirmed retry](#a-confirmed-retry-is-not-re-run-confirmedretrychecks)).                                                                                                                                                                                                                                                                                                                                                               |
| `confirmedRetryProof`         | boolean                                                               | `false`; shipped `false`                                                   | `true`: a `confirmed` failure of a `confirmedRetryChecks` check is also a proof: under `parallel.elimination` it blames a PR left alone in the red set like a `deterministicChecks` red, and a candidate of one PR (not a lane batch) is dequeued without the re-run of its failed jobs. Both runs of the verdict shared one runner, so a runner fault can blame an innocent PR; turning it on needs at least 20 measured cases and the owner's OK (see [A confirmed retry as proof](#a-confirmed-retry-as-proof-confirmedretryproof)).                                                                                                                                       |
| `preferGreenPrChecks`         | boolean                                                               | none; shipped `true`                                                       | When choosing a batch, PRs whose `prGreenCheck` is green come first.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `prGreenCheck`                | check name                                                            | none; shipped `Gate / Quality`                                             | The PR-level check `preferGreenPrChecks` looks at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `prChecksRequired`            | list of distinct check names                                          | `[]`; shipped `Gate / CI`, `Gate / Quality`, `API Route Typecheck`         | Green on a PR head to enter a batch: worst of the suites reporting it; if they disagree, a run superseded by a newer run of the same workflow and event drops ([Eligibility](#eligibility)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `protectedPaths`              | list of globs, at least one                                           | none; shipped agent instructions, queue control plane, and autoland guards | A PR that touches one also needs `protectedApprovalLabel` (see [Eligibility](#eligibility)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `protectedSurfaceFromBase`    | boolean                                                               | `false`; shipped `true`                                                    | `true` judges `protectedPaths` on what landing changes: the three-dot diff from the current base tip to the PR head, instead of the PR's file list; a comparison GitHub cut at 300 files is completed from git or, when its pinned base is the merge base, from the PR's file list (see [Eligibility](#eligibility)).                                                                                                                                                                                                                                                                                                                                                         |
| `landingProtectedCheck`       | boolean                                                               | `false`; shipped `true`                                                    | `true`: right before a green candidate lands, each PR merge commit's own changes in it are listed with `git diff-tree`, and a PR that changes a `protectedPaths` file without `protected-approved` bound to the tested head is parked and the other PRs recomposed (see [Eligibility](#eligibility)).                                                                                                                                                                                                                                                                                                                                                                         |
| `lanes.hotfixLabel`           | label name, distinct from every other label of the config             | no `lanes` = no lanes; shipped `omni-queue-hotfix`                         | Applied by an approver to an eligible PR: at the next batch start it is composed alone, ahead of the FIFO (unless `lanes.maxConsecutive` holds it for one FIFO batch). Never replaces what is in flight. Repeated in the tick's job filter.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `voice`                       | `app` or `owner`                                                      | `app`; shipped `owner`                                                     | Whose token posts the queue's comments, removes its labels and writes its issues: the App's, or `OMNI_QUEUE_LAND_TOKEN`, with a fallback to the App's (see [Who speaks](#who-speaks-voice)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `lanes.baseRepairLabel`       | label name, distinct from every other label of the config             | no `lanes` = no lanes; shipped `omni-queue-base-repair`                    | Applied by an approver: composed alone (PR gates not required), the only work of a `base-red` pause; its landing lifts the pause. Never in a FIFO batch. Repeated in the tick's job filter. A repair that fails like the base is not composed again at that head (`repairTried`): push a fix (a new head is tried again), or remove this label (anyone who can label the PR can): the PR rejoins the FIFO.                                                                                                                                                                                                                                                                    |
| `lanes.maxConsecutive`        | integer, at least 1                                                   | no cap; shipped `2`                                                        | The hotfix cap: after this many hotfix batches in a row (`laneStreak` in the state) the next hotfix waits for one FIFO batch, when one can start now, and goes after it; otherwise it goes at once. A base repair is neither held nor moved ahead of a hotfix (see [The two lanes](#the-two-lanes-lanes)).                                                                                                                                                                                                                                                                                                                                                                    |
| `parallel.prefixes`           | integer, 1 to 4                                                       | `1` (serial halves); shipped `3`                                           | How many cumulative prefixes of a known-red set one bisection round tests at the same time (see [Parallel bisection rounds](#parallel-bisection-rounds-parallelprefixes)). `1` is the serial bisection in halves.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `parallel.stacked`            | integer, 1 to 4                                                       | `1` (one candidate in flight); shipped `2`                                 | How many candidates may be in flight as one chain, each composed on the one below, in live merge-ff mode (see [Stacked batches](#stacked-batches-parallelstacked)). `1` is one candidate at a time.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `parallel.secondSignal`       | boolean                                                               | `false`; shipped `true`                                                    | With rounds (`parallel.prefixes` above 1): a decided round also reads its larger red prefixes, and a check one of them failed that the first red prefix passed marks the range between them as a second culprit's (see [Second culprit signal](#second-culprit-signal-parallelsecondsignal)). `false` reads only the first red prefix.                                                                                                                                                                                                                                                                                                                                        |
| `parallel.elimination`        | boolean                                                               | `false`; shipped `false`                                                   | Requires `landing.mode: "merge-ff"`. The queue can skip the remaining PR's run when the proof's checks, landing order and tip match, with one read of the base tip and the pull request before the live label removal. See [Culprit by elimination](#culprit-by-elimination-parallelelimination).                                                                                                                                                                                                                                                                                                                                                                             |
| `parallel.suspectFirst`       | boolean                                                               | `false`; shipped `true`                                                    | With rounds (`parallel.prefixes` above 1): a known-red range of 2 or 3 PRs with one PR named by the suspects tests the other PRs first, the suspect last (see [Suspect-first order](#suspect-first-order-parallelsuspectfirst)). `false` keeps the order of the batch.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `parallel.rootHint`           | `false`, `shadow` or `true`                                           | `false`, also when omitted. Shipped `shadow`.                              | With `parallel.prefixes` above 1, shadow records attribution and true tests named PRs last. See [Root hint](#root-hint-parallelroothint).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `parallel.stackReadMinutes`   | integer, at least 1                                                   | none (no periodic full read); shipped `5`                                  | With `parallel.stacked` above 1 and `inFlightSnapshot` `batch`: a tick whose chain can take one more link reads every labeled PR once this many minutes have passed since the last full read, so a PR labeled during the flight is stacked without waiting for a promotion or a landing (see [A PR labeled during the flight](#a-pr-labeled-during-the-flight-parallelstackreadminutes)). A tick that met a rate limit stays lean. Left out: the chain grows only on the tick that opens the root batch or on a promotion.                                                                                                                                                    |
| `preflight.enabled`           | `false`, `shadow` or `true`                                           | none (required with `preflight`); no `preflight` = off; shipped `false`    | The pre-admission (see [Preflight](#preflight-preflight)): one PR composed alone on the base tip and tested by the jobs of `preflight.checks` before it may enter a batch. `false` is off: no run, no request, no state field. `shadow` runs and records, and changes no eligibility. `true` holds a PR in no lane until its verdict and removes the queue label of a red one. `shadow` and `true` are refused while `dependsOn` is `true`: a preflight tests a PR alone, without the PRs it depends on.                                                                                                                                                                      |
| `preflight.checks`            | distinct check names, at least one, each one of `deterministicChecks` | `Lint`, `Candidate Pre-flight (static)`; shipped the same                  | The jobs whose verdict a preflight reads. Only a deterministic failure of one of them is a red. The rule holds with `enabled: false` too: a config whose `deterministicChecks` loses one of these names is refused.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `preflight.maxAgeMinutes`     | integer 5 to 1440                                                     | `60`; shipped `60`                                                         | How long a green verdict still admits a PR once the base tip has moved, counted from when the base it ran on was read; after it the PR gets a new run. On the tip it ran on a green has no time limit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `preflight.maxPendingMinutes` | integer 10 to 240                                                     | `30`; shipped `30`                                                         | The longest a PR waits for a verdict, the wait for a free slot and the one repeat included. After it the PR is admitted without one (`preflight-infra`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `preflight.concurrency`       | integer 1 to 16                                                       | `4`; shipped `4`                                                           | Preflight runs at the same time. On a tick that reads only the batch in flight (`inFlightSnapshot` `batch`), also the most labeled PRs read for a free slot.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `approvalClasses.enabled`     | boolean                                                               | required with `approvalClasses`; absent block = off; shipped `true`        | Enables [approval by class](#approval-by-class). A write of `approve --class` uses this flag from the default branch (one contents read, before any write) and refuses when that block is off, absent or unreadable. The local file must be on too, or the CLI refuses before the read. The approval job, which loads the default branch, checks a class token only when this is true. A dry run uses the local file and does not read the default branch.                                                                                                                                                                                                                    |
| `approvalClasses.classes`     | non-empty list of `L0` or `L1`                                        | required with `approvalClasses`; shipped `["L0"]`                          | Which classes a write of `approve --class` may approve. The write uses the default branch's list. A dry run uses the local file's list, or L0 and L1 when the block is absent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `approvalClasses.maxPerRun`   | integer, 1 to 50                                                      | required with `approvalClasses`; shipped `10`                              | The most label attempts in one write of `approve --class`. The write uses the default branch's cap. A dry run uses the local file's cap, or 10 when the block is absent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## CLI

`npm run queue -- <command>` (`scripts/merge-queue/cli.mjs`) uses the GitHub CLI token
(`gh auth token`). It reads state but never writes it: the workflow is the single writer.

```bash
npm run queue -- status [--base <branch>]          # queue, in-flight candidate, pause
npm run queue -- add <PR...>                       # apply the queue label
npm run queue -- remove <PR...>                    # remove the queue label
npm run queue -- pause <base> [--reason <text>]    # workflow_dispatch action=pause
npm run queue -- resume <base>                     # workflow_dispatch action=resume
npm run queue -- bless <base> --sha <sha> --reason <text>   # workflow_dispatch action=bless
npm run queue -- why <PR>                          # eligibility verdict and reasons
npm run queue -- preflight --base <branch>         # the pre-admission report of one base
npm run queue -- history [--base <branch>] [--limit <n>]
npm run queue -- history --archive --since <YYYY-MM-DD> [--until <YYYY-MM-DD>] [--base <branch>] [--bisections] [--max-snapshots <n>]
npm run queue -- ready [--base <branch>] [--out <dir>] [--external] [--plans <dir>] [--holds <file>]
npm run queue -- approve --list <file.json> [--only 1,3,5] [--dry-run] [--include-agent-surface] [--holds <file>]
npm run queue -- approve --list <file.json> --class [--only 1,3,5] [--dry-run] [--holds <file>]
npm run queue -- approval-shadow --since <YYYY-MM-DD> [--until <YYYY-MM-DD>] [--base <branch>] [--summary] [--max-snapshots <n>]
```

`add` only applies the label: the approval is recorded by the `approval` job, under the identity
of whoever ran the command. It counts only if that login is in `approvers`.

`approval-shadow` (`scripts/merge-queue/approval-shadow.mjs`) measures approval tiers in shadow. It
changes nothing. It prints one JSON line for every entry of the queue label on the base in those UTC
days, including entries whose label was later removed or whose batch went red. Each line has the
PR, the head SHA the label approved, the batches, the red jobs when the PR was a culprit, the
author and the head branch. The tier is computed from the files of that head (`filesAt`
`entry-head`, read with the compare API when it is not the final head); `final-head` marks an
entry classified from the final files because GitHub could not give the older ones. The head branch is the only hint of the authoring session: no session
id is recorded anywhere. Each line also has the tier the PR would fall in, with its reasons:

- `L0` (a rule): only docs, changelog fragments or translated mirrors.
- `L1` (AI review): a low-risk change.
- `L2` (two AIs and a veto window): an existing test or allowlist changed, a medium-risk core
  file, or more than 1,000 lines.
- `L3` (a human): a protected path, quality gates and baselines, the route guard, credentials,
  PII patterns, manifests and lockfiles, auth, crypto, migrations, policy documents, or a fork.

The line ends with what was decided: `landed`, `culprit` (a `culprit-found` verdict of the
bisection), `left-red-batch` (the PR left a red batch by a push, a label removal or a close, with
no verdict), `owner-withdrew`, `relabeled`, `queue-removed`, `closed` or `open`, plus
`protected-approved`. Under `voice: owner` the queue removes labels with the owner's login, so a
removal counts as the queue's (`removedByQueue`) when a queue event of the PR or a queue comment
with a removal marker comes within 10 minutes of it. The summary also reports an upper bound that
counts `left-red-batch` as a culprit. With `--summary` it prints the
distribution, the agreement of L0 to L2 with those decisions, and Wald's sequential test on the
culprit rate (2% against 5%, alpha = beta = 10%). It reads PRs through GraphQL and the history
the same way as `history --archive`, under the same snapshot budget.

What the read commands show:

- `status` prints, per base, the pause (its detail cut at 200 characters), the counts of the two
  withdrawal lists when either holds entries, the batch in flight with its stage, the counters,
  the age of the last state save, and the labeled PRs (drafts marked `[draft]`). The save line
  adds `STALE: no tick has saved it for more than 90 min while the base has work` when the base
  has a candidate in flight, a pause, a stored withdrawal or a labeled PR and its state is older
  than 90 minutes
  (`STATUS_STALE_MINUTES`).
- `history` prints the last 20 events (`--limit` from 1 to 9999), newest first, each detail cut at
  200 characters.
- `history --archive` prints every stored event of the UTC days asked for as JSON lines, whole,
  oldest first, read from the commits of the state file (see
  [History beyond the last 200 events](#history-beyond-the-last-200-events)); `--bisections` prints
  one line per bisection instead, and `--max-snapshots <n>` allows a range that reads more than
  600 snapshots.
- `why` evaluates the eligibility rules for one PR, with the local config, as a tick does: the PR
  gates (`prChecksRequired`, read from the head's check runs as the tick reads them) and the lane (a
  base repair's PR gates do not apply). It prints the verdict, the reasons, the approval,
  `PR gates (prChecksRequired): <gate> <state>; …`, `lane: <hotfix|base-repair|none>` and the
  actions the next tick would take.
- `status` and `why` add `auto-resumes: <probe>; next check <time>` when the base has an automatic pause.
- With the pre-admission on or in shadow, `status` prints the dashboard's
  `Preflight: <n> testing (…) · <m> queued` line before the counters. `why` always prints one
  `preflight: …` line after `lane:` (`preflight: off` while it is off). `preflight --base <branch>`
  prints the report of one base from its state alone. The values of each are in
  [Preflight](#preflight-preflight).

`pause` without `--reason` records the detail `paused from the CLI`. The tick stores a reason on one
line, cut at 200 characters (`OPERATOR_REASON_CHARS` in `scripts/merge-queue/tick.mjs`), with the
words `Kept nowhere` written `Kept-nowhere`, so that no reason can be read as the queue's own
`Kept nowhere (both lists full)` clause.

`pause`, `resume` and `bless` dispatch the workflow and then wait until the base's state document
shows the action applied (a new `paused` event, no pause left, or a new `manual-bless` event for
that SHA; see [Land status and manual bless](#land-status-and-manual-bless)). The dispatched run
waits in the tick's concurrency group behind any running tick, and a newer tick can replace it
there (it ends `cancelled`); the CLI then dispatches again. The command prints
`<action> applied to <base>` (a bless prints its own line) only after that confirmation. It exits
`1` when the run ends any other way without applying the action (for example `skipped` while the
kill switch is off), or after 20 minutes without confirmation; in that case check
`npm run queue -- status --base <base>` and the `omni-queue` runs before retrying.

A `resume` names the pause it saw (`expect-pause:<since>` in the dispatch reason), and the tick
clears only that pause. On a base that is not paused the CLI sends nothing. So a resume that
waited behind a running tick can only clear a matching `since`. Recurrences of the same automatic
episode share that timestamp until a successful landing or manual resume. When the targeted pause is gone but the base was paused again, the
CLI says so and leaves it paused. A resume dispatched by hand in the Actions tab, with no reason,
clears whatever pause is there, under the rule below.

A `resume` is refused while `landWithdrawalsOverflow` holds entries (entries of `landWithdrawals`
alone do not block it; `resumeRefusal` in `scripts/merge-queue/contracts.mjs` is the one rule the
tick, the CLI and the dashboard use). The CLI refuses at once, without dispatching, and exits `1`
with the reason: from the CLI, wait one tick (its retry pass may empty the overflow) and run
`npm run queue -- resume <base>` again. The tick decides after its own retry pass, so a resume
dispatched from the Actions tab once GitHub accepts the App's writes again succeeds when that tick
empties the overflow; otherwise the tick leaves the pause exactly as it was and records one `error`
event, which starts with `resume refused` and names both counts. The CLI's wait loop stops on such
an event when it is newer than the ones it saw before dispatching, and exits `1` with it. A resume
from the Actions tab that the tick refuses ends as a green run: look for the decision line
`resume refused: …` in the run's log, the `error` event that starts with `resume refused`
(`npm run queue -- history --base <base>`), and the dashboard's pause banner. There is no flag to
force a resume: an entry GitHub refuses for good is handled by the last resort of [Paused:
landWithdrawals is full](#paused-landwithdrawals-is-full). The dashboard's pause banner says to
wait, with the number of overflow entries, instead of how to resume. A `base-red` pause, which lifts
by itself, never stands together with overflow entries: the queue never writes both, and a tick that
loads both (a hand-edited state) replaces the `base-red` pause with the full-list pause before
anything could lift it or bless its repair lane. The replacement pause resumes automatically when
a scheduled check finds both lists empty. Manual resume follows the overflow rule above. A repair that a tick finds already landed at its start (its landing save was lost) is
recorded before that replacement, and does not lift the `base-red` pause while the overflow holds
entries either.

The CLI evaluates eligibility with the local config file (`config/merge-queue/config.json`, or the
file in OMNI_QUEUE_CONFIG, an override for the sandbox and the tests that the workflow never sets),
so `status` shows the mode of your checkout, not necessarily the one on the default branch.
`--repo <owner/repo>` points it at another repository (default: `gh repo view`).

The same `pause`, `resume`, `dry-run` and `bless` actions are available from the Actions tab:
workflow `omni-queue` → "Run workflow" → inputs `base`, `action`, `reason` and, for `bless` only,
`sha`. `dry-run` observes and decides, prints the plan and writes nothing.

Who may do what: a `pause` or a `resume` needs only the right to dispatch the workflow (write access
to the repository); the tick checks no approver for them. Only `bless` checks that the dispatcher
and the triggering actor are both in `approvers`. A resume never blesses anything by itself: the
batch in flight is followed again, and before it is blessed every check of [Before the land status
is written](#before-the-land-status-is-written) runs again.

### Block approval: `ready` and `approve`

The owner approves many PRs with one OK on a list pinned to their head SHAs
(`scripts/merge-queue/ready.mjs`).

1. The session that runs the queue runs `npm run queue -- ready --base <branch>`. It lists the
   open PRs of that base that do not carry the queue label yet and could take it now: every gate
   of `prChecksRequired` green on the head, `mergeable` true (a mergeability GitHub has not
   computed yet is `mergeable-unknown`), not held, not parked, no open release-freeze for the
   base and no open `base-red` issue titled for it. The chain must also be clean: the head merges
   onto the base tip, then onto the tip plus each labeled PR whose files cross its own, oldest
   first by creation date (`git merge-tree --write-tree`, then `git commit-tree`, in the checkout
   the command runs in). Only the missing objects are fetched (`git fetch origin refs/heads/<base>
refs/pull/<N>/head`, no destination, `--no-write-fetch-head`), and a head counts only when the
   very SHA GitHub reported is then present: no ref is written, and the refs an earlier version
   left under `refs/omni-queue-ready/` are removed. An exit 1 with a tree written is a conflict
   (`chain-conflict`); anything else, including the exit 1 git gives for an unknown commit, is
   `chain-error`, never a conflict.
2. Scope. By default only our own PRs: the author is in `approvers`, or the head is a branch of
   this repository (not a fork) and the author is not a bot (dependabot is never ours).
   `--external` lists the others, and only those whose review plan says `verdict: merge-ready`,
   with the verdict and stars on the line. When the chosen plan is marked `unanalyzed` or has
   no verdict, the PR counts as unreviewed, as described below.
   With `--external` and no `--plans`, the command fetches `refs/heads/main` from `origin` in the
   main checkout's `_tasks` repository with a 60-second timeout. It reads
   `pipeline/prs/1-analyzed/<N>-*.plan.md` from `origin/main`. Local files and commits count only
   once they are in that ref.
   If the fetch fails and the plan tree is readable, the command uses the existing ref and
   warns once with its 12-character SHA and commit date (`YYYY-MM-DD`).
   If `_tasks` is missing or is not a Git repository, `origin/main` is missing or symbolic,
   or the commit or plan tree is unreadable, the command warns once and counts external PRs
   under `Without a review`.
   Pass `--plans <dir>` to read an explicit directory on disk and skip the fetch.
   A plan with any other real verdict
   (`fix-in-place`, `close-recommended`, `defer` and the rest) puts the PR under `Not ready`
   with the reason `review-verdict: review <verdict>`, before any REST request is spent on it.
   So does a `merge-ready` plan written for an older head, with the reason
   `review-older-head: review at <sha>, head is <sha>`: the reviewed head is the first of
   `fixed_head`, `head` and `head_sha` whose value is a commit sha (7 to 40 hex digits, so a
   branch name there is skipped), and an abbreviated sha is current while the PR's head starts
   with it. If the chosen plan records no SHA and every SHA recorded by tied plans prefixes the PR's current head, an otherwise eligible PR appears with `head not recorded`.
   When a PR has several plans, only the date of `analyzed_at` counts: the latest date decides,
   the time is ignored, and a plan without a readable date is older than any dated plan. In a
   tie, a real verdict other than `merge-ready` wins over `unanalyzed` or a missing verdict,
   and `unanalyzed` or a missing verdict wins over `merge-ready`.
   A tied plan makes the review older if it records a SHA that does not prefix the PR's current head.
   A PR with an unreadable plan file is left out and included in the `Without a review` count.
   The warning names the file.
   No plan, a plan without a `verdict` field and a plan marked `unanalyzed` are no review: those
   PRs are left out and counted on one line. Without `--external` the plans are not read.
3. Held. A PR with a label of `blockLabels`, or with a line `#<N> <reason>` in the holds file
   (`--holds <file>`; by default `_artifacts/omni-queue/ready/holds.txt` of the main checkout,
   which the central keeps, whatever `--out` says; the reason may hold spaces and accents), goes to the
   `Held` section with the reason and stays out of the block. So does a PR whose CodeQL check
   failed or reports a new high or critical alert (`CodeQL: <summary> — needs the SecNovos
session`): a new alert lands as an open alert on the release and counts in the CodeQL ratchet. `approve` reads the same file and
   refuses an item held since the list.
4. Each ready line is numbered and says: own or external; `needs protected-approved`
   (below); `AGENT SURFACE` (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `llm.txt`,
   `skills/**/SKILL.md`, or a file list GitHub cut short); the CodeQL check when it is not green;
   the open SonarCloud issues of the PR (public `api/issues/search`, `unknown` when it does not
   answer); and the other ready PRs that touch the same files. The held PRs and the PRs that are
   not ready follow, each with its reasons. The list is written as JSON (with the head SHAs) and
   markdown under `_artifacts/omni-queue/ready/` of the main checkout (`--out` elsewhere).
   The markdown starts with `Read <n> of <total> open PRs of <base> at <time>: complete`
   (`INCOMPLETE` when the reading stopped early). `ready` writes nothing on GitHub.

   `needs protected-approved` (`protected: true` in the JSON) comes from the files the protected
   rule judges against `protectedPaths`. With `protectedSurfaceFromBase` (shipped `true`) they
   are the landing diff, as for the tick and `why` (see [Eligibility](#eligibility)): the
   three-dot diff from the base tip the pages reported to the PR head
   (`GET /compare/<tip>...<head>`), so a stacked PR does not carry the protected paths of a PR
   below it that already landed. A landing diff that could not be read keeps the PR protected, and
   the line says why: `needs protected-approved (landing diff not read: <reason>)`, with the
   reason in `landingUnread` in the JSON. That covers a request that failed, a comparison made
   against another tip, and a comparison GitHub cut at 300 files, which `ready` and `approve` do
   not complete (the tick does). Without the option, the PR's own file list is judged and no
   comparison is read.

5. API budget. The `gh` token is the owner's, and its hourly REST quota also lands the queue.
   `ready` reads the open PRs of the base in GraphQL pages of 25: state, head, base, 20 labels,
   mergeable, author, 100 file paths, and the head's check-run rollup (name, status, conclusion of
   its first 100 runs); no timeline. A page GitHub answers with 502 or 504, or does not answer in
   time, is asked again from the same cursor with 15 PRs, then 10, at most twice, in one attempt each, and the smaller
   size stays for the next pages; a page that still fails ends the reading, and the list is
   marked `Incomplete` with what was read (with nothing read, `ready` exits 1 and writes no list).
   An answer without the page in it counts as a timeout, never as an empty last page, and a
   reading shorter than the connection's `totalCount` is marked `Incomplete`. Each page prints its
   PRs, points and how many of the total were read. A PR whose only cheap reason is a
   mergeability GitHub has not computed yet is asked again, in one GraphQL request, twice, 5 s
   apart (GitHub starts computing when asked). The cheap rules run on the pages, and REST is used only
   for the PRs that pass them: the head's check runs in full (the rollup names neither the suite
   nor the App), the file list, read once per head and kept in `cache.json` next to the lists,
   the landing diff with `protectedSurfaceFromBase` (one `GET /compare` request per PR, kept in
   `cache.json` per head and base tip, so it is read again when either moves; a diff that could
   not be read is not kept), and the workflow runs when a gate is ambiguous. It reads `/rate_limit` first and refuses to
   run with fewer than 2,000 requests left (core or GraphQL), checks again every 10 PRs it reads
   over REST, stops there when the quota fell (the list is marked `Incomplete`), and prints
   `API spent: <n> REST requests, <n> GraphQL requests (<n> points)`.
6. After the owner's OK on the screen, the same session runs
   `npm run queue -- approve --list <file.json>`, or `--only 1,3,5` for some items. Before the
   per-item REST reads, GraphQL returns the base tip and the open PRs on that base that already
   carry the queue label. Each PR contributes its number, head SHA and first 100 file paths to
   the chain check, in creation order, oldest first. The read starts with pages of 100 PRs and
   follows the cursor while another page is available. On a 502, a 504, a transport timeout or a
   response without a readable page, it retries the same cursor up to twice. Each retry drops
   the page size from 100 to 50 or from 50 to 25 and keeps the smaller size for later pages. At 25,
   any remaining retry asks for 25 again. An HTTP 200 response with GraphQL `errors` fails on the
   first attempt, even if the error reports a timeout. An incomplete initial labeled read exits with
   status 1 before applying any labels. The read relies on the connection's `labels` filter.
   The tick revalidates the members of a candidate before landing it.

   On 2026-12-06, the full scan took about 5 minutes across 30 serial requests for 731 open PRs.
   The filtered read returned the 5 labeled PRs in one request, taking 1.2 seconds and 2 GraphQL
   points.

   **Behavior changes since the full scan**

   - A PR with overlapping files can enter the chain even if its queue label is beyond its first
     20 labels.
   - A failed page of only unlabeled PRs no longer blocks approval because `approve` skips that read.
   - In both `ready` and `approve`, a labeled PR that touches the same files and whose head could
     not be fetched causes `chain-error` for the item. If several such heads are unavailable, the
     error names the lowest PR number.
   - `approve` still checks the REST and GraphQL quotas at startup. A page that reports fewer than
     2,000 GraphQL points remaining stops the read on quota if another page with a valid cursor is
     needed. A single-page read can finish below that threshold and proceed to labeling.
   - The initial read keeps the first base tip available across its pages. When its sole page
     returns `ref: null`, an otherwise eligible item stops with
     `chain-error: the base tip could not be fetched`. A longer scan could have obtained the tip
     from a later page.
   - Both commands keep the first occurrence of each PR number, in the order read. When
     `pullRequests.nodes` is an array, a repeated integer takes precedence over unreadable page
     metadata (`totalCount` and `pageInfo.hasNextPage`) and over field validation in the labeled
     read. The transport rejects an HTTP 200 response with a non-empty `errors` array before the
     paginator sees the nodes. After a page passes validation, `ready` maps its new nodes before
     reporting a repetition. If that mapping throws, `ready` prints the error, exits with status 1
     and writes no list. When the read stops for a repetition, `GraphQL page <N> repeated #<M>`
     names the lowest repeated integer on that page, and the page is not retried. Fewer distinct
     PRs than the first accepted page's `totalCount` also makes the read incomplete.
     If another page is indicated and the next cursor is missing or has already been requested,
     the read stops. `approve` also stops if that cursor is unreadable. `ready` writes an
     incomplete list from the PRs it read, prints `stopped early` and exits with status 0.
     With no PRs read, it prints `nothing read`, writes no list and exits with status 1.
     `approve` reports the incomplete read and API usage, then exits with status 1 before labeling
     the affected item.
   - In the labeled read, a PR without a readable number, head SHA or array of file paths makes
     the page unreadable. `approve` retries it as a missing page. If the response stays unreadable,
     the reason is `GraphQL page <N> failed: the answer holds an unreadable pull request`.
     An unreadable rate limit or base tip field also makes the labeled page retryable. If the
     paginator receives data with an unreadable or missing GraphQL cost, the footer shows the
     sum of the points that were reported.
   - `approve` requires the list's `items` to be an array of valid items. A malformed array or
     item yields a usage error and status 2. The list file is validated before any read of the
     queue or of a pull request. Without `--repo` the client first asks `gh` for the repository.
     An empty array prints `nothing to approve` and exits with status 0.
   - Once `approve` starts processing the items, an error stops the batch with the item number,
     a reason, the PRs already labeled, the items it did not attempt and the API usage. If a label
     POST call throws, `approve` keeps the `labeling failed` reason and makes one PR read for
     presence reporting. An attempted label is one whose POST call `approve` made, including the
     call that threw. On this path, `approve` makes no head comparison and no removal call. After
     successful POSTs, it uses the final confirmation for this report if the head matches the
     list, or the read after the removal attempts otherwise.
     It prints `left on #<N>: …` only for attempted labels it observes in a readable array with a
     string `name` in every entry. An array entry with an empty string as its `name` passes the
     readable-array check and is discarded when the client normalizes the label names.
     If the read throws or the labels are unreadable, it reports all attempted labels under
     `may be on #<N>: …`.
     After successful POSTs, if the confirmation matches the listed head but has unreadable
     labels, `approve` stops with `the labels of #<N> could not be read after labeling`. `applied` requires
     the listed head and every requested label in the confirmation. Label names are compared
     literally, as in the approval job.
   - With the listed head intact and a readable label array, `label <name> is not on the pull
request after labeling` means the read found the label absent. This covers a POST that had
     no effect and a label removed between the POST and the read. Both stop the batch and leave
     later items in `not attempted`.

   For each item, in order, it reads the PR again over REST and checks the listed SHA and the
   rules of step 1. PRs labeled earlier in the same run count in the chain. Eligibility before
   the POST uses `labels` and `state` as normalized by the REST client, which treats an omitted
   field as no labels or an open PR, respectively. With `protectedSurfaceFromBase` it reads the
   landing diff for each assessment without using `cache.json`. With the option off it judges
   the PR's own file list, as `ready` does.

   `approve` labels an item only when that assessment, the first, passes. Its chain counts one
   set of labeled PRs: those of the initial labeled read, in the order read, followed by each PR
   this run labeled, in the order it labeled them and with the file list REST gave for it.

   For an item that reaches the first assessment with the same inputs and the same ordered chain,
   that assessment uses the algorithm of a run without rereads. With the same common inputs,
   chain results and client outcomes, an item that reaches the same labeling path makes the same
   label calls to the REST client in the same order as a run without rereads. The rereads and the
   second assessment can stop the item before the pin. The pin read refuses an item whose base is
   unreadable or differs from the list whether or not a reread came before it. The rereads add
   GraphQL POST requests, and their timing can change label POST and DELETE retries.

   Later reads can therefore see a check that has finished or a label someone has removed. For a
   403 or 429 with `x-ratelimit-remaining: 0` and a valid absolute `x-ratelimit-reset`, the REST
   client computes the wait from the clock unless a valid `Retry-After` takes precedence. With
   retries available, it gives up if the computed wait exceeds 120 seconds. For the same response
   and reset, a later arrival can shorten the wait enough to retry a label POST or DELETE.
   Different responses or clock changes can lead to different retry decisions. If a label POST
   succeeds on retry, every label POST call returns successfully, and the next read fails to
   confirm the listed head, `approve` makes one removal call per attempted label. That can remove a
   `protected-approved` already present at the pin read that `approve` would have left in place if
   the POST had thrown. In live mode, the removal event can record a withdrawal on its own head SHA
   if the label is still absent.

   Entries of the initial read and of the labels this run confirmed stay recorded even if their
   PRs leave the queue, and nothing changes the head, the file paths or the place of a recorded
   entry. A newcomer of an earlier reread (R4 below) stays recorded for the second assessment in
   the same way. The chain probe considers the recorded entries whose file paths overlap the
   paths REST gives for the item, and it skips a step that conflicts with the chain already
   built.

   After an item passes assessment and before the pin read, `approve` reads the labeled set
   again with the same pagination, retries and quota floor. It applies these rules in order:

   - **R1.** If the reread is incomplete, it stops at the item with status 1 and
     `could not read every labeled open PR of <base> again before labeling #<N> (<stop reason>)`.
   - **R2.** If the reread lists the item itself, it stops with status 1 and
     `already-labeled: label <queue label> is applied`.
   - **R3.** If the reread lists a known PR at another head, it stops with status 1 and
     `#<M> changed head while #<N> was checked: run approve again`. A known PR is one of the
     initial read, one this run labeled, or a newcomer an earlier reread listed.
   - **R4.** A labeled PR absent from the initial read, from the earlier rereads and from the
     labels this run confirmed is a newcomer. `approve` keeps the newcomers in the order it first
     saw them, each with the head and the file paths of the reread that first listed it, which
     carries at most 100 paths per PR.
   - **R5.** A known PR that the reread leaves out keeps counting. A reread does not trigger a
     separate REST lookup to verify that a known PR was omitted.
   - **R6.** Other file paths for a known PR at the same head change nothing. A known entry is
     never updated.

   Once a newcomer has been seen, by this reread or for an earlier item, an item gets a second
   assessment only after it passes its first assessment and its first reread: `approve` repeats
   the item's full assessment over the first set followed by the newcomers. A refusal there
   stops the batch, and so does a disagreement on protection (next paragraph). The second reread
   comes only after the second assessment passes and agrees with the first on protection. It
   applies R1, R2, R3, R5 and R6. A PR that this second reread lists for the first time stops it
   with status 1 and
   `the labeled pull requests of <base> changed twice while #<N> was checked: run approve again`.
   If this run later labels a newcomer, the entry REST gave for it joins the first set and its
   original entry stays among the newcomers, so the second chain holds both. The first
   assessment of the next item counts the first set alone, without the newcomers.

   The first assessment decides the labels sent: `protected-approved` first when it judges the
   item protected, then the queue label. If either assessment judges the item protected and the
   list does not, the item stops. If the two assessments disagree on protection, the item stops
   with status 1 and
   `#<N> needs protected-approved in one assessment and not in the other: run approve again`.

   These stops precede any label POST for the affected item. Outside `--dry-run`, the first
   reread starts after the first assessment passes its refusal checks. Once a newcomer has been
   seen, an item that also passes its first reread gets a second chain preparation and
   assessment. That can incur more Git fetches, chain probes and REST reads, including another
   landing-diff read when enabled. A second reread follows only if the second assessment passes
   and agrees on protection. Each reread can use multiple GraphQL pages, retries and points. The
   REST quota floor is checked at entry. The dry run uses the initial labeled read only and makes
   no second assessment.

   A PR gets only the queue label when the first assessment finds its judged file list complete
   and free of protected paths, whatever the list said. An incomplete judged file list is treated
   as protected. `approve` refuses an item that needs `protected-approved` now when the list did
   not say so (a landing diff it cannot read counts as needing it, and the refusal says so), or a
   PR retargeted to another base. Immediately before labeling, `approve` checks that the head and
   base are readable and match the list.

   After a label POST call throws, `approve` makes no removal call. It reports attempted labels
   it observes under `left on`, or all attempted labels under `may be on` if the read fails or
   its label array is unreadable. If a readable array shows none of the attempted labels, neither
   line prints. A stale array can hide a present label.

   The cleanup path starts only after every label POST call succeeds and the read after them
   fails to confirm the listed head: a different or unreadable head, or a failed read. If that
   read shows the exact SHA from the list, `approve` makes no removal call. On the cleanup path,
   `approve` makes one client removal call per attempted label, in reverse order. A call
   tolerates failure and can send more than one HTTP DELETE. The pin read cannot tell whether a
   POST recreated a label removed in the meantime. The `approval` job binds approval to the head
   of the label event, so keeping that label could leave an approval for an unconfirmed head. A
   different readable head yields
   `head moved to <sha> while labeling (listed <sha>)` with both SHAs shortened.
   `removal attempted on #<N>: …` lists the labels in the order of the removal calls.
   `on #<N> before the POSTs: …` lists, in the same order, labels observed at the pin read that
   were included in cleanup. It prints only when the pin read had a readable label array that
   showed any of them.
   There is one pass of removal calls and one read after it. The final read reports what GitHub
   returned and can be stale or unreadable: it is not proof of removal. `approve` reports the
   attempted labels that read shows under `left on`, or all of them under `may be on` when the
   read fails or its label array is unreadable, and exits with status 1. When it shows none of
   the attempted labels, neither presence line prints. A label mentioned under `may be on` may
   already be gone.
   Before removing a label by hand, check the PR timeline and current head. Remove it only if you
   can establish that its current application came from this run on an unconfirmed head.
   Preserve an authorized later application. If the origin is unclear, verify it before removing
   anything. The same check applies to a label reported under `left on` or `may be on` after a
   POST that throws.
   Reapplying a removed label follows the same rule as applying it the first time: the owner's
   approval for that PR at its current head. The operator does not put a removed
   `protected-approved` back on their own. It returns only when the owner's approval of that label
   covers the current head. A different head needs a new approval.
   `--dry-run` prints what it would label. It refuses an item whose CodeQL is red now (as above),
   unless `--allow-codeql-red` is given: that is the owner's decision, per run.

7. Agent surfaces stay out of the block: without `--only` they are skipped, and naming one with
   `--only` needs `--include-agent-surface`, after the owner's explicit OK for that PR.

The POSTs use the caller's `gh` token. If a POST adds a label and the approval job handles its
event, the job can record `success` on the event SHA when the actor is an approver and the label
is still present when checked. The pin read refuses a head different from the listed
SHA before sending any labels. The REST assessment and the pin read both require the base from the
list. After every label POST call succeeds, the confirmation checks the listed head SHA.

The labeled-set rereads and the second assessments all run before the pin read. A PR labeled
or a push made after the last labeled-set response and before the POST falls outside that
reread. The pin read is the last read before the first POST on every path, so rereads and second
assessments add no step between the two. They delay the POST, and a later arrival of the same
rate-limited response can make the client retry a call it would otherwise give up on, as
described above.
If the head changes after the pin and a POST adds the label, the label event can be created for
the new head. The approval job can record `success` for that event when the actor is an approver
and the label is still present when the job checks.
Cleanup starts after the label POST calls and the confirmation read. If a label POST generated
a label event, the job may already have recorded approval on the event's head SHA when cleanup
starts. A DELETE can fail, and cleanup can remove a label another approver applied after the pin
read.
An item already confirmed earlier in the run can subsequently move with its label still
attached. The approval status remains tied to the event SHA.
A PR that leaves the queue during the run (its label removed, or the PR closed, merged or
retargeted) keeps counting in the chains until the next run. An item that conflicts only with
that PR is refused. If that PR is still out of the queue, the next run reads the queue without
it. A newcomer carries at most the
100 file paths of the labeled read, so the second assessment does not see a crossing on a later
path, and it counts after every entry of the first assessment's set, not at its place in the
live queue.
A labeled read that lags and still lists the item stops the batch with `already-labeled` even if
the label is already gone: run `approve` again.

Apart from the time of the later requests, described above, the rereads do not change these
limits of `approve`:

- The base tip is fixed at the start of the run, for every assessment.
- The chain probe follows the order of the recorded entries, not the queue's effective order.
  The initial read lists PRs by creation time, while the live queue can start a lane PR first,
  can prefer PRs with green PR checks and otherwise orders by approval time.
- A label POST carries no head SHA condition.
- After a POST that throws, an attempted label can stay on a head that moved.
- A readable but stale or empty label array can hide a label that is on.
- A head that goes from one SHA to another and back between two reads is not seen.
- A retarget after the pin read that keeps the same head is not seen.

### Approval by class

The preceding approval procedure covers `approve` without `--class`. Class approval reads all
open pull requests for its chain and follows the reassessment and cleanup steps below.
Both paths stop on a repeated page or cursor, refuse an item whose chain depends on a labeled
pull request with an unfetched head, and return a usage error when a list's `items` is not an array.

Approval by class ships enabled for L0 only, with at most 10 label attempts per run.
The schema still accepts L1.
Use a `ready` list with `npm run queue -- approve --list <file.json> --class`.
A dry run reads `approvalClasses` from the local
`config/merge-queue/config.json`, or the file selected by `OMNI_QUEUE_CONFIG`, and writes
nothing. A write reads `enabled`, `classes` and `maxPerRun` from
`config/merge-queue/config.json` on the repository's default branch, once, through the contents
API with the ref omitted, after the local preflight and before any comment, label or audit
line. The local block still has to have `enabled: true`, and the run still uses the local mode,
protection flags and approvers. The run refuses, with nothing written, when the default-branch
block is off or absent, or when that read fails (the file is missing, it is not JSON, or
`validateConfig` refuses it, including for a key outside the block). When the local block
differs in `enabled`, `classes` (order counts) or `maxPerRun`, the output says so in one line
and the run uses the default branch's values. Applying the `omni-queue` label in live mode
admits a PR to the queue for landing. Queue startup validates the block. The approval job
checks out the default branch and is the only other runtime consumer of the block.

Both commands use `classifyPull`, defined in
[`scripts/merge-queue/approval-shadow.mjs`](../../scripts/merge-queue/approval-shadow.mjs).
The classes available for automatic approval are:

- **L0** covers changes confined to eligible documentation, changelog fragments or translated
  mirrors, as defined by `L0_CLASSES`. The classifier considers mechanical L0 before the L2
  reasons. A change confined to a translated mirror in `bin/cli/locales/**` remains L0 even
  though `bin/**` is a medium-risk path.
- **L1** covers low-risk changes of at most 1,000 added and deleted lines combined. For changes
  that do not qualify for L0, edits to existing tests or allowlists and medium-risk core paths
  are L2 reasons. Sensitive paths can place a PR in L3. L2 and L3 stay with the owner.

`ready` shows the class in Markdown and writes `class` and `classReasons` for each ready item
in JSON. It uses file metadata from its existing reads. A legacy cache that stores only paths
can use metadata from the already-read GraphQL page. If that metadata fails to cover the file
list, the item is classified L3 with `file-list-incomplete`. Its placement in the ready list
follows the usual rules.

A write invocation requires live mode, an authenticated login in `approvers`, both
`protectedSurfaceFromBase: true` and `landingProtectedCheck: true`, the local block
`enabled: true`, and `enabled: true` on the default branch. An unmet prerequisite
stops the run before the CLI writes any comments, labels or audit records.
`--include-agent-surface` and `--allow-codeql-red` are usage errors with `--class`.

For each selected list entry, in order, the CLI:

1. Reads the PR and its file manifest. It requires the same head and base as the list, the same
   repository for the head branch, the ownership rule from [`ready`](#block-approval-ready-and-approve),
   and a fresh class in the configured set. A class in the list that differs from the fresh one
   stops the item. The CLI checks the PR gates, CodeQL, SonarCloud, mergeability, draft status,
   labels, holds, base blockers, chain, and the protected and agent surfaces. SonarCloud must
   report zero open issues, and the landing diff must be readable.
2. Posts the class approval comment. `commentOnce` appends the marker
   `<!-- omni-queue:class-approved:<head12>:<UTC timestamp> -->` with the time in compact
   `YYYYMMDDTHHMMSSZ` format. Each attempt requires a fresh comment. An existing marker for
   the same head and second stops the attempt.
3. Appends an `attempt` record to `class-approvals.jsonl` in the default ready directory
   (`_artifacts/omni-queue/ready/` in the main checkout). The record includes the time, PR number,
   full head SHA, class and reasons, absolute list path, authenticated login and comment key.
   A failure to append stops the item.
4. Repeats the evaluation with fresh data. The last network reads are the base tip and the
   landing diff pinned to it. The final check reloads the holds file from disk. A failed check,
   a base tip that moved during chain preparation, or a classification that differs from the
   comment stops the item.
5. Creates the repository label `omni-queue-class-<number>-<head12>`, reusing it if GitHub reports
   that it already exists. The pull number keeps two pull requests that share a head from sharing
   a token. The CLI then attaches the queue label and the token to the PR in one request
   and verifies the head with up to three reads. If the head changed, is unreadable, or the
   attachment result is ambiguous, the CLI tries to remove the queue label first. After
   confirmed removal it tries to remove the token from the PR. An unconfirmed removal leaves
   the token available to the approval job. The cap `maxPerRun` counts attachment requests,
   including failed or rolled-back requests.
6. Appends an `outcome` record. The values are `labeled`, `not-labeled` for a stop before attaching
   or a confirmed removal, and `label-state-unknown` for an unconfirmed removal. An unknown state
   gives the invocation a nonzero exit code and the CLI reports that the approval job decides
   by the token. The CLI keeps the comment as a record once it attempts attachment. If it stops
   earlier, it tries to delete its comment and any token it prepared before attachment, and
   reports cleanup failures. A failed outcome append after labeling triggers a removal attempt.

The CLI reports skipped items as `left for the owner` with the reason. A failure after posting a
comment gives the invocation a nonzero exit code. With the local policy off, a write invocation
exits nonzero without applying labels and without reading the default branch. `--dry-run`
previews with the local classes and cap, or with L0, L1 and a cap of 10 when the block is
absent. It does not read the default branch, writes nothing to GitHub and appends no audit
line, so the preview can describe a local policy the write will not use. Like `ready`, it may
fetch git objects into the local repository. The chain checker may also create local objects
or remove legacy `refs/omni-queue-ready/` refs.

A PR carrying a token for another head, for another pull request number, or of the earlier
shape `omni-queue-class-<head12>`, is left for the owner (`stale class token <name>: remove it`)
before any comment. The owner removes that token and tries again. The comment of a successful
attempt records the evaluation. The attached token names this pull request and the evaluated head.

With `approvalClasses.enabled: true` on the default branch, the approval job looks at the PR
labels it already re-reads before recording a queue-label approval by an approver. It accepts
one token `omni-queue-class-<number>-<head12>` only when `<number>` is this pull request and
`<head12>` is the event head. That approval is `success` with `(class)` in the description,
and the job then deletes the token from the repository. It does not remove the queue label.
Any other token of that shape, including one whose number is another pull request, or more
than one, is a rejection. The job comments that the queue label was removed and the pull
request has to be approved again, then removes `config.label` with the App token
(`permission-issues: write` in `.github/workflows/omni-queue.yml`, which covers deleting an
issue label). Only after that removal succeeds, or GitHub reports the label already absent
(404), does it delete the token labels. A failed removal is logged, the tokens stay, and the
result is still `rejected-class-head`, so the next delivery rejects again. The comment is
posted before the removal, so a failed removal leaves a comment that already says the label
was removed. An event with no token of the current shape follows the ordinary approval path.
The earlier shape `omni-queue-class-<head12>` is not a token to the job. With the block absent
or disabled, the job uses the ordinary path even when a token is attached.

Removing `config.label` starts an `unlabeled` delivery of this same approval job
(`pull_request_target`). The concurrency group
`omni-queue-approval-<number>-<label>` has `cancel-in-progress: false`, so the delivery waits
behind the labeled run that is already in progress and then re-reads the labels. In live mode,
while the label is still absent, the job writes commit status `failure`, description
`approval withdrawn by <sender>`, on the event head. The sender is the App bot. That status is
not an approval: eligibility accepts only a `success` from the App, and a pull request without
the queue label is `no-label` before the status is consulted. The job does not put the label
back and does not write `success`. In shadow mode the unlabeled delivery writes nothing. A
later `success` on the same context replaces the failure, because GitHub keeps the newest
status per context.

Limits of the class approval:

- A condition may change after its own read during the second evaluation. At admission the
  tick rechecks that the PR is open on the managed base, draft status, blocking labels,
  release-freeze, approval of the current head by an approver, required PR gates (with the
  base-repair exception), conflicts and protected paths. It checks protected paths again at
  landing. The class CLI checks repository and author ownership, class and list membership,
  computed mergeability, CodeQL holds, SonarCloud, the local holds file, the open `base-red`
  issue and agent paths outside the configured protected surface. The tick uses its own
  base-red pause and recomposes the candidate from current inputs. The list's chain and cap
  apply to the CLI invocation.
- Someone with write access can remove the token before the approval job reads the PR. The
  job then treats the event as an ordinary approval of its head, with the same exposure as
  a hand-applied queue label. A rejection removes the queue label before it consumes the
  token, so a second delivery of that same event finds the label gone and records no status.
  A later hand-applied queue label, with no token of the current shape, is an ordinary
  approval of that new event's head. The default branch must have the policy enabled for the
  job to check the token. A leftover label of the earlier shape `omni-queue-class-<head12>`
  is not a token to the job, so a hand-applied queue label next to one is an ordinary approval.
- The token takes one repository label for the time it takes the job to consume it, typically
  a few seconds when the job runs promptly. A rollback before the job reads the PR or a
  deletion failure can leave the repository label behind. The name includes the pull request
  number, so two pull requests that share a head do not share a token, and deleting one does
  not remove the other.

To disable class approval, set `enabled: false` on the default branch: the job then ignores
tokens, and a write of `approve --class` refuses before it writes. The local file has to be
on as well, or the CLI refuses even earlier, without reading the default branch. To take a
queued PR out of the queue, remove its `omni-queue` label.

## Shadow mode and live mode

- **`shadow`**: the queue composes candidates, runs the full CI on them, bisects and
  classifies exactly as in live mode, but never lands. It does not change a pull request,
  except a class-token rejection while `approvalClasses.enabled` is true: the approval job
  comments and removes the queue label (the `unlabeled` follow-up still writes no status).
  A green candidate produces a `would-land` event; each PR head settled that way is skipped
  until it changes. Use it to compare the batches the queue would land with the merges Mergify
  actually performs.
- **`live`** (the shipped mode): green candidates land through `landing.mode`.
- During shadow, the queue label is `omni-queue`, distinct from Mergify's `queue`, so the two
  never act on the same PR by accident.

### What shadow mode writes, and what it does not

Shadow mode observes. The PRs it reads are the ones Mergify still lands, so it leaves them alone,
apart from the class-token rejection named in the table.

| Shadow mode writes                                                                     | Shadow mode never writes                                                                                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| candidate branches `omni-queue/<base>/…` (pushed, then deleted)                        | a label removal from the tick (culprit, conflict, head changed after the label, head already in the base). The exception is a class-token rejection while `approvalClasses.enabled` is true: the approval job removes the queue label, in shadow too; the `unlabeled` follow-up still writes nothing |
| the state file on `omni-queue-state`                                                   | a comment on a pull request from the tick (culprit, conflict, not eligible, protected surface, frozen base)                                                                                                                                                                                          |
| the dashboard issue: its body, and one comment per stalled episode ([Health](#health)) | a `failure` status when a label is removed: the `approval` job writes nothing for `unlabeled`                                                                                                                                                                                                        |
| a comment on the `base-red` issue when it pauses a base as `base-red`                  | the `repair-not-fixing` and `landed` comments                                                                                                                                                                                                                                                        |
| the `success` approval status when an approver applies a label (the `approval` job)    | a landing, a merge, or any push to a base                                                                                                                                                                                                                                                            |
| a `failure` land status, only as a withdrawal (below the table)                        | a `success` land status of its own (a `bless` an approver dispatches still writes one)                                                                                                                                                                                                               |
| a re-run of the failed jobs of its own candidate (`flaky-rerun`)                       | the "not an approver" comment of the `approval` job: a label from a non-approver is only logged                                                                                                                                                                                                      |

Shadow mode writes a `failure` land status only to withdraw one: on the commits of a batch stored at
the landing stage whose land status is `success` by the rule of [Who lands](#who-lands-landingactor)
or cannot be read (unknown: withdrawn anyway), and on the commits of stored withdrawals
(`landWithdrawals`, `landWithdrawalsOverflow`). Only live mode stores a batch at the landing stage.
A shadow tick stores a withdrawal too, when GitHub refuses its own withdrawal of such a batch, but
every stored withdrawal comes from a batch live mode blessed: a queue that was never live writes
none.

What live mode would have done is recorded instead:

- **Culprit**: the `culprit-found` event is recorded as in live mode and its detail ends with
  `shadow mode: label kept, no comment`.
- **Would-dequeue**: a `would-dequeue` event names the PR, its head and the reason: `base-conflict`
  or `already-in-base` from the composition, or the eligibility reason codes when the rules asked
  for the label to go (`conflicting`, `head-changed-after-label`). One event per head.
- **Not batched again**: a culprit, a base conflict and a head already in the base are remembered
  per head SHA in `shadow.processed`, next to the heads that would have landed. The PR shows up on
  the dashboard as `shadow-processed` until its head changes. A PR the eligibility rules reject
  stays out by its own reason for as long as that reason holds.
- **Merged meanwhile**: Mergify may merge a PR of the batch while the candidate CI runs. When it
  merged the head the candidate tested, the green batch still counts: the `would-land` event ends
  with `merged meanwhile by another path: #N`. A PR merged at another head, closed, or whose
  label or approval went away drops out as in live mode and the rest is recomposed.
- **Live-mode locks**: the first two checks that run before a blessing, the composition and the
  queue-refs protection, run in shadow mode too (see
  [Before the land status is written](#before-the-land-status-is-written)); the base-tip check,
  the landing-attempts limit and the land-token check are live only. Unprotected queue refs do not
  pause shadow mode: the `would-land` detail ends with
  `; live mode would pause: queue refs unprotected (<ref>: <rule>, …)`. The first composition
  mismatch discards and recomposes the candidate in shadow mode too. A second consecutive
  mismatch pauses with reason `error` and retries after the backoff. Neither mismatch records `would-land`.
  A check that cannot run (a git error while recomposing, a failed rules read) does not fail a
  shadow tick: the `would-land` detail ends with
  `; <composition check|queue refs check> could not run (<why>): live mode would fail the tick`,
  where `<why>` is the error on one line, cut to 200 characters.

Removing a label without a `failure` status is safe: without the label the PR is not eligible, a
label put back by someone who is not an approver does not count, and after an approver labels
again only a status created no earlier than 60 seconds before that label approves the head
(`approvalFor` in `scripts/merge-queue/eligibility.mjs`).

`config/merge-queue/config.json` is read from the **default branch** by the workflow, so a mode
change takes effect when it is merged there.

### Before a mode change or a stop

A live tick can leave the land status `success` on commits of a batch that did not land: a tick
that died after the blessing leaves its batch stored at the in-flight stage `landing`, and a
withdrawal GitHub refused is stored in `landWithdrawals` or `landWithdrawalsOverflow` (see
[Who lands](#who-lands-landingactor)). Every later tick withdraws them, in shadow mode too (a
shadow tick sends a batch stored at the landing stage back to `testing` and turns its `success`
into `failure` first), but no tick runs while the kill switch is off. So before switching a live
queue to shadow (or shadow to live), turning the kill switch off or rolling back:

1. Pause each base: `npm run queue -- pause <base> --reason "<text>"`. The pause tick sends a
   batch at the landing stage back to `testing` and withdraws its land status; a paused base's
   ticks still retry the stored withdrawals. A pause that lasts more than 120 minutes raises the
   stalled alert once (see [Health](#health)): expected during a planned change.

   A batch at stage `landing` whose candidate is already the tip of the base did land (its push
   went through and the state save was lost). With `merge-ff`, the pause tick (and a shadow tick
   too) checks that first, logs
   `<batchId> is already the tip of <base>: it landed, its save was lost`, records a `landed`
   event and writes no status on the tip. A batch that did not land is sent back to `testing` and
   its status withdrawn (`omni-queue <batchId>: landing withdrawn (left the landing stage)`).
   With `squash-api` there is no such check: a batch whose merges went through and whose save was
   lost is taken as not landed, so the pause writes `failure` on its PR heads (already merged:
   harmless) and no `landed` event is recorded (see the known limits in
   [Red candidates](#red-candidates-classification-base-check-bisection)). Compare the PRs of a
   batch at stage `landing` with the base first if the history matters.

2. Check that no batch is at stage `landing` (`npm run queue -- status --base <base>` prints
   `stage <stage>` for the batch in flight) and that both `landWithdrawals` and
   `landWithdrawalsOverflow` are empty: the fields are absent from `state/<sanitized-base>.json` on
   `omni-queue-state` (an empty list leaves no field). While entries remain, wait for the next ticks
   to retry them and check again: ticks visit a paused base, and a base that stores withdrawals,
   through its open dashboard issue (see [State](#state)). Also read `paused.detail` in
   that file for the words `Kept nowhere (both lists full)`, and the history
   (`npm run queue -- history --base <base> --limit 200`, every stored event, each cut at 200
   characters there; the whole detail is in `history[]` of the same file) for `error` events that
   start with `landWithdrawals is full`: each commit named after those words may still carry the
   App's `success` (see [Paused: landWithdrawals is full](#paused-landwithdrawals-is-full)). Your
   own pause of step 1 keeps those words of the pause it replaced, so they stay in `paused.detail`.

3. Only then make the change. After a mode change, resume each base
   (`npm run queue -- resume <base>`). A resume is refused while `landWithdrawalsOverflow` holds
   entries (see [CLI](#cli)): wait until it is empty.

## Kill switch

Every job of `.github/workflows/omni-queue.yml` is skipped unless the repository variable
OMNI_QUEUE_ENABLED is exactly `true` (Settings → Secrets and variables → Actions → Variables).
Setting it to anything else stops new ticks from being admitted: nothing new is composed, a
candidate still waiting on its CI stops being followed, and a `bless` dispatch is skipped like any
other run. It is not an immediate stop: the variable is read only when a job starts, so a tick
already running (and possibly one already pending) finishes and can still land a green candidate.
Pause the base first (`npm run queue -- pause <base>`) and check that no batch is at stage
`landing` and that `landWithdrawals` and `landWithdrawalsOverflow` are empty (see
[Before a mode change or a stop](#before-a-mode-change-or-a-stop)): with the variable off no tick
runs, so nothing withdraws a land status left by a tick that died.
Then flip the variable, cancel the in-progress and pending `omni-queue` runs in the Actions tab,
and confirm with `npm run queue -- history` and the base tip that nothing landed after the cut.
Forks never inherit repository variables.

The same variable gates `.github/workflows/omni-queue-watchdog.yml`: with the kill switch off the
watchdog does not run either, and an issue it opened stays as it is.

The workflow and the orchestrator must exist on the **default branch**: `schedule`,
`workflow_run` and `pull_request_target` always run the default branch's copy of the workflow.

`pull_request_target` fires for every pull request of the repository, and each job mints an App
token, so the jobs' `if:` keep only the events the queue cares about. The `approval` job starts
only when the label added or removed is `label` or `protectedApprovalLabel`. A pull request event
starts a tick only when that label is one of those two, one of `blockLabels` or one of the two
`lanes` labels, when the pull request carries the queue label, or when the event is the merge of
a pull request (a base moved). Both jobs run only for pull requests whose base starts with
`release/v`: the queue manages release bases only, and no App token is minted for any other pull
request. A label on, or a push
to, a pull request that is not queued starts nothing.

The 5-minute `schedule` trigger only acts on `cheaper-inference/OmniRoute`: both jobs skip a
scheduled run in any other repository (a fork, or the sandbox used for the rehearsal). There,
ticks come from the pull request events above, from a candidate's CI finishing (`workflow_run`),
and from a manual "Run workflow". GitHub may also take a long time to start a cron in a new
repository (none fired during the first hour of the rehearsal sandbox), so the cron is a safety
net, never the main driver: a batch whose window has passed is composed by the next
queue-relevant pull request event, the next candidate CI completion or a manual tick.

## Actions event policy (`pull_request_target` in public repositories)

The `approval` job runs on `pull_request_target`: it is the only trigger that gives a labeled fork
PR a job with the App secrets, and the job never checks out PR code. GitHub announced that **from
December 2, 2026, `pull_request_target` is blocked by default in public repositories** unless an
Actions policy explicitly allows it, with brownouts before that date
([changelog](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2),
[docs](https://docs.github.com/en/actions/how-tos/administer/control-workflow-execution)). A blocked
run does not execute: it ends with the status `Startup failure`, no jobs and an error annotation.
With no jobs it has no check run either, so it does not appear among the pull request's checks,
only in the Actions tab.

Blocked approvals fail closed: no status is written, so no labeled PR becomes eligible and the
queue lands nothing. To run the queue in a public repository, the owner creates an Actions policy
(Settings → Actions → Policies, or the organization's) that targets only the workflow file
`.github/workflows/omni-queue.yml` and allows its events. Policy rules are an allowlist, so list
every trigger of the workflow, not only `pull_request_target`: `pull_request_target`, `schedule`,
`workflow_dispatch` and `workflow_run`. The rehearsal sandbox runs with exactly this policy,
created through the REST API by a repository admin (Team plan):

```bash
gh api -X POST -H "X-GitHub-Api-Version: 2026-03-10" \
  repos/cheaper-inference/OmniRoute/actions/policies --input policy.json
```

```json
{
  "name": "Allow omni-queue workflow events",
  "enforcement": "active",
  "conditions": {
    "workflow_path": { "include": [".github/workflows/omni-queue.yml"], "exclude": [] }
  },
  "rules": [
    {
      "type": "restrict_action_events",
      "parameters": {
        "allowed_events": ["pull_request_target", "schedule", "workflow_dispatch", "workflow_run"]
      }
    }
  ]
}
```

The policy only targets the queue workflow: `ci.yml`, `quality.yml` and every other workflow keep
running as before.

## Installing the GitHub App

The queue pushes with a GitHub App installation token: refs pushed with the `GITHUB_TOKEN` do not
trigger workflows, so a candidate pushed with it would never get CI. Creating the App is an owner
action.

1. Organization settings → Developer settings → GitHub Apps → **New GitHub App**.
2. **GitHub App name**: `omni-queue`. The slug must match `appSlug` in
   `config/merge-queue/config.json` (the queue trusts statuses created by `<appSlug>[bot]`); if the
   name is taken, change `appSlug` to the slug GitHub assigns.
3. **Homepage URL**: the repository URL. **Webhook**: untick "Active" (the queue needs no webhook).
4. **Repository permissions**:

   | Permission      | Access         | What the queue does with it                                                                                                                                                                                                                                                                                                                                                |
   | --------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Contents        | Read and write | tick: push candidate branches, read and write `state/<base>.json` on `omni-queue-state`, delete candidate branches, read base tips and commits; with `landing.actor: "app"`, the landing push or merges too. approval: read                                                                                                                                                |
   | Pull requests   | Read and write | tick: read each queued PR (head, base, files, mergeability); write: only the per-PR merge of `squash-api` with `landing.actor: "app"` (`PUT /repos/{owner}/{repo}/pulls/{n}/merge`). Labels and comments on PRs go through the issues endpoints. With the shipped config (`owner`, `merge-ff`) no call of the App uses write here. approval: read the PR                   |
   | Issues          | Read and write | tick: the dashboard issue and its stalled comment, comments on the `base-red` issue, the tree-divergence issue, reading `release-freeze` issues and PR timelines, removing labels from and commenting on PRs (live mode only); with `voice: "owner"` the App makes these writes only when the owner's token is missing or refused. approval: the "not an approver" comment |
   | Commit statuses | Read and write | approval: write `omni-queue/approval` and `omni-queue/protected-approval`. tick: read them, write and withdraw the land status, `bless`                                                                                                                                                                                                                                    |
   | Workflows       | Read and write | tick: push a candidate (and, with `landing.actor: "app"`, land it) when a PR of the batch changes a file under `.github/workflows/`                                                                                                                                                                                                                                        |
   | Checks          | Read-only      | tick: the check runs and annotations of a candidate, and the PR gates of a PR head                                                                                                                                                                                                                                                                                         |
   | Actions         | Read and write | tick: list the workflow runs of a candidate ref and of a PR head (read); re-run the failed jobs of a red candidate (write, `flakyReruns`)                                                                                                                                                                                                                                  |
   | Metadata        | Read-only      | always granted                                                                                                                                                                                                                                                                                                                                                             |

   Each job mints its token with only part of this (the `approval` job: contents and pull requests
   read, issues and statuses write; the `tick` job: everything above). The tick also reads the
   rules GitHub enforces on `omni-queue-state` and on a candidate ref
   (`GET /repos/{owner}/{repo}/rules/branches/{branch}`); a sandbox rehearsal on 2026-11-15 showed
   that its token can.

   No organization or account permissions. No events to subscribe to. **Workflows** is needed
   because GitHub refuses a push that adds or changes a file under `.github/workflows/` unless the
   token has that permission: without it, every candidate (and every `merge-ff` landing) that
   contains a PR touching a workflow would be rejected. **Actions** write lets the tick re-run the
   failed jobs of a red candidate (`flakyReruns`), and the `tick` job of the workflow asks for it
   when it mints the App token (`permission-actions: write`). Grant "Actions: Read and write" to
   the App, and accept the new permission on the installation, **before** a tick runs with this
   version of the workflow: before OMNI_QUEUE_ENABLED is set or, where the queue is already
   enabled, before this version reaches the default branch. In the other order GitHub refuses to
   mint the tick's token (HTTP 422 for the job's whole permission set, measured on 2026-11-17), and
   every tick fails at that step, not only the re-run. The watchdog does
   not use the App: its workflow's own token has `contents: read`, `issues: write` and
   `pull-requests: read`.

5. **Where can this GitHub App be installed?** → "Only on this account". Create the App and note
   the **Client ID** and the numeric **App ID** shown on its page. The workflow mints the token with
   the Client ID (the secret OMNI_QUEUE_APP_CLIENT_ID, step 8); the numeric App ID is used only
   by `scripts/merge-queue/apply-ruleset.mjs --app-id` (see [Ruleset](#ruleset)) and is not a
   secret of the workflow.
6. **Private keys** → "Generate a private key". A `.pem` file downloads. It is the key of the
   production environment and of nothing else: keep it in the vault and delete the local copy after
   step 8. When you create it, revoke every other key of the App that was ever stored anywhere else
   (a rehearsal repository, a repository-level secret, a file).
7. **Install App** → the organization → "Only select repositories" → the production repository.
   Shadow mode already needs the App there: both jobs mint its token.

   **One App per repository that holds its key.** An App's private key is valid for every
   installation of that App: whoever holds it can mint a token for any repository the App is
   installed on. So a rehearsal repository gets a GitHub App of its own, never this one. If one App
   is shared for a while, the key stored in the rehearsal repository is a way into production: it
   can write the land status on any commit of the production repository. Before `mode: "live"` the
   App's key exists in this repository's `omni-queue` environment only (see [Cut-over and
   rollback](#cut-over-and-rollback), step 9).

8. In the repository, create the environment `omni-queue` (Settings → Environments → New
   environment) and its configuration:

   ```text
   Environment omni-queue
     Deployment branches: "Selected branches and tags", ONE rule: the default branch,
                          by its exact name (for example release/v3.8.55), never a pattern
     Required reviewers:  none
     Secrets:             OMNI_QUEUE_APP_CLIENT_ID     the Client ID from step 5
                          OMNI_QUEUE_APP_PRIVATE_KEY   the full contents of the .pem from step 6
                          OMNI_QUEUE_LAND_TOKEN        the owner's fine-grained token (see below)
                          OMNI_QUEUE_SIGNING_KEY       optional: the owner's SSH signing key, only
                                                       for landing.signing "ssh" (see Signed merge
                                                       commits)
   Repository variable (Settings → Secrets and variables → Actions → Variables)
                          OMNI_QUEUE_ENABLED           "true" only when the queue should run
   ```

   The secrets live in the environment, **not** at repository level (see
   [Before OMNI_QUEUE_ENABLED is set](#before-omni_queue_enabled-is-set) for the order, and for
   deleting repository secrets of the same names). `OMNI_QUEUE_LAND_TOKEN` is a fine-grained
   personal access token of the owner, limited to this repository, with the permissions Contents:
   read and write, Pull requests: read and write, and Workflows: read and write, valid for 90 days;
   write the expiry date down and rotate it before then. GitHub requires the Workflows permission
   for a push of commits that change files under `.github/workflows/`, and the landing is made with
   this token: without it, the landing of every batch that touches a workflow is refused. The token
   is optional while the queue runs in shadow mode (see [Who lands](#who-lands-landingactor)),
   unless `voice` is `owner`.

   With `voice: "owner"` ([Who speaks](#who-speaks-voice)) the same token also needs **Issues: Read
   and write**: opening and updating an issue (the dashboard, the tree-divergence issue) and
   commenting on an issue (the dashboard, the `base-red` issue) are Issues endpoints. Comments on
   pull requests and the removal of a label from a pull request are already covered by Pull
   requests: Read and write. GitHub's table of
   [permissions required for fine-grained personal access tokens](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens)
   lists `POST /repos/{owner}/{repo}/issues` under Issues (write) only;
   `PATCH /repos/{owner}/{repo}/issues/{issue_number}`,
   `POST /repos/{owner}/{repo}/issues/{issue_number}/comments`,
   `DELETE /repos/{owner}/{repo}/issues/comments/{comment_id}` and
   `DELETE /repos/{owner}/{repo}/issues/{issue_number}/labels/{name}` under both Issues (write) and
   Pull requests (write), marked as needing additional permissions, which on an issue are Issues.
   The tick also reads the owner's login with `GET /user`, which that table does not list. A
   missing permission is a 403: the write is made by the App (see [Who speaks](#who-speaks-voice)),
   and the `error` event names it.

   Both jobs of `.github/workflows/omni-queue.yml` declare this environment with
   `deployment: false`: they get its secrets and its branch policy, and no deployment record is
   created per run.

   **Why the branch policy admits the default branch only.** `schedule`, `workflow_run` and
   `pull_request_target` always run the copy of the workflow on the default branch, but
   `workflow_dispatch` runs the workflow file of the ref it is dispatched on. With a pattern such as
   `release/v*`, anyone with write access could create a matching branch carrying an edited
   workflow, dispatch it and read the App's private key. That key is the root of trust of the
   status door (see [Ruleset](#ruleset)): whoever holds it can write the land status on any commit.
   With the default branch as the only admitted ref, a run from any other branch is refused by the
   environment before a step starts.

   That policy does not stop the queue from serving a pull request whose base is another managed
   release branch: a `pull_request_target` run is evaluated against the default branch, whatever the
   pull request's base. This was rehearsed in the sandbox repository on 2026-11-15, with one branch
   rule naming the default branch: a pull request into another release branch got the queue label,
   and the `Approval` job ran in the environment and wrote the approval status with the App. In the
   same rehearsal both jobs declared the environment with `deployment: false`, used its secrets, and
   no deployment record was created in the repository.

   **Release rollover.** The rule names a branch, so it changes whenever the default branch changes.
   Do it in this order:

   1. apply the door to the new release branch (`--kind release --base <new branch>`, see
      [Ruleset](#ruleset));
   2. make the new branch the default branch;
   3. replace the environment's branch rule with the new branch's exact name (replace it, never add
      a second rule);
   4. delete the door ruleset of the previous (frozen) release branch. With the environment
      admitting only the new branch, even a manual `bless` cannot write `omni-queue/land` for the
      frozen branch, so its door would block the release captain's closing commits. The ruleset
      "Protect release branches" still prevents deletion and force-push, and only the release
      captain merges there during the freeze.

   The new branch must have its door before it becomes the default branch or is admitted by the
   environment. Without the door, anyone with write access could push an edited `omni-queue.yml`
   there, and the next scheduled run would read the App's private key.

9. Create the labels if they do not exist yet: the queue label (`label`, `omni-queue`), the
   protected-paths approval label (`protectedApprovalLabel`, `protected-approved`), the two lane
   labels (`lanes.hotfixLabel`, `omni-queue-hotfix`; `lanes.baseRepairLabel`,
   `omni-queue-base-repair`) and the dashboard label (`omni-queue-dashboard`, fixed in
   `scripts/merge-queue/contracts.mjs`). The queue also reads labels it does not own:
   `blockLabels`, `release-freeze` and `base-red`.

The workflow mints a short-lived token per job with `actions/create-github-app-token` and narrows
it to what that job needs (the `approval` job writes statuses and comments only).

### Before OMNI_QUEUE_ENABLED is set

The environment is a prerequisite of enabling the queue, shadow mode included, not a step of the
cut-over. Both jobs of the workflow name the environment `omni-queue` and read the App's credentials
from it, and a run only happens while OMNI_QUEUE_ENABLED is `true` (the `if:` of both jobs). In
this order:

1. create the environment `omni-queue` with its deployment-branch policy (the default branch, by
   exact name, step 8 above);
2. put its secrets in it: OMNI_QUEUE_APP_CLIENT_ID and OMNI_QUEUE_APP_PRIVATE_KEY, and
   `OMNI_QUEUE_LAND_TOKEN`. A shadow run never lands, so it works without the land token, but a live
   landing needs it: have it in place at the latest before `mode: "live"`, and before `voice` is
   set to `owner` (shadow mode writes the dashboard issue with it). OMNI_QUEUE_SIGNING_KEY only
   before `landing.signing` is set to `ssh`;
3. check that the App's installation has every permission of step 4 above, Actions: Read and
   write included, and that the labels of step 9 exist;
4. in a public repository, create the Actions policy that allows the events of
   `.github/workflows/omni-queue.yml` (see
   [Actions event policy](#actions-event-policy-pull_request_target-in-public-repositories)).
   Shadow mode needs it too: the `approval` job runs on `pull_request_target`, and without its
   approval statuses no PR becomes eligible;
5. apply the ruleset of the queue's own refs (see [Ruleset](#ruleset)); on the production
   repository:
   `OMNI_QUEUE_ALLOW_PRODUCTION_RULESET=1 node scripts/merge-queue/apply-ruleset.mjs --kind queue-refs --repo cheaper-inference/OmniRoute --app-id <app-id>`.
   This is needed in shadow mode too. Every tick loads the state document of `omni-queue-state` as
   it is (a pause, a batch in flight, stored withdrawals) and follows the candidate ref that
   document names (see [Before the land status is written](#before-the-land-status-is-written)).
   Without the ruleset anyone with write access can plant either: in shadow mode that falsifies what
   shadow measures before live, and the same plants are what the composition check and the refs
   check stop in live mode. The App is already the only legitimate writer of `omni-queue-state` and
   `omni-queue/**`, so shadow mode is not affected;
6. only then set OMNI_QUEUE_ENABLED to `true`. The same variable turns on the watchdog workflow.

This cannot be left to GitHub: a job that names an environment that does not exist makes GitHub
create it with no branch policy, and the first run would then read the secrets in an unprotected
environment.

**If the queue is already enabled with a workflow version that has no `environment:`** (the secrets
are at repository level), do 1 and 2 first, before the change that adds `environment:` reaches the
default branch. After the first successful run in the environment, delete the repository-level
secrets of the same names.

**If the environment still holds `OMNI_QUEUE_APP_ID`** from a workflow version that minted the
token with the numeric App ID: add OMNI_QUEUE_APP_CLIENT_ID before the change that reads it
reaches the default branch, and delete `OMNI_QUEUE_APP_ID` from the environment after the first
successful run. The numeric id stays useful only on your machine, for `apply-ruleset.mjs`.

**What the security design assumes**, in one place:

- the environment `omni-queue` exists before the first run of the workflow;
- it has one deployment-branch rule, of type branch, naming the default branch by its exact name;
- no repository-level secret has the name of one of its secrets;
- the App's private key is stored in no other repository (a rehearsal repository has an App of its
  own);
- the ruleset of the queue's own refs (`omni-queue refs protection`) is active before
  OMNI_QUEUE_ENABLED is set.

## Ruleset

Two templates under `config/merge-queue/` are applied by `scripts/merge-queue/apply-ruleset.mjs`,
one per `--kind`.

**`ruleset.release.json`** (`--kind release`, the default) is the door of **one** release branch,
named `omni-queue release protection: <base>`:

- `deletion` and `non_fast_forward`;
- **no `pull_request` rule** and **no bypass actor**: nobody, the owner's admin role and the App
  included, puts a commit on the branch unless the commit carries the land status;
- `required_status_checks` with **one** check only: the context `landing.statusContext` (default
  `omni-queue/land`), pinned with `integration_id` to the queue's GitHub App (`--app-id`), so a
  status of that name written by anyone else does not count. Not strict, and the ruleset does not
  require the PR's own checks: the queue reads them before a PR enters a batch
  (`prChecksRequired`) and validates the candidate before it lands.

The queue's App writes the land status on the commit it is about to land, and `bless` writes it on
one chosen commit (see [Land status and manual bless](#land-status-and-manual-bless)). The landing
push or merge is then made as `landing.actor`. The App's private key is therefore the root of trust
of the door, which is why it lives in a protected environment (see
[Installing the GitHub App](#installing-the-github-app)).

**`ruleset.queue-refs.json`** (`--kind queue-refs`) protects the queue's own refs,
`omni-queue-state` and `omni-queue/**`, with the fixed name `omni-queue refs protection`. It has the
rules `creation`, `update`, `deletion` and `non_fast_forward`, and one bypass actor: the App
(`Integration`, bypass mode `always`). Only the App creates, updates or deletes the state branch and
the candidate branches. Its include patterns are `refs/heads/omni-queue-state` and
`refs/heads/omni-queue/**/*`: in GitHub's ruleset patterns a trailing `**` matches one path segment
only, and a candidate ref has two (`omni-queue/<base>/<batchId>-<sha12>`), so `omni-queue/**` left
the candidates unprotected (measured against GitHub on 2026-11-15); do not simplify the pattern.
Two consequences:

- once it is applied, a candidate rehearsal can only be started through `workflow_dispatch` of the
  `omni-queue` workflow: a user token can no longer push an `omni-queue/**` ref;
- a commit by hand on `omni-queue-state` (see [State](#state)) and the deletion of leftover
  candidate branches (see [Cut-over and rollback](#cut-over-and-rollback)) need the ruleset to be
  disabled first.

Rulesets stack, and **a ruleset's bypass list only covers that ruleset's own rules**. Two other
repository rulesets still match release branches. The table also records the former default-branch
ruleset for rollback.

| Ruleset (id)                                           | Matches                | Rules                                                                                                                                       | Effect on the landing push                                                                                                                                                                                                                  |
| ------------------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Protect release branches" (15605329)                  | `refs/heads/release/*` | `deletion`, `non_fast_forward`                                                                                                              | None: nobody can delete or force-push a release branch, and the landing push is a fast-forward.                                                                                                                                             |
| "Require PR on default branch" (21899981)              | `~DEFAULT_BRANCH`      | `pull_request`, no bypass actors                                                                                                            | **Rejected it** on whichever release branch was the default branch (the active release): it had no bypass actor, and a ruleset of ours could not lift it for the landing actor.                                                             |
| "Require green gates on the active release" (27616259) | `~DEFAULT_BRANCH`      | `required_status_checks`: `Gate / CI` and `Gate / Quality`, pinned to GitHub Actions (`integration_id` 15368), not strict; no bypass actors | None: the landing push (`merge-ff`) pushes the candidate itself, and the queue lands a candidate only after its verdict saw both checks green on it from GitHub Actions. The landing-path check accepts it and prints it as an `info` line. |

The status door replaced "Require PR on default branch" at cut-over (see
[Cut-over and rollback](#cut-over-and-rollback)). If that ruleset is restored, the landing-path
check below reports it.

`apply-ruleset.mjs` creates the ruleset, updates it when its normalized content drifted, or leaves
it alone, printing a readable diff:

```bash
# preview: prints the diff and the REST body, writes nothing
node scripts/merge-queue/apply-ruleset.mjs --base release/v3.8.55 --dry-run \
  --repo <owner>/<rehearsal-repo> --app-id <app-id>

# apply the door of one release branch on the rehearsal repository
node scripts/merge-queue/apply-ruleset.mjs --base release/v3.8.55 \
  --repo <owner>/<rehearsal-repo> --app-id <app-id>

# apply the ruleset of the queue's own refs (no --base)
node scripts/merge-queue/apply-ruleset.mjs --kind queue-refs \
  --repo <owner>/<rehearsal-repo> --app-id <app-id>
```

- `--kind` is `release` (the default; `--base` is required) or `queue-refs` (takes no `--base`).
- `--repo` defaults to `GITHUB_REPOSITORY`, `--app-id` to the environment variable
  `OMNI_QUEUE_APP_ID` of the shell that runs the script. It is the numeric App ID, not the Client
  ID the workflow uses, and it is not a secret of the workflow. A real apply of
  either kind without an App id is refused: the id pins the land status to the App (release) or is
  the only bypass actor of the queue's refs (queue-refs). A `--dry-run` without it warns and leaves
  that part out of the preview.
- The land status context and the landing actor come from `config/merge-queue/config.json`
  (`landing.statusContext`, `landing.actor`).
- The token comes from `GITHUB_TOKEN`, else from `gh auth token`; it needs administration access
  to the repository.
- **Production lock**: a real apply of either kind on `cheaper-inference/OmniRoute` (or its old
  name `diegosouzapw/OmniRoute`) is refused unless `OMNI_QUEUE_ALLOW_PRODUCTION_RULESET` is `1`.
  The `--repo` string is checked before any API call; before any write the repository is also
  resolved through the API (`GET /repos/{repo}`, which follows renames and transfers) and the
  check repeats on the returned full name. `--dry-run` is always allowed.
- **Landing-path check** (`--kind release` only): after the apply (or the preview) it reads every
  rule GitHub enforces on the branch (`GET /repos/{repo}/rules/branches/{base}`, all pages, org
  rulesets too) and lists the rules from **other** rulesets that would reject the landing push
  (`pull_request`, `required_status_checks`, `update`, `required_linear_history`,
  `required_signatures`, and the other types in `LANDING_BLOCKING_RULE_TYPES`) because the landing
  actor is not a bypass actor of that ruleset. For `landing.actor: "app"` the App must be an
  `Integration` bypass actor in mode `always` or `exempt`; for `"owner"` the repository admin role
  (`RepositoryRole` 5) or `OrganizationAdmin` in mode `always`. On `--dry-run` this is a warning;
  on a real apply the script exits `1`, after writing its own ruleset, until those rulesets are
  fixed. Its hint is to remove them: the status door replaces them. Rules whose ruleset is not
  readable with the token count as not bypassed. One exception, whoever lands: a
  `required_status_checks` rule the candidate already satisfies does not block. GitHub lets a
  commit reach a branch under such a rule when it was pushed to another branch first and its checks
  passed there, and the landing pushes the candidate whose checks the queue's verdict saw green. The
  rule is accepted only when `strict_required_status_checks_policy` is `false`, it has no parameter
  other than that one, `do_not_enforce_on_create` and `required_status_checks`, and every required
  check has only `context` and `integration_id`, with a context listed in `requiredChecks`
  (compared exactly) and an `integration_id` that is absent, `null` or 15368 (GitHub Actions, the
  only app whose run turns a required check green in the queue's verdict). Each accepted rule is
  printed as an `info` line naming its ruleset, and it never changes the exit code. A strict rule,
  a check outside `requiredChecks` or a check pinned to another app still blocks.
- Exit codes: `0` ok, `1` failure (API error, or a foreign rule blocks the landing push), `2` usage
  error or refused.
- Run `--kind release` once per new release branch, after the branch is cut and before it becomes
  the default branch (see the release rollover in
  [Installing the GitHub App](#installing-the-github-app), step 8), and `--kind queue-refs` once
  per repository, before the queue is enabled.

## Land status and manual bless

**The land status** is the commit status `landing.statusContext` (`omni-queue/land` by default).
The release ruleset requires it in `success`, from the queue's App, on the commit that reaches the
branch.

- **Who writes it.** The queue's App, through the tick's own App client (never the land token).
  The tick writes `success` right before it lands: on the candidate with `merge-ff`, on each PR
  head with `squash-api` (the `land-blessed` event). If the landing does not complete, the tick
  turns the status of the same commits into `failure`. `bless` (below) is the only other writer.
  In shadow mode nothing lands, so no batch is blessed (a `bless` still writes `success`, in any
  mode). A shadow tick writes `failure` only to withdraw a `success` that live mode left before a
  switch to shadow (see [Before a mode change or a stop](#before-a-mode-change-or-a-stop)); a
  queue that was never live reads and writes no land status for its batches.
- **Who reads it.** The release ruleset. The queue's own verdict on a candidate reads no commit
  status at all (see [Accepting a candidate](#accepting-a-candidate)).

### Before the land status is written

The tick trusts two things it reads back from the repository: the batch in flight on
`omni-queue-state` and the candidate commit under `omni-queue/**`. Before a green batch is blessed
(and, in shadow mode, before it is recorded as `would-land`), after its pull requests are re-read
(see [Eligibility](#eligibility)), the tick checks, in this order:

1. **The candidate is the composition of the stored batch** (`verifyComposition` in
   `scripts/merge-queue/land.mjs`, live and shadow). The first-parent chain from the stored base to
   the candidate holds one queue merge commit per pull request (stacked pull requests excepted),
   with the `Omni-Queue-PR` and `Omni-Queue-Head` trailers and the second parent the batch names,
   and nothing else. Each merge commit's tree must be what its two parents merge to: the tick
   recomposes it with `git merge-tree`, the call the composition makes. Each merge commit must also
   carry exactly one `Omni-Queue-Base`, equal to the stored base: the candidate's CI takes its base
   from that trailer (`scripts/merge-queue/candidate-base.mjs`), and a second line with that key, in
   any paragraph of the message, is a mismatch (the queue never writes two). The tick reads each
   commit's whole message, as the CI does: output of `git log` that does not split into whole
   commits is a mismatch too, never skipped. With `squash-api` the candidate's tree must
   also be the stored one. The check does not compare the subject line, the other trailers
   (`Omni-Queue-Author`, `Omni-Queue-Target`, `Omni-Queue-Batch`) or the commits' author and
   committer. A mismatch discards the candidate before any blessing, landing or `would-land`.
   The tick records a `composition-mismatch` event. On the first consecutive mismatch it
   recomposes from the revalidated heads on the current base. On the second, it pauses with
   reason `error`. The event starts with this detail:

   ```text
   the stored in-flight batch <batchId> does not match its candidate <sha12>: <what differs> (state tampering or corruption)
   ```

   For a tree, `<what differs>` reads
   `merge commit <sha12> of #<n>: tree <sha12>, recomposing gives <sha12 or conflict>`. For the
   base trailer it reads
   `merge commit <sha12> of #<n> carries Omni-Queue-Base <sha12>, the batch's base is <sha12>`,
   `merge commit <sha12> of #<n> carries no Omni-Queue-Base trailer`, or
   `merge commit <sha12> of #<n> carries <count> Omni-Queue-Base trailers`. A chain that cannot be
   read reads `the first-parent chain cannot be read as whole commits` or
   `the first-parent chain cannot be read past commit <n>`.

   A git error while recomposing (an object the tick's scratch repository cannot fetch) is not a
   mismatch. In live mode it fails the tick, which blesses nothing (the next tick checks again). In
   shadow mode the tick goes on and the `would-land` detail ends with
   `; composition check could not run (<why>): live mode would fail the tick`.

2. **GitHub protects the queue's refs** (`readQueueRefsProtection` in
   `scripts/merge-queue/refs-guard.mjs`). The tick reads the rules GitHub enforces on
   `omni-queue-state` and on the batch's candidate ref
   (`GET /repos/{owner}/{repo}/rules/branches/{branch}`, once per tick) and requires `creation`,
   `update` and `deletion` on both: the rules of the `omni-queue refs protection` ruleset (see
   [Ruleset](#ruleset)). In live mode, when one is missing, nothing is blessed and the base is
   paused with reason `error`:

   ```text
   queue refs are not protected (<ref>: <rule>, …): not blessed, not landed; apply apply-ruleset.mjs --kind queue-refs, then resume
   ```

   The `queue-refs-protected` probe checks those same refs again and resumes the base when they
   are protected. The newly composed candidate's own ref is checked before blessing. In shadow
   mode nothing pauses: the `would-land` detail ends with
   `; live mode would pause: queue refs unprotected (<ref>: <rule>, …)`. A failed read is never
   taken for protected or unprotected. In live mode it fails the tick (the next tick reads again);
   in shadow mode the `would-land` detail ends with
   `; queue refs check could not run (<why>): live mode would fail the tick`.

3. **The base tip is the stored base** (live mode only). The tick reads the base tip once, at the
   start of the landing, and it must equal the base the batch was composed on: a stored base that
   is not the tip (planted in the state, or rewound away) would otherwise let a blessed candidate
   carry it into the branch by a manual fast-forward. If the base moved, nothing is blessed: a
   `land-rejected` event with the detail
   `base moved: base <base> is at <tip>, expected <stored base>; recomposing`, and the same pull
   requests are composed on the tip. If the base branch does not exist, the base is paused with
   reason `error` and the detail `base <base> not found: not blessed, not landed`.

Then, in live mode only, the landing-attempts limit (see [Who lands](#who-lands-landingactor)) and
the land token are checked, the landing stage is saved and the land status is written. Shadow mode
judges a batch on its stored base: there the base moves all the time and nothing lands.

A manual bless does none of this: it does not use the batch in flight, and the approver chooses
the commit.

**Manual bless** is the explicit exit for a commit that has to reach a release branch without going
through a batch. It writes the land status on one commit of your choosing.

```bash
npm run queue -- bless release/v3.8.55 --sha <40-hex sha> --reason "sync-back of main"
```

The CLI takes the base as a positional argument. It dispatches the `omni-queue` workflow with
`action=bless` (from the Actions tab you fill the workflow inputs `base`, `action`, `sha` and
`reason` yourself; the tick receives them as `--base`, `--action`, `--sha` and `--reason`) and
waits for the `manual-bless` event of that SHA before it reports the bless as applied. It needs
OMNI_QUEUE_ENABLED to be `true`, like any run of the workflow.

Dispatch a bless through the CLI, not from the Actions tab. The run waits in the tick's concurrency
group (`omni-queue-tick`), where GitHub keeps one pending run: a newer tick can replace the pending
bless, and that run ends `cancelled` without writing anything. The CLI sees it, dispatches the bless
again and keeps waiting for the `manual-bless` event; a bless dispatched by hand is lost the same
way and nobody dispatches it again (see [CLI](#cli)).

The tick checks, in this order, **before anything is written**:

1. both the person who dispatched the run (`github.actor`, passed to the tick as `GITHUB_ACTOR`) and
   the person who triggered this run of it (`github.triggering_actor`, passed as
   `GITHUB_TRIGGERING_ACTOR`) are in `approvers`. They differ on a re-run, which keeps the inputs of
   the original dispatch; when either variable is missing the bless is refused;
2. `--sha` is a full 40-hex, lower-case commit SHA;
3. a reason is given (whitespace is collapsed);
4. the repository's Git commits endpoint (`GET /repos/{owner}/{repo}/git/commits/{sha}`) returns a
   commit with that SHA. The check proves that GitHub can read the commit through this repository,
   not that the commit is on one of its branches.

The base (the CLI's positional argument, the `base` input of the workflow) must also be matched by
`bases`. A refused bless writes nothing: no status, no event, no state change, and it does not count
as a failed tick. The run ends failed and the CLI reports that the run ended without applying
the bless.

An accepted bless:

- writes `omni-queue/land` in `success` on that commit, with the description
  `manual bless by @<login>: <reason>` (cut to GitHub's 140 characters), or
  `manual bless by @<dispatcher> (re-run by @<re-runner>): <reason>` when the two logins differ;
- records a `manual-bless` event in the base's history (`npm run queue -- history`) with the SHA,
  the login and the reason, and saves the state;
- drops a stored withdrawal of that commit from `landWithdrawals` and `landWithdrawalsOverflow`
  (otherwise the next tick would turn the blessing into `failure`), and touches nothing else: no
  in-flight batch, no pause, no pull request, no dashboard.

After it, **you** push or merge that commit yourself. The queue lands nothing for a bless, and the
rules of the release ruleset that stay (`non_fast_forward`, `deletion`) still apply, so a push has
to be a fast-forward of the branch. The commit is not validated by the queue: the bless is a
maintainer's decision, not a CI verdict.

The three uses:

- **Hotfix**: a commit that cannot wait for a batch.
- **Sync-back landing**: the `main → release/vX+1` merge commit, pushed as the merge commit it
  already is (see AGENTS.md → "Sync-back landings are merge commits, never squash").
- **Base repair**: a fix to a red base that the maintainer lands directly instead of through a
  batch.

A bless works in shadow mode and while the base is paused: the code checks neither the `mode` nor
the pause. While no ruleset requiring the status is applied to the branch (the case in shadow mode
before the cut-over), a bless changes nothing about what can be pushed: it only records the status
and the event.

## What appears as the owner and what appears as the App

The table reflects the shipped config (`landing.actor: "owner"`, `voice: "owner"`,
`landing.signing: "ssh"`).

| On GitHub                                                    | Appears as                                      |
| ------------------------------------------------------------ | ----------------------------------------------- |
| "merged by" on a landed pull request (the `merge-ff` push)   | the owner (`OMNI_QUEUE_LAND_TOKEN`)             |
| author and committer of the queue's merge commits            | `landing.identity` (the owner), signed with SSH |
| comments the tick posts on pull requests and label removals  | the owner                                       |
| new dashboard issues, dashboard body edits and comments      | the owner                                       |
| comments on the `base-red` issue, the tree-divergence issue  | the owner                                       |
| commit statuses (`omni-queue/land`, both approvals, a bless) | the App, always                                 |

The tick uses the App for the third to fifth rows when `voice` is `app` or when the owner's token
is missing or refused. With `landing.signing: "none"`, the merge commits are unsigned.

**Always the App, whatever the config**, and why:

- every commit status: `omni-queue/land` (the release ruleset's door pins it to the App's
  integration id), `omni-queue/approval`, `omni-queue/protected-approval`, a `bless`;
- candidate branches `omni-queue/**` and the `omni-queue-state` branch (the queue-refs ruleset
  admits the App only);
- re-runs of a candidate's failed jobs;
- ordinary queue reads, including the comment listings the markers are checked against. The
  `land-credential` probe uses the client configured for landing;
- the `approval` job's "not an approver" comment: that job never receives the owner's token;
- a write the owner's token cannot make (missing token, 401 or 403): the App makes it instead, and
  an `error` event says so.

**The watchdog speaks as `github-actions[bot]`**: its issue and comments use the workflow's own
token on purpose, so it works when the environment's secrets fail.

## Security posture

- **No PR code runs in the queue workflow.** Both jobs check out the default branch (sparse:
  `scripts/merge-queue` and `config/merge-queue`) and run zero-dependency Node scripts. PR content
  is handled only as git objects in a scratch bare repository (`git merge-tree` /
  `git commit-tree`); no working tree of PR code is ever created.
- **Candidates run with repository secrets** (not those of the `omni-queue` environment), the same
  posture as Mergify's draft PRs today: a candidate contains fork code and `ci.yml` /
  `quality.yml` run on it. The approver's label is the authorization, so review a PR before
  labelling it.
- **Hosted runners only.** The queue jobs run on `ubuntu-latest`, never on a self-hosted runner,
  and the candidate CI uses the hosted lanes of the `merge_group` profile.
- **No deploy or publish on `omni-queue/**`**: VPS deploy, Docker and npm publication never
  trigger on candidate branches.
- **Least privilege**: one App token per job with only the permissions that job needs; the
  workflow's own `GITHUB_TOKEN` is read-only. The owner's `OMNI_QUEUE_LAND_TOKEN` reaches only the
  tick step; the landing uses it with `landing.actor: "owner"`, and the queue's comments, label
  removals and issues with `voice: "owner"` (never a commit status, a ref, the state branch or a
  re-run). The `approval` job never receives it.
- **The signing key** (OMNI_QUEUE_SIGNING_KEY, `landing.signing: "ssh"`) reaches one step of the
  tick job, which writes it to a `0600` file under `RUNNER_TEMP`; the job's last step removes it
  (`if: always()`). git gets the path as per-command configuration through the environment, never
  as an argument; no log line, event, state, comment or error message holds the key or its path.
  A signature changes nothing the queue verifies (see
  [Signed merge commits](#signed-merge-commits-landingsigning)).
- **Comment markers are trusted by author**: only markers written by `<appSlug>[bot]`, or by the
  owner's login read from the owner's token itself, count; a marker anybody else writes is
  ignored.
- **The App key is the root of trust of the status door.** Whoever can use it can write the land
  status on any commit. Both jobs run in the `omni-queue` environment, which holds the App's
  credentials and the land token and admits the default branch only, so a workflow on a candidate
  branch, or on a branch someone creates and dispatches, cannot read them (see
  [Installing the GitHub App](#installing-the-github-app), step 8).
- **Untrusted text**: PR titles are flattened by `sanitizeTitle` before they reach a commit
  message and escaped in the dashboard; git runs through `scripts/merge-queue/gitexec.mjs` (no
  shell, token in the environment as an HTTP header, OMNI_QUEUE_TOKEN and `OMNI_QUEUE_LAND_TOKEN`
  removed from the environment of every git process, redacted errors).
- **One thing still speaks as `github-actions[bot]`**: the watchdog
  (`.github/workflows/omni-queue-watchdog.yml`, `scripts/merge-queue/watchdog.mjs`) uses its
  workflow's own token on purpose, so it keeps working when the environment's secrets fail.
- **Approvals are bound to SHAs**, never to commit dates (see [Eligibility](#eligibility)).

## Incidents

### Base-red

What you see: the dashboard banner "⏸️ Queue paused — reason `base-red` since <time>", its detail
(`all <n> failure(s) also fail on base <sha12>`, or `<batchId> failed like the bare base`), the
banner line "Resumes automatically when the base tip moves.", a `base-red-paused`
event and, when a `🔴 Release branch not green: <base>` issue is open, a comment on it that starts "🔴
omni-queue paused `<base>`". The batch is innocent and stays queued. Fix the base through its own
`fix/release-vX.Y.Z-basereds` PR (AGENTS.md → "Base-green check"); the pause lifts by itself when
the base tip moves. That fix reaches the paused base one of two ways:

- through the queue: an approver applies the queue label and the base-repair label
  (`lanes.baseRepairLabel`) to the fix PR. It is composed alone, without its PR gates, and in live
  mode its landing lifts the pause (see [Batch selection](#batch-selection));
- by hand, once the door is applied (see [Ruleset](#ruleset)): bless the head of the fix PR
  (`npm run queue -- bless <base> --sha <head> --reason "base repair"`), then merge it (see
  [Land status and manual bless](#land-status-and-manual-bless)).

If the failure turns out to be flaky and the tip will not move soon, resume by hand:
`npm run queue -- resume <base>`. A `base-red` pause older than 120 minutes raises the stalled alert
(see [Health](#health)).

### Base-repair lane

What you see, in live mode, on the repair PR: a comment that starts "🔴 omni-queue: this PR is in the
base-repair lane of `<base>`, but its candidate failed with the same failures as the base". The two
ways out are in [The two lanes](#the-two-lanes-lanes). A repair whose CI fails for infrastructure
after its retries is dropped and the `base-red` pause stays (an `error` event that ends
`dropped; the base-red pause stays`); the lane composes the repair again, a new candidate, at most
`infraRetries` + 1 times for the same head on the same base tip (two candidates of two runs each with
the shipped `infraRetries: 1`). Then it stops, says so once on the PR ("the CI of this base repair
failed for infrastructure <d> times …") and on the dashboard, and the `base-red` pause, which
becomes a stalled queue after 120 minutes, stays. What to do: check the Actions status and the
repair's runs; once the outage is over, push a commit to the repair PR (a new head is tried again)
or land the fix by hand (bless its head, then merge it), which moves the base. An `error` pause reached while a repair is
in flight (a landing that cannot go on, a full withdrawal list) replaces the `base-red` pause, as for
any batch. After the resume the repair is
taken again; if it lands there is no `resumed` event `base repaired by #<n>`, because no `base-red`
pause was left; without a valid repair, the next ordinary batch on the red base is classified
base-red again from the recorded verdict. A lane label removed while its candidate is in CI does not
drop the candidate (lane labels, like the PR gates, are not re-read before landing); removing the
queue label still does. In shadow mode a repair that does not fix the base posts no comment on its
PR: the record is the `repairTried` entry, the events of its red candidate, and `base-red-paused`
when the base was not paused yet.

### Pause and resume

What you see: the dashboard banner "⏸️ Queue paused — reason `manual` since <time>", its detail
(your reason; `paused manually` from the Actions tab without one, `paused from the CLI` from the CLI
without one), a `paused` event, and the banner line "Resume with `npm run queue -- resume <base>`
once the cause is fixed.". `npm run queue -- pause <base> --reason "<text>"` freezes one base
(reason `manual`): its ticks neither follow the candidate in flight nor compose or land anything,
and that candidate is picked up again after `npm run queue -- resume <base>`. A paused base's ticks
still run: they retry the stored land-status withdrawals (see [Who lands](#who-lands-landingactor)),
take the PR snapshot and run eligibility (dashboard, eligibility comments and label removals),
delete stray candidate refs, judge the queue's health and update the dashboard. A pause of more than
120 minutes is a stalled queue (see [Health](#health)): one alert mentions the approvers. The pause
tick itself sends a batch at the landing stage back to `testing` and withdraws its land status (with
`merge-ff`, a batch whose candidate is already the base tip is recorded as landed instead; when that
batch was a segment of a bisection, the next segment is not composed under the pause: the bisection
ends there, and its PRs keep their labels and come back through the FIFO after the resume). The
reason is stored on one line, cut at 200 characters, with `Kept nowhere` written `Kept-nowhere`. A
pause or a resume needs only the right to dispatch the workflow (no approver check; see
[CLI](#cli)). To stop every base, use the kill switch, and cancel any running `omni-queue` run (see
[Kill switch](#kill-switch)).

#### Automatic pauses

The dashboard and `npm run queue -- status` or `why` show
`auto-resumes: <probe>; next check <time>`. Before that time the tick leaves the pause in place.
On or after it, the tick checks the condition after retrying withdrawals. A passing probe records
a `resumed` event whose detail starts with `auto: <probe>`, then the same tick continues processing
the queue. A blocked probe schedules the next check after 20, 40, then 60 minutes. The initial
delay is 10 minutes and subsequent delays are capped at 60 minutes. While the pause holds, the
queue processes no candidates and composes no batches, including hotfixes and base repairs.

| Pause reason                                                         | When it lifts                                                                                                                                                         |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `manual`                                                             | When an operator resumes it. A manual pause replaces any active automatic pause.                                                                                      |
| `base-red`                                                           | When the base tip moves or a base repair lands. The repair lane can run under this pause.                                                                             |
| `infra` after exhausted retries                                      | The `retry` probe lets a new batch run when the backoff ends.                                                                                                         |
| `error` after two matching quarantines or two composition mismatches | The `retry` probe lets a new batch run when the backoff ends.                                                                                                         |
| `error` for landing authentication                                   | The `land-credential` probe reads the base branch using the landing client.                                                                                           |
| `error` for a missing owner token                                    | The `land-token-present` probe waits for `OMNI_QUEUE_LAND_TOKEN`.                                                                                                     |
| `error` for unprotected queue refs                                   | The `queue-refs-protected` probe checks the state branch and the discarded candidate's branch name.                                                                   |
| `error` when the withdrawal list fills                               | The `withdrawals-empty` probe waits for both withdrawal lists to drain.                                                                                               |
| `tree-divergence` or `error` / `infra` without a probe               | When an operator resumes it. This includes existing pauses without `paused.auto`, a missing base at landing, and the `squash-api` merge-failure and no-verdict paths. |

Any automatic pause waits while withdrawal overflow remains. If the same automatic pause recurs
before a successful landing or manual resume, the next delay continues the episode and the pause
keeps its original `since`. The `retry` probe uses the next batch as its recovery test.
`npm run queue -- resume <base>` can lift a pause early once overflow is empty and clears the
episode history.

### Recomposition when the base moves

A `land-rejected` event whose detail starts with `base moved`
means the base is no longer where the batch was composed (a manual merge, a sync-back, a hotfix). In
live mode the tick compares the base tip with the stored base before it blesses anything
(`base moved: base <base> is at <tip>, expected <stored base>; recomposing`), so in the ordinary
case nothing was blessed. Between that read and the landing the base can still move. With
`squash-api` the landing refuses any move, forward ones included; with `merge-ff` the push refuses a
base that moved anywhere other than towards the candidate. A refusal due to the moved base
withdraws the status written for it and records `land-rejected`. The same PRs are composed on
the new tip and CI runs again. One exception, `merge-ff` only: a tip that moved forward to a commit between the
stored base and the candidate (one of the batch's own PR heads, for example) is not refused, and the
push lands the exact tested tree, with no `land-rejected`. Frequent `land-rejected` events mean
something else merges into a managed base; route those merges through the label instead. A tip the
queue did not expect and nobody pushed (a rewind, a commit named in the state that never was the
tip) is worth a look at the base's history before anything else.

### Landing paused: base not found

What you see: the dashboard banner "⏸️ Queue paused — reason `error` since <time>" with the detail
below. The detail `base <base> not found: not blessed, not landed` means the release branch did not
exist when the tick read it. Nothing was blessed. Find out what happened to the branch (deleted,
renamed, a release rollover done out of order) and restore it before
`npm run queue -- resume <base>`: the pause dropped the batch, and after the resume its PRs are
composed again on the tip.

### Tree divergence (`squash-api` only)

What you see: the dashboard banner "⏸️ Queue paused — reason `tree-divergence` since <time>", its
detail (`squash-api landing of <batchId> produced tree <sha>`, or
`divergence issue #<n> is open: close it, then resume the queue`), a `tree-divergence` event and the
issue `🛑 omni-queue tree divergence: <base>`. The base tree after the squash merges differs from the
candidate tree. The queue pauses with reason `tree-divergence` and opens an issue. Compare the two
trees (`git diff <candidateSha> <base>`), fix the base by PR if needed, close the
`🛑 omni-queue tree divergence: <base>` issue, then resume (`npm run queue -- resume <base>`). While
that issue is open, every `squash-api` landing pauses the base again. Prefer `merge-ff`, which
cannot diverge.

### Infra failure or timeout

What you see: the dashboard banner "⏸️ Queue paused — reason `infra` since <time>", its detail
`<batchId>: <what failed>` (for example `<batchId>: checks timed out after 120 min`,
`<batchId>: no CI run for candidate after 45 min` or
`<batchId>: all <n> failure(s) are infrastructure`), and an `infra-paused` event. Up to
`infraRetries` retries under a new ref (`-r1`, `-r2`, …; one in the shipped config); the failure
after the last retry pauses the base with reason `infra`, unless every run of the candidate only hit
a job time limit: that is a suspected hanging test (`hang-suspected`) and ends in a base check and a
bisection, not a pause (see [Red candidates](#red-candidates-classification-base-check-bisection)).
The banner shows `auto-resumes: retry` and the next check. The queue composes a new batch when the
backoff ends. Check the Actions status page and the candidate's run if the pause recurs. A manual
resume can lift it early. A `checks-timeout` event whose
detail says "no CI run for candidate" means GitHub never started a workflow for the candidate push:
check the Actions policies and that `ci.yml` / `quality.yml` still trigger on `omni-queue/**`.

### Alerts by e-mail

In live mode, omni-queue attempts an e-mail when a base starts an `error`, `infra`,
`tree-divergence` or `base-red` pause, or when a batch enters quarantine (`pr-parked`).
Manual pauses, shadow ticks and dry runs leave e-mail off. A stalled episode sends no e-mail of
its own, and neither does the notice of labeled PRs waiting on an approver ([Health](#health)).

Set all three secrets on the `omni-queue` environment. E-mail is off by default and stays off
if any secret is missing.

- `OMNI_QUEUE_ALERT_EMAIL_TO` is the recipient address.
- `OMNI_QUEUE_SMTP_USER` is the Gmail SMTP account and sender address.
- `OMNI_QUEUE_SMTP_APP_PASSWORD` is the Gmail app password for that account.

The message links to the base's dashboard issue when the tick knows its number, or to the workflow
run. The state keeps the 50 most recent keys in `alertedEpisodes`. A pause uses
`pause:<reason>:<paused.since>` and a quarantined batch uses `parked:<batchId>`. When an automatic
pause recurs with the same `since`, it uses the same key. A failed send leaves a note in the tick
log and the tick saves the key so later ticks skip that attempt. The tick attempts delivery before
its compare-and-swap save. In the rare case that it loses that save and makes the same decision
again, it can send the e-mail again.

To check the e-mail code without sending, run `node --test tests/unit/merge-queue/alert.test.mjs`.
The tests use fictitious addresses and substitute for curl. To rehearse queue decisions, dispatch
the workflow with action `dry-run`, which suppresses delivery even with all three secrets set.

### Who is told, and when

What you see: a comment that starts "🚨 The omni-queue of `<base>` has stalled" on the dashboard
issue, or the issue `omni-queue: the queue is not making progress`. The approvers (`approvers` in
the configuration) are told in two places. The watchdog is the backup of the dashboard comment, so
usually only one of them speaks for a cause; both can, when a comment that could not be posted for
30 minutes is posted after the watchdog opened its issue:

- the dashboard issue of the base: one comment per stalled episode (`queue-stalled`), posted by
  the tick that records it or, when that fails, by the next tick, completed or failed, that can
  (`notified` in `stalled` once it is posted);
- the watchdog issue, `omni-queue: the queue is not making progress`
  (`scripts/merge-queue/watchdog.mjs`, every 30 minutes): when a base with work (a candidate in
  flight, a pause, a stored land-status withdrawal, or a labeled PR, drafts included) has saved no
  state for more than 90 minutes; when a managed base that labeled PRs target has no state file at
  all and the newest update of those PRs is more than 90 minutes old ("**Labelled pull requests, no
  state file**": no tick ever completed or recorded a failure for it, as when the App token cannot
  be minted); when the queue's config does not load or does not validate ("**The queue's config
  cannot be loaded**", with its one-line reason; such a run judges nothing else, never closes the
  issue, and mentions the approvers only when the raw JSON has an `approvers` array of valid
  logins); when an episode's comment has not been posted 30 minutes after the episode opened, on a
  base that is not an orphan (no work and no save for 90 minutes); or when a state file cannot be read: it is
  not JSON, it fails `validateState`, or its document is valid but not where its base belongs. That
  last case has two reasons: "the document is for base B, which the queue does not manage" (its own
  file, or a name the store refuses), and "the document is for base B, which is stored in
  state/<sanitized-base>.json" (another file; an unmanaged base gets this one too when its document
  is not in its own file). The base name and the file name are each clipped to 60 characters inside
  the reason, so the reason stays readable. Both lines add what to do: if a managed base is stored
  in this file, its ticks fail until the file is fixed or deleted; otherwise the file is stray and
  can be deleted. An unmanaged base's own file written by an older version (before ticks refused a
  base the queue does not manage) is reported this way too, until someone deletes it with an
  ordinary commit on `omni-queue-state` (with the `omni-queue refs protection` ruleset applied,
  disable it first, and enable it again after). The approvers are mentioned when the issue is
  created. While it stays open its body is kept up to date in place (absolute times, no new mention;
  a hidden hash line decides whether it changed); it is closed with a comment when nothing fires,
  and reopened with a comment and no mention if something fires again within 24 hours of the
  closing.

A file or a listing the watchdog cannot fetch (the state files, the labeled PRs) is not a signal:
a GitHub incident of a few minutes opens no issue and pings nobody. It makes the run partial: a
partial run may still open or reopen the issue for what it did establish, but it never closes
the issue, never posts the closing comment and never rewrites an open issue's body; then it
fails (red), one error line per failed read. When the listing of the state files itself or the
issue search fails, the run writes nothing and prints one error line (the message, no stack
trace). A read that keeps failing shows as a red scheduled `omni-queue watchdog` run.

Three numbers bound a watchdog run, all counted from its start. No state-file fetch starts after
150 seconds (`WATCHDOG_READ_BUDGET_SECONDS`): the run is partial and its error line reads "read
budget exhausted after N of M state files". No write sequence (create, reopen, update, close)
starts after 210 seconds (`WATCHDOG_WRITE_CUTOFF_SECONDS`): the run is partial and its error line
reads "write cut-off of 210 s passed". At 240 seconds (`WATCHDOG_DEADLINE_SECONDS`) the script
stops waiting for the run and exits 1 with "deadline of 240 s reached: the run was stopped" and
what it was doing. The budget only limits when fetching starts; one request is bounded by the
watchdog's own client limits (`WATCHDOG_MAX_RETRIES`, `WATCHDOG_REQUEST_TIMEOUT_SECONDS`,
`WATCHDOG_MAX_WAIT_SECONDS`: at most 3 attempts of 15 seconds and 2 waits of 15 seconds, 75
seconds; a `Retry-After` longer than 15 seconds, or a rate-limit reset further away than 15
seconds, is not waited for: the read fails at once). The deadline
leaves the job's 5-minute limit about a minute for checkout and Node setup; only when those take
longer is the run killed before it prints its line. Once the deadline has fired the run starts no
write, and a reopen or a close stops between its comment and its issue update: the next run finds
the issue again by its title and marker. The run itself is still pending then; the workflow's
script exits the process at once.

What the dashboard alert covers, by its rules (see [Health](#health)): a pause of more than 120
minutes, an `error` or `tree-divergence` pause at once, a candidate in flight too long, eligible PRs
with nothing started, three failed ticks in a row, a land-status withdrawal GitHub has refused for
more than an hour, and three landings in a row without a verdict. What the watchdog adds: a base
whose ticks stopped saving, a base with labeled PRs and no state file, an undelivered alert, an
unreadable state file and an invalid config.

One comment per episode, and a new episode for each new kind of cause that begins while one is open
(see [Health](#health)): a pause for an error during a run of failed ticks is told on its own.

**Do not count on a comment to reach the owner.** With `voice: "owner"` the dashboard comment and
every comment on a pull request are written by the owner's own account (see
[Who speaks](#who-speaks-voice) for what was observed). What is sent to the owner another way is
the alert e-mail (pauses and quarantines only, and off until its three secrets are set, see
[Alerts by e-mail](#alerts-by-e-mail)) and the watchdog issue, which `github-actions[bot]` opens
with a mention of the approvers. The rest is read on the dashboard issue of the base: the Health
section (the verdict, and the notice of labeled PRs waiting on an approver) and the queue table
(who each PR waits on, and since when). `npm run queue -- status` prints the pause, the candidate
in flight and the labeled PRs, but neither the health verdict nor who a PR waits on;
`npm run queue -- why <PR>` prints one PR's verdict and reasons.

What a labeled PR that is not eligible gets, by reason (comments are live mode only):

| Reason                                                                                                                       | Comment on the PR                                                     | Named in the Health notice                                |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| `protected-approval-missing`                                                                                                 | one per head, none while `protected-approved` is still being recorded | after 120 minutes, when it is counted ([Health](#health)) |
| `label-not-by-approver`                                                                                                      | one per PR                                                            | after 120 minutes, when it is counted                     |
| `base-frozen`                                                                                                                | one per PR and base                                                   | no                                                        |
| `head-changed-after-label`, `conflicting`                                                                                    | one per head, and the queue label is removed                          | no (the PR left the queue)                                |
| `parked`                                                                                                                     | one per head, when it is parked                                       | no                                                        |
| `draft`, `blocked-label`, `approval-missing`, `pr-checks-not-green`, `in-flight`, `shadow-processed`, `conflict-unconfirmed` | none                                                                  | no                                                        |

Every one of them shows in the dashboard's queue table with who must act and since when. None
opens a stalled episode.

What still tells nobody (each shows on the dashboard or in the history only):

- a labeled PR that is not eligible, whatever the reason: it is on the dashboard only (the queue
  table, and the Health notice for a wait on an approver), next to the one comment some reasons
  post on the PR (the table above). It is not eligible, so the waiting rule does not count it;
- a check run on a candidate that is no real job of its push runs: one `error` event, nothing more;
- a `would-land` event that says `live mode would pause: …` or `… could not run (…)` in shadow
  mode;
- a `base-red` pause younger than 120 minutes, and a release freeze that holds a green batch;
- the watchdog's own workflow failing before its script runs (a broken workflow file, a lost
  runner): only its red scheduled runs show it;
- a person closing a dashboard issue: nothing is told until the base's state stops moving, then the
  watchdog reports it after 90 minutes;
- a cause of a kind the open episode already carries, or one that began before that episode
  opened (it is in the episode's comment only when it held when the episode opened);
- a base repair the lane stopped composing after its infrastructure drops: one comment on its PR
  (not in shadow mode) and the dashboard line; the `base-red` pause itself is a stall after 120
  minutes.

### The queue stalled

A comment `🚨 The omni-queue of <base> has stalled since <time>` on the
dashboard issue (or the same reasons in the watchdog issue) lists why. Each reason line points at
its cause:

- `paused … since …, for more than 120 min`: read the pause banner and its entry below (for a
  manual pause: resume it when the change it was for is done);
- `batch … in flight since …, for more than <n> min`: open the candidate's checks from the
  dashboard's In flight section. A run that never ends or never starts is an Actions problem (see
  "Infra failure or timeout"); the queue itself takes the `checks-timeout` path at
  `checksTimeoutMinutes`;
- `eligible PRs waiting with nothing in flight since …`: ticks complete but compose nothing; read
  the latest `omni-queue` runs (the decision lines say why) and the `error` events;
- `<n> ticks in a row failed, the first at …`: read the `error` events
  (`npm run queue -- history --base <base>`) and the failed `omni-queue` runs;
- `paused (reason <reason>) since …` followed by `waiting for the <probe> probe` for automatic
  errors, or `a pause for this reason does not lift by itself` for errors without a probe or tree
  divergence. Read the pause detail and its entry in Incidents;
- `stored land-status withdrawals not written for more than 60 min (<n> in landWithdrawals, <m> in landWithdrawalsOverflow): the oldest, <sha12> of batch <batchId>, refused since …`:
  see [A withdrawal GitHub refused, or one refused for a
  day](#a-withdrawal-github-refused-or-one-refused-for-a-day);
- `<n> landings in a row ended without a verdict, the first at …, none landed since: the landing keeps failing`:
  read the `error` events of the failed ticks (the error each landing threw) and the base's history
  for what keeps moving it.

The episode ends by itself at the first completed tick that finds none of these (an episode that
failed ticks opened, after two completed ticks in a row); nothing needs to be closed by hand. The
watchdog issue closes itself once none of its signals fires.

### Dashboard stopped updating

What you see: the Health section's line `Heartbeat: ticks completing as of <hour>` no longer
moves. An idle queue rewrites only the dashboard's heartbeat line, once per
hour, and only for a base that ticks visit, so first tell idle from dead: while ticks complete for
a base, `updatedAt` in `state/<sanitized-base>.json` on `omni-queue-state` moves at least once per
hour. A tick that fails saves too (its `error` event), so a moving `updatedAt` with `error` events
and `failedTicks` in the state is a failing queue, not a dead one: the `queue-stalled` alert
fires after three failed ticks in a row, and the watchdog reports an episode whose comment
could not be posted. If `updatedAt` is older,
check, in order: the latest `omni-queue` runs in the Actions tab;
the OMNI_QUEUE_ENABLED variable; the secrets of the `omni-queue` environment (a rotated key or an
uninstalled App fails at the token step) and its deployment branch, which must still be the default
branch (a run refused by the environment never starts a step); a tick failing on an invalid state
document (fix it with an ordinary commit on `omni-queue-state` while paused; with the queue-refs
ruleset applied, disable it first); an invalid `config/merge-queue/config.json` or a failing base
discovery (red runs with `setup failed` or `base discovery failed`, see
[Invalid configuration on the default branch](#invalid-configuration-on-the-default-branch) and
[A tick fails before any base](#a-tick-fails-before-any-base-base-discovery-failed)); a queue run
that is pending forever (only one tick runs at a time, by design); a closed dashboard issue, on a
base whose only work is not a labeled PR (see [State](#state)).

### Owner voice unavailable

`error` event `owner voice unavailable, written with the App's token instead: <cause>` (with
`voice: "owner"`). Nothing was lost: every write of that tick was made by the App. By cause:

- `OMNI_QUEUE_LAND_TOKEN is not set`: put the token in the environment `omni-queue`;
- `GitHub refused the owner's token (401)` or `… reading its login (401)`: the token expired or was
  revoked: rotate it;
- `GitHub refused the owner's token (403)`: a permission is missing, most often Issues: Read and
  write (see [Installing the GitHub App](#installing-the-github-app), step 8);
- `the owner's token does not name a user account`: the secret holds some other token.

The event is not repeated while the cause stays the same; the decisions of every tick that falls
back say which write did.

### Merge commits composed unsigned

`error` event `<batchId>: <n> merge commit(s) composed unsigned: <cause>` (with
`landing.signing: "ssh"`). The batch was composed, tested and (live) lands as usual, without the
signature. `no signing key file in the job …`: the secret OMNI_QUEUE_SIGNING_KEY is missing from
the environment or the step that writes it warned that it could not. `git could not sign a merge
commit (exit <code>)`: the secret is not an unencrypted SSH private key (a passphrase, a public key,
a truncated paste); store the private key file's full contents again. To stop signing, set
`landing.signing` back to `none`.

### Dequeued PR

What you see, in live mode: a comment on the PR that starts "❌ omni-queue isolated this PR as the
cause of a red candidate", "⚠️ omni-queue: this PR no longer merges cleanly into", "This PR
conflicts with", "The head of this PR (<sha12>) has no omni-queue approval" or "ℹ️ omni-queue: the
head of this PR". The PR lost the label and got a comment with the reason (culprit of a red batch,
conflict with the base, head moved after approval, head already part of the base). Fix it and
label it again; a PR already in the base needs nothing more. In shadow mode the PR keeps its
label and gets no comment: look for the `culprit-found` or `would-dequeue` event on the dashboard.

### Landing paused with reason `error`

What you see: the dashboard banner "⏸️ Queue paused — reason `error` since <time>" and the detail
`landing needs OMNI_QUEUE_LAND_TOKEN (landing.actor is "owner")`, or a detail that ends with
`(check OMNI_QUEUE_LAND_TOKEN: landing.actor is "owner")`. The pause detail names
`OMNI_QUEUE_LAND_TOKEN` when the token is missing or refused (see [Who
lands](#who-lands-landingactor)). The banner shows `land-token-present` when the token is missing
or `land-credential` when the landing client could not authenticate. Fix the token in the
`omni-queue` environment. The next successful scheduled check resumes the queue. Use
`npm run queue -- resume <base>` for an early manual resume. A refused per-PR `squash-api` merge
can carry the same token hint. Its `merge-failed` pause requires a manual resume.

- **Token refused**: the status was written and then turned into `failure`, so nothing can merge
  the commits of that batch by hand in the meantime.
- **Token missing**: nothing was blessed, so the commits have no land status at all.

### Landing paused: the candidate does not match the stored batch

The dashboard shows an `error` pause with detail ending in
`second consecutive mismatch; paused`. Look at the two `composition-mismatch` events for the
candidate SHAs and the failed checks (see
[Before the land status is written](#before-the-land-status-is-written)). The first event marks
the candidate the tick discarded and recomposed. The banner shows `auto-resumes: retry` and the
next check. The queue composes a fresh candidate after the backoff. Inspect the state and candidate
refs if the mismatch recurs. When the detail names a tree
(`merge commit <sha12> of #<n>: tree <sha12>, recomposing gives <sha12>`) and neither ref was
touched, the cause can be the runner: the tick recomposes the merge with the git of its own runner,
and a git version that merges differently from the one that composed the candidate gives another
tree for a legitimate batch. Recompose that merge locally with the parents of the named commit
(`git merge-tree --write-tree <first parent> <second parent>`) and compare; if the trees agree and
nothing was tampered with, an operator can resume before the scheduled retry. Shadow mode runs
the same check. Investigate repeated tree mismatches before switching to `mode: "live"`.

### Landing paused: queue refs are not protected

What you see: the dashboard banner "⏸️ Queue paused — reason `error` since <time>" with this detail.
The detail
`queue refs are not protected (<ref>: <rule>, …): not blessed, not landed; apply apply-ruleset.mjs --kind queue-refs, then resume`
means GitHub did not enforce `creation`, `update` or `deletion` on `omni-queue-state` or on the
candidate ref when the tick read it. Nothing was blessed. The usual cause is the
`omni-queue refs protection` ruleset left disabled after a manual edit of the state, or never
applied. Enable it, or apply it again
(`node scripts/merge-queue/apply-ruleset.mjs --kind queue-refs --repo <owner/repo> --app-id <app-id>`,
with `OMNI_QUEUE_ALLOW_PRODUCTION_RULESET=1` on the production repository; see [Ruleset](#ruleset)).
The banner shows `auto-resumes: queue-refs-protected`. A scheduled check must see the required
rules on both refs before the queue composes again. The pause dropped the batch, so its PRs return
to selection. A manual resume is also possible. In shadow mode the same finding only adds
`live mode would pause: queue refs unprotected (…)` to the `would-land` detail.

### Landing paused: the landing was refused

A pause with detail `two batches in a row parked for the same reason: <reason>` follows two
consecutive quarantines. Read both `pr-parked` events for the rejected rule. The banner shows
`auto-resumes: retry` and the next check. When the backoff ends, the queue can compose the next
eligible batch. An operator can resume early. See
[Quarantine (parked PRs)](#quarantine-parked-prs).

The detail `landing <batchId> failed (<reason>): <detail>` can also report `not-descendant`
(the stored base is not an ancestor of the candidate), `auth-failed` (see
[Who lands](#who-lands-landingactor)), or a `squash-api` `merge-failed`. For `merge-failed`, the
`error` event names PRs merged before GitHub refused the remaining call. Resume a `merge-failed`
pause manually. The tick withdrew the status it wrote for the failed landing.

### Landing paused after three attempts

This pause applies to `squash-api` and requires a manual resume. The dashboard shows reason
`error` and detail
`landing of <batchId> ended without a verdict 3 times since its candidate was composed or the queue was last paused or resumed by hand (last error: <detail>); not blessed again`.
The count survives intervening holds. Read the `error` events in
`npm run queue -- history --base <base>` and the failed workflow runs. Once the cause is gone,
`npm run queue -- resume <base>` lets the PRs enter a new batch. In `merge-ff` the same initial
limit opens the retry window described in [Who lands](#who-lands-landingactor).

### A withdrawal GitHub refused, or one refused for a day

What you see: an `error` event whose detail reads
`<batchId>: could not withdraw <landing.statusContext> (<why>) on <sha12> (<error>)`; an hour
later, a stalled alert whose reason starts `stored land-status withdrawals not written for more than 60 min`;
a day later, an `error` event that reads
`<batchId>: the withdrawal of <landing.statusContext> on <sha> (<list>) has been refused for more than 24 h, since <time>; the queue keeps retrying it`.
The dashboard and `npm run queue -- status` show the counts of the stored withdrawals.

What it means: GitHub refused to write the App's `failure` land status on a commit whose blessing
had to be withdrawn, so that commit may still carry the App's `success` and can be merged by hand
past the release ruleset. The refusal is stored and retried (see
[Who lands](#who-lands-landingactor)). The last detail means the `success` has stood for a day
(`WITHDRAWAL_ALERT_MINUTES`, counted from the entry's `since`).

What to do: find out why GitHub refuses the App's status writes, as in step 1 of
[Paused: landWithdrawals is full](#paused-landwithdrawals-is-full). The ticks keep visiting the base
while an entry is stored (through its open dashboard issue: do not close it) and retry the entry on
every run; wait until it is gone from `state/<sanitized-base>.json`. Nothing else needs a person.

### Paused: landWithdrawals is full

What you see: the dashboard banner "⏸️ Queue paused — reason `error` since <time>", the
`auto-resumes: withdrawals-empty` line with the next check, the line
`Stored land-status withdrawals (retried on every tick): <n> in landWithdrawals, <m> in landWithdrawalsOverflow.`
and, while the overflow holds entries, the banner line "A resume is refused while
`landWithdrawalsOverflow` holds entries (<m> now): wait until the ticks write them, then
`npm run queue -- resume <base>`.". A resume from the CLI then fails with
`<base>: resume refused: landWithdrawalsOverflow holds <m> entries (landWithdrawals <n>); the pause stays. …`.
A pause detail that starts with
`landWithdrawals is full (<n> of 20; landWithdrawalsOverflow holds <m> of 20; counts at the time of the pause): GitHub refused the App's <landing.statusContext> failure again`
(the `error` event of the same tick starts with
`landWithdrawals is full (<n> of 20; landWithdrawalsOverflow holds <m> of 20)`) means GitHub refused
to write the App's `failure` land status on a commit that had to become a new entry of the overflow,
because 20 refused withdrawals were already stored: GitHub is refusing the App's status writes, so
the queue stopped blessing. Every refused withdrawal is kept, in `landWithdrawals` or in
`landWithdrawalsOverflow`, and both lists are retried on every tick of the paused base. The counts
are those at the time of the pause (the detail says so). A base already paused as `manual`,
`error`, `infra` or `tree-divergence` keeps its pause. The same condition is then an `error`
event that starts with `landWithdrawals is full`, plus, for a commit kept nowhere, its name appended
to that pause's detail. A later pause (an operator's `queue pause`, for one) keeps every
`Kept nowhere (both lists full)` name of the pause it replaces. A `base-red` pause is replaced by
this one (its detail says so), since the base-repair lane is blessed under it and it lifts by
itself. The new detail names that pause's issue, in the clause
`; the base was also paused as base-red (issue #<n>): <its detail>`. A tick that loads a `base-red`
pause together with entries in `landWithdrawalsOverflow` (a hand-edited state) replaces it the same
way, at its start. When a tick that completes replaces it, one comment on its base-red issue
explains the scheduled recovery (best effort: if GitHub refuses the comment, the run logs the
failure). When the failure path of a tick that
threw replaces it, no comment is posted. The dashboard and `npm run queue -- status` count the
entries of each list while either is not empty. Check, in order:

1. Why GitHub refuses the App's status writes: the run's log names the error of each refused
   write, and so does an `error` event (`<batchId>: could not withdraw …`, or the detail of the
   failed tick's own `error` event when the tick threw). A GitHub incident is the usual cause. A
   permission the App no longer holds, or an App that is no longer installed, does not get this
   far: GitHub mints no token for the tick, which fails at that step and stores nothing.
2. Once that is fixed, wait until both lists are gone from `state/<sanitized-base>.json` on
   `omni-queue-state`. The next scheduled check after both lists drain resumes the base. If there
   is a batch in flight, the tick follows it from where it stopped.
3. An operator can use `npm run queue -- resume <base>` once the overflow is empty. While it holds
   entries the CLI refuses immediately, and a dispatched tick that still finds entries records
   `resume refused` (see [CLI](#cli)). Check `paused.reason` and `paused.detail` before using this
   command, since another pause may be active. Any resume of this pause clears the
   `Kept nowhere (both lists full)` clause. Its `resumed` event names the commits that fit in 500
   characters and gives a count of any others. Handle those commits as described below.

#### The last resort: commits kept nowhere

When both lists were full too, a refused withdrawal is kept nowhere. Its commit is
then named in full, as `<sha> (<batchId>)` after the words `Kept nowhere (both lists full)`, in
`paused.detail` of `state/<sanitized-base>.json`, whatever the pause, and in the `sha` and detail of
that `error` event (cut at 500 characters: it names the commits that fit and how many more
`paused.detail` holds). Read `paused.detail` in the state file itself: the dashboard (300
characters) and `npm run queue -- status` (200) cut long details. That commit's App status may stay
`success` and nothing retries it; a person has to put it back in a list, once a list has room
(after step 2):

1. The base is already paused (this pause); keep it paused.
2. Disable the `omni-queue refs protection` ruleset (Settings → Rules → Rulesets), so an ordinary
   commit can change `omni-queue-state`. While it is disabled, any other live base whose tick
   tries to bless pauses with `queue refs are not protected (…)` (see
   [Before the land status is written](#before-the-land-status-is-written)); turning the kill switch
   off first (see [Kill switch](#kill-switch)) avoids that, and you turn it on again after step 4.
3. In `state/<sanitized-base>.json`, append to `landWithdrawals` (or to `landWithdrawalsOverflow`;
   at most 20 entries in each, and a SHA in one list only) one entry per named commit:
   `{"sha": "<40-hex sha>", "batchId": "<batchId>", "candidateSha": "<40-hex sha>", "why": "left the landing stage", "since": "<ISO 8601 time, e.g. 2026-11-16T12:00:00.000Z>", "attempts": 1}`,
   where `candidateSha` is the commit's own SHA when you do not know the batch's candidate. Commit
   that file alone; an invalid document makes every tick fail (see [State](#state)).
4. Enable the ruleset again.
5. `npm run queue -- resume <base>` when the next tick has written the `failure` (the entry is
   gone), after the checks of step 3 above.

### Invalid configuration on the default branch

What you see: red `omni-queue` runs whose step "Run one queue tick" prints
`omni-queue: setup failed: invalid omni-queue config <path>:` and one line per error; red
`Approval` jobs that print `omni-queue approval failed: invalid omni-queue config …`; red
`omni-queue watchdog` runs that print
`omni-queue watchdog: the queue's config cannot be loaded: invalid omni-queue config …`, and the
watchdog issue `omni-queue: the queue is not making progress` with the section "**The queue's config
cannot be loaded**" and the same reason on one line. A file that is not JSON prints the JSON
parser's message after the same prefixes instead.

What it means: `config/merge-queue/config.json` on the default branch fails `validateConfig`. Every
tick stops before it loads any state: no `error` event, no `failedTicks`, no stalled alert, no
dashboard change. The approval job writes no approval status. The watchdog opens (or keeps) its
issue with the reason, mentioning the approvers only when the raw JSON still has an `approvers`
array of valid logins; it judges nothing else in that run, never closes the issue, and exits 1.

What to do: fix the file through a pull request into the default branch (the errors name each key).
The queue cannot land that pull request and a `bless` cannot run either (both load the same file),
so while a release ruleset of the queue is on the default branch, a person with administration
access has to disable that ruleset for the merge, and enable it again after.

### A tick fails before any base: base discovery failed

What you see: a red `omni-queue` run whose step "Run one queue tick" prints
`omni-queue: base discovery failed: <message>`.

What it means: a tick without a base could not list the open pull requests or the dashboard issues
(`discoverBases`), so it visited no base and recorded nothing. The next scheduled tick tries again
(the schedule asks for one every five minutes; GitHub often starts scheduled runs later). When it keeps failing, no state is saved: after 90 minutes the
watchdog reports each base with work (see [Who is told, and when](#who-is-told-and-when)). Read the
message (an API outage, a revoked App permission), and check the App's installation.

### A command or a dispatch did not apply

What you see, from `npm run queue -- pause|resume|bless`:

- `warning: run <id> of omni-queue.yml was cancelled before applying the <action> (a newer tick replaced it); dispatching again`:
  nothing to do, the CLI dispatches again;
- `error: run <id> of omni-queue.yml ended <conclusion> without applying the <action> (<url>); check the run (is OMNI_QUEUE_ENABLED true?), then retry`:
  a `skipped` run means the kill switch is off; a failed bless run prints `bless refused: <why>` in
  its log (see [Land status and manual bless](#land-status-and-manual-bless));
- `error: <action> of <base> not confirmed within 1200s; …`: the run may still be pending behind a
  running tick; check `npm run queue -- status --base <base>` and the `omni-queue` runs before
  retrying;
- `<base> is not paused: nothing to resume`, and
  `the pause this resume targeted is gone, but <base> was paused again (<reason>, since <time>) and stays paused`:
  read the new pause before you resume again;
- `<base>: resume refused: …`: see [Paused: landWithdrawals is
  full](#paused-landwithdrawals-is-full).

### Messages of a refused dispatch or a failed step

- `omni-queue: "<base>" is not a base the queue manages (config.bases: <pattern>): nothing loaded or written`
  (a dispatch whose `base` does not match `bases`, or a name the store refuses), and the CLI's
  `<base> is not a queue-managed base (config.bases <pattern>)`: check the base name. Nothing was
  written.
- A raw dispatch from the Actions tab with inputs the tick refuses, printed as
  `omni-queue: <message>` with nothing loaded: `--action <pause|resume|bless> requires --base`,
  `--action bless requires --sha`, `--sha must be a full 40-hex commit SHA (lower case)`,
  `--action bless requires --reason`, `--sha is only valid with --action bless`. Dispatch again with
  the inputs the message names (the CLI checks the same ones before dispatching).
- A red run whose step "Resolve the bot identity" says `unexpected App slug` (the token step gave
  an App slug that is not lowercase letters, digits and dashes) or
  `could not resolve the user id of <slug>[bot]` (`GET /users/<slug>[bot]` failed): check the App
  token step and the App's installation; no tick ran.
- `state of <base> is invalid: <fields>` from the CLI: the state document fails `validateState`
  (see [State](#state)); its ticks fail too.
- `omni-queue <base>: the failed tick's record was not applied: <message>` in the log of a failed
  run: `main()` recorded the tick's `error` event without what the tick left for the state, so the
  withdrawals GitHub refused during that tick are not stored. Check the land status of the commits
  that tick blessed (its log names them) and withdraw by hand where needed (the last resort of
  [Paused: landWithdrawals is full](#paused-landwithdrawals-is-full)).
- `state of <base> changed during the tick` as a failed tick's error: one run redid its tick three
  times, and each attempt lost the compare-and-swap of the state save (the log shows
  `omni-queue <base>: state changed during the tick, redoing it (<n>/3)` before); `main()` records
  the error. Something else writes `omni-queue-state` (a second writer, an edit by hand while the
  queue is enabled): find it.

### Labels with no effect

If labeled PRs stay `approval-missing` and no `omni-queue/approval`
status appears on their heads, the `approval` job is not running: look in the Actions tab for
`pull_request_target` runs of the workflow with the status `Startup failure` and no jobs. Their
annotation names the `pull_request_target` protection; during GitHub's brownout of 2026-11-16 it
began "Workflows are being blocked due to a scheduled brownout of the default
`pull_request_target` protection" (see
[Actions event policy](#actions-event-policy-pull_request_target-in-public-repositories)). An
`Approval` job that runs and fails prints `omni-queue approval failed: <message>`.

## Cut-over and rollback

> **2026-11-25, `release/v3.8.55`.** With the owner's approval at each step, the cut-over applied
> "omni-queue release protection: release/v3.8.55" (28108528, step 6) at 20:59Z, deleted "Require
> PR on default branch" (21899981, step 7) at 21:00Z, and merged `mode: "live"` (#20902, step 9) at
> 21:17Z, with `voice: "owner"` and `signing: "ssh"` from #21205. The first live landing was
> #21033 at 22:51Z, with a Verified merge commit. The new dashboard is #21239. The owner evaluated step 10
> and kept his local guard because it also covers release branches without a door.

The cut-over is a separate owner decision, taken after the sandbox rehearsal and a few days of
shadow mode on the real repository. In order:

1. Stop Mergify from acting on release PRs (remove its queue rules in a PR that also updates
   `tests/unit/mergify-queue-config.test.ts`) and drain or remove the remaining `queue` labels.
2. Make sure the Actions policy that allows `.github/workflows/omni-queue.yml` exists on the
   production repository (see
   [Actions event policy](#actions-event-policy-pull_request_target-in-public-repositories)); it
   is needed already for shadow mode.
3. Confirm that the environment `omni-queue` exists with the default branch as its only deployment
   branch, by exact name, and no required reviewers. It was created before the queue was enabled
   (see [Before OMNI_QUEUE_ENABLED is set](#before-omni_queue_enabled-is-set)); if it was not,
   stop and do that first.
4. Confirm that OMNI_QUEUE_APP_CLIENT_ID, OMNI_QUEUE_APP_PRIVATE_KEY and `OMNI_QUEUE_LAND_TOKEN`
   are secrets of that environment (the land token: fine-grained, this repository only, Contents,
   Pull requests and Workflows in read and write, valid for 90 days, with its replacement date
   written down), that no repository-level secret of the same names is left, and that no
   `OMNI_QUEUE_APP_ID` secret is left: the workflow no longer reads it.
5. Confirm that the ruleset of the queue's own refs (`omni-queue refs protection`) is active. It
   was applied before the queue was enabled (see
   [Before OMNI_QUEUE_ENABLED is set](#before-omni_queue_enabled-is-set)); if it was not, stop and
   apply it first.
6. Apply the door to every active release branch:
   `OMNI_QUEUE_ALLOW_PRODUCTION_RULESET=1 node scripts/merge-queue/apply-ruleset.mjs --base <branch> --repo cheaper-inference/OmniRoute --app-id <app-id>`.
   While "Require PR on default branch" still exists, the script exits `1` on the base that is the
   default branch (the rule matches `~DEFAULT_BRANCH`) and names it as a rule that would reject the
   landing push. From this step on nothing reaches a release branch without the land status, Mergify
   included.
7. Remove the old ruleset "Require PR on default branch" (21899981): the status door replaces it.
   Rerun the apply of step 6 until it exits `0` on every branch.
8. Decide the label: keep `omni-queue` or set `label` to `queue` (in the config **and** in the
   job filters of `omni-queue.yml`, see [Eligibility](#eligibility)). A change goes in a pull
   request into the default branch, and from step 6 on nothing reaches it without the land status
   while the queue is still in shadow mode: bless the head of that pull request
   (`npm run queue -- bless <default branch> --sha <head> --reason "<text>"`), then merge it.
9. Only then put `mode: "live"` into `config/merge-queue/config.json` on the default branch. Before
   that, confirm the preconditions of live mode:
   - the App's private key exists in this repository's `omni-queue` environment only: no rehearsal
     repository, repository-level secret or file holds a key of this App (see
     [Installing the GitHub App](#installing-the-github-app), step 7);
   - the `omni-queue refs protection` ruleset is active (step 5): without it a live tick blesses
     nothing and pauses (see
     [Before the land status is written](#before-the-land-status-is-written));
   - recent shadow `would-land` events carry neither suffix: no
     `live mode would pause: queue refs unprotected (…)` and no
     `<composition check|queue refs check> could not run (…): live mode would fail the tick`; and
     no shadow batch was paused for a composition mismatch;
   - for this and any later mode change: each base paused, no batch at stage `landing` and empty
     `landWithdrawals` and `landWithdrawalsOverflow` (see
     [Before a mode change or a stop](#before-a-mode-change-or-a-stop)).

   The queue cannot land that pull request (it is still in shadow mode): bless its head, then merge
   it, as in step 8.

10. Retire any local guard that blocks manual merges into release branches while a gate is red: the
    ruleset refuses a manual merge without the land status from step 6 on, so such a guard is
    redundant.
11. Update the merge skills and `AGENTS.md` (agent-instruction surfaces: each change needs the
    owner's explicit approval). These pull requests touch protected paths: once step 9 is on the
    default branch they land through the queue, with the queue label and `protected-approved`.
    One merged before that cannot be landed by the queue (still in shadow mode): bless its head,
    then merge it, as in step 8.

Rollback: first pause each base and check that no batch is at stage `landing` and that
`landWithdrawals` and `landWithdrawalsOverflow` are empty (see [Before a mode change or a
stop](#before-a-mode-change-or-a-stop)). If the code goes back too, read
[Rolling the code back](#rolling-the-code-back) now: one of its steps happens before the variable
goes `false`. Then set OMNI_QUEUE_ENABLED to `false`. That stops new
ticks only: cancel the in-progress and pending `omni-queue` runs in the Actions tab (or wait for
them to end), and check with `npm run queue -- history` and each base tip that nothing landed after
the cut before declaring the rollback done (see [Kill switch](#kill-switch)). Then:

- delete the `omni-queue release protection: <base>` rulesets in Settings → Rules → Rulesets
  (while they exist, nothing reaches those branches without the land status) and restore "Require
  PR on default branch" if it was removed. When the code goes back too, do this when
  [Rolling the code back](#rolling-the-code-back) says: its step 3, or its step 6 when step 1
  blessed the rollback's head;
- re-enable the Mergify queue rules;
- delete the `omni-queue refs protection` ruleset if the state branch or the candidate branches
  have to be changed by hand. Leftover `omni-queue/**` candidate branches can be deleted once
  nothing is in flight; the `omni-queue-state` branch can stay as an audit trail;
- to roll the code back (the workflows, `scripts/merge-queue` and
  `config/merge-queue/config.json` on the default branch), follow
  [Rolling the code back](#rolling-the-code-back) below.

### Rolling the code back

Code and configuration go back together. The `validateConfig` of the code before the re-runs, the PR
gates, the adaptive batch and the lanes refuses the keys `flakyReruns`, `prChecksRequired`, `lanes`,
`batch.adaptive` and `batch.startSize` as unknown: with the newer `config/merge-queue/config.json`
every tick would fail at setup. The watchdog workflow goes too: the older scripts have no
`scripts/merge-queue/watchdog.mjs`, so every run of `.github/workflows/omni-queue-watchdog.yml`
would fail; close its open issue by hand.

The code before the hotfix cap refuses `lanes.maxConsecutive` as unknown in the same way, so the
key goes back with the code. To drop the cap alone, delete the key from
`config/merge-queue/config.json` on the default branch: no rollback is needed.

The code before `batch.onRed` refuses that key as unknown in the same way, so it goes back with
the code too. To go back to halving alone, set `batch.onRed` to `halve` (or delete the key) in
`config/merge-queue/config.json` on the default branch: no rollback is needed. The key adds
nothing to the state: the older code loads a document a `step` queue wrote, reads its
`batchWindow` as it is (clamped to `batch.windowFloor` .. `batch.maxSize`) and halves it at its
next red root batch.

The rule is general: `validateConfig` refuses every key it does not know, so code and
configuration always go back together. The keys the latest series of pull requests added are
`deterministicChecks`, `batch.windowFloor`, `lanes.maxConsecutive`, `batch.onRed`,
`protectedSurfaceFromBase`, `confirmedRetryChecks`, `confirmedRetryProof`, `reuse`, `dependsOn`,
`parallel`, `snapshotConcurrency`, `inFlightSnapshot`, `localConflictCheck`,
`landingProtectedCheck`, `preflight` and `approvalClasses`: the code from before the series
refuses each of them.
`snapshotConcurrency` is shipped at its default (4), `inFlightSnapshot` at `batch`,
`localConflictCheck` at `true`, `landingProtectedCheck` at `true` and `confirmedRetryProof` at
`false`: to go back to the code before them, delete the five from the config with the rollback
(for `confirmedRetryProof`, only after the wait described below).

The pre-admission (`preflight`, see [Preflight](#preflight-preflight)) ships off, and is turned
off again with one line, `"enabled": false` in the `preflight` block of
`config/merge-queue/config.json` on the default branch, with no code rollback: the next tick
drops the runs still testing (the tick after it cancels what still runs of them), deletes
`preflight` from the state (the counters of `preflightStats` stay) and holds no PR. A code
rollback to a version without it deletes the block from the config in the same pull request, and
needs the two event types gone from the history first: from the first `preflight-red` or
`preflight-infra` event written, in shadow too, the older `validateState` refuses the document
until that event leaves the 200-event window. The older code carries the two state fields along
unread, and its ref cleanup deletes the preflight refs. Rolling forward again needs nothing: with
the pre-admission off the first tick deletes `preflight`; with it on, it drops the entries of
closed PRs and changed heads and reads the others like any stored entry (the wait of a `testing`
one is bounded by `preflight.maxPendingMinutes`).

Set `"rootHint": false` to turn off the [root hint](#root-hint-parallelroothint) with the current
engine. For a code rollback, remove `parallel.rootHint` from the config in the same revert.
Wait for `root-hint` events to leave each base's 200-event history or remove them as described
below before starting the older engine. It carries the optional hint, parked evidence and counters
along unread.

The state needs work only where the older code refuses it or would lose a blessing. Its
`validateState` refuses a state document whose history holds an event type it does not know
(`EVENT_TYPES` in `scripts/merge-queue/contracts.mjs`): its ticks, and `npm run queue -- status`,
fail on that base until the events are gone. It loads a document with fields it does not know and
carries them along without acting on them.

The advisory list (see [Advisory checks](#advisory-checks-advisorychecks)) asks nothing of the
state or of the configuration in a rollback. The code before it validates `advisoryChecks` and
`deterministicChecks` as the same lists of names, so it accepts the shipped lists as they are: it
only does not refuse a name that is in both, and it writes no `advisoryFailures`, one more
structured field (below). To take the change itself back, revert its commits whole: the lists in
`config/merge-queue/config.json`, the refusal in `validateConfig`, the event field, the dashboard
row and their tests. Not the configuration alone, nor the configuration with the contract test:
`checks.test.mjs`, `config.test.mjs`, `checks-advisory.test.mjs` and
`tick-advisory-failures.test.mjs` pin the shipped lists and would fail. After the revert a failed
advisory job makes a candidate red again, and `i18n Validation (all languages)` is a deterministic
check again.

The structured fields of the events (see [Structured fields](#structured-fields)) and
`history --archive` need no step in a rollback, in either direction:

- **From this code to the code before the fields.** The older `validateState` reads only `type`,
  `at` and `prs` of an event, so it loads events that carry the fields and saves them back
  untouched; the events it writes itself have none, which the newer code accepts. No event type
  was added.
- **From a later version to this code.** `validateState` checks the shape of a field, never its
  value, and the same shape on every event type. A later version that writes a new value of
  `rerun`, `kind` or `lane`, or puts one of these fields on another event, leaves up to 200 such
  events in the history, and this code loads them. Only a later version that changes the shape
  of a field (a list where this code expects a string, say) would need its events removed first,
  like an unknown event type.

The merge of a bisection's leftover after a withdrawal (see [A PR withdrawn during a
bisection](#a-pr-withdrawn-during-a-bisection)) needs no step either, in either direction. It adds
no state field, no event type and no configuration key, only `mergedAfter`, one more structured
field of `batch-started`: the code before it carries the field along unread. A merged leftover in
flight, and a bisection that started as one segment, are stored as a bisection with one segment,
which the code before the merge loads and finishes (green: it lands; red: it is split in halves).
After a rollback the queue simply tests one candidate per leftover half again, and no longer
re-reads the root batch before the first split.

`protectedSurfaceFromBase` goes back with the code too: the code before it refuses the key as
unknown, so delete the key from `config/merge-queue/config.json` in the same rollback. To go back
to judging the PR's file list alone, set it to `false` on the default branch: no rollback is
needed. It adds no state field, no event type and no structured field.

The four options the shipped config turns on (`protectedSurfaceFromBase`, `confirmedRetryChecks`,
`parallel.prefixes`, `inFlightSnapshot`) each go back to today's behavior with one line of
`config/merge-queue/config.json` on the default branch, with no code rollback:
`"protectedSurfaceFromBase": false` (judge the PR's file list), `"confirmedRetryChecks": []`
(re-run every red shard before classifying it), `"prefixes": 1` in `parallel` (serial halves;
a round in flight finishes as stored, the next red set is halved) and `"inFlightSnapshot":
"full"` (read every labeled PR on every tick). `parallel.stacked` is shipped at 2 (a chain of two
candidates, see [Stacked batches](#stacked-batches-parallelstacked)); `"stacked": 1` in `parallel`
goes back to one candidate in flight, with no code rollback: a chain in flight finishes as stored
and no new link is composed. `parallel.stackReadMinutes` is shipped at 5 (a full read every 5
minutes while a chain can grow); deleting the key from `parallel` goes back to a chain that grows
only on the tick that opens the root batch or on a promotion, with no code rollback (see
[A PR labeled during the flight](#a-pr-labeled-during-the-flight-parallelstackreadminutes)).

Of the four options the owner turned on on 2026-11-30, `parallel.elimination` has shipped `false`
since 2026-12-06. A PR left alone in a red set runs alone first and a stored `redProof` is ignored.
The other three go back one line each with no code rollback. `"secondSignal": false` makes a
decided round read only its first red prefix (a stored `secondRed` mark is spent by its rules
or ignored), `"suspectFirst": false` keeps a known-red range in batch order, and
`"localConflictCheck": false` (a conflict GitHub reports drops the PR again; a stored
`conflictChecked` is no longer read). The hotfix cap of the same day goes back with
`"maxConsecutive": 3` in `lanes`, or the key deleted for no cap.

`confirmedRetryProof` ships `false`. Once turned on, it goes back with one line too, with no code
rollback: `"confirmedRetryProof": false` (a confirmed retry no longer proves anything: a PR left
alone runs alone again, and a candidate of one PR gets its re-run). A stored proof that names a
check outside `deterministicChecks` (only a confirmed retry gives one) is ignored from the next
tick on (the note `#<n>: no culprit by elimination (... proven by a confirmed retry,
confirmedRetryProof is off)`): the PR runs alone. It adds no state field, no event type and no
structured field.

A code rollback to a version without this option needs one more step, in this order. The older
code trusts any stored proof: its `validateState` checks the shape of `redProof`, not where its
checks came from, and its elimination would still blame a PR on a proof with `["Unit Tests"]`.
So first set `"confirmedRetryProof": false` and wait until no bisection or round holds a proof
that only a confirmed retry gave (`inFlight.bisect.redProof`, `round.bisect.redProof` or a
`round.probes[].deterministic` naming a check outside `deterministicChecks`), or drop that stored
proof from the state; only then roll the code back and delete the key from the config.

The suspects of a red candidate (see [Suspects of a red candidate](#suspects-of-a-red-candidate-a-hint))
need no step either, in either direction. They add no event type, no state field and no
configuration key, only `suspects`, one more structured field of `checks-red`: the code before it
loads that field and carries it along unread, and the events it writes have none. To take the
change back, revert its commits; nothing is left to clean in the state.

The archive is no file: it is read from the commits of the state file, which the older code keeps
writing in the same way, and its CLI simply has no `--archive`.

In this order; each step works in the state the step before it leaves:

1. While the queue still runs (OMNI_QUEUE_ENABLED `true`): pause each base and wait until no batch
   is at stage `landing` and both withdrawal lists are empty (the first paragraph of Rollback
   above; the paused bases' ticks retry the lists). If the `omni-queue release protection`
   rulesets are to stay on the branches while the rollback pull request merges, bless that pull
   request's head now (`npm run queue -- bless <default branch> --sha <head> --reason "<text>"`)
   and push nothing to it afterwards: once the variable is `false`, a `bless` dispatch is skipped
   like any run of the workflow, and no tick can give the rollback its land status any more.
2. Set OMNI_QUEUE_ENABLED to `false` and cancel the `omni-queue` runs (Rollback, above).
3. Delete the `omni-queue release protection: <base>` rulesets (the first bullet of Rollback),
   unless step 1 blessed the rollback's head. Disable or delete the `omni-queue refs protection`
   ruleset, so an ordinary commit can change `omni-queue-state`.
4. Edit each `state/<sanitized-base>.json` on `omni-queue-state` with an ordinary commit: the
   column "Before rolling back" of the table below.
5. Merge the pull request that puts back the older workflows, `scripts/merge-queue` and
   `config/merge-queue/config.json`, and deletes `.github/workflows/omni-queue-watchdog.yml`.
   Without the release rulesets it merges like any pull request; with them, only through the
   blessing of step 1.
6. Right after that merge, when step 3 left the release rulesets in place (step 1 blessed the
   rollback's head): with OMNI_QUEUE_ENABLED `false` nothing can write the land status any more
   (the rulesets have no bypass actor), so those release branches accept no merge and no push at
   all. Either delete the `omni-queue release protection: <base>` rulesets now (Settings → Rules →
   Rulesets) and restore "Require PR on default branch" if it was removed, or set
   OMNI_QUEUE_ENABLED back to `true`: the rolled-back config is in `shadow` mode, where no batch is
   blessed, so each change that has to reach a release branch then needs its head blessed by an
   approver (`npm run queue -- bless <base> --sha <head> --reason "<text>"`) before it is merged.
   Do one of the two before anything else has to reach a release branch.

Rolling forward again goes the same way: the release rulesets absent (re-apply them afterwards,
[Cut-over and rollback](#cut-over-and-rollback), step 6) or the head blessed while a queue runs,
and the state edited first, by the column "Before rolling forward again".

State and configuration additions and what the code before each addition does with them:

| Added                                                                  | The code before it                                                                                | Before rolling back                                                                                                                                                                                                                                    | Before rolling forward again                                                                                                                                                  |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `flaky-rerun` events                                                   | refuses the document                                                                              | remove them                                                                                                                                                                                                                                            | nothing                                                                                                                                                                       |
| `pr-parked` and `composition-mismatch` events                          | refuses the document                                                                              | remove them                                                                                                                                                                                                                                            | nothing                                                                                                                                                                       |
| `queue-stalled` events                                                 | refuses the document                                                                              | remove them                                                                                                                                                                                                                                            | nothing                                                                                                                                                                       |
| `landWithdrawalsOverflow`                                              | carries it along, never retries its entries: a blessing stored there stays until the roll-forward | nothing more than step 1, which waits until it is empty (the paused base's ticks retry it); if entries are left once the variable is `false`, nothing retries them: move them into `landWithdrawals` (when that list has room) in the commit of step 4 | nothing                                                                                                                                                                       |
| `inFlight.landAttempts` at the stage `testing` (kept by a failed tick) | ignores it, and replaces it at the batch's next landing                                           | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `failedTicks`, `failedSince`                                           | ignores them and never deletes them                                                               | nothing                                                                                                                                                                                                                                                | remove them: otherwise the first failed tick counts the old ones (the older code saves hourly too, so the 90-minute gap that restarts the count does not apply)               |
| `stalled` (`since`, `reasons`, `openedAt`, `notified`)                 | ignores it                                                                                        | nothing                                                                                                                                                                                                                                                | remove it when it has no `notified: true`: the first new tick would post its old alert (a paused base is stalled after 120 minutes), and the watchdog would report it at once |
| `batchWindow`                                                          | ignores it; its batches take up to `batch.maxSize`                                                | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `inFlight.rerun`                                                       | ignores it                                                                                        | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `inFlight.lane` (and `inFlight.pendingRed.lane`)                       | processes a lane batch as an ordinary batch; under a `base-red` pause it leaves it as is          | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `inFlight.freezeHold`                                                  | carries it along unchanged                                                                        | nothing                                                                                                                                                                                                                                                | nothing: the first tick that does not hold the batch closes it                                                                                                                |
| `repairTried`                                                          | ignores it, never prunes it, never composes a repair alone                                        | nothing                                                                                                                                                                                                                                                | nothing: the first tick prunes it                                                                                                                                             |
| `landingsWithoutVerdict`                                               | ignores it, carries it along and never deletes it                                                 | nothing                                                                                                                                                                                                                                                | remove it: the first new tick would count on from the old run (a stall at 3)                                                                                                  |
| `stalled.quietTicks`, `stalled.kinds`                                  | ignores them                                                                                      | nothing                                                                                                                                                                                                                                                | nothing (the row of `stalled` applies)                                                                                                                                        |
| `repairInfraDrops`                                                     | ignores it: a repair dropped for infrastructure pauses the base (`infra`) as any batch            | nothing                                                                                                                                                                                                                                                | nothing: the first tick prunes the entries of closed PRs and changed heads                                                                                                    |
| `laneStreak`                                                           | ignores it and carries it along: it has no hotfix cap, so no hotfix is held                       | nothing                                                                                                                                                                                                                                                | nothing: the stored count is counted on, so one hotfix can be held early, behind one FIFO batch; a FIFO batch or an idle queue clears it                                      |
| stored withdrawals as work                                             | does not visit a base whose only work is a stored withdrawal, nor does its watchdog judge it      | nothing more than step 1, which empties both lists                                                                                                                                                                                                     | nothing                                                                                                                                                                       |
| `preflight-red` and `preflight-infra` events                           | refuses the document                                                                              | remove them                                                                                                                                                                                                                                            | nothing                                                                                                                                                                       |
| `preflight`, `preflightStats`                                          | carries them along unread; its ref cleanup deletes the preflight refs                             | nothing                                                                                                                                                                                                                                                | nothing: the first tick prunes or deletes the entries; remove `preflightStats` to count from zero                                                                             |
| `root-hint` events                                                     | refuses the document                                                                              | wait until they leave the history window or remove them                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `inFlight.bisect.rootHint`, `rootHintStats`                            | carries them along unread                                                                         | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `inFlight.pendingRed.rootHintEvidence`                                 | carries it along unread                                                                           | nothing                                                                                                                                                                                                                                                | nothing                                                                                                                                                                       |
| `approvalClasses` config block                                         | refuses the config because the key is unknown, even when disabled                                 | remove the block with the code rollback                                                                                                                                                                                                                | restore the block with `enabled: false`                                                                                                                                       |

`pr-checks-not-green` is never stored, so it needs nothing; nor are `preflight-pending` and
`preflight-red` (the reasons: the `preflight-red` event is the row above).

Older versions, for a rollback further back:

- to a version from before the land status: `manual-bless`, `land-blessed` and `hang-suspected`
  are event types that code does not know either; remove them the same way;
- to a version from before the live-mode locks (the state fields `landWithdrawals` and
  `inFlight.landAttempts`): no cleaning is needed, that code loads the document and carries both
  fields along without acting on them. Its ticks do not retry a stored withdrawal, and a blessing by
  hand does not drop one. So **before rolling forward again**, read `landWithdrawals` in each
  `state/<sanitized-base>.json`. An entry whose SHA was blessed while the older code ran (a
  `manual-bless` event for that SHA after the entry's `since`) would have its `success` turned into
  `failure` by the first new tick. Remove such entries with an ordinary commit (OMNI_QUEUE_ENABLED
  `false`, the queue-refs ruleset disabled, then enabled again), or, after the first new tick, check
  the newest `omni-queue/land` status of each blessed SHA and bless it again where it reads
  `failure`. A batch stored at the landing stage also keeps its `inFlight.landAttempts` across both
  moves, so after the roll-forward it can reach the attempts limit with fewer than three new
  attempts.
