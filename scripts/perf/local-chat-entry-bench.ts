/**
 * Local chat-entry benchmark for ordinary non-streaming requests.
 *
 * Drives fixed small synthetic fixtures (plus an opt-in ~0.5 MiB ordinary
 * long-context fixture from `scripts/perf/agentPayloadCorpus.ts`) through real
 * production code against a loopback-only HTTP upstream stand-in, on two layers:
 *   - `handler`: direct `handleChat(request)` (`src/sse/handlers/chat.ts`)
 *   - `http-route`: real client `fetch` over loopback TCP to a local `node:http`
 *     server that calls the exported `POST` handler of
 *     `src/app/api/v1/chat/completions/route.ts`
 *
 * Boundary note: `http-route` is NOT the full production service stack. It does
 * not boot `next start`, `src/proxy.ts` middleware, TLS, or a built `dist/server.js`.
 * See `docs/ops/PERF_BASELINE.md` for how this compares to `bench:heap-body` and
 * `perf:lts-baseline` (both kept unchanged).
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { performance, PerformanceObserver } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";

import { buildAgentPayload } from "./agentPayloadCorpus.ts";

export const LAYERS = ["handler", "http-route"] as const;
export type Layer = (typeof LAYERS)[number];

export const DEFAULT_RUNS = 5;
export const DEFAULT_WARMUP = 1;
export const UPSTREAM_EXPECTED_CONTENT = "ok";
const MAX_RUNS = 100;
const MAX_WARMUP = 20;
const LOOPBACK_HOST = ["127", "0", "0", "1"].join(".");
const COMBO_NAME = "bench-chat-local-combo";
const SINGLE_MODEL = "openai/gpt-4o-mini";
const LONG_CONTEXT_MODEL = "openai/gpt-4.1";
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const CLOSE_SERVER_TIMEOUT_MS = 5_000;

export type Options = {
  runs: number;
  warmup: number;
  layers: Layer[];
  out: string | null;
  includeLongContext?: boolean;
};

export type UpstreamCallRecord = { sha256: string; bytes: number };

function parseIntArg(raw: string | undefined, flag: string, min: number, max: number): number {
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(`${flag} requires a non-empty integer operand in [${min}, ${max}]`);
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${flag} must be an integer in [${min}, ${max}], got ${raw}`);
  }
  return value;
}

export function parseArgs(argv: string[]): Options {
  const out: Options = {
    runs: DEFAULT_RUNS,
    warmup: DEFAULT_WARMUP,
    layers: [...LAYERS],
    out: null,
    includeLongContext: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--runs") {
      out.runs = parseIntArg(argv[++i], "--runs", 1, MAX_RUNS);
    } else if (flag === "--warmup") {
      out.warmup = parseIntArg(argv[++i], "--warmup", 0, MAX_WARMUP);
    } else if (flag === "--layers") {
      const raw = argv[++i] ?? "";
      const parts = raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.length === 0) throw new Error("--layers needs at least one layer");
      for (const p of parts) {
        if (!(LAYERS as readonly string[]).includes(p)) {
          throw new Error(`--layers got unknown layer "${p}" (allowed: ${LAYERS.join(",")})`);
        }
      }
      out.layers = LAYERS.filter((l) => parts.includes(l));
    } else if (flag === "--out") {
      const target = argv[++i];
      if (!target) throw new Error("--out requires a path");
      out.out = target;
    } else if (flag === "--include-long-context") {
      out.includeLongContext = true;
    } else {
      throw new Error(`unknown argument: ${flag}`);
    }
  }
  return out;
}

function withSingleModel(body: Record<string, unknown>): Record<string, unknown> {
  return { ...body, model: SINGLE_MODEL, stream: false };
}

export function buildFixtures(): Record<string, Record<string, unknown>> {
  return {
    "single-small": withSingleModel(buildAgentPayload(4, 4, 12)),
    "single-tools20": withSingleModel(buildAgentPayload(8, 20, 12)),
    "combo-small": {
      ...buildAgentPayload(4, 4, 12),
      model: COMBO_NAME,
      stream: false,
    },
  };
}

// gpt-4.1's large context window keeps the ~0.5 MiB fixture an ordinary non-compression request.
export function selectFixtures(
  includeLongContext: boolean
): Record<string, Record<string, unknown>> {
  const base = buildFixtures();
  if (!includeLongContext) return base;
  return {
    ...base,
    "single-long-context": {
      ...buildAgentPayload(200, 30, 300),
      model: LONG_CONTEXT_MODEL,
      stream: false,
    },
  };
}

export function fixtureMeta(name: string, body: Record<string, unknown>) {
  const json = JSON.stringify(body);
  return {
    name,
    model: String(body.model),
    stream: Boolean(body.stream),
    messages: Array.isArray(body.messages) ? body.messages.length : 0,
    tools: Array.isArray(body.tools) ? body.tools.length : 0,
    wireBytes: Buffer.byteLength(json, "utf8"),
    sha256: createHash("sha256").update(json).digest("hex"),
  };
}

export function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) throw new Error("percentile of empty array");
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

export function summarizeWall(values: number[]) {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  return {
    n: s.length,
    min: round3(s[0]),
    p50: round3(percentile(s, 50)),
    p95: round3(percentile(s, 95)),
    max: round3(s[s.length - 1]),
  };
}

export type Sample = {
  round: number;
  ok: boolean;
  status: number | null;
  upstreamCalls: number | null;
  upstreamSha256: string | null;
  completionContent: string | null;
  finishReason: string | null;
  wallMs: number;
  cpuUserMs: number;
  cpuSystemMs: number;
  gcCount: number;
  gcDurationMs: number;
  heapBeforeBytes: number;
  heapAfterBytes: number;
  netHeapBytes: number;
  peakSampledHeapBytes: number;
  peakSampledRssBytes: number;
  error?: string;
  responsePreview?: string;
};

export function summarizeSamples(samples: Sample[]) {
  const okSamples = samples.filter((s) => s.ok);
  const failed = samples.filter((s) => !s.ok);
  const statusCounts: Record<string, number> = {};
  for (const s of samples) {
    const k = s.status === null ? "exception" : String(s.status);
    statusCounts[k] = (statusCounts[k] ?? 0) + 1;
  }
  const cpuTotals = okSamples.map((s) => s.cpuUserMs + s.cpuSystemMs).sort((a, b) => a - b);
  return {
    total: samples.length,
    okCount: okSamples.length,
    failedCount: failed.length,
    allOk: samples.length > 0 && failed.length === 0,
    statusCounts,
    wallMs: summarizeWall(okSamples.map((s) => s.wallMs)),
    cpuTotalMs: summarizeWall(cpuTotals),
    gcCallsTotal: samples.reduce((acc, s) => acc + s.gcCount, 0),
    gcDurationMsTotal: round3(samples.reduce((acc, s) => acc + s.gcDurationMs, 0)),
    failures: failed.map((s) => ({
      round: s.round,
      status: s.status,
      upstreamCalls: s.upstreamCalls,
      finishReason: s.finishReason,
      error: s.error ?? null,
      responsePreview: s.responsePreview ?? null,
    })),
  };
}

/**
 * Verify call_logs rows written by ONE request against its log setting:
 * requires EXACTLY 1 row, with has_pipeline_details === 0 for "off" and === 1 for "on".
 */
