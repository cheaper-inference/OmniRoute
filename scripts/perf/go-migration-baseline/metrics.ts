import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import { promisify } from "node:util";

let cachedClkTck: number | null = null;
function getLinuxClkTck(): number {
  if (cachedClkTck !== null) return cachedClkTck;
  try {
    const out = execFileSync("getconf", ["CLK_TCK"], { encoding: "utf8", timeout: 1000 }).trim();
    const parsed = Number(out);
    cachedClkTck = Number.isFinite(parsed) && parsed > 0 ? parsed : 100;
  } catch {
    cachedClkTck = 100;
  }
  return cachedClkTck;
}

const execFileAsync = promisify(execFile);
const MIB = 1024 * 1024;

export interface LatencySummary {
  min: number;
  p50: number;
  p95: number;
  p99: number;
  max: number;
}

export interface CpuMetrics {
  userMs: number;
  systemMs: number;
  totalMs: number;
  perReqMs: number;
  source: string;
}

export interface MemoryMetricsMB {
  rssBefore: number;
  rssAfter: number;
  rssPeak: number;
  heapUsedBefore?: number;
  heapUsedAfter?: number;
  heapTotalAfter?: number;
  externalAfter?: number;
  heapDeltaMB?: number;
}

export interface HttpScenarioResult {
  mode: string;
  reqCount: number;
  concurrency: number;
  durationMs: number;
  throughputRps: number;
  errors: number;
  latencyMs: LatencySummary;
  ttftMs?: LatencySummary;
  interChunkMs?: LatencySummary;
  cpu: CpuMetrics;
  memoryMB: MemoryMetricsMB;
  note?: string;
}

export interface HotPathResult {
  iterations: number;
  durationMs: number;
  opsPerSec: number;
  latencyUs: LatencySummary;
  cpu: CpuMetrics;
  memoryMB: MemoryMetricsMB;
}

export interface ExistingProbeResult {
  status: "ok" | "skipped" | "failed";
  durationMs: number;
  summary: string;
  raw?: unknown;
}

export interface SqlitePragmaInfo {
  driver: string;
  journalMode: string;
  busyTimeoutMs: number;
  synchronous: string | number;
  autoVacuum: string | number;
}

export interface BaselineMetadata {
  generatedAt: string;
  gitSha: string;
  nodeVersion: string;
  platform: string;
  arch: string;
  cpuModel: string;
  cpuCount: number;
  totalMemMB: number;
  command: string;
  options: Record<string, unknown>;
  serverMode: string;
}

export interface BaselineReport {
  metadata: BaselineMetadata;
  sqlitePragmas: SqlitePragmaInfo | null;
  httpEndpoints: Record<string, HttpScenarioResult>;
  diagnosticHttpEndpoints?: Record<string, HttpScenarioResult>;
  hotPaths: Record<string, Record<string, HotPathResult>>;
  existingProbes: Record<string, ExistingProbeResult>;
}

