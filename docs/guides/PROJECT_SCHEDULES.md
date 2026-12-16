---
title: "Schedule local project work"
version: 3.8.56
lastUpdated: 2026-12-12
---

# Schedule local project work

## Start with a Git check

1. Start OmniRoute with background services enabled and sign in to the dashboard on the same machine. Open **Orchestration → Project schedules**. The panel shows your local inbox ID.
2. In a terminal, go to the root of a trusted Git checkout. Use the same operating system account and `DATA_DIR` as the dashboard. Run the command shown in the panel. You can add `--allow-current` to let the dashboard offer this folder as a workspace.

   ```sh
   omniroute schedules run --owner <inbox-id> --allow-current
   ```

3. Choose **New schedule** and select the project. For a Git check, give it a name. The built-in worker checks Git status and whitespace in staged and unstaged changes without making a model request. Choose **Current working directory** to check uncommitted work. A separate worktree starts from the current commit and requires an existing commit.
4. Enter five cron fields and an IANA time zone. For example, `0 9 * * 1-5` in `Asia/Kolkata` runs at 9 am on weekdays. Preview all three upcoming times, check your limits and approve the task. Changing a field clears approval. Editing a saved plan creates a new revision.
5. Choose **Test without spending**. The Git worker runs the checks. A model controller only checks availability, permission and budget. Open **View latest result** to inspect the outcome.

Press Ctrl+C to stop the launcher. It checks for leases every three seconds. Its project appears offline after 20 seconds without a heartbeat. To poll just once, add `--once --output json`.

The server clock runs every ten seconds while schedules or pending result deliveries exist. It skips missed work by default, including runs over a minute late after a restart. **Catch up once** combines missed occurrences into a single run on reconnect. If the launcher disconnects before claiming a catch-up, that occurrence stays eligible.

Hashed fields such as `H` use the same seed for preview and dispatch. The cron parser uses the first occurrence of a repeated hour and moves a missing hour forward through the daylight saving gap.

The local owner comes from the verified dashboard identity. Password-only sessions have a separate inbox for each sign-in. Automatic session renewal keeps the same inbox and schedule controls. Pause schedules and stop the worker before changing sessions. A management API key alone cannot open the panel.

## Use an approved local controller

To run instructions, supply an absolute path to a trusted local Node script, a connection ID, a model and a per-run credit ceiling. The controller runs with your local file permissions. Keep the script outside the working copy. Only use a controller you trust to enforce the cap, stop its own subprocesses at the deadline and hold external actions for review.

```sh
omniroute schedules run --owner <inbox-id> --controller /absolute/path/controller.mjs --connection <id> --model cx/<model> --credit-limit 2
```

The launcher starts the script directly in the approved workspace. Each invocation receives one JSON object on standard input and must return one JSON object on standard output. Both requests contain `version` 1, `owner`, run `id`, `revision`, `model`, `connection`, `credits`, the absolute deadline `until` in Unix milliseconds and the workspace policy `workspace`.

- For `kind: preflight`, check the pinned connection, active budget and permissions. Return only `version` 1, the same `model` and `connection`, numeric `remainingCredits`, and the booleans `approved`, `enforcesCap`, `holdsExternalActions` and `local`. All four must be true. No prompt is included.
- For `kind: run`, the additional `task` field contains the approved instructions. Recheck the cap before spending. Return the same `model` and `connection`, actual `credits`, and `status` such as `completed`, `failed` or `waiting_approval`. Include observed `tokens`, `changedFiles` and `tests` when known. Tests can be `passed`, `failed` or `skipped`. A lowercase SHA-256 `fingerprint` of normalized results enables change detection. Use `waiting_approval` with `reason: review` for unresolved external actions.

OmniRoute never picks a replacement account or a cloud runner. The worker sends the approved instructions only after a successful preflight. The controller owns provider integration and spend enforcement. The dashboard cannot install a script or send a shell command.

### Connect a local Claude launcher

The packaged adapter in `dist/scheduled-claude.mjs` builds a Claude launch plan with the existing local session and the single approved model. An ordinary interactive Claude install cannot prove a hard per-call credit ceiling. Scheduled inference stays unavailable on that runner. Git checks need no model or controller.

Install OmniRoute as a dependency in a directory you control outside the checkout. Put your trusted `ScheduledClaudeHost` implementation in `host.mjs` and save the following as `controller.mjs` alongside it.

```js
import { serveScheduledClaude } from "omniroute/dist/scheduled-claude.mjs";
import { host } from "./host.mjs";

await serveScheduledClaude(host);
```

Pass the absolute path of `controller.mjs` to `--controller`. The worker runs `node -- <controller>` from the selected workspace. The release build bundles the adapter and its local imports into JavaScript. No TypeScript loader is needed. A source checkout needs `npm run build:cli` after the application build to produce this entry point. Never load the host from a dashboard field or a checked-out project.

- `inspect` must read the active occurrence and revision, workspace, owner, pinned account, model, deadline, shared balance and worst-case charge from the local launcher. Preflight has no prompt. Refuse the request if the launcher cannot contain the process tree or hold external actions.
- `reserve` must recheck that scope and reserve the maximum against the shared balance atomically. Reject duplicate keys, pauses and expired leases. A key covers exactly one potential charge.
- `execute` runs that one authorized step through the supplied Claude plan. Send the first task through standard input. Keep subsequent steps in the same session. The adapter checks every follow-up independently and calls `reconcile` once per observed charge. Leave an uncertain reservation for review. Never retry it automatically.

The synthetic launcher test exercises this contract without provider traffic. A stock CLI flag or an account balance by itself cannot establish these guarantees.

## Review and recovery

Pause cancels unclaimed work and prevents new runs. A controller already executing may finish. A blocked, timed-out or interrupted run requires review before resuming. Review the latest result and any charges, stop the old launcher and confirm its controller and subprocesses have exited before choosing **Resume** or **Remove**.

The launcher records its controller before sending work and checks the process group on Unix. On Windows it checks the controller process directly. Controllers must wait for the request on standard input before acting and must never detach child processes. A lost launcher leaves the checkout reserved for review. Resume schedules a future occurrence without retrying the uncertain run.

Only one worker can claim a run and only one writer may hold a checkout at a time. Inspect retained work with `git worktree list`. Separate worktrees are under `DATA_DIR/launch/project-worktrees/<run-id>`. The worker removes a successful worktree only when its commit is unchanged and Git reports no changes, including ignored and untracked files. It never removes the current working directory.

The private activity inbox receives summaries without prompts, paths or command output. The schedules panel keeps the last 20 summaries per schedule. If the inbox is full, the server queues delivery and continues scheduling. Both **Resume** and **Remove** publish a newer resolution with the original outcome. Resume preserves the history. A local desktop hold covers admission, the pending run, worktree cleanup, undelivered results and unresolved reviews, even with the panel closed. The launcher rebuilds those holds from the local database.

To keep a separate copy, choose the private file destination. Results go to `DATA_DIR/launch/project-results/<owner>/<run-id>.json`. Removing a schedule leaves exported files and retained worktrees intact. Change-only alerts compare successful runs. A failed check always remains visible. Git checks fingerprint staged and unstaged diffs and up to 256 regular untracked files, at most 1 MiB each and 16 MiB total. Git exclusions still apply. A link, unreadable file, oversized sample or change detected during the read makes equality unknown and keeps the report visible.
