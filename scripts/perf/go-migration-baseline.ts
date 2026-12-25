import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { buildIsolationEnv, runHttpBenchmarks } from "./go-migration-baseline/httpBench.ts";
import type { HotpathsBenchOutput } from "./go-migration-baseline/hotpathsBench.ts";
import {
  collectHostMetadata,
  renderBaselineMarkdown,
  round2,
  type BaselineReport,
  type ExistingProbeResult,
  type HotPathResult,
  type SqlitePragmaInfo,
} from "./go-migration-baseline/metrics.ts";

interface CliOptions {
  out: string | null;
  md: string | null;
  url: string | null;
  pid: number | null;
  inProcessHandlers: boolean;
  useDev: boolean;
  skipHttp: boolean;
  skipHotpaths: boolean;
  skipExistingProbes: boolean;
  httpN: number | null;
  messagesN: number | null;
  concurrency: number;
  hotpathScale: number;
  model: string | null;
  help: boolean;
}

const USAGE = `Usage: node --expose-gc --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/perf/go-migration-baseline.ts [flags]

  --out <path>              Write JSON report (default: migration/baseline-results.json)
  --md <path>               Write Markdown report (default: migration/BASELINE_BENCHMARKS.md)
  --url <baseUrl>           Target an already-running server (e.g., Go / next start --experimental-new-server)
  --pid <pid>               Target server PID for CPU/RSS sampling (with --url)
  --in-process-handlers     Run secondary handler-only diagnostic mode (not comparable to next start / Go)
  --use-dev                 Force scripts/dev/run-next.mjs dev even if .build/next/BUILD_ID exists
  --skip-http               Skip live HTTP/SSE benchmarks
  --skip-hotpaths           Skip internal hot-path microbenchmarks
  --skip-existing-probes    Skip test:heap, bench:heap-body, and bench:routing-events
  --http-n <n>              Override request count for JSON/SSE/models (default: 200)
  --messages-n <n>          Override request count for /v1/messages SSE (default: 100)
  --concurrency <c>         Concurrent client workers (default: 10)
  --hotpath-scale <f>       Scale factor for hot-path iteration counts (default: 1)
  --model <model>           Override model name sent to /v1/chat/completions and /v1/messages
  -h, --help                Show help`;

function requireVal(argv: readonly string[], i: number, flag: string): string {
  const val = argv[i + 1];
  if (!val || val.startsWith("--")) {
    throw new Error(`${flag} requires a value`);
  }
  return val;
}

function parsePositiveInt(raw: string, flag: string): number {
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) throw new Error(`${flag} must be a positive integer`);
  return n;
}

function parsePositiveNumber(raw: string, flag: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) throw new Error(`${flag} must be a positive number`);
  return n;
}

export function parseCliArgs(argv: readonly string[]): CliOptions {
  const opts: CliOptions = {
    out: "migration/baseline-results.json",
    md: "migration/BASELINE_BENCHMARKS.md",
    url: null,
    pid: null,
    inProcessHandlers: false,
    useDev: false,
    skipHttp: false,
    skipHotpaths: false,
    skipExistingProbes: false,
    httpN: null,
    messagesN: null,
    concurrency: 10,
    hotpathScale: 1,
    model: null,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    switch (flag) {
      case "--out":
        opts.out = requireVal(argv, i++, flag);
        break;
      case "--md":
        opts.md = requireVal(argv, i++, flag);
        break;
      case "--url": {
        const raw = requireVal(argv, i++, flag);
        if (!/^https?:\/\/[^\s/]+/.test(raw)) throw new Error("--url must be an http(s) URL");
        opts.url = raw.replace(/\/+$/, "");
        break;
      }
      case "--pid":
        opts.pid = parsePositiveInt(requireVal(argv, i++, flag), flag);
        break;
      case "--in-process-handlers":
        opts.inProcessHandlers = true;
        break;
      case "--use-dev":
        opts.useDev = true;
        break;
      case "--skip-http":
        opts.skipHttp = true;
        break;
      case "--skip-hotpaths":
        opts.skipHotpaths = true;
        break;
      case "--skip-existing-probes":
        opts.skipExistingProbes = true;
        break;
      case "--http-n":
        opts.httpN = parsePositiveInt(requireVal(argv, i++, flag), flag);
        break;
      case "--messages-n":
        opts.messagesN = parsePositiveInt(requireVal(argv, i++, flag), flag);
        break;
      case "--concurrency":
        opts.concurrency = parsePositiveInt(requireVal(argv, i++, flag), flag);
        break;
      case "--hotpath-scale":
        opts.hotpathScale = parsePositiveNumber(requireVal(argv, i++, flag), flag);
        break;
      case "--model":
        opts.model = requireVal(argv, i++, flag);
        break;
      case "-h":
      case "--help":
        opts.help = true;
        break;
      default:
        throw new Error(`Unknown flag: ${flag}`);
    }
  }
  return opts;
}

