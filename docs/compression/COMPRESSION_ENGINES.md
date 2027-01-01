---
title: "Compression Engines"
version: 3.8.40
lastUpdated: 2026-06-28
---

# Compression Engines

OmniRoute compression is built around engine contracts. A mode can run one engine directly
(`caveman` or `rtk`) or a deterministic stacked pipeline that executes multiple engines in order.

## Modes

| Mode         | Engine path                                                                            | Intended input                               |
| ------------ | -------------------------------------------------------------------------------------- | -------------------------------------------- |
| `off`        | none                                                                                   | Exact prompt preservation                    |
| `lite`       | Caveman lite helpers                                                                   | Low-risk always-on cleanup                   |
| `standard`   | Caveman                                                                                | Natural-language prompt condensation         |
| `aggressive` | Caveman + history/tool summarizers                                                     | Long chat sessions                           |
| `ultra`      | Caveman + pruning helpers                                                              | Context-limit recovery                       |
| `rtk`        | RTK                                                                                    | Terminal, shell, build, test, and git output |
| `omniglyph`  | OmniGlyph                                                                              | Context-as-image on the native provider wire |
| `stacked`    | Configured pipeline. The seeded Standard Savings profile uses `session-dedup -> lite`. | Mixed tool logs and prose, max savings       |

### OmniGlyph compression profiles

The `omniglyph` engine (package `omniglyph`, 1.4.0+) accepts a named semantic profile, set
globally through `omniglyph.profile` in the compression settings or per step through the
stacked pipeline's step config:

| Profile       | Boundary                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `aggressive`  | Default. The policy the published receipts measured — images system, tool docs and dense history |
| `balanced`    | Keeps live state native, protects the last 8 turns, collapses older closed history               |
| `coding-safe` | Keeps authority, tool schemas and live tool output native, protects the last 12 turns            |
| `passthrough` | Routes without transforming; the engine is skipped                                               |

The profile is a **ceiling, not a floor**: `mergeCompressionProfileOptions` in the package
refuses to let a caller override reopen a lossy lane the profile closed, so a per-step
`preserveSystemPrompt: false` cannot re-enable system compression under `coding-safe`.

Measured on this codebase: `coding-safe` and `balanced` raise `minCompressChars` to its
maximum and keep system, tool schemas and tool results native, so a session that has not
accumulated history yet stops at `below_min_chars` and the engine transforms nothing. That
is why the default is `aggressive` rather than the safest profile.

The package resolves its own model scope and profile from its environment configuration.
OmniRoute never delegates the decision: the adapter pins the model gate to the package's
most restrictive scope, so host environment settings can only narrow the allowlist, never
widen it past OmniRoute's measured receipts.

## Engine Registry

The registry lives in `open-sse/services/compression/engines/registry.ts`. Engines expose a shared
contract:

- `id`: stable engine id such as `caveman` or `rtk`
- `apply(text, config)`: legacy execution path used by stacked pipelines
- `compress(input, config)`: primary execution path returning text + stats
- `getConfigSchema()`: returns the JSON-Schema-like shape of valid config
- `validateConfig(config)`: returns `{ valid, errors[] }`

Registration uses `registerCompressionEngine(engine)` (or `registerEngine` for advanced cases),
which calls `assertValidEngine()` and `validateConfig(defaultConfig)` before accepting.
Use `unregisterCompressionEngine(id)` to remove an engine at runtime.

`strategySelector.ts` registers the built-in engines before compression runs. This lets preview,
runtime compression, stacked mode, tests, and future engines use the same execution path.

### MCP description compression (related)

A separate registry compresses MCP tool description metadata at registry-level — see
`open-sse/mcp-server/descriptionCompressor.ts` and [MCP-SERVER.md](../frameworks/MCP-SERVER.md). It reuses
Caveman rules but operates on tool metadata, not request payloads.

### Additional built-in engines

Beyond Caveman, RTK, and LLMLingua-2, the registry ships several specialized lossless /
structural engines (used by stacked pipelines, the playground, and tests):

