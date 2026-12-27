import { execFile, spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net, { type AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import {
  computeExternalCpuDelta,
  round2,
  sampleExternalProcess,
  summarizeLatency,
  type HttpScenarioResult,
  type ProcessSample,
} from "./metrics.ts";

const execFileAsync = promisify(execFile);

export interface HttpBenchOptions {
  root: string;
  url?: string | null;
  pid?: number | null;
  inProcessHandlers?: boolean;
  useDev?: boolean;
  httpN?: number | null;
  messagesN?: number | null;
  concurrency?: number;
  model?: string;
  log?: (msg: string) => void;
}

export interface HttpBenchOutput {
  serverMode: string;
  httpEndpoints: Record<string, HttpScenarioResult>;
  diagnosticHttpEndpoints?: Record<string, HttpScenarioResult>;
}

const DEFAULT_MODEL = "bench-oai/gpt-4o-mini";
const TEST_ENCRYPTION_KEY = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

export function buildIsolationEnv(dataDir: string): Record<string, string> {
  return {
    DATA_DIR: dataDir,
    DISABLE_SQLITE_AUTO_BACKUP: "true",
    APP_LOG_TO_FILE: "false",
    REQUIRE_API_KEY: "false",
    OMNIROUTE_SKIP_DB_HEALTHCHECK: "1",
    OMNIROUTE_DISABLE_BACKGROUND_SERVICES: "true",
    OMNIROUTE_DISABLE_TOKEN_HEALTHCHECK: "true",
    OMNIROUTE_DISABLE_LOCAL_HEALTHCHECK: "true",
    OMNIROUTE_HIDE_HEALTHCHECK_LOGS: "true",
    OMNIROUTE_SKIP_SYSTEM_TRUST: "1",
    OMNIROUTE_E2E_BOOTSTRAP_MODE: "open",
    NEXT_TELEMETRY_DISABLED: "1",
    OMNIROUTE_DISABLE_REDIS_AUTH_CACHE: "1",
    JWT_SECRET: "go-migration-baseline-fake-jwt-secret-not-for-production-000",
    API_KEY_SECRET: "go-migration-baseline-fake-api-key-secret-not-for-prod-000",
    STORAGE_ENCRYPTION_KEY: TEST_ENCRYPTION_KEY,
    STORAGE_ENCRYPTION_KEY_VERSION: "v1",
    OMNIROUTE_MAX_PENDING_MIGRATIONS: "0",
    INITIAL_PASSWORD: "",
    RATE_LIMIT_AUTO_ENABLE: "false",
  };
}

export function applyProcessEnv(vars: Record<string, string>): void {
  for (const [k, v] of Object.entries(vars)) {
    process.env[k] = v;
  }
  delete process.env.REDIS_URL;
  delete process.env.OMNIROUTE_API_KEY;
  delete process.env.ROUTER_API_KEY;
  delete process.env.SQLITE_FILE;
}

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.once("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      if (!addr || typeof addr === "string") {
        srv.close();
        reject(new Error("Failed to allocate free port"));
        return;
      }
      const { port } = addr;
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function stopChildProcess(child: ChildProcess | null | undefined): Promise<void> {
  if (!child || !child.pid || child.exitCode !== null || child.signalCode !== null) return;
  const exited = new Promise<boolean>((resolve) => {
    child.once("exit", () => resolve(true));
  });
  try {
    child.kill("SIGTERM");
  } catch {
    return;
  }
  const clean = await Promise.race([exited, sleep(5_000).then(() => false)]);
  if (clean) return;
  if (process.platform === "win32") {
    try {
      await execFileAsync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
        windowsHide: true,
        timeout: 5_000,
      });
    } catch {
      /* process already gone */
    }
  } else {
    try {
      child.kill("SIGKILL");
    } catch {
      /* ignore */
    }
  }
  await Promise.race([exited, sleep(2_000)]);
}

