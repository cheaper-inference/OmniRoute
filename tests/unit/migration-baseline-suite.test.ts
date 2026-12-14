import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { parseCliArgs } from "../../scripts/perf/go-migration-baseline.ts";
import {
  collectHostMetadata,
  computeExternalCpuDelta,
  computeSelfCpuDelta,
  renderBaselineMarkdown,
  summarizeLatency,
  type BaselineReport,
} from "../../scripts/perf/go-migration-baseline/metrics.ts";
import {
  startMockUpstreamServer,
  type StartedMockUpstream,
} from "../../scripts/perf/go-migration-baseline/mockUpstream.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

let mockServer: StartedMockUpstream | null = null;

test.before(async () => {
  mockServer = await startMockUpstreamServer({ port: 0, chunkDelayMs: 0 });
});

test.after(async () => {
  if (mockServer) {
    await mockServer.close();
    mockServer = null;
  }
});

test("metrics: summarizeLatency computes min, p50, p95, p99, max accurately", () => {
  const empty = summarizeLatency([]);
  assert.deepEqual(empty, { min: 0, p50: 0, p95: 0, p99: 0, max: 0 });

  const samples = Array.from({ length: 100 }, (_, i) => i + 1);
  const summary = summarizeLatency(samples);
  assert.equal(summary.min, 1);
  assert.equal(summary.p50, 50);
  assert.equal(summary.p95, 95);
  assert.equal(summary.p99, 99);
  assert.equal(summary.max, 100);
});

test("metrics: computeSelfCpuDelta and computeExternalCpuDelta compute non-negative per-req CPU", () => {
  const selfDelta = computeSelfCpuDelta(
    { user: 10_000, system: 2_000 },
    { user: 30_000, system: 6_000 },
    200
  );
  assert.equal(selfDelta.userMs, 20);
  assert.equal(selfDelta.systemMs, 4);
  assert.equal(selfDelta.totalMs, 24);
  assert.equal(selfDelta.perReqMs, 0.12);
  assert.equal(selfDelta.source, "process.cpuUsage");

  const extDelta = computeExternalCpuDelta(
    { userMs: 100, systemMs: 25, totalMs: 125, rssMB: 120, source: "powershell:Get-Process" },
    { userMs: 300, systemMs: 75, totalMs: 375, rssMB: 135, source: "powershell:Get-Process" },
    100
  );
  assert.equal(extDelta.userMs, 200);
  assert.equal(extDelta.systemMs, 50);
  assert.equal(extDelta.totalMs, 250);
  assert.equal(extDelta.perReqMs, 2.5);
  assert.equal(extDelta.source, "powershell:Get-Process");

  const unavailable = computeExternalCpuDelta(null, null, 10);
  assert.equal(unavailable.source, "unavailable");
  assert.equal(unavailable.totalMs, 0);
});

