import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-context-manager-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { compressContext, estimateTokens, getTokenLimit, purifyHistory } =
  await import("../../open-sse/services/contextManager.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ─── estimateTokens ─────────────────────────────────────────────────────────

test("estimateTokens: estimates from string", () => {
  assert.equal(estimateTokens("hello"), 2); // 5/4 = 2
  assert.ok(estimateTokens("a".repeat(100)) === 25);
});

test("estimateTokens: handles null", () => {
  assert.equal(estimateTokens(null), 0);
  assert.equal(estimateTokens(""), 0);
});

// ─── getTokenLimit ──────────────────────────────────────────────────────────

test("getTokenLimit: detects claude", () => {
  assert.equal(getTokenLimit("claude", "claude-sonnet-4"), 200000);
});

test("getTokenLimit: detects gemini", () => {
  assert.equal(getTokenLimit("gemini", "gemini-2.5-pro"), 1048576);
});

test("getTokenLimit: uses GPT-5.5 Codex model context", () => {
  assert.equal(getTokenLimit("codex", "gpt-5.5"), 400000);
});

test("getTokenLimit: default fallback", () => {
  assert.equal(getTokenLimit("unknown"), 128000);
});

// Regression for #8496: hyperagent Claude-family agents (fable/opus/sonnet) must
// resolve to the 1M context window for every fallback model id, driven solely by
// the registry's `defaultContextLength` (open-sse/config/providers/registry/hyperagent) —
// not by a provider-unscoped model-name substring match, which previously collided
// with unrelated providers serving the same Claude model ids (see
// "getTokenLimit: does not force 1M onto non-hyperagent providers" below).
const HYPERAGENT_FALLBACK_MODEL_IDS = [
  "fable-latest",
  "claude-fable-5",
  "opus-latest",
  "claude-opus-4-8",
  "sonnet-latest",
  "claude-sonnet-5",
];

for (const modelId of HYPERAGENT_FALLBACK_MODEL_IDS) {
  test(`getTokenLimit: hyperagent/${modelId} resolves to 1M context`, () => {
    assert.equal(getTokenLimit("hyperagent", modelId), 1_000_000);
  });

  test(`getTokenLimit: ha (alias)/${modelId} resolves to 1M context`, () => {
    assert.equal(getTokenLimit("ha", modelId), 1_000_000);
  });
}

test("getTokenLimit: does not force 1M onto non-hyperagent providers serving the same model ids", () => {
  // windsurf used to pin this exact id at 200000, but its built-in provider entry was
  // retired (#8228 — replaced by devin-desktop). With no per-provider source left,
  // #11034 resolves the effort-suffixed variant via its BASE model (`claude-opus-4.7-max`
  // → `claude-opus-4.7` → canonical `claude-opus-4-7`), whose real catalog window IS 1M.
  // This is a legitimate base-model resolution, not the forbidden hyperagent default leak:
  // it comes from the shared model catalog, never from the hyperagent registry scope.
  assert.equal(getTokenLimit("windsurf", "claude-opus-4.7-max"), 1_000_000);
  // bluesminds still pins its own claude-opus-4-5 entry to 200000, and that pin must win
  // over both the name heuristic and any 1M window from sibling providers/catalogs.
  assert.equal(getTokenLimit("bluesminds", "claude-opus-4-5"), 200000);
});

// ─── compressContext ────────────────────────────────────────────────────────

test("compressContext: returns unchanged if fits", () => {
  const body = {
    model: "claude-sonnet-4",
    messages: [
      { role: "system", content: "You are helpful." },
      { role: "user", content: "Hello" },
    ],
  };
  const result = compressContext(body);
  assert.equal(result.compressed, false);
});

test("compressContext: drops history when Claude system and tools exceed the window", () => {
  const system = "system ".repeat(1600);
  const tools = [{ name: "read", description: "tool ".repeat(400) }];
  const oldTurn = "history ".repeat(200);
  const messages = [
    ...Array.from({ length: 4 }, (_, i) => [
      { role: "user", content: `old ${i} ${oldTurn}` },
      { role: "assistant", content: `reply ${i} ${oldTurn}` },
    ]).flat(),
    { role: "user", content: "keep-this-turn" },
  ];
  const body = { model: "claude-opus-4-8", system, tools, messages };
  const maxTokens = 5000;
  const reserveTokens = 400;
  const target = maxTokens - reserveTokens;
  const messagesOnly = estimateTokens(messages);
  const full = estimateTokens(system) + estimateTokens(tools) + messagesOnly;
  assert.ok(messagesOnly <= target, `fixture messages ${messagesOnly} must fit ${target} alone`);
  assert.ok(full > target, `fixture full ${full} must exceed ${target}`);

  const result = compressContext(body, { maxTokens, reserveTokens });

  assert.equal(result.compressed, true);
  assert.equal(result.body.system, system);
  const fitted =
    estimateTokens(result.body.system) +
    estimateTokens(result.body.tools) +
    estimateTokens(result.body.messages);
  assert.ok(fitted <= target, `fitted ${fitted} still over ${target}`);
  assert.ok(
    (result.body.messages as { content?: unknown }[]).some((m) => m.content === "keep-this-turn")
  );
});

test("compressContext: default reserve scales down for smaller context windows", () => {
  const body = {
    model: "gpt-4",
    messages: [
      { role: "system", content: "You are helpful." },
      { role: "user", content: "Hello" },
    ],
  };

  const result = compressContext(body, { provider: "openai", maxTokens: 8192 });
  assert.equal(result.compressed, false);
  assert.equal(result.stats.final, result.stats.original);
});

test("compressContext: handles null/empty body", () => {
  assert.equal(compressContext(null).compressed, false);
  assert.equal(compressContext({}).compressed, false);
  assert.equal(compressContext({ messages: null }).compressed, false);
});

test("compressContext: Layer 1 — trims long tool messages", () => {
  const longContent = "x".repeat(10000);
  const body = {
    model: "test",
    messages: [
      { role: "user", content: "run tool" },
      {
        role: "assistant",
        content: null,
        tool_calls: [{ id: "t1", type: "function", function: { name: "test_tool" } }],
      },
      { role: "tool", content: longContent, tool_call_id: "t1" },
      { role: "user", content: "done?" },
    ],
  };
  // Use target limit that allows the truncated tool message (~1000 tokens) to survive
  const result = compressContext(body, { maxTokens: 2000, reserveTokens: 100 });
  assert.ok(result.compressed);
  const toolMsg = (result.body.messages as any).find((m: any) => m.role === "tool");
  assert.ok(toolMsg.content.length < longContent.length);
  assert.ok(toolMsg.content.includes("[truncated]"));
});

test("compressContext: Layer 2 — compresses thinking in old messages", () => {
  const body = {
    model: "test",
    messages: [
      { role: "user", content: "q1" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "lots of thinking here ".repeat(500) },
          { type: "text", text: "answer1" },
        ],
      },
      { role: "user", content: "q2" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "more thinking" },
          { type: "text", text: "answer2" },
        ],
      },
    ],
  };
  const result = compressContext(body, { maxTokens: 2000, reserveTokens: 500 });
  // First assistant should have thinking removed
  const firstAssistant = (result.body as any).messages.find((m: any) => m.role === "assistant");
  if (Array.isArray(firstAssistant.content)) {
    const hasThinking = firstAssistant.content.some((b: any) => b.type === "thinking");
    assert.equal(hasThinking, false);
  }
});