async function spawnMockUpstreamProcess(
  root: string
): Promise<{ child: ChildProcess; baseUrl: string; port: number }> {
  const scriptPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "mockUpstream.ts");
  const child = spawn(process.execPath, ["--import", "tsx/esm", scriptPath], {
    cwd: root,
    env: { ...process.env, NO_COLOR: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let stdoutBuf = "";
  let stderrBuf = "";
  child.stderr.on("data", (d: Buffer | string) => {
    stderrBuf = (stderrBuf + String(d)).slice(-4000);
  });

  const info = await new Promise<{ port: number; baseUrl: string }>((resolve, reject) => {
    const timer = setTimeout(() => {
      void stopChildProcess(child).finally(() => {
        reject(new Error(`Timed out waiting for mockUpstream readiness: ${stderrBuf}`));
      });
    }, 20_000);

    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`mockUpstream exited prematurely (${code}): ${stderrBuf}`));
    });
    child.once("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.stdout.on("data", (chunk: Buffer | string) => {
      stdoutBuf += String(chunk);
      const newlineIdx = stdoutBuf.indexOf("\n");
      if (newlineIdx === -1) return;
      const firstLine = stdoutBuf.slice(0, newlineIdx).trim();
      try {
        const parsed = JSON.parse(firstLine) as {
          ready?: boolean;
          port?: number;
          baseUrl?: string;
        };
        if (parsed.ready && parsed.baseUrl && parsed.port) {
          clearTimeout(timer);
          resolve({ port: parsed.port, baseUrl: parsed.baseUrl });
        }
      } catch {
        /* wait for valid JSON line */
      }
    });
  });

  return { child, baseUrl: info.baseUrl, port: info.port };
}

async function seedOfflineProvidersInChild(
  root: string,
  dataDir: string,
  mockBaseUrl: string
): Promise<void> {
  const selfPath = fileURLToPath(import.meta.url);
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    ...buildIsolationEnv(dataDir),
    NO_COLOR: "1",
  };
  delete childEnv.REDIS_URL;
  delete childEnv.OMNIROUTE_API_KEY;
  delete childEnv.ROUTER_API_KEY;
  delete childEnv.SQLITE_FILE;

  await new Promise<void>((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        "--import",
        "tsx/esm",
        "--import",
        "./open-sse/utils/setupPolyfill.ts",
        selfPath,
        "--seed-only",
        dataDir,
        mockBaseUrl,
      ],
      {
        cwd: root,
        env: childEnv,
        stdio: ["ignore", "pipe", "pipe"],
      }
    );
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d: Buffer | string) => {
      stdout = (stdout + String(d)).slice(-4000);
    });
    child.stderr.on("data", (d: Buffer | string) => {
      stderr = (stderr + String(d)).slice(-4000);
    });
    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) resolve();
      else
        reject(new Error(`seedOfflineProviders child failed (code=${code}): ${stderr}\n${stdout}`));
    });
  });
}

async function seedOfflineProviders(dataDir: string, mockBaseUrl: string): Promise<void> {
  const isoEnv = buildIsolationEnv(dataDir);
  applyProcessEnv(isoEnv);

  const core = await import("../../../src/lib/db/core.ts");
  try {
    core.getDbInstance();
  } catch {
    await core.ensureDbInitialized();
  }
  const providersDb = await import("../../../src/lib/db/providers.ts");
  const settingsDb = await import("../../../src/lib/db/settings.ts");

  await providersDb.createProviderNode({
    id: "openai-compatible-bench",
    type: "openai-compatible",
    name: "Baseline Mock OpenAI",
    prefix: "bench-oai",
    apiType: "chat",
    baseUrl: mockBaseUrl,
  });
  await providersDb.createProviderConnection({
    provider: "openai-compatible-bench",
    authType: "apikey",
    name: "conn-bench-oai",
    apiKey: "sk-bench-oai-local-mock",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: mockBaseUrl, apiType: "chat" },
  });

  await providersDb.createProviderNode({
    id: "anthropic-compatible-bench",
    type: "anthropic-compatible",
    name: "Baseline Mock Anthropic",
    prefix: "bench-anth",
    baseUrl: mockBaseUrl,
  });
  await providersDb.createProviderConnection({
    provider: "anthropic-compatible-bench",
    authType: "apikey",
    name: "conn-bench-anth",
    apiKey: "sk-bench-anth-local-mock",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: mockBaseUrl },
  });

  await settingsDb.updateSettings({
    requireLogin: false,
    setupComplete: true,
    resilienceSettings: {
      requestQueue: {
        autoEnableApiKeyProviders: false,
      },
    },
  });

  core.resetDbInstance();
}

