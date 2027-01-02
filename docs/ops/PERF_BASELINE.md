---
title: "Performance Baseline (LTS rail)"
---

# Performance Baseline (LTS rail)

`npm run perf:lts-baseline` (`scripts/perf/lts-baseline.mjs`) records one reproducible
performance snapshot of the current tree: heap behaviour, routing hot-path cost, release
build time and HTTP time-to-first-byte. It was added on the 3.9.0 LTS rail (3.8.56) so the
LTS cut has a baseline to compare against instead of impressions.

It does not replace the existing probes. It runs them in a fixed order, isolates them, and
writes a single JSON document (plus an optional Markdown table) that two runs can be diffed
against.

## The one rule: compare only runs from the same host

Every number in the report depends on the machine and on what else that machine was doing.
A shared dev box with dozens of worktrees and other sessions inflates timings by 2-3x
compared with an idle host, and the inflation is not stable from run to run.

- Compare a report only with reports whose `host` block matches (`cpuCount`, `totalMemMB`,
  `nodeVersion`) **and** whose `loadAvg` was similar.
- The Markdown output prints a `host busy` warning when the 1-minute load is above 25% of the
  CPU count. A report carrying that warning is **preliminary** and must not be used as a
  regression threshold.
- The report deliberately omits the hostname. Record which box you used in the PR or note
  that publishes the numbers.

## How to run

```bash
# Shared dev box — build is never run here (default), TTFB only if dist/ already exists
npm run perf:lts-baseline -- --runs 20 --out baseline.json --md > baseline.md

# Idle dedicated host — measures the release build and then TTFB on the fresh bundle
npm run perf:lts-baseline -- --with-build --runs 50 --out baseline.json --md > baseline.md

# Against a server that is already running (boot time is not measured)
npm run perf:lts-baseline -- --url http://127.0.0.1:20128 --runs 50 --out baseline.json
```

| Flag                     | Meaning                                                                                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `--skip-build`           | Default. Do not run `npm run build:release`. Required on a shared dev box.                                            |
| `--with-build`           | Run `build:release` first and record its wall time. Use only on an idle host. Mutually exclusive with `--skip-build`. |
| `--runs <n>`             | Timed requests per TTFB endpoint, after 3 discarded warmup requests (default 20).                                     |
| `--url <base>`           | Bench an already-running server instead of booting one.                                                               |
| `--out <path>`           | Write the JSON report to that path.                                                                                   |
| `--md`                   | Print the Markdown table to stdout. Progress logs always go to stderr.                                                |
| `--data-dir <path>`      | Parent directory for the isolated per-measurement `DATA_DIR`s (default: a fresh temp dir, removed at the end).        |
| `--heap-timeout-min <n>` | Abort `test:heap` after n minutes and mark it `skipped` (default 15).                                                 |
| `--stream-url <url>`     | Also measure time to the first semantic stream event of this endpoint (needs `--stream-model`).                       |
| `--stream-format <f>`    | Wire format of `--stream-url`: `openai` (default), `claude` or `responses`.                                           |
| `--stream-model <id>`    | Model id to request on `--stream-url`.                                                                                |

A failed or skipped measurement is data, not a crash: the script always writes the report and
exits 0. Only a bad flag exits non-zero (2). The script spawns `npm` without a shell, so it
targets Linux and macOS.

### Isolation guarantees

- Every child process gets its own `DATA_DIR` under `--data-dir`. The inherited `DATA_DIR`
  (and therefore `~/.omniroute`) is never used, so the run cannot open or migrate an
  operator database.
- Children get fake `JWT_SECRET` / `API_KEY_SECRET` / `INITIAL_PASSWORD`,
  `DISABLE_SQLITE_AUTO_BACKUP=true`, `REQUIRE_API_KEY=false`, and no inherited
  `OMNIROUTE_API_KEY`.
- Commands are spawned with argument arrays (no shell interpolation) in their own process
  group. A timed-out command and the booted server are always killed, including on error.

## What each number means

The JSON shape is `{ generatedAt, host, gitSha, options, measurements }`. Each measurement is
`{ status: "ok" | "skipped" | "failed", durationMs, summary, raw? }`.