export function evaluateLogSwitchEvidence(
  logMode: "off" | "on",
  rows: Array<{ has_pipeline_details: number }>
) {
  const totalRows = rows.length;
  const withPipeline = rows.filter((r) => r.has_pipeline_details === 1).length;
  const expectedFlag = logMode === "on" ? 1 : 0;
  const matches =
    totalRows === 1 &&
    withPipeline === expectedFlag &&
    rows[0].has_pipeline_details === expectedFlag;
  return { totalRows, withPipeline, expectedFlag, matches };
}

function summarizeUpstreamSlice(slice: UpstreamCallRecord[]) {
  const hashes = slice.map((r) => (r && typeof r.sha256 === "string" ? r.sha256 : ""));
  const validHashes =
    slice.length > 0 &&
    slice.every((r) => r && typeof r.sha256 === "string" && SHA256_HEX_RE.test(r.sha256));
  return {
    count: slice.length,
    hashes,
    validHashes,
    singleCallOk: slice.length === 1 && validHashes,
  };
}

/**
 * Inspect upstream stand-in records captured in the half-open index window
 * [start, end) around ONE request. Passes only when there is exactly 1 call and
 * its sha256 is a non-empty 64-character hex digest.
 */
export function inspectUpstreamWindow(
  allRecords: UpstreamCallRecord[],
  start: number,
  end: number
) {
  const s = Number.isInteger(start) && start >= 0 ? start : 0;
  const e = Number.isInteger(end) && end >= s ? end : 0;
  const slice = Array.isArray(allRecords) ? allRecords.slice(s, e) : [];
  return summarizeUpstreamSlice(slice);
}

/**
 * Compare outbound request body SHA-256 records for a (log off, log on) pair.
 * Both slices must each contain exactly 1 valid hash and the two hashes must match.
 */
export function evaluateOutboundPair(
  offSlices: UpstreamCallRecord[],
  onSlices: UpstreamCallRecord[],
  offReqOk: boolean,
  onReqOk: boolean
) {
  const off = summarizeUpstreamSlice(Array.isArray(offSlices) ? offSlices : []);
  const on = summarizeUpstreamSlice(Array.isArray(onSlices) ? onSlices : []);
  const hashesEqual = off.singleCallOk && on.singleCallOk && off.hashes[0] === on.hashes[0];
  return {
    offCount: off.count,
    onCount: on.count,
    offHashes: off.hashes,
    onHashes: on.hashes,
    offSingleCallOk: off.singleCallOk,
    onSingleCallOk: on.singleCallOk,
    hashesEqual,
    ok: hashesEqual && offReqOk && onReqOk,
  };
}

/**
 * Validate that a response body is a completed ordinary OpenAI-style non-streaming
 * JSON completion carrying the expected non-empty assistant content.
 */
export function validateCompletionPayload(
  rawText: string,
  expectedContent = UPSTREAM_EXPECTED_CONTENT
): {
  ok: boolean;
  reason: string | null;
  content: string | null;
  finishReason: string | null;
} {
  const empty = { content: null, finishReason: null };
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, reason: "response body is not valid JSON", ...empty };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, reason: "response JSON is not an object", ...empty };
  }
  const choices = (parsed as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) {
    return { ok: false, reason: "response JSON has no non-empty choices array", ...empty };
  }
  const choice0 = choices[0] as { message?: unknown; finish_reason?: unknown } | null;
  const rawFinish = choice0 && typeof choice0 === "object" ? choice0.finish_reason : undefined;
  const finishReason = typeof rawFinish === "string" ? rawFinish : null;
  const msg = choice0 && typeof choice0 === "object" ? choice0.message : null;
  const content =
    msg && typeof msg === "object" && typeof (msg as { content?: unknown }).content === "string"
      ? (msg as { content: string }).content
      : null;
  if (content === null) {
    return {
      ok: false,
      reason: "choices[0].message.content is not a string",
      content: null,
      finishReason,
    };
  }
  if (content !== expectedContent) {
    return {
      ok: false,
      reason: `content does not equal expected text "${expectedContent}"`,
      content,
      finishReason,
    };
  }
  if (finishReason !== "stop") {
    return {
      ok: false,
      reason: `expected finish_reason "stop" but got ${finishReason === null ? "non-string or missing" : `"${finishReason}"`}`,
      content,
      finishReason,
    };
  }
  return { ok: true, reason: null, content, finishReason };
}

export function evaluateWarmupEvidence(results: Array<{ ok: boolean }>, expectedCount: number) {
  const okCount = results.filter((r) => r.ok).length;
  const failedCount = results.length - okCount;
  const matches = expectedCount >= 0 && results.length === expectedCount && failedCount === 0;
  return { expected: expectedCount, total: results.length, okCount, failedCount, matches };
}