async function spawnNextServer(params: {
  root: string;
  dataDir: string;
  port: number;
  useDev: boolean;
}): Promise<{ child: ChildProcess; baseUrl: string; serverMode: string }> {
  const buildIdPath = path.join(params.root, ".build", "next", "BUILD_ID");
  const canStart = !params.useDev && fs.existsSync(buildIdPath);
  const runNextMode = canStart ? "start" : "dev";
  const bundler = canStart
    ? "next-start"
    : process.env.OMNIROUTE_USE_TURBOPACK === "0"
      ? "next-dev-webpack"
      : "next-dev-turbopack";

  const isoEnv = buildIsolationEnv(params.dataDir);
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    ...isoEnv,
    HOST: "127.0.0.1",
    HOSTNAME: "127.0.0.1",
    OMNIROUTE_HOSTNAME: "127.0.0.1",
    PORT: String(params.port),
    DASHBOARD_PORT: String(params.port),
    API_PORT: String(params.port),
    OMNIROUTE_PORT: String(params.port),
    NODE_ENV: canStart ? "production" : "development",
    NO_COLOR: "1",
  };
  delete childEnv.REDIS_URL;
  delete childEnv.OMNIROUTE_API_KEY;
  delete childEnv.ROUTER_API_KEY;
  delete childEnv.SQLITE_FILE;

  const child = spawn(
    process.execPath,
    [
      "--max-old-space-size=4096",
      path.join(params.root, "scripts", "dev", "run-next.mjs"),
      runNextMode,
    ],
    {
      cwd: params.root,
      env: childEnv,
      stdio: ["ignore", "pipe", "pipe"],
    }
  );

  const logs: string[] = [];
  const traceServer = process.env.OMNIROUTE_BASELINE_TRACE_SERVER === "1";
  const pushLog = (chunk: Buffer | string) => {
    for (const line of String(chunk).split(/\r?\n/)) {
      if (line.trim()) {
        logs.push(line);
        if (traceServer) {
          console.log(`[next-server] ${line}`);
        }
      }
    }
    if (logs.length > 120) logs.splice(0, logs.length - 120);
  };
  child.stdout.on("data", pushLog);
  child.stderr.on("data", pushLog);

  const exitState: { exited: boolean; code: number | null; signal: NodeJS.Signals | null } = {
    exited: false,
    code: null,
    signal: null,
  };
  child.once("exit", (code, signal) => {
    exitState.exited = true;
    exitState.code = code;
    exitState.signal = signal;
  });

  const baseUrl = `http://127.0.0.1:${params.port}`;
  const deadline = Date.now() + 120_000;
  let lastErr = "not ready";
  while (Date.now() < deadline) {
    if (exitState.exited) {
      throw new Error(
        `OmniRoute Next.js server exited before readiness (code=${exitState.code}):\n${logs.slice(-40).join("\n")}`
      );
    }
    try {
      const res = await fetch(`${baseUrl}/api/v1/models`, {
        signal: AbortSignal.timeout(5_000),
      });
      await res.arrayBuffer().catch(() => undefined);
      if (res.status === 200) {
        return { child, baseUrl, serverMode: bundler };
      }
      lastErr = `HTTP ${res.status}`;
    } catch (err) {
      lastErr = err instanceof Error ? err.message : String(err);
    }
    await sleep(500);
  }

  await stopChildProcess(child);
  throw new Error(
    `Timed out waiting for ${baseUrl}/api/v1/models (${lastErr}):\n${logs.slice(-40).join("\n")}`
  );
}

interface SingleRequestSample {
  ok: boolean;
  latencyMs: number;
  status?: number;
  errorDetail?: string;
  ttftMs?: number;
  interChunkMs?: number[];
}

