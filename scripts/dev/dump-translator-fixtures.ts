/**
 * Golden Fixture Dumper for Go Migration
 *
 * Captures exact input/output pairs from the real TypeScript translator,
 * SSE parser, sanitizer, and usage extractor functions. These fixtures
 * are used by Go tests to verify byte/JSON parity.
 *
 * Run with: node --expose-gc --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts scripts/dev/dump-translator-fixtures.ts
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "../..");

// Output directories
const TRANSLATOR_TESTDATA = path.join(PROJECT_ROOT, "internal", "translator", "testdata");
const SSE_TESTDATA = path.join(PROJECT_ROOT, "internal", "sse", "testdata");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function writeJson(filePath: string, data: unknown) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
}

function writeText(filePath: string, data: string) {
  fs.writeFileSync(filePath, data);
}

// ============================================================================
// Benchmark Payload Builders (copied from BASELINE_BENCHMARKS.md §5.1/§5.2)
// ============================================================================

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

function buildThinkingChunks(): Array<Record<string, unknown>> {
  return Array.from({ length: 20 }, (_, idx) => ({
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
}

function buildNonStreamBody(): Record<string, unknown> {
  return {
    id: "chatcmpl-sanitize",
    object: "chat.completion",
    model: "gpt-4o-mini",
    x_groq: { id: "strip-me" },
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: "internal chain\nFinal answer." },
        finish_reason: "stop",
      },
    ],
    usage: {
      prompt_tokens: 100,
      completion_tokens: 25,
      prompt_tokens_details: { cached_tokens: 40 },
    },
  };
}

function buildUsageBodies(): Array<Record<string, unknown>> {
  return [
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
}

function buildGeminiChunk(): Record<string, unknown> {
  return {
    candidates: [
      {
        index: 0,
        content: { role: "model", parts: [{ text: "Gemini translated response chunk." }] },
        finishReason: "STOP",
      },
    ],
    usageMetadata: { promptTokenCount: 18, candidatesTokenCount: 9, totalTokenCount: 27 },
  };
}

function buildClaudeChunk(): Record<string, unknown> {
  return {
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "Claude streamed token" },
  };
}

// ============================================================================
// Main Fixture Generation
// ============================================================================

async function main() {
  console.log("[fixture-dumper] Starting golden fixture capture...");

  ensureDir(TRANSLATOR_TESTDATA);
  ensureDir(SSE_TESTDATA);

  // Dynamic imports of the real TS modules
  const {
    initTranslators,
    translateRequest: rawTranslateRequest,
    translateResponse,
    initState,
  } = await import("../../open-sse/translator/index.ts");
  const translateRequest = rawTranslateRequest as (
    sourceFormat: string,
    targetFormat: string,
    model: string,
    body: Record<string, unknown>,
    stream?: boolean,
    credentials?: unknown,
    provider?: string | null
  ) => unknown;

  const { FORMATS } = await import("../../open-sse/translator/formats.ts");
  const { parseSSEToOpenAIResponse } = await import("../../open-sse/handlers/sseParser.ts");
  const { sanitizeStreamingChunk, sanitizeOpenAIResponse } =
    await import("../../open-sse/handlers/responseSanitizer.ts");
  const { extractUsageFromResponse } = await import("../../open-sse/handlers/usageExtractor.ts");

  initTranslators();

  // --------------------------------------------------------------------------
  // 1. Translator Request Fixtures (§5.1)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing translator request fixtures...");

  const smallOpenAi = buildSmallOpenAiPayload();
  const heavyOpenAi = buildToolHeavyOpenAiPayload();
  const smallClaude = buildSmallClaudePayload();

  const requestFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // openai_to_claude_small
  requestFixtures.openai_to_claude_small = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
      model: "claude-3-5-sonnet",
      body: smallOpenAi,
      stream: true,
      credentials: null,
      provider: "anthropic-compatible-bench",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      smallOpenAi,
      true,
      null,
      "anthropic-compatible-bench"
    ),
  };

  // openai_to_claude_tool_heavy_100kb
  requestFixtures.openai_to_claude_tool_heavy_100kb = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
      model: "claude-3-5-sonnet",
      body: heavyOpenAi,
      stream: true,
      credentials: null,
      provider: "anthropic-compatible-bench",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      heavyOpenAi,
      true,
      null,
      "anthropic-compatible-bench"
    ),
  };

  // claude_to_openai_small
  requestFixtures.claude_to_openai_small = {
    input: {
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.OPENAI,
      model: "gpt-4o-mini",
      body: smallClaude,
      stream: true,
      credentials: null,
      provider: "openai-compatible-bench",
    },
    output: translateRequest(
      FORMATS.CLAUDE,
      FORMATS.OPENAI,
      "gpt-4o-mini",
      smallClaude,
      true,
      null,
      "openai-compatible-bench"
    ),
  };

  // openai_to_gemini_small
  requestFixtures.openai_to_gemini_small = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.GEMINI,
      model: "gemini-2.5-flash",
      body: smallOpenAi,
      stream: true,
      credentials: null,
      provider: "gemini",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.GEMINI,
      "gemini-2.5-flash",
      smallOpenAi,
      true,
      null,
      "gemini"
    ),
  };

  // openai_to_gemini_tool_heavy_100kb
  requestFixtures.openai_to_gemini_tool_heavy_100kb = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.GEMINI,
      model: "gemini-2.5-flash",
      body: heavyOpenAi,
      stream: true,
      credentials: null,
      provider: "gemini",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.GEMINI,
      "gemini-2.5-flash",
      heavyOpenAi,
      true,
      null,
      "gemini"
    ),
  };

  // openai_to_responses_small
  requestFixtures.openai_to_responses_small = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.OPENAI_RESPONSES,
      model: "gpt-5",
      body: smallOpenAi,
      stream: true,
      credentials: null,
      provider: "openai",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI_RESPONSES,
      "gpt-5",
      smallOpenAi,
      true,
      null,
      "openai"
    ),
  };

  // openai_to_responses_tool_heavy_100kb
  requestFixtures.openai_to_responses_tool_heavy_100kb = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.OPENAI_RESPONSES,
      model: "gpt-5",
      body: heavyOpenAi,
      stream: true,
      credentials: null,
      provider: "openai",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI_RESPONSES,
      "gpt-5",
      heavyOpenAi,
      true,
      null,
      "openai"
    ),
  };

  writeJson(path.join(TRANSLATOR_TESTDATA, "request-fixtures.json"), requestFixtures);

  // --------------------------------------------------------------------------
  // 2. Translator Response Fixtures (§5.1 response chunks)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing translator response fixtures...");

  const geminiChunk = buildGeminiChunk();
  const claudeChunk = buildClaudeChunk();

  const responseFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // claude_to_openai_response_chunk
  const claudeState = initState(FORMATS.OPENAI);
  responseFixtures.claude_to_openai_response_chunk = {
    input: {
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.OPENAI,
      chunk: claudeChunk,
      state: "initState(OPENAI)",
    },
    output: translateResponse(FORMATS.CLAUDE, FORMATS.OPENAI, claudeChunk, claudeState),
  };

  // gemini_to_openai_response_chunk
  const geminiState = initState(FORMATS.OPENAI);
  responseFixtures.gemini_to_openai_response_chunk = {
    input: {
      sourceFormat: FORMATS.GEMINI,
      targetFormat: FORMATS.OPENAI,
      chunk: geminiChunk,
      state: "initState(OPENAI)",
    },
    output: translateResponse(FORMATS.GEMINI, FORMATS.OPENAI, geminiChunk, geminiState),
  };

  writeJson(path.join(TRANSLATOR_TESTDATA, "response-fixtures.json"), responseFixtures);

  // --------------------------------------------------------------------------
  // 3. SSE Parser Fixtures (§5.2)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing SSE parser fixtures...");

  const sse20 = build20ChunkOpenAiSse();
  const sseLarge132kb = buildLarge132KbSse();

  const sseFixtures: Record<string, { input: string; output: unknown }> = {};

  sseFixtures.sse_parse_20_chunks = {
    input: sse20,
    output: parseSSEToOpenAIResponse(sse20, "gpt-4o-mini"),
  };

  sseFixtures.sse_parse_large_132kb_line = {
    input: sseLarge132kb,
    output: parseSSEToOpenAIResponse(sseLarge132kb, "gpt-4o"),
  };

  writeJson(path.join(SSE_TESTDATA, "parser-fixtures.json"), sseFixtures);

  // --------------------------------------------------------------------------
  // 4. SSE Sanitizer Fixtures (§5.2)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing SSE sanitizer fixtures...");

  const thinkingChunks = buildThinkingChunks();
  const nonStreamBody = buildNonStreamBody();

  const sanitizerFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // sse_sanitize_20_thinking_chunks
  const sanitizedThinkingChunks = thinkingChunks.map((chunk) => sanitizeStreamingChunk(chunk));
  sanitizerFixtures.sse_sanitize_20_thinking_chunks = {
    input: thinkingChunks,
    output: sanitizedThinkingChunks,
  };

  // sanitize_openai_response
  sanitizerFixtures.sanitize_openai_response = {
    input: { body: nonStreamBody, options: { parseTextualReasoningTags: true } },
    output: sanitizeOpenAIResponse(nonStreamBody, { parseTextualReasoningTags: true }),
  };

  writeJson(path.join(SSE_TESTDATA, "sanitizer-fixtures.json"), sanitizerFixtures);

  // --------------------------------------------------------------------------
  // 5. Usage Extractor Fixtures (§5.2)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing usage extractor fixtures...");

  const usageBodies = buildUsageBodies();

  const usageFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // usage_extractor_4_formats
  const usageOutputs = usageBodies.map((body, i) =>
    extractUsageFromResponse(body, i % 4 === 1 ? "anthropic" : "openai")
  );
  usageFixtures.usage_extractor_4_formats = {
    input: usageBodies.map((body, i) => ({ body, format: i % 4 === 1 ? "anthropic" : "openai" })),
    output: usageOutputs,
  };

  writeJson(path.join(SSE_TESTDATA, "usage-fixtures.json"), usageFixtures);

  // --------------------------------------------------------------------------
  // 6. Format Registry Fixtures (T2.1)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing format registry fixtures...");

  const { getRequestTranslator, getResponseTranslator } =
    await import("../../open-sse/translator/registry.ts");

  const formatFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // Test registry lookup for all format pairs
  const formatPairs = [
    [FORMATS.OPENAI, FORMATS.CLAUDE],
    [FORMATS.OPENAI, FORMATS.GEMINI],
    [FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES],
    [FORMATS.CLAUDE, FORMATS.OPENAI],
    [FORMATS.GEMINI, FORMATS.OPENAI],
    [FORMATS.OPENAI, FORMATS.ANTIGRAVITY],
    [FORMATS.CLAUDE, FORMATS.GEMINI],
  ];

  for (const [from, to] of formatPairs) {
    const reqTranslator = getRequestTranslator(from, to);
    const respTranslator = getResponseTranslator(from, to);
    formatFixtures[`registry_${from}_to_${to}`] = {
      input: { from, to },
      output: {
        requestTranslator: reqTranslator ? "found" : "not_found",
        responseTranslator: respTranslator ? "found" : "not_found",
      },
    };
  }

  writeJson(path.join(TRANSLATOR_TESTDATA, "format-registry-fixtures.json"), formatFixtures);

  // --------------------------------------------------------------------------
  // 7. Helper Fixtures (for T2.2)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing helper fixtures...");

  const { adjustMaxTokens } = await import("../../open-sse/translator/helpers/maxTokensHelper.ts");
  const { normalizeClaudeToolInputSchema, sanitizeToolId } =
    await import("../../open-sse/translator/helpers/schemaCoercion.ts");
  const { safeParseJSON } = await import("../../open-sse/translator/helpers/jsonUtil.ts");

  const helperFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // maxTokensHelper
  helperFixtures.maxTokensHelper_adjustMaxTokens = {
    input: { max_tokens: 4096 },
    output: adjustMaxTokens({ max_tokens: 4096 }),
  };
  helperFixtures.maxTokensHelper_adjustMaxTokens_default = {
    input: { model: "claude-3-5-sonnet", provider: "anthropic" },
    output: adjustMaxTokens({ model: "claude-3-5-sonnet", provider: "anthropic" }),
  };

  // schemaCoercion
  helperFixtures.schemaCoercion_normalizeClaudeToolInputSchema = {
    input: {
      schema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
    },
    output: normalizeClaudeToolInputSchema({
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
    }),
  };

  helperFixtures.schemaCoercion_sanitizeToolId = {
    input: "call_abc123",
    output: sanitizeToolId("call_abc123"),
  };

  // jsonUtil
  helperFixtures.jsonUtil_safeParseJSON_valid = {
    input: '{"key": "value"}',
    output: safeParseJSON('{"key": "value"}', null),
  };
  helperFixtures.jsonUtil_safeParseJSON_invalid = {
    input: "not json",
    output: safeParseJSON("not json", null),
  };

  writeJson(path.join(TRANSLATOR_TESTDATA, "helper-fixtures.json"), helperFixtures);

  // --------------------------------------------------------------------------
  // 8. Edge Case Fixtures (malformed inputs, multimodal, reasoning blocks)
  // --------------------------------------------------------------------------
  console.log("[fixture-dumper] Capturing edge case fixtures...");

  const edgeFixtures: Record<string, { input: unknown; output: unknown }> = {};

  // Malformed SSE
  edgeFixtures.malformed_sse_missing_data_prefix = {
    input: "event: message\n\nid: 123\n\n",
    output: parseSSEToOpenAIResponse("event: message\n\nid: 123\n\n", "gpt-4o-mini"),
  };

  edgeFixtures.malformed_sse_invalid_json = {
    input: "data: not valid json\n\n",
    output: parseSSEToOpenAIResponse("data: not valid json\n\n", "gpt-4o-mini"),
  };

  // Multimodal content
  const multimodalPayload = {
    model: "gpt-4o",
    stream: true,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Analyze this image" },
          {
            type: "image_url",
            image_url: {
              url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
            },
          },
        ],
      },
    ],
  };
  edgeFixtures.openai_to_claude_multimodal = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
      model: "claude-3-5-sonnet",
      body: multimodalPayload,
      stream: true,
      credentials: null,
      provider: "anthropic-compatible-bench",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      multimodalPayload,
      true,
      null,
      "anthropic-compatible-bench"
    ),
  };

  // Reasoning/thinking blocks
  const reasoningPayload = {
    model: "gpt-4o",
    stream: true,
    reasoning_effort: "high",
    messages: [{ role: "user", content: "Solve this complex problem step by step" }],
  };
  edgeFixtures.openai_to_claude_reasoning = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
      model: "claude-3-5-sonnet",
      body: reasoningPayload,
      stream: true,
      credentials: null,
      provider: "anthropic-compatible-bench",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      reasoningPayload,
      true,
      null,
      "anthropic-compatible-bench"
    ),
  };

  // Unknown fields pass-through test
  const unknownFieldsPayload = {
    model: "gpt-4o",
    stream: true,
    service_tier: "flex",
    cache_control: { type: "ephemeral" },
    custom_provider_extension: { some: "data" },
    messages: [{ role: "user", content: "Test unknown fields" }],
  };
  edgeFixtures.openai_to_claude_unknown_fields = {
    input: {
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
      model: "claude-3-5-sonnet",
      body: unknownFieldsPayload,
      stream: true,
      credentials: null,
      provider: "anthropic-compatible-bench",
    },
    output: translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "claude-3-5-sonnet",
      unknownFieldsPayload,
      true,
      null,
      "anthropic-compatible-bench"
    ),
  };

  writeJson(path.join(TRANSLATOR_TESTDATA, "edge-fixtures.json"), edgeFixtures);

  console.log("[fixture-dumper] ✅ All golden fixtures captured successfully!");
  console.log(`[fixture-dumper] Translator testdata: ${TRANSLATOR_TESTDATA}`);
  console.log(`[fixture-dumper] SSE testdata: ${SSE_TESTDATA}`);
}

main().catch((err) => {
  console.error("[fixture-dumper] Failed:", err);
  process.exit(1);
});