| Measurement     | Source                                                | What it tells you                                                                                                                                                                                                                     |
| --------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `buildSeconds`  | `npm run build:release`                               | Wall time of the full release build (Next standalone + CLI bundle). Only with `--with-build`.                                                                                                                                         |
| `heapGrowth`    | `npm run test:heap`                                   | `raw.growthMB`: V8 heap growth after 500 SSE streams through `createSSEStream`, measured after GC. A leak shows up as growth that scales with stream count. The test itself fails at 20 MB.                                           |
| `heapBody`      | `npm run bench:heap-body -- --json`                   | `raw.perRequestMiB`: heap retained per request for the #7847 incident body shape (`raw.wireMiB` on the wire); `raw.amplification` is retained ÷ wire size.                                                                            |
| `routingEvents` | `npm run bench:routing-events`                        | `raw.scenarios[].usPerOp`: microseconds per routing decision, without and with the routing-event sinks. Relative cost matters more than the absolute value.                                                                           |
| `serverBoot`    | `omniroute serve` over `dist/`                        | Time from spawn to the first `200` from `/api/health/ping` (cold start). `skipped` with `--url` or without a built bundle.                                                                                                            |
| `ttft`          | `/api/health`, `/v1/models`, `/api/monitoring/health` | Per endpoint, time until the response headers arrive (time to first byte), sequential requests on a keep-alive connection: `raw.medianMs`, `raw.p95Ms` (nearest rank), `raw.minMs`, `raw.maxMs`. Non-2xx marks the endpoint `failed`. |

`streamTtft` is opt-in. `--stream-url <url> --stream-model <id> [--stream-format openai|claude|responses]`
sends real streaming requests (3 warmups, then `--runs` timed) and reports, in `raw.ttft` and
`raw.firstByte`, the time to the first text, reasoning or tool event next to the time to the first
body byte. Role-only deltas, `message_start`, `response.created` and usage-only frames do not count
as the first event. A run counts only after a terminal event and with no error frame. The API key is
read from `OMNIROUTE_API_KEY` and never written to the report. The target spends provider tokens
(16 output tokens per request), so point it at a cheap model.

`ttft` needs a server. When no `--url` is given and `dist/server.js` does not exist, every
`ttft` entry is `skipped` with the reason: `omniroute serve` cannot boot an unbuilt tree.
When the bundle exists, the script boots it with `NODE_ENV=production` on an ephemeral port.

## Procedure on an idle host (VPS or the .113 runner box)

The baseline that counts for the LTS cut must come from an idle, dedicated host — see
[`RUNNER_BOX.md`](RUNNER_BOX.md) for the .113 pool and its scheduling limits.

1. Make sure no CI job or other build is running on the box (`uptime` load well below the
   CPU count; the report records `loadAvg` either way).
2. Check out the exact commit to measure and install with the lockfile: `npm ci`.
3. Run with the build:

   ```bash
   npm run perf:lts-baseline -- --with-build --runs 50 \
     --data-dir /var/tmp/omniroute-perf --out perf-<version>.json --md > perf-<version>.md
   ```

4. Run it a second time without `--with-build` (the bundle now exists) and check that the TTFB
   medians of the two runs agree within a few percent. If they do not, the host was not idle.
5. Publish both files with the host name and the date. Future comparisons use the same box
   and the same `--runs`.

## Local ordinary chat-entry benchmark (`bench:chat-local`)

`bench:chat-local` measures ordinary **non-streaming**, small tool-conversation requests
through production code with a loopback HTTP upstream stand-in, entirely offline.
Run it from a source checkout with dependencies installed (`npm ci`):

```bash
npm run bench:chat-local
npm run bench:chat-local -- --layers handler,http-route --runs 5 --warmup 1 --out /tmp/chat-bench.json
```