async function runSingleJsonRequest(
  url: string,
  method: "GET" | "POST",
  body?: Record<string, unknown>
): Promise<SingleRequestSample> {
  const t0 = performance.now();
  try {
    const res = await fetch(url, {
      method,
      headers: body
        ? { "Content-Type": "application/json", Accept: "application/json" }
        : { Accept: "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30_000),
    });
    const text = await res.text();
    const latencyMs = performance.now() - t0;
    const ok = res.status === 200 && text.length > 0;
    return {
      ok,
      latencyMs,
      status: res.status,
      ...(ok ? {} : { errorDetail: `HTTP ${res.status}: ${text.slice(0, 240)}` }),
    };
  } catch (err) {
    return {
      ok: false,
      latencyMs: performance.now() - t0,
      errorDetail: err instanceof Error ? err.message : String(err),
    };
  }
}

async function runSingleSseRequest(
  url: string,
  body: Record<string, unknown>
): Promise<SingleRequestSample> {
  const t0 = performance.now();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });
    if (res.status !== 200 || !res.body) {
      const errText = await res.text().catch(() => "");
      return {
        ok: false,
        latencyMs: performance.now() - t0,
        status: res.status,
        errorDetail: `HTTP ${res.status}: ${errText.slice(0, 240)}`,
      };
    }

    const isAnthropicStream = url.includes("/api/v1/messages");
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let currentEvent = "";
    let firstChunkMs: number | undefined;
    let prevChunkMs: number | undefined;
    const interChunkMs: number[] = [];
    let dataEvents = 0;
    let sawErrorEvent = false;
    let errorDetail: string | undefined;
    let sawDoneMarker = false;
    let sawMessageStop = false;

    const hasContentDelta = (parsed: Record<string, unknown>): boolean => {
      const type = typeof parsed.type === "string" ? parsed.type : "";
      if (type === "content_block_delta") {
        const delta = parsed.delta as Record<string, unknown> | undefined;
        if (!delta || typeof delta !== "object") return false;
        if (typeof delta.text === "string" && delta.text.length > 0) return true;
        if (typeof delta.thinking === "string" && delta.thinking.length > 0) return true;
        if (typeof delta.partial_json === "string" && delta.partial_json.length > 0) return true;
        return false;
      }
      if (
        type === "message_start" ||
        type === "content_block_start" ||
        type === "content_block_stop" ||
        type === "ping" ||
        type === "message_delta" ||
        type === "message_stop"
      ) {
        return false;
      }
      if (Array.isArray(parsed.choices)) {
        for (const choice of parsed.choices) {
          const delta = (choice as Record<string, unknown> | undefined)?.delta as
            Record<string, unknown> | undefined;
          if (!delta || typeof delta !== "object") continue;
          if (typeof delta.content === "string" && delta.content.length > 0) return true;
          if (typeof delta.reasoning_content === "string" && delta.reasoning_content.length > 0)
            return true;
          if (Array.isArray(delta.tool_calls) && delta.tool_calls.length > 0) return true;
        }
      }
      return false;
    };

    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx = buffer.indexOf("\n");
      while (idx !== -1) {
        const line = buffer.slice(0, idx).replace(/\r$/, "");
        buffer = buffer.slice(idx + 1);
        if (line.trim() === "") {
          currentEvent = "";
        } else if (line.startsWith("event:")) {
          currentEvent = line.slice(6).trim();
          if (currentEvent === "error") {
            sawErrorEvent = true;
            errorDetail = errorDetail ?? "SSE stream emitted event: error";
          } else if (currentEvent === "message_stop") {
            sawMessageStop = true;
          }
        } else if (line.startsWith("data:")) {
          const payload = line.slice(5).trim();
          if (!payload) {
            idx = buffer.indexOf("\n");
            continue;
          }
          if (payload === "[DONE]") {
            sawDoneMarker = true;
            idx = buffer.indexOf("\n");
            continue;
          }
          let parsed: Record<string, unknown> | null = null;
          try {
            const raw = JSON.parse(payload) as unknown;
            if (raw && typeof raw === "object" && !Array.isArray(raw)) {
              parsed = raw as Record<string, unknown>;
            }
          } catch {
            // Leave non-JSON data payload ignored for delta timing.
          }
          if (parsed) {
            if ("error" in parsed && parsed.error != null) {
              sawErrorEvent = true;
              errorDetail = errorDetail ?? `SSE error payload: ${payload.slice(0, 200)}`;
            } else if (parsed.type === "message_stop") {
              sawMessageStop = true;
            } else if (parsed.type === "error") {
              sawErrorEvent = true;
              errorDetail = errorDetail ?? `SSE error event: ${payload.slice(0, 200)}`;
            } else if (hasContentDelta(parsed)) {
              const now = performance.now();
              dataEvents += 1;
              if (firstChunkMs === undefined) {
                firstChunkMs = now - t0;
              } else if (prevChunkMs !== undefined) {
                interChunkMs.push(now - prevChunkMs);
              }
              prevChunkMs = now;
            }
          }
        }
        idx = buffer.indexOf("\n");
      }
    }

    const latencyMs = performance.now() - t0;
    const completed = isAnthropicStream ? sawMessageStop : sawDoneMarker;
    const ok = !sawErrorEvent && completed && dataEvents > 0;
    return {
      ok,
      latencyMs,
      ttftMs: firstChunkMs,
      interChunkMs,
      ...(ok
        ? {}
        : {
            errorDetail:
              errorDetail ??
              (!completed
                ? isAnthropicStream
                  ? "Anthropic SSE stream missing message_stop"
                  : "OpenAI SSE stream missing [DONE]"
                : "SSE stream ended with 0 content delta events"),
          }),
    };
  } catch (err) {
    return {
      ok: false,
      latencyMs: performance.now() - t0,
      errorDetail: err instanceof Error ? err.message : String(err),
    };
  }
}

