---
title: "Review Git patches and GitHub pull requests in the terminal"
---

# Review Git patches and GitHub pull requests in the terminal

Use `omniroute review local` to inspect a patch without GitHub access. For pull requests, the terminal panel uses your existing GitHub CLI account on github.com. It never uses your model connection, signs you in or requests new permissions.

## Install and verify

Use Node.js 24 and an OmniRoute package that includes `review`. From a source checkout, install the locked dependencies with `npm ci` and check `node bin/omniroute.mjs review --help`. Once the feature ships, you can use `npm install --global omniroute` and `omniroute review --help`. For the examples below, replace `omniroute` with `node bin/omniroute.mjs` if you're running from source.

The local viewer needs only a UTF-8 Git patch of up to 8 MiB. You can select an existing file or export the changes you want to see. For example, run this in your repository to include the tracked working changes against HEAD.

```sh
git -c core.quotePath=false diff --no-ext-diff --no-textconv --find-renames --output=../review.diff HEAD
omniroute review local "../review.diff"
omniroute review local "../review.diff" --expand-tests
```

The viewer reads both ordinary Git-quoted UTF-8 paths and paths exported with `core.quotePath=false`. It groups the changes by file, with old and new names on renames. Test and fixture patches start collapsed. `--expand-tests` shows their contents. Missing text patches, including binary changes, have no selectable lines. No checkout files change. Delete the exported patch when you finish.

## Open a GitHub review

Use an existing [GitHub CLI](https://cli.github.com/) installation with a stored, authorized account. Check `gh auth status --hostname github.com` yourself. The panel runs `gh api` with interactive prompts and update checks disabled. It does not pass through shell API tokens. If you don't have access, stay with the local viewer. Only remote commands contact GitHub. If your existing GitHub CLI configuration lives in a custom directory, set `GH_CONFIG_DIR` to that directory before running a remote command.

Replace `owner/repository` and `123` with your project and pull request. Each list shows the repository, PR, title, URL, both revisions, file count, check status and discussion counts.

```sh
omniroute review list owner/repository --filter recent
omniroute review list owner/repository --filter authored
omniroute review list owner/repository --filter requested
omniroute review pin owner/repository 123
omniroute review list owner/repository --filter pinned
omniroute review show owner/repository 123
omniroute review pin owner/repository 123 --remove
```

Recent, authored and requested lists show up to 25 results each. Pins are local to your GitHub account and repository, up to 100. A dependency appears only if an open PR's head repository, branch and commit match this review's base. The check covers the 100 most recently updated open PRs.

Opening a PR fetches the changed files between two revision checks. The panel shows the head, base, current labels, checks, unresolved threads and the original GitHub URL. It reads up to 3,000 changed files, 50 checks, 100 applied labels, 50 discussion threads and 20 comments per thread. If the panel reports partial results, use the link for the rest. `--output json` returns structured data, including the available test patches.

If a refresh fails after the account is verified, the panel shows the previous verified commit as stale and exits with an error. Write actions require a fresh view. If GitHub cannot verify the active account, the private cache stays closed.

## Inspect suggestions and save drafts

Compare the current lines with the proposed replacement. An empty replacement means deletion. Use the suggestion ID shown beside the replacement and the full head SHA from the panel. Each block has its own ID, even when two replacements in the same comment are identical. In JSON, `id` selects the block, `commentId` identifies the GitHub comment and `block` counts from one within that comment.

```sh
omniroute review copy owner/repository 123 SUGGESTION_ID --revision HEAD_SHA
omniroute review copy owner/repository 123 SUGGESTION_ID --revision HEAD_SHA > "../replacement.txt"
```

Copy fetches the current review and checks the comment, block position, replacement, revisions and selected lines. If a block moves or the comment changes, run `review show` again and choose the new ID. Older comment IDs work only for a single current suggestion that still matches any previously displayed suggestion. Copy leaves the review, local cache and working files untouched.

The terminal view escapes directional control characters and removes terminal escape sequences. Redirecting the default output writes the exact replacement in UTF-8, including those characters and the original line endings, without adding a newline. Treat the file as untrusted text. The JSON form includes the same text in `replacement`. Suggestions inside a fenced example are ignored.

Write a draft in a private UTF-8 file. Use a general draft for a review summary. For an inline comment, choose the current path, including on a rename, and select lines in the displayed patch. `RIGHT` selects current lines. `LEFT` selects previous lines, including deletions. For a suggestion, use `RIGHT` and supply only replacement text. An empty input file proposes deleting the selected range.

```sh
omniroute review draft owner/repository 123 --revision HEAD_SHA --input "../summary.txt"
omniroute review draft owner/repository 123 --revision HEAD_SHA --input "../replacement.txt" --path "src/file.ts" --start 24 --line 27 --side RIGHT --suggestion
omniroute review drafts owner/repository 123
omniroute review drafts owner/repository 123 --revision OLDER_HEAD_SHA
omniroute review discard owner/repository 123 DRAFT_ID
```

A saved draft records the account, repository, PR, head, base and selected lines. Older drafts stay available by explicit revision. Review the new patch and save a new draft when a commit changes. Discard removes the named local draft.

## Send a review or edit labels

Only users with repository write, maintain or admin permission can send reviews here. Triage permission also allows label edits. GitHub can still deny a specific operation. Read-only users can inspect PRs and keep private drafts.

```sh
omniroute review submit owner/repository 123 DRAFT_ID --event comment
omniroute review submit owner/repository 123 DRAFT_ID --event comment --confirm REVIEW_CODE
omniroute review labels owner/repository --search bug
omniroute review label owner/repository 123 add "bug"
omniroute review label owner/repository 123 add "bug" --confirm LABEL_CODE
```

Read each preview, then repeat the exact command with its own confirmation code. A general draft can also use `--event approve` or `--event request-changes` on someone else's open, non-draft PR. For label removal use `remove` in place of `add`. Only existing repository labels are eligible. Label search covers up to 3,000 labels. The CLI checks the account and revisions before sending. GitHub's label operation does not provide a commit lock.

If an acknowledgement is lost, the draft stays saved and the panel blocks another write to that PR. Inspect the pending operation and check the original PR in GitHub before recording the result.

```sh
omniroute review pending owner/repository 123
omniroute review resolve owner/repository 123 CONFIRMATION_CODE applied
```

Use `applied` only after seeing the change on GitHub. This removes the matching submitted draft. Use `not-applied` after verifying the change is absent. It keeps the draft so you can preview again. Neither command sends anything to the PR.

### Recover after an interrupted write

Each write publishes a complete private receipt before sending anything to GitHub. The data directory must support hard links. A per-PR lock prevents another client from resolving the receipt during a submission. When a client exits normally, it releases the lock even if GitHub timed out.

If a process was killed and the lock persists, stop every review client sharing the data directory. Check the PR on GitHub and run `review pending`. In the matching local account, repository and PR directory, remove only the abandoned `.receipt.lock` directory and its temporary files. Leave the adjacent `pending.json` in place. If a receipt exists, follow the reconciliation steps above before making another change.

## Privacy and removal

Private files live under `DATA_DIR/review/<account-and-repository-hash>/` in the OmniRoute data directory. They include pins, the last verified PR content, drafts and pending receipts. Keep this directory private. The files are local JSON, without separate encryption. Terminal output can include source and comments. Set `OMNIROUTE_REVIEW_DEBUG=1` for timestamped diagnostics on stderr that omit review content and file paths.

There is no background watcher. To remove local review data, finish any pending reconciliation, close the client and remove only the relevant review folder. This has no effect on GitHub. The remote flow was tested with mock accounts and responses. No real review or label was posted during testing.
