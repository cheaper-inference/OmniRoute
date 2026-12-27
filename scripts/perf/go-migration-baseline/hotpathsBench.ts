import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { opaqueTokenFingerprint } from "../../../open-sse/utils/opaqueTokenFingerprint.ts";
import {
  computeSelfCpuDelta,
  round2,
  round3,
  sampleSelfProcess,
  summarizeLatency,
  type HotPathResult,
  type SqlitePragmaInfo,
} from "./metrics.ts";

function buildSmallOpenAiPayload(): Record<string, unknown> {
  return {
    model: "gpt-4o-mini",
    stream: true,
    temperature: 0.2,
    max_tokens: 512,
    messages: [
      { role: "system", content: "You are a concise engineering assistant." },
      { role: "user", content: "Explain HTTP/2 multiplexing and SSE flushing in two sentences." },
    ],
  };
}

function buildToolHeavyOpenAiPayload(): Record<string, unknown> {
  const tools = Array.from({ length: 32 }, (_, i) => ({
    type: "function",
    function: {
      name: `repo_search_tool_${i}`,
      description: `Search repository symbols, call sites, and schema constraints for subsystem ${i}.`,
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Pattern or symbol name to search across the workspace.",
          },
          scope: {
            type: "string",
            description: "Target directory scope (src/, open-sse/, internal/).",
          },
          limit: { type: "number", description: "Maximum number of matched entries to return." },
          includeTests: {
            type: "boolean",
            description: "Whether to include tests/ in the search.",
          },
        },
        required: ["query"],
      },
    },
  }));

  const filler =
    "analyze gateway latency, SSE zero-buffering, and SQLite WAL lock contention ".repeat(18);
  const messages: Array<Record<string, unknown>> = [
    { role: "system", content: "You are an automated refactoring agent with repository tools." },
  ];
  for (let i = 0; i < 40; i++) {
    messages.push({ role: "user", content: `Turn ${i}: ${filler}` });
    messages.push({
      role: "assistant",
      content: null,
      tool_calls: [
        {
          id: `call_heavy_${i}`,
          type: "function",
          function: {
            name: `repo_search_tool_${i % 32}`,
            arguments: JSON.stringify({ query: `symbol_${i}`, scope: "open-sse", limit: 25 }),
          },
        },
      ],
    });
    messages.push({
      role: "tool",
      tool_call_id: `call_heavy_${i}`,
      content: JSON.stringify({
        matches: [`open-sse/file_${i}.ts:42`, `src/lib/db/mod_${i}.ts:10`],
      }),
    });
  }
  messages.push({ role: "user", content: "Summarize all findings concisely." });

  return {
    model: "gpt-4o",
    stream: true,
    temperature: 0,
    max_tokens: 2048,
    messages,
    tools,
  };
}

function buildSmallClaudePayload(): Record<string, unknown> {
  return {
    model: "claude-3-5-sonnet-20241022",
    stream: true,
    max_tokens: 512,
    system: "You are a concise engineering assistant.",
    messages: [
      {
        role: "user",
        content: [{ type: "text", text: "Summarize SQLite WAL mode in one paragraph." }],
      },
    ],
  };
}

function build20ChunkOpenAiSse(): string {
  const lines: string[] = [];
  for (let i = 0; i < 18; i++) {
    lines.push(
      `data: ${JSON.stringify({
        id: "chatcmpl-sse-20",
        object: "chat.completion.chunk",
        created: 1700000000,
        model: "gpt-4o-mini",
        choices: [
          {
            index: 0,
            delta:
              i === 0 ? { role: "assistant", content: `chunk-${i} ` } : { content: `chunk-${i} ` },
            finish_reason: null,
          },
        ],
      })}\n\n`
    );
  }
  lines.push(
    `data: ${JSON.stringify({
      id: "chatcmpl-sse-20",
      object: "chat.completion.chunk",
      created: 1700000000,
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      usage: { prompt_tokens: 120, completion_tokens: 18, total_tokens: 138 },
    })}\n\n`
  );
  lines.push("data: [DONE]\n\n");
  return lines.join("");
}

