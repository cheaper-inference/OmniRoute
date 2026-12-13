---
title: "Persistent tasks in Claude Code"
version: 3.8.56
lastUpdated: 2026-12-13
---

# Persistent tasks · Claude Code

Claude Code can stop after part of a multi-step request. The optional checklist plugin records
separate evidence for each item. When Claude tries to stop, the plugin can request a specific
next step. Claude Code still owns the conversation, turns, tool permissions and execution.

## Start a checklist

Use a release containing this feature. Version 3.8.54 lacks these options. Check
`omniroute launch claude --help` before using them. Use Node 24, Claude Code 2.1.346 or later
and a local OmniRoute launch tied to an existing authenticated key. Use the same private
data directory for the gateway, launcher and local controls. Anonymous, remote, bare,
policy-disabled and schema-constrained sessions cannot use this controller.

In **CLI Tools → Claude Code**, enable **Persistent tasks · Claude Code** for future launches.
You can also opt in for one launch. Run this from the intended project in PowerShell 7 or a
POSIX terminal.

```powershell
omniroute launch claude --persistent-tasks
```

Wait for the plugin's readiness message. A saved preference cannot establish that hooks ran.
The launcher passes the packaged plugin via `--plugin-dir`. It keeps the selected provider,
model, reasoning effort, other plugins, hooks, MCP entries and `CLAUDE_CONFIG_DIR`. No
additional login, Codex executable or background service is needed. This is a local Claude
Code controller. It makes no claim about native OpenAI Persistent reasoning.

Start explicitly in Claude Code. Put each requirement on a separate line. English and Persian
numbering and Markdown checkboxes work. For example, paste the following as **one prompt**.

```text
/omniroute:persist 1. Create the report | wrote=report.md
2. Add a regression test | wrote=report.test.mjs
3. Check the report | check=node --test report.test.mjs | files=report.md,report.test.mjs | after=R1,R2
4. Review the result | after=R3
```

Alternatively, choose a UTF-8 Markdown file in this project.

```text
/omniroute:persist --minutes=30 --turns=6 --unchanged=2 --tokens=100000 --plan "release plan.md"
```

- Include one deliverable per non-heading line. Give a plan at most 50 items, 32 file
  references and 32,000 bytes. Avoid secrets in item descriptions and paths.
- `wrote=` requires a successful matching file edit and a changed revision. This proves
  the change only. For two edits to the same file, have the later item depend directly
  on the previous edit, for example `Update | wrote=report.md | after=R1`. Each edit
  must start from the previous result. The plugin checks the final contents at Stop.
  Review a `write_chain_changed` blocker before authorizing another edit.
  Run behavior checks after the last edit. A check against earlier bytes cannot be a
  prerequisite for changing those bytes.
- `check=` names a distinct exact test command. `files=` lists every affected project-relative
  input, including the test. Both must exist before and after the check. Use regular files up
  to 2 MiB each. List earlier dependencies with `after=`. The plugin never runs plan commands.
  Use Claude Code's normal tool permissions. A new matching attempt withdraws the old
  proof until the latest attempt succeeds. Checks need a zero exit status and a complete
  Node, Cargo, Jest, Vitest or pytest summary with positive coverage. Failed, cancelled,
  skipped and partial runs cannot verify an item. If the client omits the exit status,
  the item shows `execution_metadata_missing`. Inspect missing or ambiguous results and
  use `--unblock` only when you authorize another attempt.
- Items without automatic criteria require personal review. After examining the result,
  use `/omniroute:resume --accept=R4`. A checked box or assistant claim cannot verify an item.
- Name corresponding Claude tasks with a leading `[R1]`, `[R2]` and so on. The parent
  checks the whole list even when Claude does not create tasks. A mapped task stays
  open until its prerequisites and its own evidence are ready. Child work shares the budget.
  A native background reader can hand back control once when its launch and final result
  match. Unrecognized notifications pause the checklist for review.

## Inspect, pause or recover

Use `/omniroute:status` for the current run or `/omniroute:result` for per-item results.
`/omniroute:pause` checkpoints the run. `/omniroute:cancel` permanently cancels it.
Plugin skills can involve a model. The following terminal commands work locally without
asking the model, even while it is busy. Run them from the same directory and replace
`your-run-id` with the ID returned by `status`.

```powershell
omniroute launch claude --task-control status
omniroute launch claude --task-control result
omniroute launch claude --task-control pause:your-run-id
omniroute launch claude --task-control cancel:your-run-id
```

Pause and cancel stop new follow-ups. Interrupt the foreground action separately in Claude Code.
Its outcome remains unconfirmed until you check it. A closed chat cannot run more hooks.
The dashboard shows a sanitized snapshot of the last project to report. Local status reads
the project ledger even if the dashboard is down.

If a cancelled tool or reader never reports back, first confirm that every outstanding
process has stopped and inspect its effects. Use
`omniroute launch claude --task-control reconciled:your-run-id` to release the desktop
restart hold for that cancelled run. The run stays cancelled.

To link a new run to an installed local Activity inbox, set `OMNIROUTE_ACTIVITY_OWNER`
to your dashboard's owner code for this launch. The optional bridge sends progress counts,
state and reason. Questions and answers stay in Claude Code. After an outage, request
status with the original link to retry delivery.