Options: `--layers` (`handler`, `http-route`, or `handler,http-route`; default both),
`--runs` (1..100 per scenario, default 5), `--warmup` (0..20 untimed warmup rounds,
default 1), `--out` (optional JSON file path, written with mode 0600), and
`--include-long-context` (boolean flag, no operand, default false). The script
writes only the JSON report to stdout and sends runtime diagnostics, including log lines
written after the last sample, to stderr (using `process.exitCode` and awaiting the
stream write callback so piped stdout is fully drained before exit); run
`npm run --silent bench:chat-local` for pure JSON on stdout (plain `npm run` prints its
own banner). Numeric operands must be non-blank: empty strings, whitespace-only values,
or missing operands are rejected with exit code `2` before benchmark setup, whereas
explicit `--warmup 0` is valid. Exit code is `0` only when all self-checks pass and
`cleanup.ok` is `true`; `1` on a failed self-check, a failed or timed-out log
persistence drain, an initialization or runtime error (`fatalError` is recorded), or a
failed cleanup check; `2` on bad arguments. Timing values are never a pass/fail
threshold.

How this differs from the other entries:

- `bench:heap-body` (`scripts/perf/request-body-heap.ts`) is the historical #7847 memory
  harness. It is kept unchanged for historical comparison: its synthetic per-site
  simulations model the pre-#7847 code shapes on the large incident payload, so its
  per-site numbers are not measurements of today's chat entry points.
- `perf:lts-baseline` (`scripts/perf/lts-baseline.mjs`) is the release cut harness: it runs
  the existing benches plus streaming TTFB against a booted server (or `--url`).
- `bench:chat-local` is the normal-scale non-streaming entry benchmark: by default
  a small single model (4 and 20 tools) and a two-model `priority` combo, each with
  logging `off` and `on`. Fixtures come from `scripts/perf/agentPayloadCorpus.ts`
  (`buildAgentPayload` with `stream: false`); fixture SHA-256 and byte sizes are
  recorded in `fixtureMeta`.

Entry layers and scope boundary:

- `handler`: direct `handleChat` call from `src/sse/handlers/chat.ts`.
- `http-route`: real client `fetch` over loopback TCP to a local HTTP server that calls
  the exported `POST` of `src/app/api/v1/chat/completions/route.ts`.
- **`http-route` is NOT the full production service stack.** It does not boot
  `next build` / `next start` serving, `src/proxy.ts` middleware, TLS, or a reverse proxy.
  For full server-stack numbers use `perf:lts-baseline` on an idle dedicated host.

- `http-route` bridge detail: the local bridge collects socket chunks with
  `Buffer.from` and `Buffer.concat` before building the Web `Request`, and
  request payloads are pre-serialized once outside the timed loop. Client `fetch`
  over loopback, bridge buffering, and response `arrayBuffer()` are inside the
  timed window; `next start` server layers are not.

Optional long-context fixture (`--include-long-context`):

- Off by default: without the flag the three default fixtures, 12 scenarios (6 for
  a single `--layers` value), log-switch checks, and outbound pairs are unchanged;
  only `options.includeLongContext: false` is added to the JSON `options` block.
- With `--include-long-context` a fourth ordinary fixture `single-long-context`
  (`buildAgentPayload(200, 30, 300)`, `model: "openai/gpt-4.1"`, `stream: false`,
  about 0.50 MiB / ~525 KB) is appended after the three default fixtures.
- Model choice: `openai/gpt-4.1` (context window 1,047,576 tokens) is used instead
  of `gpt-4o-mini` so the ~0.5 MiB body stays an ordinary non-compression request
  on a large-context-window model. The benchmark checks for exactly one upstream
  call and the expected local stand-in reply for each sample.
- Same measurement and log semantics: fixed finite `--runs` and `--warmup` sample
  counts, concurrency 1, round-robin interleaving, unchanged log `off`/`on` pipeline
  checks, unchanged outbound SHA-256 equivalence, `finish_reason === "stop"` with
  exact content `"ok"`, and exactly 1 upstream call per sample. No streaming, no
  profiler code, no new framework.
- Offline and safety boundary: requests go only to the existing loopback HTTP
  upstream stand-in guarded by the loopback-only `fetch` wrapper and the
  loopback proxy-echo override. The integration tests also check observed Node TCP
  destinations for default and opt-in runs; these checks do not constitute an
  OS-wide network isolation guarantee. No real gateways or providers are used. The
  change touches only benchmark script, unit tests, and this document: no
  production code, security logic, redaction, or snapshot ownership changes.