function buildLarge132KbSse(): string {
  const hugeContent = "x".repeat(132 * 1024);
  const c1 = `data: ${JSON.stringify({
    id: "chatcmpl-large-sse",
    object: "chat.completion.chunk",
    created: 1700000000,
    model: "gpt-4o",
    choices: [
      { index: 0, delta: { role: "assistant", content: hugeContent }, finish_reason: null },
    ],
  })}\n\n`;
  const c2 = `data: ${JSON.stringify({
    id: "chatcmpl-large-sse",
    object: "chat.completion.chunk",
    created: 1700000000,
    model: "gpt-4o",
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    usage: { prompt_tokens: 32, completion_tokens: 32768, total_tokens: 32800 },
  })}\n\n`;
  return c1 + c2 + "data: [DONE]\n\n";
}

function runSyncBench(
  iterations: number,
  warmupIterations: number,
  fn: (i: number) => unknown
): HotPathResult {
  for (let i = 0; i < warmupIterations; i++) {
    fn(i);
  }
  if (typeof globalThis.gc === "function") {
    globalThis.gc();
  }
  const memBefore = sampleSelfProcess();
  const cpuBefore = process.cpuUsage();
  const samplesUs: number[] = new Array(iterations);
  const tStart = performance.now();
  for (let i = 0; i < iterations; i++) {
    const opStart = performance.now();
    fn(i);
    samplesUs[i] = (performance.now() - opStart) * 1000;
  }
  const durationMs = Math.max(0.001, performance.now() - tStart);
  const cpuAfter = process.cpuUsage();
  const memAfter = sampleSelfProcess();
  const cpu = computeSelfCpuDelta(cpuBefore, cpuAfter, iterations);

  return {
    iterations,
    durationMs: round3(durationMs),
    opsPerSec: round2(iterations / (durationMs / 1000)),
    latencyUs: summarizeLatency(samplesUs),
    cpu,
    memoryMB: {
      rssBefore: memBefore.rssMB,
      rssAfter: memAfter.rssMB,
      rssPeak: Math.max(memBefore.rssMB, memAfter.rssMB),
      heapUsedBefore: memBefore.heapUsedMB,
      heapUsedAfter: memAfter.heapUsedMB,
      heapTotalAfter: memAfter.heapTotalMB,
      externalAfter: memAfter.externalMB,
      heapDeltaMB: round2(memAfter.heapUsedMB - memBefore.heapUsedMB),
    },
  };
}

async function runAsyncBench(
  iterations: number,
  warmupIterations: number,
  fn: (i: number) => Promise<unknown>
): Promise<HotPathResult> {
  for (let i = 0; i < warmupIterations; i++) {
    await fn(i);
  }
  if (typeof globalThis.gc === "function") {
    globalThis.gc();
  }
  const memBefore = sampleSelfProcess();
  const cpuBefore = process.cpuUsage();
  const samplesUs: number[] = new Array(iterations);
  const tStart = performance.now();
  for (let i = 0; i < iterations; i++) {
    const opStart = performance.now();
    await fn(i);
    samplesUs[i] = (performance.now() - opStart) * 1000;
  }
  const durationMs = Math.max(0.001, performance.now() - tStart);
  const cpuAfter = process.cpuUsage();
  const memAfter = sampleSelfProcess();
  const cpu = computeSelfCpuDelta(cpuBefore, cpuAfter, iterations);

  return {
    iterations,
    durationMs: round3(durationMs),
    opsPerSec: round2(iterations / (durationMs / 1000)),
    latencyUs: summarizeLatency(samplesUs),
    cpu,
    memoryMB: {
      rssBefore: memBefore.rssMB,
      rssAfter: memAfter.rssMB,
      rssPeak: Math.max(memBefore.rssMB, memAfter.rssMB),
      heapUsedBefore: memBefore.heapUsedMB,
      heapUsedAfter: memAfter.heapUsedMB,
      heapTotalAfter: memAfter.heapTotalMB,
      externalAfter: memAfter.externalMB,
      heapDeltaMB: round2(memAfter.heapUsedMB - memBefore.heapUsedMB),
    },
  };
}

