---
title: "RTK Compression"
version: 3.8.40
lastUpdated: 2026-06-28
---

# RTK Compression

RTK compression is OmniRoute's command-aware compression engine for terminal and tool output. It is
designed for coding-agent sessions where most context growth comes from test logs, build output,
package manager noise, shell transcripts, Docker output, git output, and stack traces.

RTK can run directly with `defaultMode: "rtk"` or as the first step in a stacked pipeline, usually:

```txt
rtk -> caveman
```

That order compresses noisy machine output first, then lets Caveman condense remaining prose.

Upstream RTK reports `60-90%` command-output savings. Its README sample session goes from
`~118,000` standard tokens to `~23,900` RTK tokens, which is `79.7%` saved (`~80%`). OmniRoute uses
that upstream average for the stacked savings calculation with Caveman input compression:

```txt
RTK average:    80% saved
Caveman input: 46% saved
Stacked:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% saved
Range:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## What It Compresses

The built-in catalog currently ships 56 filters across these categories:

| Category  | Examples                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, generic shell logs                      |
| `docker`  | `docker ps`, Docker logs                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON output, stack traces, generic output fallback            |

The detector in `open-sse/services/compression/engines/rtk/commandDetector.ts` classifies output
before filter selection. Filters can also match by command pattern or output regex when a command
class is not enough.

## Filter Resolution

RTK loads filters in this order:

1. Project filters from `.rtk/filters.toml` and `.rtk/filters.json`, only when trusted.
2. Global filters from `DATA_DIR/rtk/filters.toml` and `DATA_DIR/rtk/filters.json`.
3. Built-in filters from `open-sse/services/compression/engines/rtk/filters/`.

Within the same scope, RTK TOML schema v1 filters take precedence over OmniRoute JSON filters. TOML
`match_command` expressions are checked before command-type matching so an imported command-specific
filter can override a broader filter in that scope. Project scope still takes precedence over global
scope, regardless of file format.

Project filters are intentionally trust-gated because regex filters can change how tool output is
shown to agents. A project filter file is accepted when one of these is true:

- `rtkConfig.trustProjectFilters` is `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` is set.
- `.rtk/trust.json` contains the matching SHA-256 hash for the project filter file.

Trust file example:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

The hashes are separate: `filtersSha256` trusts `.rtk/filters.json`, while `filtersTomlSha256`
trusts `.rtk/filters.toml`. Editing either file invalidates only its own trust entry. Global files
are administrator-installed and use the existing global-filter trust behavior.

Custom filters can be one filter object or an array of filter objects. Invalid custom filters are
skipped and reported by `/api/context/rtk/filters` diagnostics. Invalid built-in filters fail fast.

## RTK TOML schema v1 compatibility

OmniRoute can parse, validate, test, and install declarative filter files using RTK TOML schema v1.
The supported fields are `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, and `[[tests.<filter>]]` inline tests.
Unknown fields, invalid or unsafe regular expressions, simultaneous strip/keep rules, files over
1 MiB, and references to unknown filters are rejected. A file whose inline tests fail can be
validated for inspection but cannot be installed or loaded. Custom-file load failures remain
fail-open: the invalid file is skipped and the remaining filters continue to work.

OmniRoute receives tool output after the client has already captured it, so `filter_stderr = true`
cannot change process capture. The field is accepted as a no-op and validation returns a warning.
This is intentionally described as **RTK TOML schema v1 compatibility**, not full compatibility
with the RTK executable, shell hooks, Rust command implementations, or its trust-store layout.

The dashboard's advanced RTK view accepts pasted or uploaded TOML. Validation is read-only.
Installation writes `DATA_DIR/rtk/filters.toml` atomically with restrictive permissions and refreshes
the live filter catalog without a restart. Replacing an existing file requires explicit `overwrite`
confirmation and creates `DATA_DIR/rtk/filters.toml.bak` first.

## Filter DSL