export function evaluateScenarioSamples(samples: Sample[], expectedRuns: number) {
  const summary = summarizeSamples(samples);
  const ok = expectedRuns > 0 && summary.total === expectedRuns && summary.allOk;
  return { expected: expectedRuns, actual: summary.total, ok };
}

export function evaluateRequestOutcome(
  status: number,
  rawText: string,
  windowRecords: UpstreamCallRecord[]
) {
  const win = summarizeUpstreamSlice(Array.isArray(windowRecords) ? windowRecords : []);
  const comp = validateCompletionPayload(rawText);
  const statusOk = status >= 200 && status < 300;
  const ok = statusOk && comp.ok && win.singleCallOk;
  const reasons: string[] = [];
  if (!statusOk) reasons.push(`unexpected status ${status}`);
  if (!comp.ok && comp.reason) reasons.push(comp.reason);
  if (win.singleCallOk === false) {
    reasons.push(`upstream calls=${win.count} (need exactly 1 with non-empty sha256)`);
  }
  return {
    ok,
    status,
    upstreamCalls: win.count,
    upstreamSha256: win.hashes.length === 1 && win.hashes[0] ? win.hashes[0] : null,
    completionContent: comp.content,
    finishReason: comp.finishReason,
    error: ok ? undefined : reasons.join("; "),
    responsePreview: ok ? undefined : rawText.slice(0, 200),
  };
}

export function resolveSampleOutcome(
  r: { status: number; ok: boolean; error?: string; responsePreview?: string } | null,
  thrown: unknown
): { ok: boolean; status: number | null; error?: string; responsePreview?: string } {
  const ok = r !== null && r.ok === true;
  const status = r ? r.status : null;
  if (ok) return { ok: true, status };
  return {
    ok: false,
    status,
    error: thrown ? safeErrorMessage(thrown) : (r?.error ?? "request failed"),
    responsePreview: r?.responsePreview,
  };
}

type GcEntry = { startTime: number; duration: number };

export type GcWindow = { t0: number; t1: number };
export type GcSampleStats = { gcCount: number; gcDurationMs: number };

/**
 * Attribute GC entries to the exact [t0, t1] window containing their startTime.
 * Intervals are never widened; entries outside every window are not counted in
 * per-sample stats (they remain visible to PerformanceObserver only).
 */
export function attributeGcWindows(
  entries: Array<{ startTime: number; duration: number }>,
  windows: GcWindow[]
): GcSampleStats[] {
  const sums = windows.map(() => ({ gcCount: 0, gcDurationMs: 0 }));
  if (!Array.isArray(entries)) return sums;
  for (const e of entries) {
    if (!e || typeof e.startTime !== "number" || !Number.isFinite(e.startTime)) continue;
    for (let i = 0; i < windows.length; i++) {
      const w = windows[i];
      if (!w) continue;
      if (e.startTime >= w.t0 && e.startTime <= w.t1) {
        sums[i].gcCount += 1;
        sums[i].gcDurationMs +=
          typeof e.duration === "number" && Number.isFinite(e.duration) ? e.duration : 0;
        break;
      }
    }
  }
  for (const s of sums) s.gcDurationMs = round3(s.gcDurationMs);
  return sums;
}

function createGcTracker() {
  const entries: GcEntry[] = [];
  let stopped = false;
  const pushAll = (list: PerformanceEntryList) => {
    for (const e of list) entries.push({ startTime: e.startTime, duration: e.duration });
  };
  const observer = new PerformanceObserver((list) => {
    pushAll(list.getEntries());
  });
  observer.observe({ entryTypes: ["gc"] });
  const drain = () => {
    pushAll(observer.takeRecords());
  };
  return {
    stop() {
      if (!stopped) {
        drain();
        observer.disconnect();
        stopped = true;
      }
      return entries.slice();
    },
  };
}

function startMemorySamples(intervalMs = 2) {
  const state = { peakBytes: 0, peakRss: 0, samplesTaken: 0 };
  const sample = () => {
    const m = process.memoryUsage();
    state.samplesTaken += 1;
    if (m.heapUsed > state.peakBytes) state.peakBytes = m.heapUsed;
    if (m.rss > state.peakRss) state.peakRss = m.rss;
  };
  sample();
  const timer = setInterval(sample, intervalMs);
  timer.unref();
  return {
    stop() {
      clearInterval(timer);
      sample();
      return { ...state };
    },
  };
}

function isLoopbackUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    const host = u.hostname.replace(/^\[|\]$/g, "");
    return host === "localhost" || host === "::1" || host.startsWith("127.");
  } catch {
    return false;
  }
}

