---
title: "Fork a chat or start a separate Git worktree"
---

# Fork a chat or start a separate Git worktree

Use `omniroute fork chat` to fork a verified local Claude Code conversation or start a new session from an excerpt you approved. This works in any folder. Choose `omniroute fork worktree` when you also want a separate Git checkout. Both commands run on the computer where you start them. A remote gateway has no control over local Git operations.

## Install and check

Use Node.js 24, a recent Git with worktree support, and the [native Claude Code installer](https://code.claude.com/docs/en/setup). In Windows PowerShell 7, use the native `claude.exe`. The launcher refuses a shell wrapper. In WSL, install and run the Linux tools inside WSL. Keep all paths in the same environment. For a handoff, use a client that supports command hooks with an argument array. The loopback check used Claude Code 2.1.346.

Install the OmniRoute package containing this command. For a local source checkout of this branch, install the locked dependencies there and invoke `node bin/omniroute.mjs fork --help`. A published package can be installed with `npm install --global omniroute` once the feature ships. Verify that the help lists `chat`, `worktree`, `status`, `restore` and `launch`.

```sh
git --version
git worktree list
claude --version
omniroute fork --help
```

Set up your [Claude Code profile and gateway](./CLAUDE-CODE-CONFIGURATION.md) first. Review the profile settings and the gateway URL. Choose an OmniRoute model available on your account. The examples use a profile called `review` and a placeholder model ID. Replace both with your own values. The profile directory is `~/.claude/profiles/review`. Use an existing context with `--context` or the current one. Use HTTPS for remote connections. HTTP is allowed on loopback only.

## Fork into a worktree

Run these commands from the source repository. Each preview gives you a confirmation code. Read the full commit, paths, branch and included files. Repeat the same command with `--confirm` and that code. In PowerShell, quote paths containing spaces just as in these examples.

```sh
omniroute fork worktree notes
omniroute fork worktree notes --confirm CODE_FROM_PREVIEW
omniroute fork status notes
```

This creates the branch `omni/notes` at the source HEAD and one sibling checkout. Pending changes stay in the original checkout by default. To choose another location, add `--directory "../Notes review"` to both commands. Use a new directory under an existing parent outside all repositories. Relative destinations and included files start at the source repository root.

To take selected changes, preview a separate transfer with the checkout. Repeat `--include` for each file.

```sh
omniroute fork worktree docs --include "docs/First steps.md" --include README.md --compare origin
```

- The preview lists tracked entries, pending file count, untracked count and line changes. Pending lines use Git's tracked diff against HEAD. The selected line count also includes explicitly named new files. Git counts binary changes as files with no line total.
- The transfer uses the selected files as they appear on disk, including unstaged edits, deletions and recreated files. POSIX checkouts compare executable bits even when the repository disables file mode tracking. Each replacement is written in full before publication. Adding a new file requires a filesystem that supports hard links. It leaves the source index and files alone. The destination changes stay unstaged. Up to 32 files and 16 MiB in total can be selected. Inspect each file for private information. Hidden paths, common credential files, generated folders, ignored untracked files, links and nested repositories are excluded.
- `--compare origin` compares the two commits using the exact local `refs/remotes/origin/HEAD` target. It performs no fetch. If the tracking ref is missing, check the remote configuration or omit this option. The checkout base stays at your source HEAD.
- A changed selection, repository, base or comparison requires a fresh preview. Use a Git release that supports `git worktree add --lock --reason` and trusted repositories with standard checkouts. The preview rejects commits with submodules because Git would leave their contents unpopulated. Git settings, hooks and filters can run local code. Git worktrees share repository history and configuration.

Launch from the **source** directory once status reports `ready`.

```sh
omniroute fork launch notes --profile review --model cx/your-enabled-model
omniroute fork launch notes --profile review --model cx/your-enabled-model --confirm LAUNCH_CODE
```

The launcher checks the saved checkout again and starts Claude Code there. It uses a new session ID and the selected profile. Project and local settings are excluded via `--setting-sources user`. No second worktree is created. A checkout you later edit or commit in will show `changed`. Inspect it yourself before opening it through your usual launcher.

## Fork a verified local Claude session

Run the preview from the original workspace with the same Claude profile. Use the Claude session UUID and, for an earlier point, the UUID of a completed assistant message on that conversation’s current branch. Omitting `--resume-session-at` selects the latest turn, which must be complete.

```sh
omniroute fork chat --profile review --model cx/your-enabled-model --resume SESSION_UUID --resume-session-at MESSAGE_UUID
omniroute fork chat --profile review --model cx/your-enabled-model --resume SESSION_UUID --resume-session-at MESSAGE_UUID --confirm CHAT_CODE
```

Review the parent ID, message boundary, model, gateway and working directory before confirming. You can use the same options with `fork launch notes` to open the child in the verified checkout. Claude Code receives `--resume`, `--fork-session` and a fresh session ID. The launcher opens the selected local transcript read-only under the profile’s `projects` directory. It verifies the workspace, message ancestry, file identity and contents again at launch. It never rewrites Claude history.

The earlier-point check used Claude Code 2.1.346 with a synthetic conversation and a loopback provider. Other versions must advertise the point selector to use it. A client with only the basic fork options can fork a complete current turn. If the launcher cannot verify a local transcript, a completed turn or client support, it stops. Unfamiliar history formats, linked files and transcripts over 32 MiB require an approved excerpt. Use the new-session handoff below for those cases and for Playground conversations. A Playground thread ID cannot select a Claude session.

## Fork chat with an approved excerpt

Create a private UTF-8 JSON file outside the repository. Include only visible user and assistant text through the chosen turn. The last turn ID must match `anchorId`. Keep each ID unique using letters, numbers, underscores and hyphens. Review the actual text before confirming. Leave out credentials, hidden reasoning and anything you would not send to the selected model.

```json
{
  "version": 1,
  "parentId": "design",
  "anchorId": "m2",
  "turns": [
    { "id": "m1", "role": "user", "text": "Which folders need examples?" },
    { "id": "m2", "role": "assistant", "text": "Start with docs and samples." }
  ]
}
```

```sh
omniroute fork chat --profile review --model cx/your-enabled-model --handoff "../approved.json"
omniroute fork chat --profile review --model cx/your-enabled-model --handoff "../approved.json" --confirm CHAT_CODE
```

You can also add `--handoff` to both `fork launch` commands. The file can contain up to 128 turns and 64 KiB. The formatted context must fit in 9,800 UTF-16 code units. Oversized excerpts are rejected in full. A startup hook verifies the approved hash, directory and new session ID before providing the quoted roles and text. Look for the loaded excerpt notice before sending your first message. If a client policy disables hooks or the notice is absent, stop and check the client settings. The launcher does not edit profile settings or read private session files.

The handoff starts an independent conversation. No session identity, tool authorizations or pending actions carry over. The parent and anchor IDs stay local. The client and routed provider can retain visible context under their own settings. Delete the excerpt yourself when you no longer need it.

## Recovery and removal

Set `OMNIROUTE_FORK_DEBUG=1` to see timestamped diagnostic messages on stderr. Progress and error messages exclude paths and conversation text. The preview on stdout includes your local paths, so share it only after review.

```sh
omniroute fork status notes
omniroute fork restore notes
```

An interrupted checkout stays `incomplete` with the last verified snapshot where available. Close any program holding a file lock and retry restore from the same source. Restore checks the reserved directory and Git registration before filling missing tracked files and retrying the approved transfer. If setup stops before registration, the saved directory identity must still match. During registration Git temporarily locks the worktree with an ownership marker. Leave this Git lock in place for restore. If the source moved, use the branch and commit from status to return to the approved revision first. A missing ownership record, changed HEAD, conflicting edit or changed selected file stops recovery. Inspect the files with Git. No launch occurs during recovery.

Private receipts live under `DATA_DIR/worktree-forks/<source-id>/` in the OmniRoute data directory. They contain local paths, revision and file fingerprints. The launcher keeps no copy of the excerpt. During setup and recovery, a private record under `DATA_DIR/desktop-activity/worktree-<operation>/` identifies the owner, generation and current phase. A retry reclaims only the matching record of a confirmed dead owner. If setup stopped before reserving a destination, preview the worktree again. Otherwise run `fork status` and use `fork restore` for an incomplete checkout. A changed staging file stays in the checkout for review. For an unreadable record, a reused process ID, an older receipt lock or an empty `*.worktree` marker, verify the owner has stopped, review permissions and compare `git worktree list` with the receipt before moving any obsolete marker aside. Leave Git's locks to Git.

To stop using this feature, use your normal launcher. Check `git worktree list` and `git -C "../your checkout" status` before cleanup. Save your work. Remove only a clean, owned checkout with `git worktree remove "../your checkout"` from the source. Keep the branch if it contains work you need. Once removal succeeds you may remove its matching receipt to reuse the name. OmniRoute never removes the worktree for you.