- Benefit disclaimer: adding this fixture does NOT represent or prove any
  performance benefit, regression, or speedup, and benchmark timing numbers are
  never pass/fail criteria; exit code reflects only the correctness and
  hermetic self-checks.

What is hermetic, cleanup coverage, and local measurement settings:

- `DATA_DIR` is a fresh outer temp directory (the pipeline harness also creates its own
  inner `DATA_DIR`). Setup and measurement run inside a `try` block and cleanup runs
  afterwards regardless of where setup or measurement failed, even when the failure
  happens before any listening port is bound.
- `executeCleanup` runs independent steps in their own error handlers so one failure
  never skips the rest: close the bridge and upstream servers, call harness cleanup
  if harness init completed, close a partially opened DB handle if harness init
  rejected, remove this run's temp directories, stop the GC observer, restore
  `process.stdout.write` (redirected to stderr during the benchmark) and
  `globalThis.fetch`, and restore tracked environment variables including
  `API_KEY_SECRET` (saved before harness setup). Partial-init directory cleanup
  is ownership-scoped: only real directories (not symlinks) matching this run's
  unique harness prefix created after a pre-init snapshot are removed, never
  pre-existing directories. `cleanup` reports these fields: outerDataDirRemoved,
  innerDataDirRemoved, extraOwnedTempDirsRemoved, unremovedOwnedTempDirCount,
  partialResourcesClosed, envRestored, fetchRestored, stdoutWriteRestored and ok.
  `ok` is `true` only when `unremovedOwnedTempDirCount` is `0` and every other boolean
  field in `cleanup` is `true`.

- The upstream is a local HTTP server on loopback that always returns the same small
  non-streaming JSON completion. A loopback-only wrapper around `globalThis.fetch` throws
  on and records any non-loopback URL; `nonLoopbackAttempts` must be `0`. It does not see
  requests that production code sends through another transport. The background lookup of
  the public IP is one of them, so `OMNIROUTE_PROXY_ECHO_URL` sends it to a closed loopback
  port. The test file checks every TCP destination of a run.
- Background services are disabled with `OMNIROUTE_DISABLE_BACKGROUND_SERVICES=true`,
  `MODELS_DEV_SYNC_ENABLED=false`, `OMNIROUTE_NO_UPDATE_NOTIFIER=1`. The CLI client
  version override variables (`CLAUDE_CODE_CLIENT_VERSION`, `CODEX_CLIENT_VERSION`,
  `GITHUB_COPILOT_CLI_VERSION`) are set to the repository's pinned default versions so
  provider header modules never start background npm/GitHub version lookups.
- Request-queue pacing delay is disabled locally via rate-limit settings
  (`minTimeBetweenRequestsMs` = 0, `requestsPerMinute` = 0) so default inter-request
  pacing is not mixed into handler latency.

Timing schedule and request counts:

- Concurrency is strictly 1. Timed rounds are round-robin interleaved across all
  scenarios (and warmup rounds are interleaved too). The npm script passes `--expose-gc`,
  and the script never calls `global.gc`.
- Scenario count is `6 * selectedLayers` by default (12 with default layers; 6 with
  `--layers handler` only). For default `--runs 5` and `--warmup 1`: timed samples
  total `12 * 5 = 60`, untimed warmup requests total `12 * 1 = 12`, and pre-check
  requests total `1` positive control plus `12` log-switch requests (`off` and `on`
  for each of the 6 `(layer, fixture)` pairs) = `13`, for 85 requests in total.
- With `--include-long-context`, scenario count is `8 * selectedLayers` (16 with
  default layers; 8 with a single layer). For default `--runs 5` and `--warmup 1`
  on both layers: timed samples total `16 * 5 = 80`, untimed warmup requests total
  `16 * 1 = 16`, and pre-check requests total `1` positive control plus `16`
  log-switch requests = `17`, for `1 + 16 + 16 + 80 = 113` requests in total.