Filters use the JSON schema described in [Compression Rules Format](./COMPRESSION_RULES_FORMAT.md).
The runtime applies these stages in order:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Important fields:

| Field                        | Purpose                                                        |
| ---------------------------- | -------------------------------------------------------------- |
| `rules.stripAnsi`            | Remove terminal color/control sequences before matching        |
| `rules.filterStderr`         | Normalize common stderr prefixes before matching/filtering     |
| `rules.replace`              | Apply ordered regex replacements                               |
| `rules.matchOutput`          | Return a compact summary when output matches a known condition |
| `rules.matchOutput[].unless` | Skip the shortcut when an error/failure pattern is present     |
| `rules.dropPatterns`         | Remove noisy lines                                             |
| `rules.includePatterns`      | Prefer actionable lines                                        |
| `rules.collapsePatterns`     | Collapse repeated matching lines                               |
| `rules.deduplicate`          | Per-filter opt-in: collapse consecutive duplicate lines        |
| `rules.truncateLineAt`       | Unicode-safe per-line truncation                               |
| `rules.onEmpty`              | Fallback message if all lines are filtered out                 |
| `tests[]`                    | Inline samples used by the verify gate                         |

Built-in filters are expected to include inline `tests[]` samples. Custom filters should include
them too, especially when they are shared across projects.

## Line Deduplication (two layers)

RTK collapses duplicate lines at two independent layers:

1. **Per-filter `deduplicate` (opt-in, default `false`).** A filter can set `rules.deduplicate: true`
   to collapse consecutive duplicate lines _within that filter's matched output_, before truncation.
   This runs inside `lineFilter.ts`. For legacy filters, it is auto-enabled when the filter defines
   `collapsePatterns`. Schema: `deduplicate: z.boolean().default(false)` in
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Engine-wide `deduplicateThreshold` (default `3`).** After all filters run, the engine collapses
   any run of `>= deduplicateThreshold` identical consecutive lines across the whole result
   (`deduplicateRepeatedLines`, applied in `engines/rtk/index.ts`). The value is bounded to 2–100 on
   normalization.

The per-filter pass runs first (inside the filter), the engine-wide pass runs last (over the joined
output), so the two compose without double-counting.

## Line Grouping (`enableGrouping`)

When `rtkConfig.enableGrouping` is `true` (default `false`), RTK runs an additional `groupSimilarLines`
pass over the post-dedup result that collapses runs of _near-equivalent_ (not byte-identical)
consecutive lines. `rtkConfig.groupingThreshold` (default `3`) is the minimum run length that triggers
grouping. This is the structural counterpart to `deduplicateThreshold`: dedup handles exact repeats,
grouping handles "the same shape with small differences". Both flags are part of the `rtkConfig` JSON
persisted in the `key_value` table (see Configuration above), so the setting survives restarts.

## Structural Renderers (opt-in)

A tool result can be summarised by its format instead of cut by the filters. This is off by
default and needs all of: the feature flag `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (see
[Feature Flags](../reference/FEATURE_FLAGS.md)), `rtkConfig.enableRenderers: true`,
`rtkConfig.applyToToolResults: true` and a request whose compression policy allows RTK (a `safe`
request never runs RTK, so it never reaches this path). With any of them off, the output is
byte-identical to the legacy pipeline. The flag is read once per request at the compression entry
point and travels with the request to the memoization key and to the compression worker; it cannot
be set from `stepConfig`.

The first format is a unified `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`).
It keeps every file header, significant metadata (created, deleted, renamed, copied and
mode-changed files), every hunk header and every changed line, adds a `# +N -M` count per file
computed from the whole input, and drops blob ids and unchanged context. Dispatch lives in
`engines/rtk/renderers/structural.ts`:

- It runs on the original output, before any filter, dedup or truncation. An accepted summary goes
  straight to token accounting and raw-output retention.
