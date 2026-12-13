# Max + delegation in Claude Code

Run `omniroute launch claude --model cx/<model-id> --max-delegation` with a direct model already available on your connection. Replace the placeholder with its actual ID. This requests Claude Code's native max effort. The active model can lower it. The option leaves Fast and gateway routing alone.

Use interactive Claude Code 2.1.346 or newer with [mods](https://code.claude.com/docs/en/plugins/mods/overview) enabled. When the command is missing, check your version, local hook settings and organization policy. Bare, safe and print modes cannot run the dialog. Regular launches and plain max do not load this plugin.

Use a separate launch for persistent tasks or task controls. On versions that support persistent tasks, pass `--no-persistent-tasks` if your saved preference enables them.

1. Enter `/omni-delegate Review the parser | Check unit coverage | Trace the CLI entry point`. Supply two or three independent objectives, each up to 600 characters. Give each reader only the context it needs.
2. Confirm extra token use and local question storage. Each Claude Code reader gets up to six turns with Read, Grep and Glob. Existing permissions apply. All writes stay with the parent.
3. Check `/omni-status` and the native reports for evidence, missing checks and conflicts. Usage comes from Claude Code's cumulative agent readings and is already part of session usage. An unavailable reading conveys no estimate. Effort changes apply to the next turn.
4. When **Awaiting your answer** appears, run `/omni-questions`. Choose one scope option to resume only that reader. Dismissing the dialog leaves it open. A scope choice grants no permission. Use `/omni-retry 3` to confirm one retry of a failed reader. A completed reader with an empty report counts as failed. A denied operation or uncertain delivery cannot be retried this way.
5. After all reports arrive, use `/omni-finish Update the parser test`. Review the draft and submit it yourself. If a dialog prevents insertion, check that the prompt is empty and run the command again. The parent must reconcile findings and verify the change. The plugin never submits a prompt or edits files on your behalf.

Use `/omni-cancel` to invalidate all outstanding questions. Stop any running Claude Code workers in `/tasks`. The plugin cannot certify their termination. When delivery is uncertain, inspect the conversation before doing more work.

## Privacy and ownership

Claude Code owns the workers, tools, approvals, transcripts and accounting. A pending scope question and its options are private saved content in the Claude profile's plugin store. A reload restores it only within the same OmniRoute launch, Claude session, workspace and model. A successful claim or cancellation clears the saved question. The native transcript follows Claude Code's retention settings. Diagnostics contain event names and severity only.

If a launch stops partway through, check `/omni-status` and `/tasks`. A reader marked **unconfirmed** might still be running. The plugin checks the native roster on reload and never repeats that launch. Once the receipt appears, repeat the original `/omni-delegate` command to confirm any **unstarted** slots. The local store holds a digest of the objectives for this comparison. An invalid scope question is separate from a denied operation. Persian questions can use a question mark and half-spaces.

Use `--delegation-profile <id>@<revision>` with `--max-delegation` only if the authenticated OmniRoute MCP server already observes this Claude session and profile. The plugin reads the latest binding, confirms the executor and checks shared headroom again for every launch and reply. Gateway-owned profiles, stale captures and unavailable controls stop delegation. Omitting the flag preserves direct selection. The gateway enforces spending. Reader status shows the effort Claude Code reports alongside the request for max. For a saved persistent checklist preference, choose `--no-persistent-tasks` for this session to delegate instead.

With the local activity inbox installed, set `OMNIROUTE_ACTIVITY_OWNER` to the linked 32-character inbox ID on the launcher. Only state, revision, opaque run ID, timestamp, completion count and denial totals go through the local outbox. Questions, replies and permissions stay in Claude Code. The launcher retries undelivered summaries while open and at the next linked launch. Remote gateways do not publish locally.

For a local gateway the launcher holds an empty `desktop-activity/delegation-<pid>-<uuid>` file while the child is open, including time spent waiting for an answer. The launcher removes only its own marker on exit or launch failure. Desktops with idle installation support use this signal to defer automatic installation. They can ignore a stale marker when the launcher process no longer exists. Older desktops do not check these files. A remote gateway has no local marker. Claude Code owns any independent work outside that launch.

## Offline verification

From the repository root, run `node --import tsx/esm --test tests/unit/cli/launch/claude-delegation.test.ts`. Set `CLAUDE_CODE_TEST_BINARY` to the absolute path of the official Claude Code executable to include the [native plugin test kit](https://code.claude.com/docs/en/plugins/mods/test). It uses an isolated profile and stubbed model and permission events.

For the same three analyses, plain max starts zero extra readers. The fixture launches three readers and explicitly resumes two, one for a scope answer and one for a failure. That adds five client actions. An analysis can involve multiple API requests. Provider charges require separate live measurements.