const MIB = 1024 * 1024;
const ROUTING_LINE =
  /^(.+?)\s+[\d,]+ ops in [\d.]+ms(?: \| ([\d.eE+-]+)µs\/op \| ([\d,]+) ops\/s| \(([\d.eE+-]+)µs\/op aggregate\))/;

function runNodeProbe(params: {
  args: string[];
  cwd: string;
  env: NodeJS.ProcessEnv;
  timeoutMs: number;
}): Promise<{
  exitCode: number | null;
  stdout: string;
  stderr: string;
  durationMs: number;
  timedOut: boolean;
}> {
  return new Promise((resolve, reject) => {
    const t0 = performance.now();
    const child = spawn(process.execPath, params.args, {
      cwd: params.cwd,
      env: params.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d: Buffer | string) => {
      stdout = (stdout + String(d)).slice(-500_000);
    });
    child.stderr.on("data", (d: Buffer | string) => {
      stderr = (stderr + String(d)).slice(-500_000);
    });
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, params.timeoutMs);

    child.once("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.once("close", (exitCode) => {
      clearTimeout(timer);
      resolve({
        exitCode,
        stdout,
        stderr,
        durationMs: performance.now() - t0,
        timedOut,
      });
    });
  });
}

function parseHeapGrowthOutput(output: string): { growthMB: number } | null {
  const m = /\[heap\] growth=(-?\d+(?:\.\d+)?)MB/.exec(output);
  return m ? { growthMB: Number(m[1]) } : null;
}

function parseHeapBodyOutput(output: string): Record<string, unknown> | null {
  const candidates: number[] = [];
  for (let i = 0; i < output.length; i++) {
    if (output[i] === "{" && (i === 0 || output[i - 1] === "\n")) {
      candidates.push(i);
    }
  }
  const endCandidates: number[] = [];
  for (let i = output.length - 1; i >= 0; i--) {
    if (output[i] === "}") {
      endCandidates.push(i);
    }
  }
  for (const start of candidates) {
    for (const end of endCandidates) {
      if (end <= start) break;
      try {
        const doc = JSON.parse(output.slice(start, end + 1)) as Record<string, unknown>;
        if (typeof doc.wireBytes === "number" && typeof doc.perRequestBytes === "number") {
          return {
            wireMiB: round2(doc.wireBytes / MIB),
            perRequestMiB: round2(doc.perRequestBytes / MIB),
            amplification: round2(doc.perRequestBytes / doc.wireBytes),
            concurrentEntryCloneMiB:
              typeof doc.concurrentEntryCloneBytes === "number"
                ? round2(doc.concurrentEntryCloneBytes / MIB)
                : null,
            raw: doc,
          };
        }
      } catch {
        /* continue scanning */
      }
    }
  }
  return null;
}

function parseRoutingEventsOutput(
  output: string
): { scenarios: Array<Record<string, unknown>> } | null {
  const scenarios: Array<Record<string, unknown>> = [];
  for (const line of output.split(/\r?\n/)) {
    const m = ROUTING_LINE.exec(line.trim());
    if (!m) continue;
    const us = Number(m[2] ?? m[4]);
    scenarios.push({
      name: m[1].trim(),
      usPerOp: Math.round(us * 1000) / 1000,
      opsPerSec: m[3] ? Number(m[3].replace(/,/g, "")) : null,
    });
  }
  return scenarios.length > 0 ? { scenarios } : null;
}