- The format comes from the correlated shell command (`git diff` / `git show`) when there is one,
  otherwise from a diff signature on the first line. Non-shell tools, assistant text and code
  blocks are never routed here, with one exception: the native `Grep` tool (see "Search matches"
  below), selected by tool name; in a Responses body only an eligible `local_shell_call_output`
  is. Anthropic `tool_result` blocks marked `is_error: true` or carrying `cache_control` are
  returned untouched, as before.
- A recognised diff that cannot be summarised faithfully is returned **unchanged**: combined (merge)
  diffs, conflict markers, binary sections (`Binary files … differ`, `GIT binary patch`), hunks
  whose declared line counts do not match, word-diff output (`--word-diff`, `--color-words`, or a
  hunk with no changed line), truncated sections or trailing text. The same applies
  when the summary exceeds `maxLinesPerResult` / `maxCharsPerResult` (after the intensity scaling of
  `effectiveMaxLines`, which never goes below one line, so a `maxLinesPerResult` of `0` is a
  one-line budget here; on the legacy path it cuts any output longer than one line but keeps the
  full head and tail) or is not smaller in tokens.
- Analysis ceiling: input over 512 KiB, 8,192 lines or 16 KiB (UTF-8 bytes) on one line skips the parser and uses
  the legacy RTK; the rule `rtk:structural:over-budget` is recorded so the incidence can be measured.