async function warmupTargetServer(
  baseUrl: string,
  model: string,
  includeModels: boolean
): Promise<void> {
  const warmupCount = 10;
  for (let i = 0; i < warmupCount; i++) {
    if (includeModels) {
      await runSingleJsonRequest(`${baseUrl}/api/v1/models`, "GET");
    }
    await runSingleJsonRequest(`${baseUrl}/api/v1/chat/completions`, "POST", {
      model,
      stream: false,
      messages: [{ role: "user", content: "warmup json" }],
    });
    await runSingleSseRequest(`${baseUrl}/api/v1/chat/completions`, {
      model,
      stream: true,
      messages: [{ role: "user", content: "warmup sse" }],
    });
    await runSingleSseRequest(`${baseUrl}/api/v1/messages`, {
      model,
      max_tokens: 64,
      stream: true,
      messages: [{ role: "user", content: "warmup messages sse" }],
    });
  }
  // Allow dev-server background tasks/JIT to settle before timed/CPU-sampled scenarios.
  await sleep(1000);
}

async function executeScenario(params: {
  mode: string;
  reqCount: number;
  concurrency: number;
  targetPid: number | null | undefined;
  runOne: (index: number) => Promise<SingleRequestSample>;
  note?: string;
}): Promise<HttpScenarioResult> {
  const { mode, reqCount, concurrency, targetPid, runOne, note } = params;
  const cpuBefore = await sampleExternalProcess(targetPid);
  let rssPeak = cpuBefore?.rssMB ?? 0;

  let sampling = true;
  let pollTimer: NodeJS.Timeout | null = null;
  const scheduleRssPoll = () => {
    if (!sampling || !targetPid) return;
    pollTimer = setTimeout(async () => {
      if (!sampling) return;
      const s = await sampleExternalProcess(targetPid);
      if (s && s.rssMB > rssPeak) rssPeak = s.rssMB;
      scheduleRssPoll();
    }, 2000);
    pollTimer.unref?.();
  };
  if (targetPid) {
    scheduleRssPoll();
  }

  const latencies: number[] = [];
  const ttfts: number[] = [];
  const interChunks: number[] = [];
  let errors = 0;
  let firstError: string | undefined;
  let nextIdx = 0;

  const tStart = performance.now();
  const workerCount = Math.min(concurrency, reqCount);
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      for (;;) {
        const current = nextIdx++;
        if (current >= reqCount) return;
        const res = await runOne(current);
        latencies.push(res.latencyMs);
        if (!res.ok) {
          errors += 1;
          if (!firstError && res.errorDetail) firstError = res.errorDetail;
        }
        if (typeof res.ttftMs === "number") ttfts.push(res.ttftMs);
        if (res.interChunkMs && res.interChunkMs.length > 0) {
          for (const gap of res.interChunkMs) interChunks.push(gap);
        }
      }
    })
  );
  const durationMs = Math.max(0.001, performance.now() - tStart);

  sampling = false;
  if (pollTimer) clearTimeout(pollTimer);

  const cpuAfter: ProcessSample | null = await sampleExternalProcess(targetPid);
  if (cpuAfter && cpuAfter.rssMB > rssPeak) rssPeak = cpuAfter.rssMB;

  const cpu = computeExternalCpuDelta(cpuBefore, cpuAfter, reqCount);
  const effectiveNote = firstError ? `${note ? `${note} | ` : ""}firstError=${firstError}` : note;
  const result: HttpScenarioResult = {
    mode,
    reqCount,
    concurrency,
    durationMs: round2(durationMs),
    throughputRps: round2(reqCount / (durationMs / 1000)),
    errors,
    latencyMs: summarizeLatency(latencies),
    cpu,
    memoryMB: {
      rssBefore: cpuBefore?.rssMB ?? 0,
      rssAfter: cpuAfter?.rssMB ?? 0,
      rssPeak: round2(rssPeak),
    },
  };
  if (ttfts.length > 0) result.ttftMs = summarizeLatency(ttfts);
  if (interChunks.length > 0) result.interChunkMs = summarizeLatency(interChunks);
  if (effectiveNote) result.note = effectiveNote;
  return result;
}