Semantic self-checks (any failure makes `ok` false and exits `1`):

- **Positive control** (`positiveControlOk`): one fixed request returns status 200,
  produces an upstream window of 1 recorded call (reported as `upstreamCalls` 1 with a
  64-hex `upstreamSha256`), and returns
  completion JSON. Its record is `selfCheck.positiveControl` with fields `status`,
  `upstreamCalls`, `upstreamSha256`, `completionContent`, `bodyPreview` and `ok`.
- **Completion JSON**: the body must parse as a JSON object with a non-empty `choices`
  array where `choices[0].message.content` equals the expected text exactly (`"ok"` by
  default, or the explicit `expectedContent` argument) and `choices[0].finish_reason`
  equals `"stop"`. Prefix/suffix text around `"ok"`, `finish_reason` values such as
  `"length"` and missing `finish_reason` all fail. HTTP 2xx status alone never passes.
  On the real entry, an upstream HTTP 200 payload without usable choices is normalized
  into a gateway error (observed HTTP 502 with code `upstream_empty_response`), and a
  failing combo target can fail over to the next target so several upstream calls occur.
  Non-2xx status, invalid or unexpected content, non-`"stop"` or missing `finish_reason`,
  or an upstream window count other than 1 all set sample `ok` to `false`.
- **Log switch evidence** (`logSwitchOk`): pending call-log saves are drained
  before the first watermark (so the positive-control row cannot land in the
  first log-off window) and after each `off` and `on` request. Each drain
  requires persistence wait completion (`true`); a timed-out drain fails
  the run (`fatalError` recorded) rather than reading the next watermark.
  The script reads maximum `rowid` from `call_logs` before `off`, between
  `off` and `on`, and after `on`. `log: off` must insert exactly one row
  (`totalRows` = 1) with `has_pipeline_details` = 0, and `log: on` must insert
  exactly one row (`totalRows` = 1) with `has_pipeline_details` = 1. Both
  requests must pass completion validation (`responseOk` true). `log: off`
  still writes a basic `call_logs` row; `has_pipeline_details` changes.

- **Outbound body equivalence** (`outboundByteEquivalent`): each request records indices
  `upStart` and `upEnd` in the upstream stand-in call list around its call, and hashes
  come from slicing that real list with `slice(upStart, upEnd)`. Each `outboundPairs`
  entry reports offCount, onCount, offHashes, onHashes, offSingleCallOk, onSingleCallOk,
  hashesEqual and ok (field names listed bare so `on...` names are not mistaken for
  hooks). The check requires offCount and onCount both equal to 1 (so two empty slices
  never pass), hashesEqual true over non-empty
  64-hex arrays, and both requests' completion outcomes passing.
- **Warmup** (`warmupOk`): every expected warmup request must have `ok` true. The
  `selfCheck.warmup` object reports `expected`, `total`, `okCount`, `failedCount`,
  `matches` and `failures`.
- **No masking of failed samples** (`allSamplesSucceeded` and per-scenario `ok`): every
  timed sample must satisfy `ok` true and each scenario's `okCount` must equal
  `expectedSamples` with `failedCount` 0. Percentiles in `summary.wallMs` and
  `summary.cpuTotalMs` are computed over successful samples only, so failed samples are
  kept in `samples` and every failed sample is listed in `summary.failures` with `round`,
  `status`, `upstreamCalls`, `finishReason`, `error` and `responsePreview` (never
  truncated to 5).

Raw JSON format (`schemaVersion` is 2):

- Top level: `schemaVersion`, `kind`, `startedAt`, `finishedAt`, `nodeVersion`, `host`
  (`cpuCount`, `platform`, `arch`, `loadavg1AtStart`, `hostnameRecorded` false - no
  hostname, username or filesystem path is recorded), `options`, `boundary`,
  `fixtureMeta`, `fatalError`, `selfCheck`, `scenarios`, `cleanup`, `limitations`, `ok`.