- A project or global filter that matches the command, any explicitly enabled filter, or the matched
  filter being explicitly disabled keeps the legacy path. The `rtkConfig.renderers` allowlist is
  matched against the format name (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`,
  `aws`, a runner name for test output, and the listing formats below).

### File listings

`engines/rtk/renderers/fileListing.ts` summarises directory and file listings. Every name and path
is kept; only columns that carry no path information are dropped. Allowlist names in parentheses.

| Source (`rtkConfig.renderers` name)                     | Recognised by                                                                                                                                                | Summary                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ls -l` (`shell-ls`)                                    | correlated command with a short option cluster containing `l`                                                                                                | `total` line, then `mode size name` per entry (symlinks keep `name -> target`). Link counts and dates are dropped; an identical owner/group on every line becomes one `owner:group` line, otherwise it stays per entry.                                                        |
| `find` (`shell-find`)                                   | correlated command                                                                                                                                           | Paths grouped by directory as `dir/ (N)` plus the N indented names, in order of first appearance. A directory with fewer than 3 entries keeps its full paths.                                                                                                                  |
| `tree` (`shell-tree`)                                   | correlated command, or (no command) a root line, a connector on line 2 and a footer whose counts match                                                       | Two spaces per level instead of drawing characters (Unicode, ASCII and non-breaking-space layouts), `/` after a directory that has children, footer kept verbatim.                                                                                                             |
| Native `Glob` and directory listings (`native-listing`) | tool name `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` or `dir` (any case) | One path per line, optionally behind a `Found N files` header whose count must match. Grouped as for `find`, but a run of paths ends when the directory changes, because the order of a Glob result is meaningful. The `tool_result` / tool message envelope is never touched. |

A listing is returned **unchanged** when any line is not classified: a diagnostic
(`find: …: Permission denied`, `ls: cannot open …`), a truncation note, search matches
(`path:12:text`), a wrong `Found N` or tree footer count, mixed CRLF/LF endings (a lone CR may be
part of a name), or an option that changes the layout (`ls -i`/`-R`/`--full-time`, `find -exec`
/`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF listings are read and summarised with
LF. `ls` without `-l`, a pipe into anything but `head`/`tail`/`sort`/`uniq`/`cat` and a `find` or
`ls` result with no correlated command stay on the legacy path. Without a saving in tokens, or
above the RTK line and character limits, the original is kept as well.

### Search matches (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) summarises content-mode
search output, where every line is `path:line:text` (`rg -n`, `grep -rn`). Per file, in first-seen
order, it keeps the path, the total number of matches, the first five matches verbatim (line number
included) and an `(+N omitted)` count; a one-line `N matches in M files` header opens the summary.
The command is recognised from the correlated shell call (`rg`, `grep`, `ag`) and the output must
also open like a match listing, otherwise the legacy path runs.
For `rg` and `grep` the command also has to ask for line numbers (`-n`, `--line-number`,
`--vimgrep`; the last of `-n` / `-N` / `--no-line-number` wins): without them a numeric prefix is
file content, not a location, so the output comes back unchanged.

The native `Grep` tool is routed by its tool name (case-insensitive) through `NATIVE_TOOL_ROUTES`
in `structural.ts`, because RTK never runs shell filters on non-shell tools. Content-mode output is
summarised the same way; an optional `Found N matches` header and a `[Showing results with
pagination = …]` footer are kept verbatim, so the envelope survives. `files_with_matches`, count and
"no matches" outputs do not open like a match listing and stay on the legacy path.

The renderer validates the whole listing and declines on the first line that does not fit: a context
line (`path-12-text`) or `--` separator, a `Binary file … matches` notice, an I/O error such as
`rg: … No such file or directory`, a blank line, a non-numeric line field, or a path with an
ambiguous colon (a Windows drive path). A listing that starts valid and ends with an unknown line is
therefore returned in full, never with a partial count.

### Git status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) accepts only the textual v1 shape:
an optional `## branch` line, then `XY path` entries. It keeps the branch line verbatim and splits
the entries into `staged`, `unstaged`, `unmerged`, `untracked` and `ignored`, each with its total. A
file changed on both axes (`MM`) appears under both, with the letter of each axis; renames and
copies keep both sides (`R old.ts -> new.ts`). Staged, unstaged and unmerged entries are listed in
full; untracked and ignored files are grouped by directory with a total and their first three names.
Quoted paths (names with spaces or special bytes) are listed as written, never regrouped.

The command must ask for this format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); the
human-readable `git status` stays on the legacy path. `-z` output (NUL separated), porcelain v2,
colour codes, unknown status letters, a rename without both sides, a `##` line after the first or any
stray line are returned in full: `-z` and v2 are recognised from the command alone so they never
reach a truncating filter.

### Test runner output (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) summarises a test run that provably
passed. The format is named by the correlated command (`vitest`, `jest`, `pytest`, also behind
`npx`, `pnpm exec`, `yarn`, `python -m` and `uv run`); a package script such as `npm test` only
routes when the output itself identifies the runner. Without a command nothing is guessed. The
`rtkConfig.renderers` allowlist names are `test-vitest`, `test-jest` and `test-pytest`, and an
accepted summary is tagged `rtk-render:test-summary`.

- **Kept:** the runner's own totals (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` /
  `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest
  `collected N items` and the final `N passed, M skipped in Xs` line), behind a one-line note with
  the number of omitted progress lines. Passing per-file, per-test and progress-dot lines are
  dropped.
- **Classification is strict.** The output is read with ANSI codes removed (the summary carries
  none), and every non-blank line must be one the runner prints for a passing run. The runner's
  counts must agree with each other (declared totals equal the outcomes) and with the progress
  lines (pytest dots and `PASSED` lines against the final counts, Vitest and Jest per-file lines
  against the file and suite counts), and the final summary must be present. `failed: 0` /
  `0 failed` is accepted; any failed or error count above zero is not. The failure guards of
  `renderTestGreen` (`hasFailureSignal`) run over the lines that are kept.
- **Anything else is returned whole**, not handed to the legacy filters: a failure, snapshot diff
  or stack trace, a console or `stdout |` block, pytest warnings, coverage tables, a missing or
  truncated summary, verbose Jest headings, xdist or watch-mode output, terminal redraw codes
  (cursor movement, erase line), a mixed runner format, or counts that do not add up.
- Input over the analysis ceiling above still uses the legacy RTK (a test command over the ceiling
  records `rtk:structural:over-budget`).

**Repeated logs** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`,
format name `docker-logs`). The format comes from the correlated command only. The renderer collapses
a run of `>= 3` lines that are byte-identical, consecutive and routine (levels `TRACE`, `DEBUG`,
`INFO`, `NOTICE`, with an optional compose prefix and timestamp) into the first line plus
`[N repetições omitidas]`, where `N` is the number of lines dropped. It counts runs with the same
helper the legacy deduplicator uses (`identicalRunLength`), whose output is unchanged. Everything
else is copied verbatim and in order: diagnostic levels (`WARN`, `ERROR`, `FATAL`, ...) even when
repeated, routine lines that mention a failure word from the shared severity vocabulary or carry a
result (`started`, `finished`, `listening`, ...), continuation lines (stack frames, payloads, blank
lines) and a routine record that owns continuation lines. Two bursts separated by any other line are
counted separately. An input that already contains a line shaped like the omission marker is
ambiguous and is returned unchanged, as is any text with no run to collapse.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacts one indented JSON document. It
validates the whole text with `JSON.parse` and then removes only the whitespace between tokens (space,
tab, CR, LF) with a linear string-aware scan, so the output is not a re-serialisation: key order,
duplicate keys, number lexemes (`9007199254740993`, `1.50`, `1E+400`) and string escapes come out
byte-for-byte as they went in, and whitespace inside strings is kept.