async function runSuiteAgainstBaseUrl(params: {
  baseUrl: string;
  serverMode: string;
  targetPid: number | null | undefined;
  model: string;
  httpN: number;
  messagesN: number;
  concurrency: number;
  includeModels: boolean;
  includeSequential: boolean;
  note?: string;
  log: (msg: string) => void;
}): Promise<Record<string, HttpScenarioResult>> {
  const {
    baseUrl,
    serverMode,
    targetPid,
    model,
    httpN,
    messagesN,
    concurrency,
    includeModels,
    includeSequential,
    note,
    log,
  } = params;

  log(`[httpBench] Warming up ${baseUrl} (${serverMode})...`);
  await warmupTargetServer(baseUrl, model, includeModels);

  const out: Record<string, HttpScenarioResult> = {};

  log(`[httpBench] Running chat_completions_json_200 (N=${httpN}, C=${concurrency})...`);
  out.chat_completions_json_200 = await executeScenario({
    mode: serverMode,
    reqCount: httpN,
    concurrency,
    targetPid,
    note,
    runOne: (i) =>
      runSingleJsonRequest(`${baseUrl}/api/v1/chat/completions`, "POST", {
        model,
        stream: false,
        messages: [{ role: "user", content: `benchmark json ${i}` }],
      }),
  });

  if (includeSequential) {
    log(`[httpBench] Running chat_completions_json_200_seq (N=${httpN}, C=1)...`);
    out.chat_completions_json_200_seq = await executeScenario({
      mode: serverMode,
      reqCount: httpN,
      concurrency: 1,
      targetPid,
      note,
      runOne: (i) =>
        runSingleJsonRequest(`${baseUrl}/api/v1/chat/completions`, "POST", {
          model,
          stream: false,
          messages: [{ role: "user", content: `benchmark json seq ${i}` }],
        }),
    });
  }

  log(`[httpBench] Running chat_completions_sse_200 (N=${httpN}, C=${concurrency})...`);
  out.chat_completions_sse_200 = await executeScenario({
    mode: serverMode,
    reqCount: httpN,
    concurrency,
    targetPid,
    note,
    runOne: (i) =>
      runSingleSseRequest(`${baseUrl}/api/v1/chat/completions`, {
        model,
        stream: true,
        messages: [{ role: "user", content: `benchmark sse ${i}` }],
      }),
  });

  if (includeSequential) {
    log(`[httpBench] Running chat_completions_sse_200_seq (N=${httpN}, C=1)...`);
    out.chat_completions_sse_200_seq = await executeScenario({
      mode: serverMode,
      reqCount: httpN,
      concurrency: 1,
      targetPid,
      note,
      runOne: (i) =>
        runSingleSseRequest(`${baseUrl}/api/v1/chat/completions`, {
          model,
          stream: true,
          messages: [{ role: "user", content: `benchmark sse seq ${i}` }],
        }),
    });
  }

  log(`[httpBench] Running messages_sse_100 (N=${messagesN}, C=${concurrency})...`);
  out.messages_sse_100 = await executeScenario({
    mode: serverMode,
    reqCount: messagesN,
    concurrency,
    targetPid,
    note,
    runOne: (i) =>
      runSingleSseRequest(`${baseUrl}/api/v1/messages`, {
        model,
        max_tokens: 128,
        stream: true,
        messages: [{ role: "user", content: `benchmark messages sse ${i}` }],
      }),
  });

  if (includeModels) {
    log(`[httpBench] Running models_get_200 (N=${httpN}, C=${concurrency})...`);
    out.models_get_200 = await executeScenario({
      mode: serverMode,
      reqCount: httpN,
      concurrency,
      targetPid,
      note,
      runOne: () => runSingleJsonRequest(`${baseUrl}/api/v1/models`, "GET"),
    });
  }

  return out;
}