async function runExistingProbes(
  root: string,
  log: (msg: string) => void
): Promise<Record<string, ExistingProbeResult>> {
  const probes: Record<string, ExistingProbeResult> = {};
  const probeRootDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-go-probes-"));

  try {
    const makeEnv = (sub: string): NodeJS.ProcessEnv => {
      const dir = path.join(probeRootDir, sub);
      fs.mkdirSync(dir, { recursive: true });
      const env: NodeJS.ProcessEnv = { ...process.env, ...buildIsolationEnv(dir), NO_COLOR: "1" };
      delete env.REDIS_URL;
      delete env.OMNIROUTE_API_KEY;
      return env;
    };

    log("[probes] Running test:heap (500-stream SSE heap growth)...");
    const heapRes = await runNodeProbe({
      cwd: root,
      env: makeEnv("heap-growth"),
      timeoutMs: 5 * 60_000,
      args: [
        "--expose-gc",
        "--import",
        "tsx/esm",
        "--import",
        "./open-sse/utils/setupPolyfill.ts",
        "--import",
        "./tests/_setup/isolateDataDir.ts",
        "--test",
        "--test-force-exit",
        "tests/integration/heap-growth.test.ts",
      ],
    });
    const heapParsed = parseHeapGrowthOutput(`${heapRes.stdout}\n${heapRes.stderr}`);
    probes.heapGrowth = {
      status: heapRes.timedOut ? "skipped" : heapRes.exitCode === 0 && heapParsed ? "ok" : "failed",
      durationMs: Math.round(heapRes.durationMs),
      summary: heapParsed
        ? `heap growth ${heapParsed.growthMB} MB after 500 SSE streams (ceiling 20 MB)`
        : `exit ${heapRes.exitCode ?? "timeout"}`,
      raw: heapParsed ?? {
        stdoutTail: heapRes.stdout.slice(-1000),
        stderrTail: heapRes.stderr.slice(-1000),
      },
    };

    log("[probes] Running bench:heap-body --json...");
    const bodyRes = await runNodeProbe({
      cwd: root,
      env: makeEnv("heap-body"),
      timeoutMs: 3 * 60_000,
      args: ["--expose-gc", "--import", "tsx/esm", "scripts/perf/request-body-heap.ts", "--json"],
    });
    const bodyParsed =
      parseHeapBodyOutput(bodyRes.stdout) ??
      parseHeapBodyOutput(`${bodyRes.stdout}\n${bodyRes.stderr}`);
    const bodyOnlyWinCleanupEperm =
      bodyParsed !== null &&
      bodyRes.exitCode === 1 &&
      bodyRes.stderr.includes("EPERM") &&
      bodyRes.stderr.includes("request-body-heap.ts");
    const bodyOk =
      !bodyRes.timedOut &&
      bodyParsed !== null &&
      (bodyRes.exitCode === 0 || bodyOnlyWinCleanupEperm);
    probes.heapBody = {
      status: bodyRes.timedOut ? "skipped" : bodyOk ? "ok" : "failed",
      durationMs: Math.round(bodyRes.durationMs),
      summary: bodyParsed
        ? `${String(bodyParsed.perRequestMiB)} MiB retained per request for ${String(bodyParsed.wireMiB)} MiB body (${String(bodyParsed.amplification)}x wire)${bodyOnlyWinCleanupEperm ? " [Windows temp rmSync EPERM after JSON output]" : ""}`
        : `exit ${bodyRes.exitCode ?? "timeout"}`,
      raw: bodyParsed ?? {
        stdoutTail: bodyRes.stdout.slice(-1000),
        stderrTail: bodyRes.stderr.slice(-1000),
      },
    };

    log("[probes] Running bench:routing-events...");
    const routingRes = await runNodeProbe({
      cwd: root,
      env: makeEnv("routing-events"),
      timeoutMs: 3 * 60_000,
      args: ["--import", "tsx/esm", "scripts/perf/routing-events-bench.ts"],
    });
    const routingParsed = parseRoutingEventsOutput(`${routingRes.stdout}\n${routingRes.stderr}`);
    probes.routingEvents = {
      status: routingRes.timedOut
        ? "skipped"
        : routingRes.exitCode === 0 && routingParsed
          ? "ok"
          : "failed",
      durationMs: Math.round(routingRes.durationMs),
      summary: routingParsed
        ? routingParsed.scenarios
            .map((s) => `${String(s.name)}: ${String(s.usPerOp)} µs/op`)
            .join("; ")
        : `exit ${routingRes.exitCode ?? "timeout"}`,
      raw: routingParsed ?? {
        stdoutTail: routingRes.stdout.slice(-1000),
        stderrTail: routingRes.stderr.slice(-1000),
      },
    };
  } finally {
    fs.rmSync(probeRootDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }

  return probes;
}

async function runHotpathsInChild(params: {
  root: string;
  dataDir: string;
  scale: number;
}): Promise<HotpathsBenchOutput> {
  const selfDir = path.dirname(fileURLToPath(import.meta.url));
  const hotpathsScript = path.join(selfDir, "go-migration-baseline", "hotpathsBench.ts");
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    ...buildIsolationEnv(params.dataDir),
    NO_COLOR: "1",
  };
  delete childEnv.REDIS_URL;
  delete childEnv.OMNIROUTE_API_KEY;
  delete childEnv.ROUTER_API_KEY;
  delete childEnv.SQLITE_FILE;

  const res = await runNodeProbe({
    cwd: params.root,
    env: childEnv,
    timeoutMs: 5 * 60_000,
    args: [
      "--expose-gc",
      "--import",
      "tsx/esm",
      "--import",
      "./open-sse/utils/setupPolyfill.ts",
      hotpathsScript,
      "--json",
      "--scale",
      String(params.scale),
    ],
  });

  if (res.exitCode !== 0) {
    throw new Error(
      `hotpathsBench child failed (exit=${res.exitCode ?? "timeout"}): ${res.stderr.slice(-1500)}`
    );
  }
  const beginMarker = "__HOTPATHS_JSON_BEGIN__";
  const endMarker = "__HOTPATHS_JSON_END__";
  const start = res.stdout.indexOf(beginMarker);
  const end = res.stdout.lastIndexOf(endMarker);
  if (start === -1 || end === -1 || end <= start) {
    throw new Error(
      `hotpathsBench child did not emit JSON markers. stdout=${res.stdout.slice(-1000)}`
    );
  }
  return JSON.parse(res.stdout.slice(start + beginMarker.length, end)) as HotpathsBenchOutput;
}