- Routing: the correlated command must be `jq`, `cat <file>.json`, or `aws` with no `--output` flag or
  `--output json` (any other `--output` stays on the legacy path). The text must start with `{` or
  `[`. A call with no command is never routed to JSON. The `rtkConfig.renderers` allowlist matches
  `json-output` for `jq`/`cat` and `aws` for `aws`, the same names the legacy detector uses.
- Already compact JSON, or a document with no whitespace to remove, is returned **unchanged**. There
  is no sampling or omission mode.
- Text that is not exactly one valid document (truncated, trailing comma, several concatenated
  documents, trailing words) is returned unchanged.
- A compacted document that does not fit `maxCharsPerResult` is returned unchanged, as for any other
  format.
- Input over the analysis ceiling (512 KiB, 8,192 lines, 16 KiB on one line) goes to the legacy RTK
  without the parser being called (`rtk:structural:over-budget`).
- With the structural path on, a call routed to JSON no longer reaches the legacy `structured-table`
  renderer: a JSON array of objects is compacted with every row and column, or kept intact, instead
  of being cut to a table. The table renderer is unchanged and still serves every other case (flag
  off, over-budget input, a different command).

## Code Comment Stripping (`stripCodeComments` / `preserveDocstrings`)

When `rtkConfig.applyToCodeBlocks` is enabled, RTK can also strip comments from fenced code blocks:

- `stripCodeComments` (default `false`) — opt-in. When `true`, RTK removes comments from JavaScript
  and TypeScript fenced blocks. The flag was historically read but never applied, so the default stays
  at "preserve" to avoid a silent production change.
- `preserveDocstrings` (default `true`) — when stripping comments, JSDoc/`/** … */` block comments are
  kept (they carry API documentation worth more than the bytes they cost). Set to `false` to strip
  those too.

Comment removal is implemented in `open-sse/services/compression/engines/rtk/codeStripper.ts`. It uses
the **TypeScript parser** (not a regex) so that string, template, and regex literals are never mistaken
for comments, and it bails out entirely when JSX is detected (so JSX expression-container comments are
never corrupted). Comment stripping currently applies to **JavaScript and TypeScript only** — other
languages in the stripper's `CodeLanguage` set (Python, Rust, Go, Ruby, Java) have empty-line and
whitespace collapse but no comment removal. The stripped-block run is tagged `rtk:code-strip` in
`rulesApplied`.

> **Note — GCF / tabular encoding is a separate engine.** RTK does **not** contain the "GCF"
> (Graph Compact Format) tabular/columnar JSON encoder. That encoder — which replaced an older
> `omni-tabular` encoder — lives in the **headroom** engine
> (`open-sse/services/compression/engines/headroom/`, with the vendored codec under
> `headroom/gcf/`). It is unrelated to the RTK filter pipeline documented here.