test("compressContext: Layer 2 preserves prompt-format thinking tags in string content", () => {
  const body = {
    model: "test",
    messages: [
      { role: "user", content: "q1" },
      {
        role: "assistant",
        content: "<thinking>visible prompt protocol</thinking><content>answer1</content>",
      },
      { role: "user", content: "q2" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "lots of structured thinking here ".repeat(500) },
          { type: "text", text: "answer2" },
        ],
      },
      { role: "user", content: "q3" },
      { role: "assistant", content: "answer3" },
    ],
  };
  const result = compressContext(body, { maxTokens: 2000, reserveTokens: 500 });
  const firstAssistant = (result.body as any).messages.find(
    (m: any) => m.role === "assistant" && typeof m.content === "string"
  );

  assert.equal(
    firstAssistant.content,
    "<thinking>visible prompt protocol</thinking><content>answer1</content>"
  );
});

test("compressContext: Layer 3 — drops old messages to fit", () => {
  const messages = [
    { role: "system", content: "You are helpful" },
    ...Array.from({ length: 100 }, (_, i) => [
      { role: "user", content: `Message ${i}: ${"content ".repeat(50)}` },
      { role: "assistant", content: `Response ${i}: ${"answer ".repeat(50)}` },
    ]).flat(),
  ];
  const body = { model: "test", messages };
  const result = compressContext(body, { maxTokens: 3000, reserveTokens: 500 });
  assert.ok(result.compressed);
  assert.ok((result as any).body.messages.length < messages.length);
  assert.equal(result.body.messages[0].role, "system");
});