async function main(): Promise<void> {
  let options: CliOptions;
  try {
    options = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(
      `[go-migration-baseline] ${err instanceof Error ? err.message : String(err)}\n\n${USAGE}`
    );
    process.exit(2);
  }
  if (options.help) {
    console.log(USAGE);
    return;
  }

  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const log = (msg: string) => console.error(`[baseline] ${msg}`);
  const hotpathDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-go-baseline-"));

  let sqlitePragmas: SqlitePragmaInfo | null = null;
  let hotPaths: Record<string, Record<string, HotPathResult>> = {};
  let serverMode = options.skipHttp ? "hotpaths-only" : "unknown";
  let httpEndpoints: BaselineReport["httpEndpoints"] = {};
  let diagnosticHttpEndpoints: BaselineReport["diagnosticHttpEndpoints"];
  let existingProbes: Record<string, ExistingProbeResult> = {};

  try {
    if (!options.skipHttp) {
      const httpResult = await runHttpBenchmarks({
        root,
        url: options.url,
        pid: options.pid,
        inProcessHandlers: options.inProcessHandlers,
        useDev: options.useDev,
        httpN: options.httpN,
        messagesN: options.messagesN,
        concurrency: options.concurrency,
        model: options.model ?? undefined,
        log,
      });
      serverMode = httpResult.serverMode;
      httpEndpoints = httpResult.httpEndpoints;
      diagnosticHttpEndpoints = httpResult.diagnosticHttpEndpoints;
    }

    if (!options.skipHotpaths) {
      log(`Running hot-path microbenchmarks in isolated child DATA_DIR=${hotpathDataDir}...`);
      const hotResult = await runHotpathsInChild({
        root,
        dataDir: hotpathDataDir,
        scale: options.hotpathScale,
      });
      sqlitePragmas = hotResult.sqlitePragmas;
      hotPaths = hotResult.hotPaths;
    }

    if (!options.skipExistingProbes) {
      existingProbes = await runExistingProbes(root, log);
    }

    const command =
      "node --expose-gc --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/perf/go-migration-baseline.ts " +
      process.argv.slice(2).join(" ");

    const report: BaselineReport = {
      metadata: collectHostMetadata({
        cwd: root,
        command: command.trim(),
        options: {
          url: options.url,
          pid: options.pid,
          inProcessHandlers: options.inProcessHandlers,
          useDev: options.useDev,
          httpN: options.httpN ?? 200,
          messagesN: options.messagesN ?? 100,
          concurrency: options.concurrency,
          hotpathScale: options.hotpathScale,
          skipHttp: options.skipHttp,
          skipHotpaths: options.skipHotpaths,
          skipExistingProbes: options.skipExistingProbes,
        },
        serverMode,
      }),
      sqlitePragmas,
      httpEndpoints,
      ...(diagnosticHttpEndpoints ? { diagnosticHttpEndpoints } : {}),
      hotPaths,
      existingProbes,
    };

    const jsonText = JSON.stringify(report, null, 2) + "\n";
    if (options.out) {
      const outPath = path.resolve(root, options.out);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, jsonText, "utf8");
      log(`Wrote JSON report: ${outPath}`);
    }

    const mdText = renderBaselineMarkdown(report);
    if (options.md) {
      const mdPath = path.resolve(root, options.md);
      fs.mkdirSync(path.dirname(mdPath), { recursive: true });
      fs.writeFileSync(mdPath, mdText, "utf8");
      log(`Wrote Markdown report: ${mdPath}`);
    }

    if (!options.out && !options.md) {
      process.stdout.write(jsonText);
    }
  } finally {
    try {
      const core = await import("../../src/lib/db/core.ts");
      core.resetDbInstance();
    } catch {
      /* ignore */
    }
    fs.rmSync(hotpathDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isDirectRun) {
  main().catch((err) => {
    console.error(`[go-migration-baseline] fatal:`, err);
    process.exit(1);
  });
}