export interface ProcessSample {
  userMs: number;
  systemMs: number;
  totalMs: number;
  rssMB: number;
  source: string;
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

export function percentile(sorted: readonly number[], p: number): number {
  if (sorted.length === 0) return 0;
  const rank = Math.max(1, Math.ceil((p / 100) * sorted.length - 1e-9));
  return sorted[Math.min(rank, sorted.length) - 1];
}

export function summarizeLatency(samples: readonly number[]): LatencySummary {
  if (samples.length === 0) {
    return { min: 0, p50: 0, p95: 0, p99: 0, max: 0 };
  }
  const sorted = [...samples].sort((a, b) => a - b);
  return {
    min: round3(sorted[0]),
    p50: round3(percentile(sorted, 50)),
    p95: round3(percentile(sorted, 95)),
    p99: round3(percentile(sorted, 99)),
    max: round3(sorted[sorted.length - 1]),
  };
}

export function readGitSha(cwd: string): string {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

export function collectHostMetadata(params: {
  cwd: string;
  command: string;
  options: Record<string, unknown>;
  serverMode: string;
}): BaselineMetadata {
  const cpus = os.cpus();
  return {
    generatedAt: new Date().toISOString(),
    gitSha: readGitSha(params.cwd),
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    cpuModel: cpus[0]?.model?.trim() || "unknown",
    cpuCount: cpus.length,
    totalMemMB: Math.round(os.totalmem() / MIB),
    command: params.command,
    options: params.options,
    serverMode: params.serverMode,
  };
}

export function sampleSelfProcess(): {
  cpuUsage: NodeJS.CpuUsage;
  rssMB: number;
  heapUsedMB: number;
  heapTotalMB: number;
  externalMB: number;
} {
  const mem = process.memoryUsage();
  return {
    cpuUsage: process.cpuUsage(),
    rssMB: round2(mem.rss / MIB),
    heapUsedMB: round2(mem.heapUsed / MIB),
    heapTotalMB: round2(mem.heapTotal / MIB),
    externalMB: round2(mem.external / MIB),
  };
}

export function computeSelfCpuDelta(
  before: NodeJS.CpuUsage,
  after: NodeJS.CpuUsage,
  opCount: number
): CpuMetrics {
  const userMs = round3((after.user - before.user) / 1000);
  const systemMs = round3((after.system - before.system) / 1000);
  const totalMs = round3(userMs + systemMs);
  return {
    userMs,
    systemMs,
    totalMs,
    perReqMs: opCount > 0 ? round3(totalMs / opCount) : 0,
    source: "process.cpuUsage",
  };
}

function parsePosixTimeToMs(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  // Format: [[DD-]HH:]MM:SS(.ms)?
  const daySplit = trimmed.split("-");
  let days = 0;
  let timePart = trimmed;
  if (daySplit.length === 2) {
    days = Number(daySplit[0]) || 0;
    timePart = daySplit[1];
  }
  const parts = timePart.split(":").map(Number);
  if (parts.some((v) => !Number.isFinite(v))) return 0;
  let seconds = 0;
  if (parts.length === 3) {
    seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    seconds = parts[0] * 60 + parts[1];
  } else if (parts.length === 1) {
    seconds = parts[0];
  }
  return (days * 86400 + seconds) * 1000;
}

export async function sampleExternalProcess(
  pid: number | null | undefined
): Promise<ProcessSample | null> {
  if (!pid || !Number.isInteger(pid) || pid <= 0) return null;
  if (pid === process.pid) {
    const cpu = process.cpuUsage();
    const mem = process.memoryUsage();
    const userMs = round3(cpu.user / 1000);
    const systemMs = round3(cpu.system / 1000);
    return {
      userMs,
      systemMs,
      totalMs: round3(userMs + systemMs),
      rssMB: round2(mem.rss / MIB),
      source: "process.cpuUsage",
    };
  }

  if (process.platform === "win32") {
    try {
      const script = [
        `$p = Get-Process -Id ${pid} -ErrorAction SilentlyContinue`,
        `if ($p) {`,
        `  $u = [math]::Round($p.UserProcessorTime.TotalMilliseconds, 3)`,
        `  $t = [math]::Round($p.TotalProcessorTime.TotalMilliseconds, 3)`,
        `  $r = [math]::Round($p.WorkingSet64 / 1MB, 2)`,
        `  Write-Output "$u|$t|$r"`,
        `}`,
      ].join("; ");
      const { stdout } = await execFileAsync(
        "powershell.exe",
        ["-NoProfile", "-NonInteractive", "-Command", script],
        { timeout: 5000, windowsHide: true }
      );
      const line = stdout.trim().split(/\r?\n/).pop()?.trim() ?? "";
      if (!line) return null;
      const [userStr, totalStr, rssStr] = line.split("|");
      const userMs = Number(userStr);
      const totalMs = Number(totalStr);
      const rssMB = Number(rssStr);
      if (!Number.isFinite(totalMs) || !Number.isFinite(rssMB)) return null;
      const safeUser = Number.isFinite(userMs) ? userMs : 0;
      return {
        userMs: round3(safeUser),
        systemMs: round3(Math.max(0, totalMs - safeUser)),
        totalMs: round3(totalMs),
        rssMB: round2(rssMB),
        source: "powershell:Get-Process",
      };
    } catch {
      return null;
    }
  }

  if (process.platform === "linux") {
    try {
      const statRaw = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
      const closeParen = statRaw.lastIndexOf(")");
      if (closeParen !== -1) {
        const fields = statRaw
          .slice(closeParen + 2)
          .trim()
          .split(/\s+/);
        // After ") ", field index 11 is utime (14th overall), 12 is stime (15th overall).
        const utimeTicks = Number(fields[11]);
        const stimeTicks = Number(fields[12]);
        const clkTck = getLinuxClkTck();
        if (Number.isFinite(utimeTicks) && Number.isFinite(stimeTicks)) {
          const userMs = (utimeTicks / clkTck) * 1000;
          const systemMs = (stimeTicks / clkTck) * 1000;
          let rssKB = 0;
          try {
            const statusRaw = fs.readFileSync(`/proc/${pid}/status`, "utf8");
            const rssMatch = /^VmRSS:\s*(\d+)\s*kB$/m.exec(statusRaw);
            if (rssMatch) rssKB = Number(rssMatch[1]);
          } catch {
            // Leave rssKB as 0 if status file is unreadable.
          }
          return {
            userMs: round3(userMs),
            systemMs: round3(systemMs),
            totalMs: round3(userMs + systemMs),
            rssMB: round2(rssKB / 1024),
            source: "procfs",
          };
        }
      }
    } catch {
      // Fall through to ps fallback if /proc/<pid>/stat is unavailable.
    }
  }

  try {
    const { stdout } = await execFileAsync("ps", ["-p", String(pid), "-o", "cputime=,rss="], {
      timeout: 3000,
    });
    const line = stdout.trim();
    if (!line) return null;
    const match = /^(\S+)\s+(\d+)$/.exec(line);
    if (!match) return null;
    const totalMs = parsePosixTimeToMs(match[1]);
    const rssMB = round2((Number(match[2]) * 1024) / MIB);
    return {
      userMs: round3(totalMs),
      systemMs: 0,
      totalMs: round3(totalMs),
      rssMB,
      source: "ps",
    };
  } catch {
    return null;
  }
}

export function computeExternalCpuDelta(
  before: ProcessSample | null,
  after: ProcessSample | null,
  reqCount: number
): CpuMetrics {
  if (!before || !after) {
    return { userMs: 0, systemMs: 0, totalMs: 0, perReqMs: 0, source: "unavailable" };
  }
  const userMs = round3(Math.max(0, after.userMs - before.userMs));
  const systemMs = round3(Math.max(0, after.systemMs - before.systemMs));
  const totalMs = round3(Math.max(0, after.totalMs - before.totalMs));
  return {
    userMs,
    systemMs,
    totalMs,
    perReqMs: reqCount > 0 ? round3(totalMs / reqCount) : 0,
    source: after.source,
  };
}

function fmtLatencyRow(l?: LatencySummary): string {
  if (!l) return "-";
  return `${l.p50} / ${l.p95} / ${l.p99}`;
}

function fmtMb(n?: number): string {
  return typeof n === "number" && Number.isFinite(n) ? `${n.toFixed(2)}` : "-";
}

export function renderBaselineMarkdown(report: BaselineReport): string {
  const m = report.metadata;
  const lines: string[] = [
    "# OmniRoute TS/JS Baseline Benchmarks (Pre-Go Migration)",
    "",
    "> Reproducible baseline captured prior to any Next.js 16.5 → Go migration changes.",
    "",
    "## 1. Environment & Run Metadata",
    "",
    `- **Generated:** \`${m.generatedAt}\``,
    `- **Git SHA:** \`${m.gitSha}\``,
    `- **Node.js:** \`${m.nodeVersion}\``,
    `- **OS / Arch:** \`${m.platform} / ${m.arch}\``,
    `- **CPU:** \`${m.cpuModel}\` (${m.cpuCount} logical cores)`,
    `- **Host RAM:** ${m.totalMemMB} MB`,
    `- **Server Mode:** \`${m.serverMode}\``,
    `- **Command:** \`${m.command}\``,
    "",
  ];

  if (report.sqlitePragmas) {
    const p = report.sqlitePragmas;
    lines.push(
      "## 2. SQLite WAL & PRAGMA Verification",
      "",
      "| Driver | `journal_mode` | `busy_timeout` (ms) | `synchronous` | `auto_vacuum` |",
      "| :--- | :--- | ---: | :--- | :--- |",
      `| \`${p.driver}\` | \`${p.journalMode}\` | ${p.busyTimeoutMs} | \`${p.synchronous}\` | \`${p.autoVacuum}\` |`,
      ""
    );
    if (p.busyTimeoutMs < 5000) {
      lines.push(
        `> **Rulebook §0 Rule 6 / §3.5 Note:** Current \`busy_timeout\` is \`${p.busyTimeoutMs}ms\` (\`src/lib/db/core.ts\`). Must be raised to \`5000ms\` in both Node.js and Go before concurrent dual-process writes.`,
        ""
      );
    }
  }

  lines.push("## 3. Live HTTP/SSE Proxy Endpoints (3-Process Isolated)", "");
  const httpEntries = Object.entries(report.httpEndpoints);
  if (httpEntries.length === 0) {
    lines.push("_No HTTP endpoint scenarios recorded in this run._", "");
  } else {
    lines.push(
      "| Scenario | Mode | N (C) | Throughput (req/s) | Errors | Latency p50/p95/p99 (ms) | TTFT p50/p95/p99 (ms) | Inter-Chunk p50/p95/p99 (ms) | Server CPU (ms) | CPU/req (ms) | Server RSS before→after (peak) MB |",
      "| :--- | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
    );
    for (const [name, s] of httpEntries) {
      lines.push(
        `| \`${name}\` | \`${s.mode}\` | ${s.reqCount} (${s.concurrency}) | ${s.throughputRps.toFixed(2)} | ${s.errors} | ${fmtLatencyRow(s.latencyMs)} | ${fmtLatencyRow(s.ttftMs)} | ${fmtLatencyRow(s.interChunkMs)} | ${s.cpu.totalMs.toFixed(1)} | ${s.cpu.perReqMs.toFixed(3)} | ${fmtMb(s.memoryMB.rssBefore)}→${fmtMb(s.memoryMB.rssAfter)} (${fmtMb(s.memoryMB.rssPeak)}) |`
      );
    }
    lines.push("");
  }

  if (report.diagnosticHttpEndpoints && Object.keys(report.diagnosticHttpEndpoints).length > 0) {
    lines.push(
      "### 3.1 Secondary Diagnostic Mode (`--in-process-handlers`)",
      "",
      "> **Diagnostic Only — Do NOT compare directly against `--url` / `next start` Go benchmarks.** Bypasses `src/proxy.ts`, Next.js App Router, and `scripts/dev/run-next.mjs`, and omits `/v1/models` (`after()` requires Next `AsyncLocalStorage`).",
      "",
      "| Scenario | Mode | N (C) | Throughput (req/s) | Errors | Latency p50/p95/p99 (ms) | TTFT p50/p95/p99 (ms) | CPU (ms) | CPU/req (ms) | RSS (MB) |",
      "| :--- | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
    );
    for (const [name, s] of Object.entries(report.diagnosticHttpEndpoints)) {
      lines.push(
        `| \`${name}\` | \`${s.mode}\` | ${s.reqCount} (${s.concurrency}) | ${s.throughputRps.toFixed(2)} | ${s.errors} | ${fmtLatencyRow(s.latencyMs)} | ${fmtLatencyRow(s.ttftMs)} | ${s.cpu.totalMs.toFixed(1)} | ${s.cpu.perReqMs.toFixed(3)} | ${fmtMb(s.memoryMB.rssAfter)} |`
      );
    }
    lines.push("");
  }

  // Rulebook §1.2 Go comparison table
  const json200 =
    report.httpEndpoints.chat_completions_json_200 ??
    report.httpEndpoints.chat_completions_json_200_seq;
  const sse200 =
    report.httpEndpoints.chat_completions_sse_200 ??
    report.httpEndpoints.chat_completions_sse_200_seq;
  lines.push(
    "## 4. Rulebook §1.2 Side-by-Side Comparison Template",
    "",
    "| Metric | TS/JS Baseline (`" +
      m.serverMode +
      "`) | Post-Migration Go (`route.go` / `next start --experimental-new-server`) | Rulebook §1.2 Reference Target |",
    "| :--- | ---: | :--- | :--- |",
    `| **200 JSON Chat Requests — Cumulative Active CPU** | ${json200 ? `${json200.cpu.totalMs.toFixed(1)} ms (${json200.cpu.perReqMs.toFixed(3)} ms/req)` : "N/A"} | _TBD_ | -81% cumulative CPU vs Node \`route.ts\` |`,
    `| **200 JSON Chat Requests — Throughput** | ${json200 ? `${json200.throughputRps.toFixed(2)} req/s` : "N/A"} | _TBD_ | 4.3× higher on direct Go \`next start\` |`,
    `| **200 JSON Chat Requests — p99 Latency** | ${json200 ? `${json200.latencyMs.p99.toFixed(2)} ms` : "N/A"} | _TBD_ | -59% p99 latency |`,
    `| **200 SSE Chat Requests — TTFT p50 / p99** | ${sse200?.ttftMs ? `${sse200.ttftMs.p50.toFixed(2)} / ${sse200.ttftMs.p99.toFixed(2)} ms` : "N/A"} | _TBD_ | Zero-buffering \`bufio.ReaderSize\` + \`http.Flusher\` |`,
    `| **200 SSE Chat Requests — Cumulative Active CPU** | ${sse200 ? `${sse200.cpu.totalMs.toFixed(1)} ms (${sse200.cpu.perReqMs.toFixed(3)} ms/req)` : "N/A"} | _TBD_ | Reduced GC / event-loop overhead |`,
    `| **Server RSS Memory (post-run)** | ${sse200 ? `${fmtMb(sse200.memoryMB.rssAfter)} MB (peak ${fmtMb(sse200.memoryMB.rssPeak)} MB)` : json200 ? `${fmtMb(json200.memoryMB.rssAfter)} MB` : "N/A"} | _TBD_ | Lower steady-state RSS |`,
    ""
  );

  lines.push("## 5. Core Internal Hot Paths (In-Process Microbenchmarks)", "");
  for (const [subsystem, cases] of Object.entries(report.hotPaths)) {
    lines.push(
      `### 5.${Object.keys(report.hotPaths).indexOf(subsystem) + 1} \`${subsystem}\``,
      "",
      "| Case | Iterations | Throughput (ops/s) | Latency p50/p95/p99 (µs) | CPU Total (ms) | CPU/op (ms) | Heap Delta (MB) |",
      "| :--- | ---: | ---: | ---: | ---: | ---: | ---: |"
    );
    for (const [caseName, r] of Object.entries(cases)) {
      lines.push(
        `| \`${caseName}\` | ${r.iterations} | ${r.opsPerSec.toFixed(1)} | ${fmtLatencyRow(r.latencyUs)} | ${r.cpu.totalMs.toFixed(2)} | ${r.cpu.perReqMs.toFixed(4)} | ${fmtMb(r.memoryMB.heapDeltaMB)} |`
      );
    }
    lines.push("");
  }

  lines.push("## 6. Existing Repository Perf Probes", "");
  const probeEntries = Object.entries(report.existingProbes);
  if (probeEntries.length === 0) {
    lines.push("_Skipped (`--skip-existing-probes`)._", "");
  } else {
    lines.push("| Probe | Status | Duration (ms) | Summary |", "| :--- | :--- | ---: | :--- |");
    for (const [name, p] of probeEntries) {
      lines.push(
        `| \`${name}\` | \`${p.status}\` | ${p.durationMs.toFixed(0)} | ${p.summary.replace(/\|/g, "\\|")} |`
      );
    }
    lines.push("");
  }

  lines.push(
    "## 7. Exact Reproduction Commands",
    "",
    "### Pre-Migration TS/JS Baseline (Full Suite)",
    "",
    "Builds `.build/next` if testing `next start` (or pass `--use-dev` to force `scripts/dev/run-next.mjs dev`), then runs:",
    "",
    "```bash",
    "node --expose-gc --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/perf/go-migration-baseline.ts --out migration/baseline-results.json --md migration/BASELINE_BENCHMARKS.md",
    "```",
    "",
    "> **Note:** The suite sets `RATE_LIMIT_AUTO_ENABLE=false` and `resilienceSettings.requestQueue.autoEnableApiKeyProviders=false` inside the isolated temp `DATA_DIR` so synthetic API-key safety-net throttling (`DEFAULT_API_LIMITS`: 60 RPM / 350ms gap) does not artificially cap local `127.0.0.1` proxy throughput.",
    "",
    "### Post-Migration Comparison Against Live Go / `next start --experimental-new-server`",
    "",
    "1. Start the standalone mock upstream in one terminal:",
    "```bash",
    "node --import tsx/esm scripts/perf/go-migration-baseline/mockUpstream.ts",
    "```",
    "2. Boot the target OmniRoute server (`next start --experimental-new-server` or standalone Go binary) with `RATE_LIMIT_AUTO_ENABLE=false` and seeded against the printed mock URL, note its PID, then run:",
    "```bash",
    "node --expose-gc --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/perf/go-migration-baseline.ts --url http://127.0.0.1:20128 --pid <SERVER_PID> --skip-hotpaths --skip-existing-probes --out migration/post-migration-results.json --md migration/POST_MIGRATION_BENCHMARKS.md",
    "```",
    ""
  );

  return lines.join("\n");
}