// ─── fixToolPairs (Layer 3 tool pair integrity) ─────────────────────────────

test("Layer 3: removes orphaned tool_result (OpenAI format) when tool_use is dropped", () => {
  const messages = [
    { role: "system", content: "system" },
    ...Array.from({ length: 40 }, (_, i) => [
      { role: "user", content: `User ${i}: ${"x".repeat(200)}` },
      { role: "assistant", content: `Asst ${i}: ${"y".repeat(200)}` },
    ]).flat(),
    {
      role: "assistant",
      content: null,
      tool_calls: [{ id: "call_kept", type: "function", function: { name: "read_file" } }],
    },
    { role: "tool", tool_call_id: "call_kept", content: "file contents" },
    {
      role: "assistant",
      content: null,
      tool_calls: [{ id: "call_dropped", type: "function", function: { name: "search" } }],
    },
    { role: "tool", tool_call_id: "call_dropped", content: "search results" },
    { role: "user", content: "Summarize" },
    { role: "assistant", content: "Here is the summary" },
  ];
  const body = { model: "test", messages };
  const result = compressContext(body, { maxTokens: 800, reserveTokens: 200 });
  assert.ok(result.compressed);

  const toolCallIds = new Set();
  for (const msg of result.body.messages) {
    if (msg.role === "assistant" && Array.isArray(msg.tool_calls)) {
      for (const tc of msg.tool_calls) toolCallIds.add(tc.id);
    }
  }
  for (const msg of result.body.messages) {
    if (msg.role === "tool" && msg.tool_call_id) {
      assert.ok(
        toolCallIds.has(msg.tool_call_id),
        `tool_result "${msg.tool_call_id}" has no matching tool_use`
      );
    }
  }
});

test("Layer 3: removes orphaned tool_result (Claude format) when tool_use is dropped", () => {
  const messages = [
    { role: "system", content: "system" },
    ...Array.from({ length: 40 }, (_, i) => [
      { role: "user", content: `User ${i}: ${"x".repeat(200)}` },
      { role: "assistant", content: `Asst ${i}: ${"y".repeat(200)}` },
    ]).flat(),
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_kept", name: "read", input: {} }],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "toolu_kept", content: "file" }],
    },
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_orphaned", name: "search", input: {} }],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "toolu_orphaned", content: "results" }],
    },
    { role: "user", content: "Final question" },
  ];
  const body = { model: "test", messages };
  const result = compressContext(body, { maxTokens: 800, reserveTokens: 200 });
  assert.ok(result.compressed);

  const toolUseIds = new Set();
  for (const msg of result.body.messages) {
    if (msg.role === "assistant" && Array.isArray(msg.content)) {
      for (const block of msg.content) {
        if (block.type === "tool_use" && block.id) toolUseIds.add(block.id);
      }
    }
  }
  for (const msg of result.body.messages) {
    if (msg.role === "user" && Array.isArray(msg.content)) {
      for (const block of msg.content) {
        if (block.type === "tool_result" && block.tool_use_id) {
          assert.ok(
            toolUseIds.has(block.tool_use_id),
            `Claude tool_result "${block.tool_use_id}" has no matching tool_use`
          );
        }
      }
    }
  }
});