| Engine         | Id               | What it does                                                                                                                                                                                      |
| -------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR            | `ccr`            | Content-Compress-Retrieve (H4): replaces large contiguous text blocks with content-addressed references, so repeated/large blocks are sent once and referenced thereafter.                        |
| headroom       | `headroom`       | SmartCrusher (H3 + N5): lossless tabular compaction of homogeneous JSON-array payloads into a columnar `[N rows]` form.                                                                           |
| ionizer        | `ionizer`        | Head/middle/tail row sampling for very large homogeneous blocks, storing the elided middle as a CCR content-addressed reference.                                                                  |
| session-dedup  | `session-dedup`  | Content-addressed cross-turn deduplication (TokenMizer-inspired): elides text already seen in earlier turns of the same session.                                                                  |
| read-lifecycle | `read-lifecycle` | Opt-in, default off. Collapses a Read tool-result to a short stub once a strictly later Read/Write touches the same path. Lossy and semantic: it rewrites a message an earlier turn already sent. |

**CCR retrieve-protocol instruction (#8033):** when compression leaves a marker in a request,
in a message or inside a Claude `tool_result`, the pipeline adds a single, idempotent system note
(leading with the `[CCR protocol]` sentinel). A Claude Messages body gets it at the end of the
top-level `system` field; other bodies get a leading `system` message. The first marker in a
conversation therefore changes the start of the prompt and costs one prompt-cache miss. The note
teaches the caller the marker → tool contract: what a
`[CCR retrieve hash=<24hex> chars=N]` marker means, that the hash must be copied verbatim
(all 24 hex characters — mis-copied hashes are the likely cause of "block not found"
misses), and that a `[dedup:ref sha=...]` marker means "look back in history", not "call the
tool". The note is injected **only when the caller's advertised `tools[]` proves it can
actually reach `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in
`open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — a plain
OpenAI-compatible caller without that tool never receives an instruction to call something
it cannot reach. Idempotency is enforced by scanning the message history for the sentinel
before injecting, so multi-turn requests (which replay prior messages) do not stack the
note once per turn.

### Relevance

The `compressToolResults` step setting is off by default. This lossy opt-in scores text-only
OpenAI chat and Anthropic tool results of at least 1,000 characters against the latest user
turn with text. It keeps results marked as errors and output that looks like source code intact.
Blank lines, Markdown headings, inline code, fenced code blocks, and lines with numbers, paths,
URLs, error prefixes, stack frames, or `key=value` pairs are retained outside the character budget.

## Caveman

Caveman mode focuses on semantic condensation of normal prose:

- preserves fenced code blocks, URLs, JSON, paths, and structured data; unfenced multi-line
  code is protected only when a strong majority of its lines look like code (`caveman.ts:241`)
- removes filler, polite framing, repeated context, and verbose connective phrasing
- keeps words of doubt ("probably", "I think that") and leaves the words right after a negation alone,
  except for articles and abbreviations
- supports language-aware file rule packs in `open-sse/services/compression/rules/`
- remains available through the legacy `standard`, `aggressive`, and `ultra` modes

The dashboard surface is `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream reports `~75%` fewer output tokens, `65%` average output savings in benchmarks
with a `22-87%` range, and a `~46%` input-compression tool. OmniRoute uses the Caveman input-side
number when documenting stacked prompt/context savings; Caveman output mode remains a separate
response-behavior feature.

## RTK

RTK mode focuses on command and tool output:

- detects output classes such as `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest,
  Cargo/Go tests, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs,
  shell `find`/`grep`, stack traces, and generic logs
- applies the built-in JSON filters from `open-sse/services/compression/engines/rtk/filters/`
  (run `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` for the count)
- supports the RTK-style declarative pipeline: ANSI stripping, replace, match-output short-circuit,
  strip/keep lines, per-line truncation, head/tail/max-line truncation, and on-empty fallback
- supports trust-gated project filters in `.rtk/filters.json` and global filters in
  `DATA_DIR/rtk/filters.json`
- strips ANSI sequences, progress noise, repeated lines, and unhelpful boilerplate
- preserves actionable failures, warnings, summaries, changed files, and tail context
- preserves run outcome lines (`VET_OK`, `exit code 0`, `SUCCESS`, its own `[rtk:...]` markers)
  through the line stages: only `error`/`fail` style diagnostics were protected before, so an
  include list that matched one `warning:` line deleted the only evidence that the run passed
- runs a filter's line-deleting stages (`includePatterns` / `dropPatterns` / `collapsePatterns`)
  only when the command is confirmed (detector confidence `>= 0.5`, or the filter's own command
  pattern matched), because filter selection also falls back to content regexes and one content
  hit is confidence `0.25`: `cat README.md` was coming back as the two `* bullet` lines that
  matched the `git-branch` filter
- elides a tool result that concatenates several files per file (`--- path ---`,
  `=== path ===`, `<file path=...>`), so files in the middle keep their header and content
  instead of vanishing behind one whole-blob head/tail cut
- can optionally retain redacted raw output for recovery/debugging through authenticated management
  routes

The dashboard surface is `Dashboard -> Context & Cache -> RTK`.

Operational details for custom filters, trust, verify, and raw-output recovery live in
[`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream reports `60-90%` savings for command-output compression. Its README example shows a
30-minute Claude Code session going from `~118,000` tokens to `~23,900`, or `79.7%` saved.

## LLMLingua-2 (Semantic Pruning)

LLMLingua-2 mode performs **semantic token pruning** on prose using a small ONNX token
classifier, complementing the rule-based Caveman and RTK engines:

- compresses prose in non-system messages only; fenced code blocks and other preserved
  constructs are never altered
- runs the `@atjsh/llmlingua-2` backend (ONNX via `@huggingface/transformers`) in a
  worker thread, so model inference never blocks the request event loop
- is **stackable** (`stackPriority` 35): in a stacked pipeline it runs after the
  structural engines (CCR, session-dedup, headroom, Caveman) but before `ultra`, since
  semantic pruning is most effective on already-structurally-compressed text — e.g.
  `rtk -> caveman -> llmlingua`
- **fail-opens on any error** (missing optional deps, worker spawn, model load, inference,
  or timeout) → the original text is returned unchanged, never an error

Engine location: `open-sse/services/compression/engines/llmlingua/`. The dashboard surface
is `Dashboard -> Context & Cache -> LLMLingua`.

### Models

The default model is **TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~57 MB,
fast). A higher-accuracy **BERT-base** model (`Arcoldd/llmlingua4j-bert-base-onnx`,
~710 MB) is available via the engine config `model` field. `@huggingface/transformers`
downloads the selected model lazily from the HuggingFace Hub into
`${DATA_DIR}/models/llmlingua` on the first call (`modelStore.ts`); a `modelPath` config
override points it at a local copy instead (offline / air-gapped installs).

### Optional dependencies & on-demand install

The LLMLingua runtime stack is **optional**. Three packages are declared as
`optionalDependencies` in `package.json` and kept **external** by the production build
(`scripts/build/prepublish.ts` does not bundle them):

| Package                     | Version   | Notes                                       |
| --------------------------- | --------- | ------------------------------------------- |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Entry package; declares the others as peers |
| `@huggingface/transformers` | `^4.3.2`  | Loads and runs the ONNX model               |
| `js-tiktoken`               | `^1.0.20` | Tokenizer                                   |

`@huggingface/transformers` is shared with the local embeddings path and also traced into the
standalone bundle. `@atjsh/llmlingua-2@3.0.0` peers on it with `^4.2.0`, so it no longer
supports Transformers.js v3. Since 2.0.4, `@atjsh/llmlingua-2` no longer requires
`@tensorflow/tfjs`, which removed the largest single contributor (TensorFlow.js) from the SLM
stack. A standard `npm install` (dev) installs the optional stack automatically unless optional
dependencies are omitted.

**Where they come from:** the published Docker image includes these packages. The npm package
does not carry them inside: npm installs them next to OmniRoute, unless optional dependencies
are omitted. A standalone build copies them from the root `node_modules` when they are
installed there.

When they are absent, the worker's dependency gate (a `@atjsh/llmlingua-2` resolve probe in
`worker.ts`) fails and the engine **fail-opens silently** — selecting LLMLingua becomes a no-op
(text returned unchanged, no error logged). To activate it in a pruned environment, install the
optional stack:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

The `@tensorflow/tfjs` removal (2.0.4+) eliminates the previously dominant ~800 MB
contributor — the remaining footprint is the transformers.js + onnxruntime-node runtimes,
plus the TinyBERT model (~57 MB) downloaded at first use (not via npm).

Per environment:

- **Dev / `npm install`** — installed automatically unless you passed `--omit=optional`
  (or `--no-optional`). No action needed.
- **Global npm (`npm i -g omniroute`) / standalone** — run the install command above inside
  the installed package directory, or reinstall without omitting optional deps.
- **Docker** — the published image includes the packages, so there is nothing to install. The
  model is still downloaded from the HuggingFace Hub on first use, unless `modelPath` points
  at a local copy.
- **VPS (PM2)** — install into the app's `node_modules`, then restart the process so the
  worker re-probes the gate.
- **Next.js standalone (`npm run build` → `.build/next/standalone/server.js`)**. The command
  checks native dependencies, builds Next.js, then runs `scripts/build/colocate-standalone.mjs`
  after the build succeeds. The colocation script bundles the worker with esbuild and copies
  its optional dependencies into the standalone tree because the Next.js trace omits them.
  Colocation is idempotent, and the engine fails open when its dependencies are absent.

**Verify it is active:** with LLMLingua selected, real prose actually shrinks (the engine
stops fail-opening), and the first request triggers the model download into
`${DATA_DIR}/models/llmlingua`. The gate intentionally probes only `@atjsh/llmlingua-2` —
the other peers are ESM-only and `require.resolve` throws on them even when present — so
the worker still fail-opens if any peer is genuinely missing at `import()` time.

## Stacked Pipelines

Stacked mode runs eligible steps in pipeline order. The seeded **Standard Savings** profile uses
`session-dedup -> lite`. Lossy steps require either a [request override or the dashboard opt-in](COMPRESSION_GUIDE.md#per-request-override).
For noisy logs mixed with verbose prose, an example stack is:

```txt
rtk -> caveman
```

Use this for coding-agent sessions where a prompt combines command output with human or assistant
prose. RTK reduces noisy tool logs first, then Caveman compresses remaining natural language.

Pipeline steps are configured with `stackedPipeline` in compression settings or through compression
combos.

When both engines reduce the same eligible payload, savings compound:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP Accessibility Tree Filter

The MCP accessibility-tree smart filter is a post-execution compression layer that runs on MCP
**tool results**, not on prompts or context. It targets the verbose accessibility-tree and browser
snapshot payloads returned by tools like Playwright, computer-use, and browser-automation MCP
servers.

### What it does

1. **Noise stripping** — removes empty generic/text entries (`- generic:`, `- text: ""`)
2. **Sibling collapse** — when ≥ `collapseThreshold` (default 30) consecutive lines are structural
   repeats, collapses them into the first `collapseKeepHead` (default 10) lines + a count summary +
   the last `collapseKeepTail` (default 5) lines
3. **Ref preservation** — `[ref=eXX]` anchors required by Playwright/computer-use are never touched
4. **Hard truncation** — if the text after collapse still exceeds `maxTextChars` (default 50,000),
   truncates with a navigation hint so the agent can continue working

### Engine location

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() entry point
  collapseRepeated.ts ← sibling-collapse algorithm
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Configuration

Controlled by `compression.mcpAccessibility` in global settings (migration 056). Default config:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

The filter is only applied to tool-result payloads whose `type` is `"text"` and whose length
exceeds `minLengthToProcess`. It does not affect prompt compression or request payloads.

### Expected savings

60–80% on browser snapshot tool results, depending on page complexity. The collapse algorithm
is O(n) in line count and adds negligible latency.

### This filter vs the compression engines above

| Aspect      | Caveman / RTK / Stacked   | MCP accessibility filter               |
| ----------- | ------------------------- | -------------------------------------- |
| Target      | Request prompts / context | MCP tool results                       |
| Trigger     | Compression mode setting  | `compression.mcpAccessibility.enabled` |
| Scope       | All SSE messages          | Tool results only                      |
| Ref anchors | N/A                       | Preserved unconditionally              |

---

## Compression Combos

Compression combos are named compression profiles that can be assigned to routing combos:

- `compression_combos`: stores mode, pipeline, RTK config, language config, and default marker
- `compression_combo_assignments`: maps a compression combo to a routing combo
- runtime integration resolves an assigned compression combo before generic combo overrides
- analytics include `compression_combo_id` and `engine`

Dashboard surface: `Dashboard -> Context & Cache -> Compression Combos`.

## Prerequisites / operator guide (CCR & session-dedup)

CCR (`ccr`) and `session-dedup` replace or elide text and leave a **marker** behind. This section is the operator reference for wiring a client up, reading the two markers, and retrieving or diagnosing the elided content. Mechanics of each engine are covered above; this is the "how do I run it" layer.

### Transports & endpoints

The MCP server that exposes the CCR tools can be reached three ways. The default base URL is `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transport                             | URL / command                           | Notes                                                                                                                                |
| ------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Streamable HTTP (client, recommended) | `http://localhost:20128/api/mcp/stream` | The endpoint current MCP clients talk to.                                                                                            |
| Legacy SSE singleton                  | `http://localhost:20128/api/mcp/sse`    | Older singleton transport. It **closes** streamable sessions; use `streamable-http` clients against `/api/mcp/stream`, not this one. |
| stdio                                 | `omniroute --mcp`                       | For IDE MCP config that spawns the process. There is no `--dev` flag; `omniroute --mcp` is the stdio entry point.                    |

### Storage tiers (what survives a restart)

CCR is a **two-tier** store, not in-memory-only:

- **Hot in-memory tier** — per-block cap 2 MiB, per-principal 16 MiB, global 64 MiB. Entries default to a 24 h TTL (maximum 7 days). Full MCP retrieval from memory is capped at 256 KiB; anything larger is still reachable through the ranged / grep modes.
- **Durable SQLite tier** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, on by default) — backs the in-memory tier so a block survives LRU eviction, a restart, or a retrieve landing on another instance. The row keeps the block's TTL, so a block past its TTL is gone from both tiers.

Three guards keep the durable tier bounded — a block stays memory-only when:

1. the block is over **512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. the runtime is a cloud runtime (no local disk);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

So "the block disappeared" is not a blanket restart story: a sub-512 KB block on a local, non-cloud runtime survives a restart via the durable tier until its TTL runs out, provided its durable write succeeded. That write is best effort and runs off the request path: it is dropped while 1,000 durable writes are already pending, a SQLite write error is logged (`[ccr] durable persist failed`) and not retried, and a crash before the deferred write runs loses it too. Such a block stays memory-only and is gone after a restart. See [Environment reference](../reference/ENVIRONMENT.md) for the variable.

### The two markers

| Marker                                | Meaning                                                                                                                                        | What the model should do                                                                                                                                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | A large block was stored content-addressed.                                                                                                    | Call `omniroute_ccr_retrieve` with the **24-hex hash copied verbatim** to get the original text back.                                                                                        |
| `[dedup:ref sha=…]`                   | `session-dedup` elided text already sent in an earlier turn of the same session. This is an **intentional look-back**, not a loss or an error. | Do **not** call any tool and do **not** try to "reconstruct" it. The first occurrence of the text is the canonical copy; the current turn is never rewritten, it is deduped on a later turn. |

The `[dedup:ref]` look-back is a deliberate protocol decision — there is no pre-send reconstruction. Treat it as "this exact text was already on the wire earlier in this session."

### Client prerequisites

- **Key (stdio):** a stdio caller carries no per-request identity, so it authenticates with `OMNIROUTE_API_KEY` (set in the MCP server's `env`). Without it the caller is anonymous and tools that require a principal may degrade.
- **`tools[]` is the injection precondition.** The CCR retrieve-protocol instruction (#8033) is injected **only** when the request's advertised `tools[]` proves the client can actually reach `omniroute_ccr_retrieve`. The match is a trailing-segment match bounded by a separator (`__`, `.`, `/`, `:`) — never a bare substring — so a namespaced name such as `mcp__gateway__omniroute_ccr_retrieve` still counts. An absent or non-matching `tools[]` means the instruction is _not_ injected, by design.
- **`codemode:false` (OpenCode clients).** OpenCode defaults to Code Mode, which advertises only its native tools to the model and **does not** put MCP tools on the native `tools[]` list. Set `codemode: false` on the MCP server entry so the `omniroute_ccr_*` tools are advertised. This is a **client** setting, not an OmniRoute one. OpenCode names a tool `<server>_<tool>`, so a server called `omniroute` exposes `omniroute_omniroute_ccr_retrieve`; `_` is one of the matched separators, so the CCR instruction is injected under that name when a request carries a CCR marker.
- **Principals.** Storage and retrieval are isolated per authenticated principal (per API key). A key sees its own blocks only.

### Scopes per tool

Scope enforcement is always on for narrow-scoped HTTP/SSE callers. The `omniroute_` CCR tools require:

| Tool                     | Scope               |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

A missing scope returns an **MCP tool error result** (`isError: true`, not an HTTP 403 — the `403 LOCAL_ONLY` is the separate loopback route-guard auth): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` A minimal remote key can hold `mcp:connect` (authorizes the `/api/mcp/` local-only carve-out) plus the specific read/write scope it needs.

### Client matrix

| Client            | Transport                                 | Config to use                                                                                                                                                                                                                           | `tools[]` advertised? (→ CCR instruction injected)                                                                                                          |
| ----------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code       | streamable-http                           | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                       | Yes — MCP-capable; injected.                                                                                                                                |
| Cursor / Cline    | `stdio` **or** `streamable-http`          | stdio: `omniroute --mcp` with `OMNIROUTE_API_KEY` in `env`; or a remote MCP entry pointing at `http://localhost:20128/api/mcp/stream` (see [Setup Guide → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration)) | Yes — advertise the `omniroute_ccr_*` tools.                                                                                                                |
| OpenCode          | streamable-http                           | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                        | Tools advertised only with `codemode: false`; then injected, naming `omniroute_omniroute_ccr_retrieve` (see [Client prerequisites](#client-prerequisites)). |
| OpenAI-compatible | OpenAI-compatible HTTP (chat completions) | standard chat-completions client against the OpenAI-compatible endpoint                                                                                                                                                                 | **Never** — a plain OpenAI-compatible caller is never told to call the tool, and the instruction is not injected.                                           |

### Retrieval limits & pagination

MCP tool text results are clipped around `mcpAccessibility.maxTextChars` (default `50000`). A `full` retrieve of a block is capped at 256 KiB — **there is no unbounded full retrieve**. When a block's `chars=N` is large, page it instead of pulling the whole thing:

- Rule of thumb: **`chars > 40000` → use a `mode`**, never a bare full.
- `mode:"grep"` — regex `pattern` matched line by line, up to 1,000 matching lines (`unique: true` drops repeats), cheapest for "find the one line I need."
- `mode:"lines"` — a 1-indexed line range; needs both `start` and `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` lines.
- `mode:"stats"` — line, character, and byte counts without the body.

Use `mode:"lines"` with `start`/`end` to walk a long block in pages rather than requesting the whole thing at once.

### Tool naming

The retrieve tool is currently named `omniroute_ccr_retrieve` (the `omniroute_` prefix is a dated workaround for cross-server name collisions). A cleaner bounded-suffix tool name and a fix for MCP JSON results truncated mid-string are tracked as upstream follow-ups; this page documents the current, shipped behavior only.

### Session lifecycle

Streamable-HTTP sessions idle out and the server reaps them; the idle window is set by `OMNIROUTE_MCP_SESSION_IDLE_MS` (default 5 minutes; referenced by name, not a hardcoded value, so this page does not drift when it changes). The symptom of an idle-reaped session is an HTTP 404 with `Unknown Mcp-Session-Id` — the remedy is to reconnect or restart the session, **not** to rotate a key, change a scope, or rename a tool.

## API Surface

| Route                                  | Purpose                                                          |
| -------------------------------------- | ---------------------------------------------------------------- |
| `/api/settings/compression`            | Global compression settings (includes `mcpAccessibility` config) |
| `/api/compression/preview`             | Preview any compression mode                                     |
| `/api/compression/language-packs`      | List available Caveman language packs                            |
| `/api/context/caveman/config`          | Caveman settings alias                                           |
| `/api/context/rtk/config`              | RTK defaults and settings                                        |
| `/api/context/rtk/filters`             | RTK filter catalog                                               |
| `/api/context/rtk/test`                | RTK preview/test endpoint                                        |
| `/api/context/rtk/raw-output/[id]`     | Authenticated redacted raw-output recovery                       |
| `/api/context/combos`                  | Compression combo CRUD                                           |
| `/api/context/combos/[id]/assignments` | Routing-combo assignment CRUD                                    |
| `/api/context/analytics`               | Compression analytics alias                                      |

Management routes require management authentication or API-key policy checks.

## MCP Tools

Compression exposes five MCP tools:

| Tool                                | Scope               | Purpose                          |
| ----------------------------------- | ------------------- | -------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Settings, analytics, cache stats |
| `omniroute_compression_configure`   | `write:compression` | Update global settings           |
| `omniroute_set_compression_engine`  | `write:compression` | Set mode and optional pipeline   |
| `omniroute_list_compression_combos` | `read:compression`  | List compression combos          |
| `omniroute_compression_combo_stats` | `read:compression`  | Read combo/engine analytics      |

## Scope & exclusions

**Embeddings are never compressed.** `open-sse/handlers/embeddings.ts` never calls any
compression engine — the request/response bodies pass straight to the executor untouched.
This is structural today (embeddings and chat completions are disjoint handlers), not a
runtime check, but it means the vector-distortion concern in #8034 has no exposure surface
in the embeddings path.

**Per-model/endpoint exclusion filter (#8034).** For chat completions, an operator can name
model ids / `provider/model` targets that must never be compressed — a guardrail useful if
compression is ever wired closer to an embeddings-adjacent path later, and generally useful
for any model whose exact byte-for-byte prompt matters (deterministic evals, cache-sensitive
prefixes, etc.).

- Settings field: `exclusions?: string[]` on the global compression config
  (`GET`/`PUT /api/settings/compression`), persisted via the existing `key_value` compression
  namespace (`src/lib/db/compression.ts`) — no new table.
- Dashboard tab: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Pattern syntax: `*` is the only wildcard. Every other regex metacharacter in a pattern is
  escaped before matching, so `gpt-5.6` matches the literal string only, never `gpt-5x6`
  (ReDoS-safe, bounded, no nested quantifiers). Patterns match case-insensitively against
  both the bare model id and the `provider/model` composite — `gpt-5-6`, `openai/gpt-5-6`,
  and `openai/*` all work, and `*` alone excludes every model.
- Matching: `isCompressionExcluded()` / `normalizeCompressionExclusions()` in
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` checks the excluded target
  right after resolving compression settings, **before any engine runs**, and treats a match
  exactly like compression being globally disabled — the request body is provably
  byte-identical. The skip is recorded via `writeCompressionSkip(..., "excluded")` for
  analytics visibility.
- Default (empty/absent list): identical to pre-#8034 behavior — nothing is excluded.

## Known limitations

- **LLMLingua-2 (SLM) requires co-located optional deps.** The worker only runs in a
  production build when `@atjsh/llmlingua-2` + peers are co-located into
  `dist/node_modules` (see `scripts/build/colocateOptionals.mjs`, #4286). Without them the
  engine fail-opens (returns the original text). Worker resolution no longer depends on
  `import.meta.url` (it dies in the standalone bundle) — it anchors on the runtime
  cwd / `argv[1]`.
- **Caveman language packs `de` / `fr` / `ja` are partial.** They ship `context` +
  `filler` + `structural` rules but no `dedup` / `ultra` packs, so `ultra` intensity is
  no stronger than `full` for those languages (they use only their own rules — there is no
  silent fall-back to the English `dedup`/`ultra` rules, which would mangle foreign text).
  `en` / `es` / `id` / `pt-BR` are complete. Contributions of `dedup.json` + `ultra.json`
  for the partial packs are welcome.
- **Stacked telemetry only lists engines that compressed.** A stacked-pipeline step whose
  engine ran but produced 0 % savings returns `stats:null` and so does not appear in
  `engineBreakdown` — indistinguishable from a step that was skipped. Distinguishing
  "ran, 0 %" from "skipped" would require a breakdown-model change and is deferred.

## Validation

The focused gates for this area are:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