function safeErrorMessage(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.replace(/\/[^\s"']+/g, "<path>").slice(0, 240);
}

async function closeServer(server: http.Server | null): Promise<void> {
  if (!server) return;
  server.closeAllConnections();
  if (!server.listening) return;
  await new Promise<void>((resolve) => {
    const timer = setTimeout(() => resolve(), CLOSE_SERVER_TIMEOUT_MS);
    timer.unref();
    server.close(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}

/**
 * Find ONLY directories created by THIS run's harness prefix in tmpRoot after
 * beforeNames was captured. Refuses symlinks, non-directories, and nested paths.
 */
export function findOwnedHarnessTempDirs(
  tmpRoot: string,
  harnessPrefix: string,
  beforeNames: Set<string>,
  listEntries?: () => string[]
): string[] {
  if (!tmpRoot || !harnessPrefix) return [];
  let names: string[];
  try {
    names = listEntries ? listEntries() : fs.readdirSync(tmpRoot);
  } catch {
    return [];
  }
  const wantedPrefix = `omniroute-${harnessPrefix}-`;
  const rootResolved = path.resolve(tmpRoot);
  const found: string[] = [];
  for (const name of names) {
    if (typeof name !== "string" || !name.startsWith(wantedPrefix)) continue;
    if (beforeNames.has(name)) continue;
    const full = path.join(rootResolved, name);
    if (path.resolve(path.dirname(full)) !== rootResolved) continue;
    try {
      const st = fs.lstatSync(full);
      if (!st.isDirectory() || st.isSymbolicLink()) continue;
    } catch {
      continue;
    }
    found.push(full);
  }
  return found.sort();
}

/**
 * Drain pending call-log saves and verify they completed. A failed/timeout
 * drain (waitForCallLogSaves returning false) throws so callers never read a
 * watermark while background persistence may still land later.
 */
export async function drainPendingCallLogSaves(
  waitForSaves: (timeoutMs: number) => Promise<boolean>,
  timeoutMs = 10_000,
  settleMs = 150
): Promise<{ drained: true }> {
  const first = await waitForSaves(timeoutMs);
  if (first !== true) {
    throw new Error("call log persistence drain did not complete before watermark");
  }
  if (settleMs > 0) {
    await new Promise((r) => setTimeout(r, settleMs));
  }
  const second = await waitForSaves(timeoutMs);
  if (second !== true) {
    throw new Error("call log persistence became pending again during settle delay");
  }
  return { drained: true };
}

type CleanupContext = {
  bridgeServer: http.Server | null;
  upstreamServer: http.Server | null;
  harnessCleanup: (() => Promise<unknown>) | null;
  outerDataDir: string | null;
  innerDataDir: string | null;
  previousFetch: typeof fetch;
  previousEnv: Map<string, string | undefined>;
  stopGc: (() => void) | null;
  extraOwnedTempDirs?: string[];
  closePartialResources?: (() => Promise<unknown> | unknown) | null;
  previousStdoutWrite?: typeof process.stdout.write;
};

/**
 * Best-effort idempotent cleanup: each step runs in its own try/catch so a failing
 * server close, harness cleanup, or early initialization throw never skips temp
 * directory removal, globalThis.fetch restoration, or environment restoration.
 */
export async function executeCleanup(ctx: CleanupContext) {
  const extraDirs = Array.isArray(ctx.extraOwnedTempDirs) ? ctx.extraOwnedTempDirs : [];
  try {
    await closeServer(ctx.bridgeServer);
  } catch {
    /* continue remaining cleanup steps */
  }
  try {
    await closeServer(ctx.upstreamServer);
  } catch {
    /* continue */
  }
  if (ctx.harnessCleanup) {
    try {
      await ctx.harnessCleanup();
    } catch {
      /* continue */
    }
  }
  let partialResourcesClosed = true;
  if (ctx.closePartialResources) {
    try {
      await ctx.closePartialResources();
    } catch {
      partialResourcesClosed = false;
    }
  }
  for (const dir of [...extraDirs, ctx.innerDataDir, ctx.outerDataDir]) {
    if (!dir) continue;
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      /* checked below via existsSync */
    }
  }
  if (ctx.stopGc) {
    try {
      ctx.stopGc();
    } catch {
      /* continue */
    }
  }
  globalThis.fetch = ctx.previousFetch;
  if (ctx.previousStdoutWrite) {
    try {
      process.stdout.write = ctx.previousStdoutWrite;
    } catch {
      /* checked below */
    }
  }
  for (const [k, v] of ctx.previousEnv) {
    try {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    } catch {
      /* checked below */
    }
  }
  let envRestored = true;
  for (const [k, v] of ctx.previousEnv) {
    const present = Object.prototype.hasOwnProperty.call(process.env, k);
    if (v === undefined ? present : !present || process.env[k] !== v) {
      envRestored = false;
    }
  }
  const outerDataDirRemoved = ctx.outerDataDir ? !fs.existsSync(ctx.outerDataDir) : true;
  const innerDataDirRemoved = ctx.innerDataDir ? !fs.existsSync(ctx.innerDataDir) : true;
  const fetchRestored = globalThis.fetch === ctx.previousFetch;
  const unremovedOwnedTempDirCount = extraDirs.filter((d) => fs.existsSync(d)).length;
  const extraOwnedTempDirsRemoved = unremovedOwnedTempDirCount === 0;
  const stdoutWriteRestored = ctx.previousStdoutWrite
    ? process.stdout.write === ctx.previousStdoutWrite
    : true;
  const partialOk =
    extraOwnedTempDirsRemoved &&
    partialResourcesClosed &&
    outerDataDirRemoved &&
    innerDataDirRemoved &&
    envRestored &&
    fetchRestored &&
    stdoutWriteRestored;
  return {
    outerDataDirRemoved,
    innerDataDirRemoved,
    extraOwnedTempDirsRemoved,
    unremovedOwnedTempDirCount,
    partialResourcesClosed,
    envRestored,
    fetchRestored,
    stdoutWriteRestored,
    ok: partialOk,
  };
}

type Scenario = {
  key: string;
  layer: Layer;
  fixture: string;
  log: "off" | "on";
};

type PipelineHarness = Awaited<
  ReturnType<
    (typeof import("../../tests/integration/_chatPipelineHarness.ts"))["createChatPipelineHarness"]
  >
>;

type SendResult = ReturnType<typeof evaluateRequestOutcome> & {
  upStart: number;
  upEnd: number;
};

export async function runBench(options: Options) {
  const startedAt = new Date().toISOString();
  const loadavg1 = os.loadavg()[0];
  const previousFetch = globalThis.fetch;
  const previousEnv = new Map<string, string | undefined>();
  const trackedEnvKeys = [
    "DATA_DIR",
    "DISABLE_SQLITE_AUTO_BACKUP",
    "APP_LOG_TO_FILE",
    "APP_LOG_LEVEL",
    "REQUIRE_API_KEY",
    "OMNIROUTE_DISABLE_BACKGROUND_SERVICES",
    "MODELS_DEV_SYNC_ENABLED",
    "OMNIROUTE_NO_UPDATE_NOTIFIER",
    "OMNIROUTE_PROXY_ECHO_URL",
    "CLAUDE_CODE_CLIENT_VERSION",
    "CODEX_CLIENT_VERSION",
    "GITHUB_COPILOT_CLI_VERSION",
    "ENABLE_REQUEST_LOGS",
    "JWT_SECRET",
    "DASHBOARD_PASSWORD",
    "INITIAL_PASSWORD",
    "API_KEY_SECRET",
  ];
  for (const k of trackedEnvKeys) previousEnv.set(k, process.env[k]);

  let outerDataDir: string | null = null;
  let innerDataDir: string | null = null;
  let bridgeServer: http.Server | null = null;
  let upstreamServer: http.Server | null = null;
  let pipelineHarness: PipelineHarness | null = null;
  let gc: ReturnType<typeof createGcTracker> | null = null;
  const previousStdoutWrite = process.stdout.write;
  const harnessPrefix = `local-chat-bench-${process.pid}-${Date.now()}`;
  const extraOwnedTempDirs: string[] = [];
  let closePartialResources: (() => Promise<unknown>) | null = null;
  const timedWindows: Array<{ sample: Sample; t0: number; t1: number }> = [];
  let gcStopped = false;
  // Reserve stdout for the JSON report; diagnostics from DB and route init go to stderr.
  process.stdout.write = process.stderr.write.bind(process.stderr);

  const upstreamBodies: UpstreamCallRecord[] = [];
  const nonLoopbackHosts: string[] = [];
  const logSwitchChecks: Array<Record<string, unknown> & { matches: boolean }> = [];
  const pairChecks: Array<Record<string, unknown> & { ok: boolean }> = [];
  const scenarioResults: Array<Record<string, unknown>> = [];
  let fatalError: string | null = null;
  let finalPositiveControlOk = false;
  let finalLogSwitchOk = false;
  let finalOutboundEquivalent = false;
  let finalWarmupOk = false;
  let finalAllSamplesOk = false;
  let positiveControlDetail: Record<string, unknown> | null = null;
  let warmupFinalDetail: Record<string, unknown> = {
    expected: options.warmup * 0,
    total: 0,
    okCount: 0,
    failedCount: 0,
    matches: false,
  };
  let fixtureMetaList: Array<ReturnType<typeof fixtureMeta>> = [];

  try {
    outerDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "chat-bench-outer-"));
    process.env.DATA_DIR = outerDataDir;
    process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
    process.env.APP_LOG_TO_FILE = "false";
    process.env.APP_LOG_LEVEL = process.env.APP_LOG_LEVEL || "warn";
    process.env.REQUIRE_API_KEY = "false";
    process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = "true";
    process.env.MODELS_DEV_SYNC_ENABLED = "false";
    process.env.OMNIROUTE_NO_UPDATE_NOTIFIER = "1";
    // Requests look up the public IP in the background, on a transport the fetch guard below
    // does not see. Send that lookup to a loopback port where nothing listens.
    process.env.OMNIROUTE_PROXY_ECHO_URL = `http://${LOOPBACK_HOST}:9/`;
    const [claudeVer, codexVer, copilot] = await Promise.all([
      import("../../src/shared/constants/claudeCodeClient.ts"),
      import("../../src/shared/constants/codexClient.ts"),
      import("../../open-sse/config/providerHeaderProfiles.ts"),
    ]);
    process.env.CLAUDE_CODE_CLIENT_VERSION = claudeVer.CLAUDE_CODE_CLIENT_VERSION;
    process.env.CODEX_CLIENT_VERSION = codexVer.DEFAULT_CODEX_CLIENT_VERSION;
    process.env.GITHUB_COPILOT_CLI_VERSION = copilot.GITHUB_COPILOT_CLI_VERSION;
    for (const key of ["JWT_SECRET", "DASHBOARD_PASSWORD", "INITIAL_PASSWORD"]) {
      delete process.env[key];
    }

    gc = createGcTracker();
    globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.toString()
            : String((input as Request)?.url ?? input);
      if (!isLoopbackUrl(url)) {
        let host = "unparseable";
        try {
          host = new URL(url).hostname;
        } catch {
          /* keep label */
        }
        nonLoopbackHosts.push(host);
        throw new Error(`loopback guard blocked non-loopback fetch to ${host}`);
      }
      return previousFetch(input as RequestInfo | URL, init);
    }) as typeof fetch;

    upstreamServer = http.createServer(async (req, res) => {
      try {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(Buffer.from(c));
        const raw = Buffer.concat(chunks).toString("utf8");
        let model = "gpt-4o-mini";
        try {
          model = JSON.parse(raw)?.model || model;
        } catch {
          /* keep fallback */
        }
        upstreamBodies.push({
          sha256: createHash("sha256").update(raw).digest("hex"),
          bytes: Buffer.byteLength(raw, "utf8"),
        });
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            id: "chatcmpl_local_bench",
            object: "chat.completion",
            model,
            choices: [
              {
                index: 0,
                message: { role: "assistant", content: UPSTREAM_EXPECTED_CONTENT },
                finish_reason: "stop",
              },
            ],
            usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
          })
        );
      } catch (e) {
        if (!res.headersSent) res.writeHead(500, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: { message: safeErrorMessage(e) } }));
      }
    });

    await new Promise<void>((resolve, reject) => {
      upstreamServer!.once("error", reject);
      upstreamServer!.listen(0, LOOPBACK_HOST, () => resolve());
    });
    const upstreamPort = (upstreamServer.address() as { port: number }).port;
    const upstreamBaseUrl = `http://${LOOPBACK_HOST}:${upstreamPort}/v1`;

    const { createChatPipelineHarness } =
      await import("../../tests/integration/_chatPipelineHarness.ts");
    const pr2BeforeNames = new Set(fs.readdirSync(os.tmpdir()));
    let h: PipelineHarness;
    try {
      h = await createChatPipelineHarness(harnessPrefix);
    } catch (harnessErr) {
      const leftover = findOwnedHarnessTempDirs(os.tmpdir(), harnessPrefix, pr2BeforeNames);
      extraOwnedTempDirs.push(...leftover);
      closePartialResources = async () => {
        const core = await import("../../src/lib/db/core.ts");
        core.resetDbInstance();
      };
      throw harnessErr;
    }
    pipelineHarness = h;
    innerDataDir = h.TEST_DATA_DIR;

    await h.seedConnection("openai", {
      name: "bench-local",
      apiKey: "bench-local-key",
      providerSpecificData: { baseUrl: upstreamBaseUrl },
    });
    const apiKey = await h.seedApiKey();
    await h.combosDb.createCombo({
      name: COMBO_NAME,
      strategy: "priority",
      models: ["openai/gpt-4o-mini", "openai/gpt-4.1-mini"],
    });

    const rl = await import("../../open-sse/services/rateLimitManager.ts");
    const { DEFAULT_RESILIENCE_SETTINGS } = await import("../../src/lib/resilience/settings.ts");
    await rl.initializeRateLimits();
    await rl.applyRequestQueueSettings({
      ...DEFAULT_RESILIENCE_SETTINGS.requestQueue,
      autoEnableApiKeyProviders: false,
      requestsPerMinute: 0,
      minTimeBetweenRequestsMs: 0,
      maxQueueDepth: 0,
    });

    const fixtures = selectFixtures(options.includeLongContext === true);
    const fixtureSummary = Object.entries(fixtures).map(([k, b]) => fixtureMeta(k, b));

    process.env.ENABLE_REQUEST_LOGS = "false";
    const ctrlUpStart = upstreamBodies.length;
    const ctrl = await h.handleChat(
      h.buildRequest({
        url: "http://localhost/v1/chat/completions",
        body: {
          model: SINGLE_MODEL,
          stream: false,
          messages: [{ role: "user", content: "Reply ok." }],
        },
      })
    );
    const ctrlText = await ctrl.text();
    const ctrlWin = inspectUpstreamWindow(upstreamBodies, ctrlUpStart, upstreamBodies.length);
    const ctrlBody = validateCompletionPayload(ctrlText);
    const positiveControl = {
      status: ctrl.status,
      upstreamCalls: ctrlWin.count,
      upstreamSha256: ctrlWin.hashes[0] ?? null,
      completionContent: ctrlBody.content,
      bodyPreview: ctrlText.slice(0, 80),
      ok: ctrl.status === 200 && ctrlWin.singleCallOk && ctrlBody.ok,
    };

    let bridgeUrl: string | null = null;
    if (options.layers.includes("http-route")) {
      const routeMod = await import("../../src/app/api/v1/chat/completions/route.ts");
      const localBridge = http.createServer(async (incoming, outgoing) => {
        try {
          const chunks: Buffer[] = [];
          for await (const c of incoming) chunks.push(Buffer.from(c));
          const headers = new Headers();
          for (const [k, v] of Object.entries(incoming.headers)) {
            const key = k.toLowerCase();
            if (key === "host" || key === "connection" || key === "content-length") continue;
            if (Array.isArray(v)) v.forEach((x) => headers.append(k, x));
            else if (v !== undefined) headers.set(k, v);
          }
          const webReq = new Request(
            `http://${LOOPBACK_HOST}${incoming.url || "/v1/chat/completions"}`,
            { method: incoming.method ?? "POST", headers, body: Buffer.concat(chunks) }
          );
          const webRes: Response = await routeMod.POST(webReq);
          const outHeaders: Record<string, string> = {};
          webRes.headers.forEach((v, k) => {
            const key = k.toLowerCase();
            if (key === "content-length" || key === "transfer-encoding" || key === "connection")
              return;
            outHeaders[k] = v;
          });
          outgoing.writeHead(webRes.status, outHeaders);
          outgoing.end(Buffer.from(await webRes.arrayBuffer()));
        } catch (e) {
          if (!outgoing.headersSent)
            outgoing.writeHead(500, { "content-type": "application/json" });
          outgoing.end(JSON.stringify({ error: { message: safeErrorMessage(e) } }));
        }
      });
      bridgeServer = localBridge;
      await new Promise<void>((resolve, reject) => {
        localBridge.once("error", reject);
        localBridge.listen(0, LOOPBACK_HOST, () => resolve());
      });
      const bridgePort = (localBridge.address() as { port: number }).port;
      bridgeUrl = `http://${LOOPBACK_HOST}:${bridgePort}/v1/chat/completions`;
    }

    const scenarios: Scenario[] = [];
    for (const layer of options.layers) {
      for (const fixtureName of Object.keys(fixtures)) {
        for (const log of ["off", "on"] as const) {
          scenarios.push({
            key: `${layer}:${fixtureName}:log-${log}`,
            layer,
            fixture: fixtureName,
            log,
          });
        }
      }
    }
    const payloadByFixture = new Map(
      Object.entries(fixtures).map(([k, v]) => [k, JSON.stringify(v)])
    );

    const send = async (
      layer: Layer,
      fixtureName: string,
      log: "off" | "on"
    ): Promise<SendResult> => {
      process.env.ENABLE_REQUEST_LOGS = log === "on" ? "true" : "false";
      const payload = payloadByFixture.get(fixtureName)!;
      const upStart = upstreamBodies.length;
      let status: number;
      let rawText: string;
      if (layer === "handler") {
        const r: Response = await h.handleChat(
          h.buildRequest({ url: "http://localhost/v1/chat/completions", body: payload })
        );
        status = r.status;
        rawText = await r.text();
      } else {
        const r = await previousFetch(bridgeUrl!, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${apiKey.key}`,
          },
          body: payload,
        });
        status = r.status;
        rawText = await r.text();
      }
      const upEnd = upstreamBodies.length;
      return {
        ...evaluateRequestOutcome(status, rawText, upstreamBodies.slice(upStart, upEnd)),
        upStart,
        upEnd,
      };
    };

    const db = new Database(path.join(innerDataDir!, "storage.sqlite"), { readonly: true });
    const maxRowid = () =>
      Number(
        (db.prepare("SELECT COALESCE(MAX(rowid), 0) AS m FROM call_logs").get() as { m: number }).m
      );
    const drainLogs = async () => {
      await drainPendingCallLogSaves((ms) => h.callLogsDb.waitForCallLogSaves(ms), 10_000, 150);
    };

    try {
      for (const layer of options.layers) {
        for (const fixtureName of Object.keys(fixtures)) {
          await drainLogs();
          const offStartRowid = maxRowid();
          const offRes = await send(layer, fixtureName, "off");
          await drainLogs();
          const splitRowid = maxRowid();
          const onRes = await send(layer, fixtureName, "on");
          await drainLogs();

          const rows = db
            .prepare("SELECT rowid, has_pipeline_details FROM call_logs WHERE rowid > ?")
            .all(offStartRowid) as Array<{ rowid: number; has_pipeline_details: number }>;
          const offEvidence = evaluateLogSwitchEvidence(
            "off",
            rows.filter((r) => r.rowid <= splitRowid)
          );
          const onEvidence = evaluateLogSwitchEvidence(
            "on",
            rows.filter((r) => r.rowid > splitRowid)
          );
          logSwitchChecks.push(
            {
              key: `${layer}:${fixtureName}:log-off`,
              logMode: "off",
              ...offEvidence,
              responseOk: offRes.ok,
              responseError: offRes.error ?? null,
              matches: offEvidence.matches && offRes.ok,
            },
            {
              key: `${layer}:${fixtureName}:log-on`,
              logMode: "on",
              ...onEvidence,
              responseOk: onRes.ok,
              responseError: onRes.error ?? null,
              matches: onEvidence.matches && onRes.ok,
            }
          );

          const offSlices = upstreamBodies.slice(offRes.upStart, offRes.upEnd);
          const onSlices = upstreamBodies.slice(onRes.upStart, onRes.upEnd);
          pairChecks.push({
            layer,
            fixture: fixtureName,
            ...evaluateOutboundPair(offSlices, onSlices, offRes.ok, onRes.ok),
          });
        }
      }
    } finally {
      db.close();
    }

    const warmupResults: Array<{ ok: boolean }> = [];
    const warmupFailures: Array<Record<string, unknown>> = [];
    for (let w = 0; w < options.warmup; w++) {
      for (const sc of scenarios) {
        const r = await send(sc.layer, sc.fixture, sc.log);
        warmupResults.push({ ok: r.ok });
        if (!r.ok) {
          warmupFailures.push({
            round: w,
            key: sc.key,
            status: r.status,
            upstreamCalls: r.upstreamCalls,
            error: r.error ?? null,
            responsePreview: r.responsePreview ?? null,
          });
        }
      }
    }
    await drainLogs();
    const warmupEvidence = evaluateWarmupEvidence(warmupResults, options.warmup * scenarios.length);
    const warmupDetail = {
      ...warmupEvidence,
      failures: warmupFailures,
    };

    const measureOne = async (sc: Scenario, round: number): Promise<Sample> => {
      const m0 = process.memoryUsage();
      const c0 = process.cpuUsage();
      const sampler = startMemorySamples(2);
      const t0 = performance.now();
      let r: SendResult | null = null;
      let thrown: unknown = null;
      try {
        r = await send(sc.layer, sc.fixture, sc.log);
      } catch (e) {
        thrown = e;
      }
      const t1 = performance.now();
      const c1 = process.cpuUsage(c0);
      const sampled = sampler.stop();
      const m1 = process.memoryUsage();
      const outcome = resolveSampleOutcome(r, thrown);
      const sample: Sample = {
        ...outcome,
        round,
        upstreamCalls: r ? r.upstreamCalls : null,
        upstreamSha256: r ? r.upstreamSha256 : null,
        completionContent: r ? r.completionContent : null,
        finishReason: r ? r.finishReason : null,
        wallMs: round3(t1 - t0),
        cpuUserMs: round3(c1.user / 1000),
        cpuSystemMs: round3(c1.system / 1000),
        gcCount: 0,
        gcDurationMs: 0,
        heapBeforeBytes: m0.heapUsed,
        heapAfterBytes: m1.heapUsed,
        netHeapBytes: m1.heapUsed - m0.heapUsed,
        peakSampledHeapBytes: Math.max(sampled.peakBytes, m0.heapUsed, m1.heapUsed),
        peakSampledRssBytes: Math.max(sampled.peakRss, m0.rss, m1.rss),
      };
      timedWindows.push({ sample, t0, t1 });
      return sample;
    };

    const samplesByScenario = new Map<string, Sample[]>();
    for (const sc of scenarios) samplesByScenario.set(sc.key, []);

    for (let i = 0; i < options.runs; i++) {
      for (const sc of scenarios) {
        samplesByScenario.get(sc.key)!.push(await measureOne(sc, i));
      }
    }
    await drainLogs();
    process.env.ENABLE_REQUEST_LOGS = "false";

    // Late GC observer callbacks deliver on later event-loop turns; their
    // entries still carry startTime inside the original sample window. Allow
    // those deliveries to arrive AFTER timing stopped, then attribute by
    // original [t0, t1] boundaries without extending any measured interval.
    await new Promise((r) => setTimeout(r, 50));
    await new Promise((r) => setImmediate(r));
    const gcFinalEntries = gc ? gc.stop() : [];
    const gcFinalStats = attributeGcWindows(
      gcFinalEntries,
      timedWindows.map((w) => ({ t0: w.t0, t1: w.t1 }))
    );
    for (let i = 0; i < timedWindows.length; i++) {
      const w = timedWindows[i];
      const s = gcFinalStats[i];
      if (w && s) {
        w.sample.gcCount = s.gcCount;
        w.sample.gcDurationMs = s.gcDurationMs;
      }
    }

    for (const sc of scenarios) {
      const samples = samplesByScenario.get(sc.key)!;
      const summary = summarizeSamples(samples);
      const gate = evaluateScenarioSamples(samples, options.runs);
      scenarioResults.push({
        key: sc.key,
        layer: sc.layer,
        fixture: sc.fixture,
        log: sc.log,
        expectedSamples: gate.expected,
        ok: gate.ok,
        summary,
        samples,
      });
    }

    finalPositiveControlOk = positiveControl.ok;
    finalLogSwitchOk = logSwitchChecks.length > 0 && logSwitchChecks.every((c) => c.matches);
    finalOutboundEquivalent = pairChecks.length > 0 && pairChecks.every((p) => p.ok);
    finalWarmupOk = warmupDetail.matches;
    finalAllSamplesOk = scenarioResults.length > 0 && scenarioResults.every((s) => s.ok === true);
    positiveControlDetail = positiveControl;
    warmupFinalDetail = warmupDetail;
    fixtureMetaList = fixtureSummary;
  } catch (e) {
    fatalError = safeErrorMessage(e);
  }

  const cleanupState = await executeCleanup({
    bridgeServer,
    upstreamServer,
    harnessCleanup: pipelineHarness ? () => pipelineHarness!.cleanup() : null,
    outerDataDir,
    innerDataDir,
    previousFetch,
    previousEnv,
    stopGc: gc
      ? () => {
          gc!.stop();
        }
      : null,
    extraOwnedTempDirs,
    closePartialResources,
    previousStdoutWrite,
  });

  const selfCheck = {
    positiveControlOk: finalPositiveControlOk,
    logSwitchOk: finalLogSwitchOk,
    outboundByteEquivalent: finalOutboundEquivalent,
    warmupOk: finalWarmupOk,
    allSamplesSucceeded: finalAllSamplesOk,
    nonLoopbackAttempts: nonLoopbackHosts.length,
    nonLoopbackHosts,
    positiveControl: positiveControlDetail,
    logSwitchChecks,
    outboundPairs: pairChecks,
    warmup: warmupFinalDetail,
  };

  const selfOk =
    fatalError === null &&
    selfCheck.positiveControlOk &&
    selfCheck.logSwitchOk &&
    selfCheck.outboundByteEquivalent &&
    selfCheck.warmupOk &&
    selfCheck.allSamplesSucceeded &&
    selfCheck.nonLoopbackAttempts === 0;

  return {
    schemaVersion: 2,
    kind: "local-chat-entry-bench",
    startedAt,
    finishedAt: new Date().toISOString(),
    nodeVersion: process.version,
    host: {
      cpuCount: os.cpus().length,
      platform: process.platform,
      arch: process.arch,
      loadavg1AtStart: round3(loadavg1),
      hostnameRecorded: false,
    },
    options: {
      runs: options.runs,
      warmup: options.warmup,
      layers: options.layers,
      includeLongContext: options.includeLongContext === true,
      concurrency: 1,
      schedule: "round-robin interleaved across scenarios; warmup rounds also interleaved",
      stream: false,
      pacing: "disabled (requestQueue minTimeBetweenRequestsMs=0, requestsPerMinute=0)",
      offlineConfig:
        "OMNIROUTE_DISABLE_BACKGROUND_SERVICES=true, MODELS_DEV_SYNC_ENABLED=false, OMNIROUTE_NO_UPDATE_NOTIFIER=1, OMNIROUTE_PROXY_ECHO_URL=loopback",
    },
    boundary: {
      handler: "direct handleChat(request) from src/sse/handlers/chat.ts",
      httpRoute:
        "loopback TCP HTTP client -> node:http adapter -> exported POST of src/app/api/v1/chat/completions/route.ts",
      fullServiceStack: false,
      fullServiceStackNotIncluded: [
        "next build / next start server and middleware (src/proxy.ts)",
        "TLS and production HTTP server tuning",
        "real provider or external gateway",
      ],
    },
    fixtureMeta: fixtureMetaList,
    fatalError,
    selfCheck,
    scenarios: scenarioResults,
    cleanup: cleanupState,
    limitations: {
      wallMs:
        "wall-clock client time per request; percentiles computed over successful samples only (small n -> p95 equals max); failed samples remain in samples and failures and force ok=false",
      cpu: "process.cpuUsage() delta for this Node process only; excludes upstream subprocesses (none here) and other host processes",
      gc: "Performance metrics are read from PerformanceObserver gc entries AFTER all timed windows complete and late observer callbacks have settled; entries are attributed by startTime to the original [t0, t1] window that contains it (timing intervals are never extended, and an entry outside all original windows is not assigned to any sample)",
      memory:
        "heapBeforeBytes/heapAfterBytes are process heapUsed snapshots before/after the awaited request (not process maxRSS); peakSampledHeapBytes and peakSampledRssBytes are max of 2ms-interval timer samples plus pre/post samples and can miss spikes between samples; RSS is whole-process (shared libs, stacks, native buffers) and is never summed per request; netHeapBytes is not retained heap",
      allocationBytes: "NOT_RUN (exact allocation bytes are not measured per request)",
    },
    ok: selfOk && cleanupState.ok,
  };
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return path.resolve(entry) === path.resolve(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

async function mainCli(): Promise<void> {
  let options: Options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (e) {
    process.exitCode = 2;
    await new Promise<void>((resolve) => {
      process.stderr.write(`[local-chat-bench] ${(e as Error).message}\n`, () => resolve());
    });
    return;
  }
  // Log writers can outlive runBench (the proxy log is flushed once a second). Keep them on
  // stderr until the process ends, so stdout carries only the report.
  const writeStdout = process.stdout.write.bind(process.stdout);
  process.stdout.write = process.stderr.write.bind(process.stderr);
  const report = await runBench(options);
  const json = JSON.stringify(report, null, 2) + "\n";
  if (options.out) {
    fs.mkdirSync(path.dirname(path.resolve(options.out)), { recursive: true });
    fs.writeFileSync(options.out, json, { encoding: "utf8", mode: 0o600 });
  }
  process.exitCode = report.ok ? 0 : 1;
  await new Promise<void>((resolve) => {
    writeStdout(json, () => resolve());
  });
}

if (isMainModule()) {
  await mainCli();
}