## Configuration

Global settings are available through `/api/settings/compression`. RTK-specific settings are also
available through `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` and `disabledFilters` use filter ids, for example `test-vitest` or `git-diff`.

The full `rtkConfig` shape is defined by `RtkConfig` / `DEFAULT_RTK_CONFIG` in
`open-sse/services/compression/types.ts`. The whole object is persisted as a single JSON value in
the SQLite `key_value` table under `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), and normalized on read by `normalizeRtkConfig`. So every field below
— including `enableGrouping`, `groupingThreshold`, `stripCodeComments`, and `preserveDocstrings` —
round-trips through the same store and survives a restart.

| Key                    | Default | Purpose                                                                     |
| ---------------------- | ------- | --------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | Engine-wide: min consecutive identical lines to collapse (bounded 2–100)    |
| `enableGrouping`       | `false` | Opt-in: collapse runs of near-equivalent consecutive lines                  |
| `groupingThreshold`    | `3`     | Min consecutive similar-line run that triggers grouping                     |
| `stripCodeComments`    | `false` | Opt-in: remove comments from fenced code blocks (needs `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`  | When stripping comments, keep JSDoc/`/** … */` blocks                       |

## API

| Route                              | Method | Purpose                                      |
| ---------------------------------- | ------ | -------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Read RTK config                              |
| `/api/context/rtk/config`          | PUT    | Update RTK config                            |
| `/api/context/rtk/filters`         | GET    | List filter catalog and load diagnostics     |
| `/api/context/rtk/import`          | POST   | Validate or install RTK TOML schema v1 files |
| `/api/context/rtk/test`            | POST   | Preview RTK compression for one text payload |
| `/api/context/rtk/raw-output/[id]` | GET    | Read retained redacted raw output            |
| `/api/compression/preview`         | POST   | Preview any compression mode                 |

RTK test payload:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Compression preview payload:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Management routes require dashboard management auth or the matching API-key policy.

RTK TOML validation payload:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Use `"action": "install"` to install the validated file globally. Add `"overwrite": true` only
after reviewing and confirming replacement of an existing global file.

## Raw Output Recovery

RTK normally returns only compressed text. For debugging, `rawOutputRetention` can retain redacted
raw output:

| Value      | Behavior                                                |
| ---------- | ------------------------------------------------------- |
| `never`    | Do not retain raw output                                |
| `failures` | Retain only likely failure output                       |
| `always`   | Retain every compressed RTK raw output, after redaction |

Retained files are written under:

```txt
DATA_DIR/rtk/raw-output/
```

Secrets are redacted before persistence, including common bearer tokens, API keys, Slack tokens,
AWS access keys, and assignment-style `token=...`, `secret=...`, `password=...` values. Analytics
stores only the pointer id, size, and hash metadata.

## Verify Gate

The focused verify gate runs built-in inline filter tests without shelling out to external commands:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

The broader RTK gate is:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Run the broad compression gate before release:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Extending RTK

1. Add or update a filter JSON file.
2. Include at least one `tests[]` sample that proves the important behavior.
3. Add a fixture under `tests/unit/compression/fixtures/rtk/` for new command families.
4. Add command detection coverage when introducing a new output class.
5. Run the verify and broad RTK gates.
6. If the filter is project-local, commit `.rtk/filters.json` and refresh `.rtk/trust.json` only after review.

---

## Intensity Levels (v3.8.16+)

RTK supports **3 intensity levels** that trade off between **compression aggressiveness** and **safety**. The level is set via `config.intensity` in the engine config.

### The 3 Levels

| Level                | Line budget (`maxLinesPerResult` x) | Head / tail kept | Token savings | Risk     | Best for                         |
| -------------------- | ----------------------------------- | ---------------- | ------------- | -------- | -------------------------------- |
| `minimal`            | x1.5 (180 lines at the default 120) | 24 / 24          | ~20-40%       | Very low | Production with critical context |
| `standard` (default) | x1 (120 lines)                      | 24 / 24          | ~50-70%       | Low      | Daily coding sessions            |
| `aggressive`         | x0.5 (60 lines)                     | 16 / 16          | ~70-90%       | Medium   | Long sessions, max savings       |

Intensity only scales the **line/char budget**. It is not a safety switch: every filter stage
runs at every level, so `minimal` still drops the lines a filter's `dropPatterns` match and still
applies its `includePatterns`.

### Where the Truncation Happens

The budget is computed in `open-sse/services/compression/engines/rtk/index.ts:573`
(`effectiveMaxLines`), scaled onto `maxLinesPerResult` / `maxCharsPerResult` at the call site
(`index.ts:369-374`), and enforced by `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Both the **head** and **tail** of each section are preserved; middle content is dropped when
truncation kicks in. Severity lines and lines matching a filter's `preserve.*Patterns` are kept
outside those slices, and the `[rtk:truncated N lines]` marker is recounted after the char pass,
so the number in the text always matches what is missing.