async function runInProcessDiagnosticServer(params: {
  dataDir: string;
  model: string;
  httpN: number;
  messagesN: number;
  concurrency: number;
  log: (msg: string) => void;
}): Promise<Record<string, HttpScenarioResult>> {
  const { dataDir, model, httpN, messagesN, concurrency, log } = params;
  applyProcessEnv(buildIsolationEnv(dataDir));

  const core = await import("../../../src/lib/db/core.ts");
  try {
    core.getDbInstance();
  } catch {
    await core.ensureDbInitialized();
  }
  const chatRoute = await import("../../../src/app/api/v1/chat/completions/handler.ts");
  const messagesRoute = await import("../../../src/app/api/v1/messages/handler.ts");

  const port = await getFreePort();
  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (typeof v === "string") headers.set(k, v);
      else if (Array.isArray(v)) headers.set(k, v.join(", "));
    }
    const bodyBuf = chunks.length > 0 ? Buffer.concat(chunks) : undefined;
    const webReq = new Request(reqUrl.toString(), {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : bodyBuf,
    });

    let webRes: Response;
    if (reqUrl.pathname === "/api/v1/chat/completions" && req.method === "POST") {
      webRes = await chatRoute.POST(webReq);
    } else if (reqUrl.pathname === "/api/v1/messages" && req.method === "POST") {
      webRes = await messagesRoute.POST(webReq);
    } else {
      webRes = new Response(
        JSON.stringify({ error: { message: "Not mounted in diagnostic mode" } }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const outHeaders: Record<string, string> = {};
    webRes.headers.forEach((value, key) => {
      outHeaders[key] = value;
    });
    res.writeHead(webRes.status, outHeaders);
    if (!webRes.body) {
      res.end();
      return;
    }
    const reader = webRes.body.getReader();
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      res.write(value);
    }
    res.end();
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve());
  });

  try {
    const addr = server.address() as AddressInfo;
    const baseUrl = `http://127.0.0.1:${addr.port}`;
    return await runSuiteAgainstBaseUrl({
      baseUrl,
      serverMode: "in-process-handlers-diagnostic",
      targetPid: process.pid,
      model,
      httpN,
      messagesN,
      concurrency,
      includeModels: false,
      includeSequential: false,
      note: "Diagnostic only: bypasses src/proxy.ts, Next App Router, and run-next.mjs. Do not compare directly with --url or next start.",
      log,
    });
  } finally {
    server.closeIdleConnections?.();
    server.closeAllConnections?.();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    core.resetDbInstance();
  }
}