- Use `/omniroute:resume` in the original session. In a replacement launch with the
  same owner, project and profile, include the ID first, as in `/omniroute:resume your-run-id`.
  Pending child jobs must finish. Check an interrupted tool's real effects before adding
  `--reconciled`. Review items marked `outcome_unknown` before unblocking them.
- On restart, the plugin rereads the original plan and checks its digest. A changed or
  missing plan leaves progress saved until you restore it. For a typed checklist,
  reattach each unfinished check's exact command on a separate line in the resume
  prompt. For the example above, use
  `/omniroute:resume your-run-id --attach=R3 node --test report.test.mjs`. Put
  `--reconciled` before `--attach` if needed. The ledger retains command digests.
  A matching command restores the criterion without granting tool permission.
- Use `--block=R2` for an open decision, and `--unblock=R2` only after it is resolved
  and authorized. Independent items can proceed. A denied operation cannot grant itself
  permission. For a typed checklist, `--amend=R2 Update the fixture | wrote=fixture.txt`
  preserves the item ID and invalidates old evidence. Restore a modified plan or start
  a new run after cancellation.
- The defaults above allow six automatic continuations across 30 minutes. A repeated
  decision with no progress cannot trigger another turn. A user intervention, model switch,
  authorization failure, quota error or interruption checkpoints the run. Resolve the cause
  first. The absolute deadline and budgets survive reloads.
- The local token budget warns at 80%. Usage comes from reported requests on this launch
  and key. Cached and reasoning breakdowns do not add to inclusive totals. Missing
  correlation or incomplete accounting can produce unknown usage. Add `--strict` before
  the task to pause on missing receipts. In-flight work can exceed the limit, and account
  quota remains separate. Use a dedicated launch per run for the clearest attribution.

## Troubleshooting and removal

If the controller is inactive, check your Claude version, hook policy, launch ownership,
local storage and the readiness message. An unreadable ledger cannot schedule follow-ups.
Use a distinct worktree for concurrent work. Keep the private `claude-tasks` directory under
OmniRoute's data directory outside the project. Its SQLite file holds the current checklist
per project, scoped identifiers, digests and outcomes. The mirror contains counts and state.
Save the result before starting another run in the same project.

To use the built-in `/goal` instead, cancel or pause the checklist, launch with
`--no-persistent-tasks`, then copy the goal from the card. Check the configured small model
first. Its evaluator reads the transcript and can consume additional tokens. Its suggested
limits are advisory. If evaluation fails, inspect the error and use checklist mode in
a separate session. Clear a goal with `/goal clear`. The launcher rejects an explicit
`/goal` prompt when the checklist is enabled. `--no-persistent-tasks` affects just this
launch and keeps your saved preference.

For rollback, turn off the preference, cancel outstanding runs and close the launched
session. Start an ordinary launch with `--no-persistent-tasks`. There is no global plugin
installation to remove. After saving any needed results and closing all sessions, you can
remove only the private `claude-tasks` directory to discard local state and preferences.

## Verification

The following checks use isolated fixtures. None requires a live model account.

| Behavior                                                                                | Implementation                                        | Evidence and limits                                                                                                                                                                           |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Five outputs, premature completion claims, no Codex runtime                             | `hooks/hooks.json` and `run.mjs`                      | `tests/integration/claude-persistent-tasks-smoke.mjs` uses a real Claude CLI, a disposable home and a loopback model. It requires four follow-ups, five files and an unchanged settings hash. |
| Persian, English, denied item 2, revisions, subtitle timestamps, dependencies           | `scope.ts` and `events.ts`                            | `tests/unit/cli/claude-tasks.test.ts` checks individual tool events and synthetic subtitle data. The subtitle exercise runs without a Rust build.                                             |
| Duplicate events, deadlines, children, reload, recovery, ownership, quota, cancellation | `controller.ts`, `ledger.ts` and `usage.ts`           | The same suite uses a controlled clock and SQLite fixtures. Actual provider receipt latency can vary.                                                                                         |
| Single controller and configuration                                                     | `launch/adapters/claude.mjs`                          | `tests/unit/cli/launch/adapters/claude.test.ts` checks launch plans including Windows paths. Native goal evaluation depends on Claude Code and its configured model.                          |
| Settings, inactive and running states                                                   | `ClaudePersistentTasks.tsx` and `src/lib/claudeTasks` | `tests/unit/ui/ClaudePersistentTasks*.test.tsx` and the ClaudeToolCard fallback suite exercise the local API and dashboard.                                                                   |

The SQLite scenarios in `tests/unit/cli/claude-tasks-evidence.test.ts` exercise later
attempts, ordered edits and owner-only recovery. `tests/unit/cli/claude-tasks-activity.test.ts`
checks the packaged hook, inbox retries and desktop holds. The second smoke test checks
native reader handback and runs the built-in goal evaluator in another session.

To repeat the smoke checks from the checkout, supply the absolute executable path and the
plugin directory extracted from the npm package with its runtime dependencies installed.

```powershell
node tests/integration/claude-persistent-tasks-smoke.mjs (Get-Command claude).Source "C:\Demo Space\node_modules\omniroute\bin\cli\claude-tasks"
node --import tsx/esm tests/integration/claude-native-controls.ts (Get-Command claude).Source "C:\Demo Space\node_modules\omniroute\bin\cli\claude-tasks"
```