export interface HotpathsBenchOutput {
  sqlitePragmas: SqlitePragmaInfo;
  hotPaths: Record<string, Record<string, HotPathResult>>;
}

export async function runHotpathsBenchmarks(options?: {
  scale?: number;
}): Promise<HotpathsBenchOutput> {
  const scale = options?.scale && options.scale > 0 ? options.scale : 1;
  const iters = (n: number) => Math.max(20, Math.round(n * scale));

  // Dynamic imports AFTER isolation env vars have been configured by orchestrator
  const core = await import("../../../src/lib/db/core.ts");
  let db: ReturnType<typeof core.getDbInstance>;
  try {
    db = core.getDbInstance();
  } catch {
    await core.ensureDbInitialized();
    db = core.getDbInstance();
  }

  const {
    initTranslators,
    translateRequest: rawTranslateRequest,
    translateResponse,
    initState,
  } = await import("../../../open-sse/translator/index.ts");
  const translateRequest = rawTranslateRequest as (
    sourceFormat: string,
    targetFormat: string,
    model: string,
    body: Record<string, unknown>,
    stream?: boolean,
    credentials?: unknown,
    provider?: string | null
  ) => unknown;
  const { FORMATS } = await import("../../../open-sse/translator/formats.ts");
  initTranslators();

  const { parseSSEToOpenAIResponse } = await import("../../../open-sse/handlers/sseParser.ts");
  const { sanitizeStreamingChunk, sanitizeOpenAIResponse } =
    await import("../../../open-sse/handlers/responseSanitizer.ts");
  const { extractUsageFromResponse } = await import("../../../open-sse/handlers/usageExtractor.ts");

  const { CircuitBreaker } = await import("../../../src/shared/utils/circuitBreaker.ts");
  const { checkRateLimit, setRateLimiterTestMode } =
    await import("../../../src/shared/utils/rateLimiter.ts");
  const { classify429, parseRetryAfter } = await import("../../../src/shared/utils/classify429.ts");
  const { computeRequestHash, shouldDeduplicate } =
    await import("../../../open-sse/services/requestDedup.ts");

  const providersDb = await import("../../../src/lib/db/providers.ts");
  const combosDb = await import("../../../src/lib/db/combos.ts");
  const apiKeysDb = await import("../../../src/lib/db/apiKeys.ts");
  const usageDb = await import("../../../src/lib/usageDb.ts");

  // ── 1. Translator Benchmarks ──────────────────────────────────────────────
  const smallOpenAi = buildSmallOpenAiPayload();
  const heavyOpenAi = buildToolHeavyOpenAiPayload();
  const smallClaude = buildSmallClaudePayload();
  const geminiChunk = {
    candidates: [
      {
        index: 0,
        content: { role: "model", parts: [{ text: "Gemini translated response chunk." }] },
        finishReason: "STOP",
      },
    ],
    usageMetadata: { promptTokenCount: 18, candidatesTokenCount: 9, totalTokenCount: 27 },
  };
  const claudeChunk = {
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "Claude streamed token" },
  };

  const translator: Record<string, HotPathResult> = {};
  translator.openai_to_claude_small = runSyncBench(iters(2000), 25, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      smallOpenAi,
      true,
      null,
      "anthropic-compatible-bench"
    )
  );
  translator.openai_to_claude_tool_heavy_100kb = runSyncBench(iters(150), 15, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      heavyOpenAi,
      true,
      null,
      "anthropic-compatible-bench"
    )
  );
  translator.claude_to_openai_small = runSyncBench(iters(2000), 25, () =>
    translateRequest(
      FORMATS.CLAUDE,
      FORMATS.OPENAI,
      "gpt-4o-mini",
      smallClaude,
      true,
      null,
      "openai-compatible-bench"
    )
  );
  translator.openai_to_gemini_small = runSyncBench(iters(2000), 25, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.GEMINI,
      "gemini-2.5-flash",
      smallOpenAi,
      true,
      null,
      "gemini"
    )
  );
  translator.openai_to_gemini_tool_heavy_100kb = runSyncBench(iters(150), 15, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.GEMINI,
      "gemini-2.5-flash",
      heavyOpenAi,
      true,
      null,
      "gemini"
    )
  );
  translator.openai_to_responses_small = runSyncBench(iters(2000), 25, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI_RESPONSES,
      "gpt-5",
      smallOpenAi,
      true,
      null,
      "openai"
    )
  );
  translator.openai_to_responses_tool_heavy_100kb = runSyncBench(iters(150), 15, () =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI_RESPONSES,
      "gpt-5",
      heavyOpenAi,
      true,
      null,
      "openai"
    )
  );
  translator.claude_to_openai_response_chunk = runSyncBench(iters(50000), 100, () => {
    const state = initState(FORMATS.OPENAI);
    return translateResponse(FORMATS.CLAUDE, FORMATS.OPENAI, claudeChunk, state);
  });
  translator.gemini_to_openai_response_chunk = runSyncBench(iters(25000), 100, () => {
    const state = initState(FORMATS.OPENAI);
    return translateResponse(FORMATS.GEMINI, FORMATS.OPENAI, geminiChunk, state);
  });

  // ── 2. SSE Engine Benchmarks ──────────────────────────────────────────────
  const sse20 = build20ChunkOpenAiSse();
  const sseLarge132kb = buildLarge132KbSse();
  const thinkingChunks = Array.from({ length: 20 }, (_, idx) => ({
    id: idx,
    object: "chat.completion.chunk",
    created: 1700000000,
    model: "deepseek-reasoner",
    choices: [
      {
        index: 0,
        delta:
          idx < 10 ? { reasoning_content: `step-${idx}\u200D ` } : { content: `answer-${idx} ` },
        finish_reason: idx === 19 ? "stop" : null,
      },
    ],
    ...(idx === 19 ? { usage: { prompt_tokens: 40, completion_tokens: 20 } } : {}),
  }));
  const nonStreamBody = {
    id: "chatcmpl-sanitize",
    object: "chat.completion",
    model: "gpt-4o-mini",
    x_groq: { id: "strip-me" },
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: "<think>internal chain</think>\nFinal answer." },
        finish_reason: "stop",
      },
    ],
    usage: {
      prompt_tokens: 100,
      completion_tokens: 25,
      prompt_tokens_details: { cached_tokens: 40 },
    },
  };
  const usageBodies = [
    {
      usage: {
        prompt_tokens: 120,
        completion_tokens: 45,
        prompt_tokens_details: { cached_tokens: 20 },
      },
    },
    {
      type: "message",
      usage: { input_tokens: 80, output_tokens: 30, cache_read_input_tokens: 15 },
    },
    {
      response: {
        usage: { input_tokens: 90, output_tokens: 25, input_tokens_details: { cached_tokens: 10 } },
      },
    },
    {
      usageMetadata: {
        promptTokenCount: 60,
        candidatesTokenCount: 20,
        thoughtsTokenCount: 5,
        cachedContentTokenCount: 10,
      },
    },
  ];

  const sse: Record<string, HotPathResult> = {};
  sse.sse_parse_20_chunks = runSyncBench(iters(5000), 50, () =>
    parseSSEToOpenAIResponse(sse20, "gpt-4o-mini")
  );
  sse.sse_parse_large_132kb_line = runSyncBench(iters(1000), 20, () =>
    parseSSEToOpenAIResponse(sseLarge132kb, "gpt-4o")
  );
  sse.sse_sanitize_20_thinking_chunks = runSyncBench(iters(5000), 50, () => {
    for (const chunk of thinkingChunks) sanitizeStreamingChunk(chunk);
  });
  sse.sanitize_openai_response = runSyncBench(iters(20000), 100, () =>
    sanitizeOpenAIResponse(nonStreamBody, { parseTextualReasoningTags: true })
  );
  sse.usage_extractor_4_formats = runSyncBench(iters(50000), 100, (i) =>
    extractUsageFromResponse(
      usageBodies[i % usageBodies.length],
      i % 4 === 1 ? "anthropic" : "openai"
    )
  );

  // ── 3. Resilience Benchmarks ──────────────────────────────────────────────
  setRateLimiterTestMode(true);
  const breaker = new CircuitBreaker("bench-hotpath-breaker", {
    failureThreshold: 5,
    resetTimeout: 30_000,
  });
  const rateRules = [
    { limit: 1_000_000, window: 60 },
    { limit: 10_000_000, window: 3600 },
  ];
  const sample429Inputs: Array<{
    status: number;
    headers?: Record<string, string>;
    body?: unknown;
  }> = [
    {
      status: 429,
      headers: { "Retry-After": "30" },
      body: { error: { message: "Rate limit exceeded" } },
    },
    {
      status: 429,
      headers: {},
      body: { error: { message: "You exceeded your current quota, check billing." } },
    },
    { status: 429, headers: { "Retry-After": "2m" }, body: "您的账户额度已用尽，请充值后重试。" },
    { status: 503, headers: {}, body: "Service temporarily unavailable" },
  ];
  const retryAfterSamples = ["60", "5m", "2h", "Wed, 08 May 2030 03:00:00 GMT"];
  const dedupPayload = {
    model: "gpt-4o-mini",
    temperature: 0,
    max_tokens: 256,
    messages: [{ role: "user", content: "Deterministic prompt for dedup hashing benchmark." }],
  };

  const resilience: Record<string, HotPathResult> = {};
  resilience.circuit_breaker_can_execute = runSyncBench(iters(200000), 200, () =>
    breaker.canExecute()
  );
  resilience.circuit_breaker_execute_closed = await runAsyncBench(iters(50000), 100, () =>
    breaker.execute(async () => "ok")
  );
  resilience.rate_limiter_in_memory = await runAsyncBench(iters(40000), 100, (i) =>
    checkRateLimit(`bench-key-${i % 8}`, rateRules)
  );
  resilience.classify_429_and_retry_after = runSyncBench(iters(25000), 100, (i) => {
    const kind = classify429(sample429Inputs[i % sample429Inputs.length]);
    const retrySec = parseRetryAfter(retryAfterSamples[i % retryAfterSamples.length]);
    return { kind, retrySec };
  });
  resilience.request_dedup_hash = runSyncBench(iters(30000), 100, (i) => {
    const ok = shouldDeduplicate(dedupPayload);
    const hash = computeRequestHash(dedupPayload, `tenant-${i % 4}`);
    return { ok, hash };
  });

  // ── 4. SQLite PRAGMAs + Read/Write Benchmarks ─────────────────────────────
  const pragmaJournal = String(db.pragma("journal_mode", { simple: true }) ?? "").toLowerCase();
  const pragmaBusyTimeout = Number(db.pragma("busy_timeout", { simple: true }) ?? 0);
  const pragmaSync = db.pragma("synchronous", { simple: true }) as string | number;
  const pragmaAutoVacuum = db.pragma("auto_vacuum", { simple: true }) as string | number;
  const sqlitePragmas: SqlitePragmaInfo = {
    driver: db.driver,
    journalMode: pragmaJournal,
    busyTimeoutMs: pragmaBusyTimeout,
    synchronous: pragmaSync,
    autoVacuum: pragmaAutoVacuum,
  };

  // Seed deterministic records for SQLite benchmarks
  await providersDb.createProviderNode({
    id: "openai-compatible-sqlite-bench",
    type: "openai-compatible",
    name: "SQLite Bench Node",
    prefix: "sqbench",
    apiType: "chat",
    baseUrl: "http://127.0.0.1:9999/v1",
  });
  await providersDb.createProviderConnection({
    provider: "openai-compatible-sqlite-bench",
    authType: "apikey",
    name: "sqbench-conn",
    apiKey: "sk-sqlite-bench",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "http://127.0.0.1:9999/v1", apiType: "chat" },
  });
  await combosDb.createCombo({
    name: "sqlite-bench-combo",
    strategy: "priority",
    models: ["sqbench/gpt-4o-mini"],
  });
  const createdKey = await apiKeysDb.createApiKey("sqlite-bench-key", "bench-machine");
  const keyValue = typeof createdKey?.key === "string" ? createdKey.key : "";
  const keyHash = opaqueTokenFingerprint(keyValue);

  const stmtReadApiKey = db.prepare(
    "SELECT id, name, key_hash, is_active FROM api_keys WHERE key_hash = ?"
  );
  if (!stmtReadApiKey.get(keyHash)) {
    throw new Error("hotpathsBench: seeded api_key not found by key_hash before benchmark loop");
  }
  const stmtReadConnections = db.prepare(
    "SELECT id, provider, auth_type, priority, is_active FROM provider_connections WHERE provider = ? AND is_active = 1"
  );
  const stmtReadCombo = db.prepare("SELECT id, name, data FROM combos WHERE name = ?");
  const stmtInsertUsage = db.prepare(
    `INSERT INTO usage_history (
      provider, model, connection_id, tokens_input, tokens_output, tokens_cache_read,
      tokens_cache_creation, tokens_reasoning, status, latency_ms, ttft_ms, timestamp
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  const sqlite: Record<string, HotPathResult> = {};
  sqlite.sqlite_read_api_key_prepared = runSyncBench(iters(15000), 100, () =>
    stmtReadApiKey.get(keyHash)
  );
  sqlite.sqlite_read_connections_prepared = runSyncBench(iters(15000), 100, () =>
    stmtReadConnections.all("openai-compatible-sqlite-bench")
  );
  sqlite.sqlite_read_combos_prepared = runSyncBench(iters(15000), 100, () =>
    stmtReadCombo.get("sqlite-bench-combo")
  );
  sqlite.sqlite_write_usage_history_prepared = runSyncBench(iters(500), 20, (i) =>
    stmtInsertUsage.run(
      "openai-compatible-sqlite-bench",
      "gpt-4o-mini",
      "conn-bench",
      100,
      50,
      0,
      0,
      0,
      "success",
      12 + (i % 10),
      5,
      new Date().toISOString()
    )
  );
  sqlite.sqlite_usage_db_save_request_usage = await runAsyncBench(iters(250), 15, (i) =>
    usageDb.saveRequestUsage(
      {
        provider: "openai-compatible-sqlite-bench",
        model: "gpt-4o-mini",
        tokens: { prompt_tokens: 64, completion_tokens: 32 },
        status: "success",
        success: true,
        latencyMs: 15,
        timeToFirstTokenMs: 5,
        timestamp: new Date(Date.now() + i).toISOString(),
        endpoint: "/v1/chat/completions",
      },
      { deduplicate: false }
    )
  );

  return {
    sqlitePragmas,
    hotPaths: {
      translator,
      sse,
      resilience,
      sqlite,
    },
  };
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint && process.argv.includes("--json")) {
  const scaleIdx = process.argv.indexOf("--scale");
  const scaleRaw = scaleIdx !== -1 ? Number(process.argv[scaleIdx + 1]) : 1;
  const scale = Number.isFinite(scaleRaw) && scaleRaw > 0 ? scaleRaw : 1;

  runHotpathsBenchmarks({ scale })
    .then(async (result) => {
      try {
        const core = await import("../../../src/lib/db/core.ts");
        core.resetDbInstance();
      } catch {
        /* ignore */
      }
      process.stdout.write(
        `\n__HOTPATHS_JSON_BEGIN__${JSON.stringify(result)}__HOTPATHS_JSON_END__\n`
      );
      process.exit(0);
    })
    .catch((err) => {
      console.error("[hotpathsBench] fatal:", err);
      process.exit(1);
    });
}