When `maxLinesPerResult` is `1` or more and the scaled budget is too small for the full head and
tail, the final cap shrinks both in proportion until they fit, marker line included. Severity lines
still come on top, so an output with many of them can be longer than the budget. This line step
always leaves the first and the last line, so its smallest result is three lines; the character
limit can still cut further. `0` keeps the full head and tail, and a filter's own `headLines` /
`tailLines` are never shrunk.

### What Stays vs. What Gets Cut

| Content                    | minimal      | standard     | aggressive   |
| -------------------------- | ------------ | ------------ | ------------ |
| Errors / stack traces      | ✅ preserved | ✅ preserved | ✅ preserved |
| Test failures              | ✅ preserved | ✅ preserved | ✅ preserved |
| Build errors               | ✅ preserved | ✅ preserved | ✅ preserved |
| Test passes (verbose)      | ✅ preserved | 🟡 collapsed | 🟡 collapsed |
| Routine output (info logs) | 🟡 collapsed | 🟡 collapsed | ❌ dropped   |
| Progress bars              | 🟡 collapsed | ❌ dropped   | ❌ dropped   |
| Banner / ASCII art         | 🟡 collapsed | ❌ dropped   | ❌ dropped   |

### Guarantees of the line stages

- **Outcome lines survive.** An exit-status line (`exit code 0` / `exit code 1`), an uppercase
  status token such as the ones scripts print on a passing check, and
  the pipeline's own `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` markers are
  exempt from `dropPatterns`, always kept by `includePatterns`, and never collapsed
  (`severityVocabulary.ts:isOutcomeLine`, called from `lineFilter.ts`). Verbose per-test lines
  (a per-test line ending in `ok`, or a `PASS` line naming a test file) are still droppable: that
  is what the jest/cargo include
  lists are for.
- **A filter can only delete lines when its command is confirmed.** Filter selection also falls
  back to the filter's own `match.patterns`, and one content hit is confidence `0.25`. The
  line-deleting stages (`includePatterns` / `dropPatterns` / `collapsePatterns`) therefore require
  detector confidence `>= 0.5` or the filter's own `commands` pattern matching the detected
  command (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). On weaker evidence the filter
  still contributes its preserve/priority patterns, it just cannot delete anything.
- **Multi-file results are elided per file.** A tool result that concatenates several files
  (`--- path ---`, `=== path ===`, `<file path=...>`) is split into segments and each one keeps
  its own header plus a slice of its own content, each with its own drop count
  (`smartTruncate.ts:splitFileSegments`). Fewer than two headers means no split, so a single-file
  read is never reshaped.
- **A non-shell read is not capped on one content-detector hit.** For `read`/`glob`/`grep` style
  tools a classification needs two aligned content patterns before the generic line/char cap
  applies (`index.ts:isDocumentLikeRead`).