export async function runHttpBenchmarks(options: HttpBenchOptions): Promise<HttpBenchOutput> {
  const log = options.log ?? ((msg: string) => console.error(msg));
  const httpN = options.httpN && options.httpN > 0 ? options.httpN : 200;
  const messagesN = options.messagesN && options.messagesN > 0 ? options.messagesN : 100;
  const concurrency = options.concurrency && options.concurrency > 0 ? options.concurrency : 10;
  const model = options.model ?? DEFAULT_MODEL;

  if (options.url) {
    const cleanUrl = options.url.replace(/\/+$/, "");
    const httpEndpoints = await runSuiteAgainstBaseUrl({
      baseUrl: cleanUrl,
      serverMode: "external-url",
      targetPid: options.pid ?? null,
      model,
      httpN,
      messagesN,
      concurrency,
      includeModels: true,
      includeSequential: true,
      log,
    });
    return { serverMode: "external-url", httpEndpoints };
  }

  const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-go-baseline-http-"));
  let mockChild: ChildProcess | null = null;
  let serverChild: ChildProcess | null = null;

  try {
    log("[httpBench] Starting isolated child mockUpstream...");
    const mock = await spawnMockUpstreamProcess(options.root);
    mockChild = mock.child;
    log(`[httpBench] mockUpstream ready at ${mock.baseUrl} (pid=${mock.child.pid})`);

    log(`[httpBench] Seeding isolated DATA_DIR=${tempDataDir}...`);
    await seedOfflineProvidersInChild(options.root, tempDataDir, mock.baseUrl);

    let diagnosticHttpEndpoints: Record<string, HttpScenarioResult> | undefined;
    let httpEndpoints: Record<string, HttpScenarioResult> = {};
    let serverMode = "none";

    if (options.inProcessHandlers) {
      diagnosticHttpEndpoints = await runInProcessDiagnosticServer({
        dataDir: tempDataDir,
        model,
        httpN,
        messagesN,
        concurrency,
        log,
      });
      serverMode = "in-process-handlers-diagnostic";
    } else {
      const serverPort = await getFreePort();
      log(`[httpBench] Starting OmniRoute Next.js server on 127.0.0.1:${serverPort}...`);
      const nextServer = await spawnNextServer({
        root: options.root,
        dataDir: tempDataDir,
        port: serverPort,
        useDev: Boolean(options.useDev),
      });
      serverChild = nextServer.child;
      serverMode = nextServer.serverMode;
      log(
        `[httpBench] OmniRoute server ready at ${nextServer.baseUrl} (mode=${serverMode}, pid=${serverChild.pid})`
      );

      httpEndpoints = await runSuiteAgainstBaseUrl({
        baseUrl: nextServer.baseUrl,
        serverMode,
        targetPid: serverChild.pid ?? null,
        model,
        httpN,
        messagesN,
        concurrency,
        includeModels: true,
        includeSequential: true,
        log,
      });
    }

    return {
      serverMode,
      httpEndpoints,
      ...(diagnosticHttpEndpoints ? { diagnosticHttpEndpoints } : {}),
    };
  } finally {
    await stopChildProcess(serverChild);
    await stopChildProcess(mockChild);
    try {
      const core = await import("../../../src/lib/db/core.ts");
      core.resetDbInstance();
    } catch {
      /* ignore if never loaded */
    }
    fs.rmSync(tempDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const isDirectSeedRun =
  Boolean(process.argv[1]) &&
  path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]) &&
  process.argv[2] === "--seed-only";

if (isDirectSeedRun) {
  const dataDir = process.argv[3];
  const mockBaseUrl = process.argv[4];
  if (!dataDir || !mockBaseUrl) {
    console.error("Usage: httpBench.ts --seed-only <dataDir> <mockBaseUrl>");
    process.exit(2);
  }
  await seedOfflineProviders(dataDir, mockBaseUrl);
  process.exit(0);
}