test("Layer 3: preserves intact tool_use/tool_result pairs after compression", () => {
  const messages = [
    { role: "system", content: "system" },
    { role: "user", content: "Read file" },
    {
      role: "assistant",
      content: null,
      tool_calls: [{ id: "call_1", type: "function", function: { name: "read" } }],
    },
    { role: "tool", tool_call_id: "call_1", content: "file data" },
    { role: "user", content: "What does it say?" },
    { role: "assistant", content: "It says hello" },
  ];
  const body = { model: "test", messages };
  const result = compressContext(body, { maxTokens: 50000, reserveTokens: 10000 });
  const toolMsg = (result.body.messages as any).find(
    (m: any) => m.role === "tool" && m.tool_call_id === "call_1"
  );
  assert.ok(toolMsg, "tool_result for call_1 should survive compression");
});

test("purifyHistory: uses O(log2 N) binary search on 512+ messages and finds exact fit", () => {
  const messages = [
    { role: "system", content: "System prompt" },
    ...Array.from({ length: 512 }, (_, i) => ({
      role: i % 2 === 0 ? "user" : "assistant",
      content: `Turn ${i}: ${"token ".repeat(20)}`,
    })),
  ];
  const targetTokens = 1500;
  let evaluations = 0;
  const evaluatedKeeps: number[] = [];
  const result = purifyHistory(messages, targetTokens, {
    onEvaluate: (keep) => {
      evaluations += 1;
      evaluatedKeeps.push(keep);
    },
  });

  assert.ok(
    evaluations <= 12,
    `expected O(log2 512) <= 12 evaluations, got ${evaluations} (${evaluatedKeeps.join(",")})`
  );
  assert.ok(estimateTokens(result) <= targetTokens, "purified history must fit targetTokens");

  // Verify exact 36 retained tail messages (system + 36 tail = 37; last user turn is already in tail)
  assert.equal(result.length, 37, `expected 37 total messages (system + 36 tail), got ${result.length}`);
  assert.deepEqual(
    result.slice(1).map((m) => m.content),
    messages.slice(-36).map((m) => m.content),
    "binary search must retain the exact 36 largest fitting tail messages"
  );
  // Confirm k=37 with the compression notice would exceed targetTokens (exhaustive optimality check)
  const nextLarger = [
    {
      role: "system",
      content: `[Context compressed: earlier messages removed to fit context window]\n${messages[0].content}`,
    },
    ...messages.slice(-37),
  ];
  assert.ok(
    estimateTokens(nextLarger) > targetTokens,
    "37 tail messages with notice must exceed targetTokens, proving 36 is the exact maximum"
  );
});

test("purifyHistory: non-monotone tool repair does not discard larger fitting tails", () => {
  const call = (id: string) => ({
    id,
    type: "function",
    function: { name: "f", arguments: "{}" },
  });
  const messages = [
    { role: "user", content: "p".repeat(800) },
    { role: "user", content: "q" },
    { role: "assistant", content: "c", tool_calls: [call("c")] },
    { role: "assistant", content: null, tool_calls: [call("a")] },
    { role: "tool", tool_call_id: "c", content: "c" },
    { role: "tool", tool_call_id: "a", content: "x".repeat(400) },
  ];
  const result = purifyHistory(messages, 50);
  assert.ok(estimateTokens(result) <= 50, `expected <= 50 tokens, got ${estimateTokens(result)}`);
  assert.ok(
    result.some((m) => m.role === "assistant" && m.content === "c"),
    "must retain larger fitting tail containing assistant message 'c'"
  );
});

test("purifyHistory: includes compression notice in budget check while keeping full history notice-free", () => {
  const messages = [
    { role: "system", content: "System prompt" },
    ...Array.from({ length: 512 }, (_, i) => ({
      role: i % 2 === 0 ? "user" : "assistant",
      content: "x".repeat(120),
    })),
  ];
  const compressed = purifyHistory(messages, 1500);
  assert.ok(
    estimateTokens(compressed) <= 1500,
    `compressed history with notice must fit 1500 tokens, got ${estimateTokens(compressed)}`
  );
  assert.ok(
    String(compressed[0].content).includes("[Context compressed:"),
    "compressed history must include notice"
  );

  const full = purifyHistory(messages.slice(0, 5), 10000);
  assert.equal(full[0].content, "System prompt", "full-history path must remain notice-free");
});