### Choosing the Right Intensity

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Configuring Intensity

**Per-combo** (in combo config):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Programmatically**:

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) is a
`CompressionEngine` and has no `updateConfig` method. Update an engine's config
through the registry helper instead:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verifying the Effect

Use the **Verify Gate** (see below) to confirm your filter is safe at your chosen intensity:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Custom Filter Development (v3.8.16+)

The `engines/rtk/filters/` directory contains **49+ built-in filter JSON files**. You can add your own to compress output from custom tools not covered by the defaults.

### Filter Schema (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Example: Python Traceback Filter

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Loading Custom Filters

Place the file in a recognized location:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filters are loaded automatically on startup via `loadRtkFilters()` in `open-sse/services/compression/engines/rtk/filterLoader.ts`. The loader discovers filters from:

- Built-in catalog: `open-sse/services/compression/engines/rtk/filters/`
- User directory: `~/.omniroute/rtk/filters/`
- Project directory: `<project>/.rtk/filters/`

To load filters programmatically:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validation

Filters are validated against the Zod schema on load. A filter with bad structure will fail to load and log an error:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

To validate all installed filters, call `runRtkFilterTests()` which is exported from `open-sse/services/compression/engines/rtk/verify.ts`.

### Best Practices

1. **Always include `tests[]`** — they prove your filter works and prevent regressions
2. **Use `matchOutput` for short-circuits** — if a single line tells the story, replace the whole block
3. **Prefer `keep` over `strip`** — explicit "always preserve" rules are safer than "always remove"
4. **Test at all 3 intensity levels** — `minimal` only widens the line budget, so a filter that deletes too much is equally visible there; `aggressive` should still preserve errors
5. **Use the `unless` field** — guard short-circuits with "don't trigger if X is present"

---

## Raw Output Recovery & Verify Gate

When RTK compresses output aggressively, you can **recover the original text** for debugging, audit, or replay.

### How Raw Output Recovery Works

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Enabling Raw Output Storage

**Per-request** (in combo config):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Default**: `rawOutput.enabled: false` (saves storage).

### Storage Cost

| Per-request               | 1MB cap      | 10MB cap      |
| ------------------------- | ------------ | ------------- |
| Average compressed output | ~5KB         | ~5KB          |
| Raw output stored         | ~50-500KB    | ~500KB-5MB    |
| With 1000 requests/day    | 50-500MB/day | 500MB-5GB/day |

> **Recommendation**: Only enable raw output for **debugging sessions** or **sampled auditing**, not always-on.

### Recovering the Original

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

The `pointerId` is returned in `CompressionStats.rtkRawOutputPointers[]` after compression.
See `open-sse/services/compression/engines/rtk/rawOutput.ts:102` for the function signature.

### The Verify Gate

The **RTK Filter Verification** (`open-sse/services/compression/engines/rtk/verify.ts`) validates all filters against their `tests[]` and ensures behavior is correct at all 3 intensity levels.

**Call `runRtkFilterTests()`** to run verification:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**What it validates**:

1. Every filter loads and passes schema validation
2. Every `tests[]` entry produces expected output
3. `minimal` intensity widens the line budget (x1.5) but still applies every filter stage
4. `aggressive` intensity preserves errors, test failures, and stack traces
5. Compressed output is never larger than original input

- Source: `open-sse/services/compression/engines/rtk/` (engine modules plus `filters/`)

- **Before merging a filter change** — always ensure tests pass
- **After upgrading RTK engine** — schema may have changed
- **Periodically in monitoring** — protects against drift in test fixtures
- **When adding a new tool/command family** — proves the new filter works

---

## See Also

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Full compression pipeline overview
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Engine registry and built-in engines
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Custom engines, language packs, stacked pipelines
- Source: `open-sse/services/compression/engines/rtk/` (engine modules plus `filters/`)