- `scenarios[]`: `key`, `layer`, `fixture`, `log`, `expectedSamples`, `ok`, `summary`,
  `samples`. `summary` has `total`, `okCount`, `failedCount`, `allOk`, `statusCounts`
  (`"exception"` when the fetch threw), `wallMs` and `cpuTotalMs` (`n`, `min`, `p50`,
  `p95`, `max` over successful samples, `null` when no sample succeeded), `gcCallsTotal`,
  `gcDurationMsTotal` and `failures`. Each `samples[]` entry has `round`, `ok`, `status`,
  `upstreamCalls`, `upstreamSha256`, `completionContent`, `finishReason`, `wallMs`,
  `cpuUserMs`, `cpuSystemMs`, `gcCount`, `gcDurationMs`, `heapBeforeBytes`,
  `heapAfterBytes`, `netHeapBytes`, `peakSampledHeapBytes`, `peakSampledRssBytes`, and
  `error` / `responsePreview` when `ok` is false. `completionContent` and `finishReason`
  are the parsed `choices[0].message.content` and `choices[0].finish_reason` (`null`
  when absent), so `finish_reason` values like `"length"` are directly verifiable on
  raw samples.

Measurement limitations (also in `limitations`):

- `wallMs` is client wall time per request. With small `--runs` (such as 5) `p95` equals
  `max` under nearest-rank percentiles; compare `p50` across repeated runs on an idle
  host and confirm `okCount` first.
- `cpuUserMs` and `cpuSystemMs` come from `process.cpuUsage()` deltas for this Node
  process only and exclude other processes on the machine.
- `gcCount` and `gcDurationMs` come from a `PerformanceObserver` (`gc`) channel.
  Original sample intervals `[t0, t1]` are never extended after a request ends.
  Because Node may deliver GC observer entries on a later event-loop turn even
  after a synchronous drain, aggregation runs after all timed samples finish
  and observer delivery settles (50 ms timer plus one `setImmediate` turn).
  Each recorded entry is then attributed by its original `startTime` to the
  `[t0, t1]` window containing it. Entries outside all original windows are
  not assigned to any sample, and no window is widened to capture them.

- Memory fields use `process.memoryUsage()`, not OS `ru_maxrss` / OS `maxrss`.
  `heapBeforeBytes` and `heapAfterBytes` are `heapUsed` snapshots before and after the
  awaited request (`netHeapBytes` is their difference, not retained heap).
  `peakSampledHeapBytes` and `peakSampledRssBytes` take the maximum of pre/post samples
  plus 2 ms interval timer samples; they are sampled peaks, not OS high-water marks,
  and can miss spikes between timer ticks. Process RSS is whole-process (shared
  libraries, stacks, native buffers included) and is never summed across requests.
  Exact per-request allocation bytes are not measured (`limitations.allocationBytes`).
- Streaming TTFT, multi-MB payloads, full `next start` stack and concurrent load are
  outside this benchmark's scope.

Tests for this benchmark (two separate commands with different test counts):

```bash
# Benchmark test file alone: 26 tests (26 pass expected).
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test --test-concurrency=1 --test-reporter=tap tests/unit/local-chat-entry-bench.test.ts

# Benchmark file plus 7 related suites (115 tests; 0 fail expected).
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test --test-concurrency=1 --test-reporter=tap \
tests/unit/local-chat-entry-bench.test.ts  tests/unit/lts-baseline.test.ts  tests/unit/lts-baseline-stream-ttft.test.ts  tests/unit/heap-benchmark-corpus.test.ts  tests/unit/chat-build-client-raw-request.test.ts  tests/unit/request-logger-bounded-clone.test.ts  tests/unit/stream-request-body-size-mark-7045.test.ts  tests/unit/schema-coercion.test.ts
```

## Related

- `scripts/perf/local-chat-entry-bench.ts`: `bench:chat-local` (see above).
- [`QUALITY_GATES.md`](../architecture/QUALITY_GATES.md): the `nightly-resilience`
  workflow runs the heap-growth gate on a schedule.
- `bin/cold-start-bench.sh`: a budget check (listen ≤ 800 ms, warm TTFB ≤ 200 ms) for a single
  boot, as opposed to this recorded baseline.