test("metrics: renderBaselineMarkdown renders required sections, Rulebook §1.2 table, and disclaimers", () => {
  const metadata = collectHostMetadata({
    cwd: REPO_ROOT,
    command: "node scripts/perf/go-migration-baseline.ts",
    options: { httpN: 200 },
    serverMode: "next-dev-turbopack",
  });
  const report: BaselineReport = {
    metadata,
    sqlitePragmas: {
      driver: "node:sqlite",
      journalMode: "wal",
      busyTimeoutMs: 2000,
      synchronous: 1,
      autoVacuum: 2,
    },
    httpEndpoints: {
      chat_completions_json_200: {
        mode: "next-dev-turbopack",
        reqCount: 200,
        concurrency: 10,
        durationMs: 1200,
        throughputRps: 166.67,
        errors: 0,
        latencyMs: { min: 2, p50: 5, p95: 10, p99: 14, max: 20 },
        cpu: {
          userMs: 400,
          systemMs: 50,
          totalMs: 450,
          perReqMs: 2.25,
          source: "powershell:Get-Process",
        },
        memoryMB: { rssBefore: 180, rssAfter: 210, rssPeak: 220 },
      },
      chat_completions_sse_200: {
        mode: "next-dev-turbopack",
        reqCount: 200,
        concurrency: 10,
        durationMs: 1500,
        throughputRps: 133.33,
        errors: 0,
        latencyMs: { min: 3, p50: 7, p95: 12, p99: 18, max: 25 },
        ttftMs: { min: 1, p50: 3, p95: 6, p99: 9, max: 12 },
        interChunkMs: { min: 0.1, p50: 0.3, p95: 0.8, p99: 1.2, max: 2.0 },
        cpu: {
          userMs: 500,
          systemMs: 60,
          totalMs: 560,
          perReqMs: 2.8,
          source: "powershell:Get-Process",
        },
        memoryMB: { rssBefore: 210, rssAfter: 225, rssPeak: 230 },
      },
    },
    diagnosticHttpEndpoints: {
      chat_completions_json_200: {
        mode: "in-process-handlers-diagnostic",
        reqCount: 20,
        concurrency: 5,
        durationMs: 100,
        throughputRps: 200,
        errors: 0,
        latencyMs: { min: 1, p50: 2, p95: 4, p99: 5, max: 6 },
        cpu: { userMs: 15, systemMs: 5, totalMs: 20, perReqMs: 1, source: "process.cpuUsage" },
        memoryMB: { rssBefore: 90, rssAfter: 95, rssPeak: 95 },
      },
    },
    hotPaths: {
      translator: {
        openai_to_claude_small: {
          iterations: 100,
          durationMs: 12,
          opsPerSec: 8333.3,
          latencyUs: { min: 50, p50: 100, p95: 200, p99: 300, max: 500 },
          cpu: { userMs: 10, systemMs: 1, totalMs: 11, perReqMs: 0.11, source: "process.cpuUsage" },
          memoryMB: { rssBefore: 80, rssAfter: 82, rssPeak: 82, heapDeltaMB: 0.5 },
        },
      },
    },
    existingProbes: {
      heapGrowth: { status: "ok", durationMs: 800, summary: "heap growth 1.25 MB" },
    },
  };

  const md = renderBaselineMarkdown(report);
  assert.match(md, /Rulebook §0 Rule 6/);
  assert.match(md, /busy_timeout.*2000ms/);
  assert.match(md, /Rulebook §1\.2 Side-by-Side Comparison Template/);
  assert.match(md, /Diagnostic Only — Do NOT compare directly/);
  assert.match(md, /chat_completions_json_200/);
  assert.match(md, /chat_completions_sse_200/);
  assert.match(md, /openai_to_claude_small/);
  assert.match(md, /--url http:\/\/127\.0\.0\.1:20128 --pid/);
});

test("mockUpstream: serves /v1/models, /v1/chat/completions (JSON + 12-chunk SSE), and /v1/messages (JSON + 12-chunk SSE)", async () => {
  assert.ok(mockServer, "mockServer must be running");
  const baseUrl = mockServer.baseUrl;

  const modelsRes = await fetch(`${baseUrl}/models`);
  assert.equal(modelsRes.status, 200);
  const modelsJson = (await modelsRes.json()) as { data?: Array<{ id: string }> };
  assert.ok(Array.isArray(modelsJson.data) && modelsJson.data.length >= 2);

  const chatJsonRes = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      stream: false,
      messages: [{ role: "user", content: "hi" }],
    }),
  });
  assert.equal(chatJsonRes.status, 200);
  const chatJson = (await chatJsonRes.json()) as { object?: string; choices?: unknown[] };
  assert.equal(chatJson.object, "chat.completion");
  assert.equal(chatJson.choices?.length, 1);

  const chatSseRes = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      stream: true,
      messages: [{ role: "user", content: "hi" }],
    }),
  });
  assert.equal(chatSseRes.status, 200);
  assert.match(chatSseRes.headers.get("content-type") ?? "", /text\/event-stream/);
  const chatSseText = await chatSseRes.text();
  const chatDataLines = chatSseText.split("\n").filter((l) => l.startsWith("data:"));
  assert.equal(chatDataLines.length, 12);
  assert.equal(chatDataLines[chatDataLines.length - 1], "data: [DONE]");

  const msgJsonRes = await fetch(`${baseUrl}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-3-5-sonnet",
      stream: false,
      messages: [{ role: "user", content: "hi" }],
    }),
  });
  assert.equal(msgJsonRes.status, 200);
  const msgJson = (await msgJsonRes.json()) as { type?: string; content?: unknown[] };
  assert.equal(msgJson.type, "message");
  assert.equal(msgJson.content?.length, 1);

  const msgSseRes = await fetch(`${baseUrl}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-3-5-sonnet",
      stream: true,
      messages: [{ role: "user", content: "hi" }],
    }),
  });
  assert.equal(msgSseRes.status, 200);
  assert.match(msgSseRes.headers.get("content-type") ?? "", /text\/event-stream/);
  const msgSseText = await msgSseRes.text();
  const msgEventLines = msgSseText.split("\n").filter((l) => l.startsWith("event:"));
  assert.equal(msgEventLines.length, 12);
  assert.ok(msgSseText.includes("event: message_stop"));
});

test("mockUpstream: spawns standalone child process and prints readiness JSON on stdout", async () => {
  const scriptPath = path.join(
    REPO_ROOT,
    "scripts",
    "perf",
    "go-migration-baseline",
    "mockUpstream.ts"
  );
  const child = spawn(process.execPath, ["--import", "tsx/esm", scriptPath], {
    cwd: REPO_ROOT,
    env: { ...process.env, NO_COLOR: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    const readyLine = await new Promise<{ ready: boolean; port: number; baseUrl: string }>(
      (resolve, reject) => {
        let buf = "";
        const timer = setTimeout(
          () => reject(new Error("Timed out waiting for child mockUpstream")),
          15_000
        );
        child.once("error", (err) => {
          clearTimeout(timer);
          reject(err);
        });
        child.stdout.on("data", (d: Buffer | string) => {
          buf += String(d);
          const idx = buf.indexOf("\n");
          if (idx === -1) return;
          clearTimeout(timer);
          resolve(
            JSON.parse(buf.slice(0, idx).trim()) as {
              ready: boolean;
              port: number;
              baseUrl: string;
            }
          );
        });
      }
    );

    assert.equal(readyLine.ready, true);
    assert.ok(readyLine.port > 0);
    assert.equal(readyLine.baseUrl, `http://127.0.0.1:${readyLine.port}/v1`);

    const healthRes = await fetch(`http://127.0.0.1:${readyLine.port}/health`);
    assert.equal(healthRes.status, 200);
    await healthRes.arrayBuffer();
  } finally {
    const exitPromise = new Promise<void>((resolve) => {
      if (child.exitCode !== null || child.signalCode !== null) {
        resolve();
        return;
      }
      child.once("exit", () => resolve());
      child.kill("SIGTERM");
    });
    await exitPromise;
  }
});

test("go-migration-baseline CLI: parseCliArgs validates flags and rejects invalid input", () => {
  const parsed = parseCliArgs([
    "--url",
    "http://127.0.0.1:20128/",
    "--pid",
    "4242",
    "--http-n",
    "50",
    "--concurrency",
    "4",
    "--skip-existing-probes",
  ]);
  assert.equal(parsed.url, "http://127.0.0.1:20128");
  assert.equal(parsed.pid, 4242);
  assert.equal(parsed.httpN, 50);
  assert.equal(parsed.concurrency, 4);
  assert.equal(parsed.skipExistingProbes, true);

  assert.throws(() => parseCliArgs(["--unknown-flag"]), /Unknown flag/);
  assert.throws(() => parseCliArgs(["--url", "ftp://bad"]), /http\(s\) URL/);
  assert.throws(() => parseCliArgs(["--pid", "0"]), /positive integer/);
});
