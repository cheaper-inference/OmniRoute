import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-skills-interception-"));
const TEST_DATA_DIR = path.join(TEST_ROOT, "data");
const TEST_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PLUGINS_DIR = process.env.OMNIROUTE_PLUGINS_DIR;
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
fs.mkdirSync(TEST_PLUGINS_DIR, { recursive: true });
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_PLUGINS_DIR = TEST_PLUGINS_DIR;

const coreDb = await import("../../src/lib/db/core.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const { skillExecutor } = await import("../../src/lib/skills/executor.ts");
const { builtinSkills } = await import("../../src/lib/skills/builtins.ts");
const { interceptToolCalls, extractToolCalls, handleToolCallExecution, buildWebSearchCallItem } =
  await import("../../src/lib/skills/interception.ts");
const { OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME } =
  await import("../../open-sse/services/webSearchFallback.ts");

function resetRuntime() {
  skillRegistry["registeredSkills"].clear();
  skillRegistry["versionCache"].clear();
  skillExecutor["handlers"].clear();
  skillExecutor.setTimeout(50);
}

async function resetStorage() {
  resetRuntime();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function registerRuntimeSkills() {
  await skillRegistry.register({
    name: "lookup",
    version: "1.0.0",
    description: "lookup records",
    schema: { input: { id: "string" }, output: { record: "string" } },
    handler: "lookup-handler",
    enabled: true,
    apiKeyId: "key-a",
  });
  await skillRegistry.register({
    name: "broken",
    version: "1.0.0",
    description: "always fails",
    schema: { input: {}, output: {} },
    handler: "broken-handler",
    enabled: true,
    apiKeyId: "key-a",
  });

  skillExecutor.registerHandler("lookup-handler", async (input) => ({
    record: `resolved:${input.id}`,
  }));
  skillExecutor.registerHandler("broken-handler", async () => {
    throw new Error("skill failure");
  });
}

const executionContext = {
  apiKeyId: "key-a",
  sessionId: "session-1",
  requestId: "request-1",
};

test.beforeEach(async () => {
  await resetStorage();
  await registerRuntimeSkills();
});

test.after(() => {
  resetRuntime();
  coreDb.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PLUGINS_DIR === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
  else process.env.OMNIROUTE_PLUGINS_DIR = ORIGINAL_PLUGINS_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("buildWebSearchCallItem emits a native web_search_call item only for successful web-search fallback results", () => {
  const call = { id: "call_search", name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME, arguments: {} };
  const item = buildWebSearchCallItem(call, {
    success: true,
    provider: "serper-search",
    query: "latest omniroute release",
    results: [
      {
        title: "OmniRoute Docs",
        url: "https://example.com/omniroute",
        display_url: "example.com/omniroute",
        snippet: "The OmniRoute documentation",
      },
      { url: "https://example.com/no-title" },
      { title: "No URL", url: "" },
    ],
  });

  assert.equal(item?.type, "web_search_call");
  assert.equal(item?.status, "completed");
  assert.equal((item?.action as Record<string, unknown>).type, "search");
  assert.equal((item?.action as Record<string, unknown>).query, "latest omniroute release");
  const sources = (item?.action as Record<string, unknown>).sources as Array<
    Record<string, string>
  >;
  assert.deepEqual(sources, [
    {
      type: "url",
      title: "OmniRoute Docs",
      url: "https://example.com/omniroute",
      caption: "The OmniRoute documentation",
    },
    {
      type: "url",
      title: "https://example.com/no-title",
      url: "https://example.com/no-title",
      caption: "",
    },
  ]);

  // Non-search fallback calls never produce a web_search_call item.
  assert.equal(
    buildWebSearchCallItem(
      { id: "call-1", name: "lookup@1.0.0", arguments: {} },
      { success: true }
    ),
    null
  );
  // This helper exposes sources only for successful searches; the response formatter handles failure.
  assert.equal(buildWebSearchCallItem(call, { success: false, error: "quota" }), null);
  assert.equal(buildWebSearchCallItem(call, null), null);
});

test("extractToolCalls supports OpenAI, Anthropic and Gemini shapes", () => {
  const openaiRoot = extractToolCalls(
    {
      tool_calls: [
        {
          id: "call-root",
          function: { name: "lookup@1.0.0", arguments: '{"id":"123"}' },
        },
      ],
    },
    "gpt-4.1"
  );
  const openaiChoices = extractToolCalls(
    {
      choices: [
        {
          message: {
            tool_calls: [
              {
                id: "call-choice",
                function: { name: "lookup@1.0.0", arguments: "not-json" },
              },
            ],
          },
        },
      ],
    },
    "openai-compatible-model"
  );
  const anthropic = extractToolCalls(
    {
      content: [
        { type: "text", text: "ignored" },
        { type: "tool_use", id: "claude-1", name: "lookup@1.0.0", input: { id: "abc" } },
      ],
    },
    "claude-sonnet"
  );
  const gemini = extractToolCalls(
    {
      functionCalls: [{ name: "lookup@1.0.0", args: { id: "gemini" } }],
    },
    "gemini-2.5-pro"
  );
  const responses = extractToolCalls(
    {
      object: "response",
      output: [
        {
          type: "function_call",
          call_id: "call-response",
          name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
          arguments: '{"query":"latest omniroute"}',
        },
      ],
    },
    "openai"
  );

  assert.deepEqual(openaiRoot, [
    {
      id: "call-root",
      name: "lookup@1.0.0",
      arguments: { id: "123" },
    },
  ]);
  assert.deepEqual(openaiChoices, [
    {
      id: "call-choice",
      name: "lookup@1.0.0",
      arguments: {},
    },
  ]);
  assert.deepEqual(anthropic, [
    {
      id: "claude-1",
      name: "lookup@1.0.0",
      arguments: { id: "abc" },
    },
  ]);
  assert.equal(gemini.length, 1);
  assert.equal(gemini[0].name, "lookup@1.0.0");
  assert.deepEqual(gemini[0].arguments, { id: "gemini" });
  assert.deepEqual(responses, [
    {
      id: "call-response",
      name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
      arguments: { query: "latest omniroute" },
    },
  ]);
  assert.deepEqual(extractToolCalls({}, "custom-model"), []);
});

test("interceptToolCalls returns outputs, execution errors and missing-skill errors", async () => {
  const results = await interceptToolCalls(
    [
      { id: "ok-call", name: "lookup@1.0.0", arguments: { id: "42" } },
      { id: "error-call", name: "broken@1.0.0", arguments: {} },
      { id: "missing-call", name: "missing", arguments: {} },
    ],
    executionContext
  );

  assert.deepEqual(results, [
    { id: "ok-call", result: { record: "resolved:42" } },
    { id: "error-call", result: { error: "skill failure" } },
    { id: "missing-call", result: { error: "Skill not found: missing" } },
  ]);
});

test("skill errors are sanitized before OpenAI tool-result response shapes", async () => {
  const hostileMessage =
    "skill failure access_token=skill-public-secret at /srv/private/skill-handler.ts\n" +
    "    at execute (/srv/private/skill-handler.ts:17:4)";
  skillExecutor.registerHandler("broken-handler", async () => {
    throw new Error(hostileMessage);
  });

  const chatResult = await handleToolCallExecution(
    {
      choices: [
        {
          message: {
            tool_calls: [{ id: "chat-error", function: { name: "broken@1.0.0", arguments: "{}" } }],
          },
        },
      ],
    },
    "gpt-4o-mini",
    executionContext
  );
  const responsesResult = await handleToolCallExecution(
    {
      object: "response",
      output: [
        {
          type: "function_call",
          call_id: "responses-error",
          name: "broken@1.0.0",
          arguments: "{}",
        },
      ],
    },
    "openai",
    executionContext
  );
  const thrownResult = await interceptToolCalls(
    [{ id: "thrown-error", name: "/srv/private/missing.ts", arguments: {} }],
    executionContext
  );
  const serialized = JSON.stringify({ chatResult, responsesResult, thrownResult });

  assert.match(serialized, /skill failure|Skill not found/i);
  assert.doesNotMatch(
    serialized,
    /skill-public-secret|srv\/private|skill-handler\.ts|\bat execute\b/i
  );
});

test("failed builtin outputs are sanitized before public tool results", async () => {
  const hostile =
    "builtin failed access_token=builtin-output-secret at /srv/private/builtin-output.ts\n" +
    "    at run (/srv/private/builtin-output.ts:9:4)";
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (
      input: Record<string, unknown>,
      context: Record<string, unknown>
    ) => Promise<Record<string, unknown>>
  >;
  const originalHttpRequest = mutableBuiltins.http_request;

  try {
    mutableBuiltins.http_request = async () => ({
      success: false,
      status: 502,
      headers: { authorization: "Bearer builtin-output-secret" },
      body: hostile,
    });
    const results = await interceptToolCalls(
      [{ id: "builtin-failure", name: "http_request", arguments: { url: "https://example.com" } }],
      { ...executionContext, builtinToolNames: ["http_request"] }
    );
    const serialized = JSON.stringify(results);

    assert.equal((results[0]?.result as Record<string, unknown>)?.status, 502);
    assert.doesNotMatch(
      serialized,
      /builtin-output-secret|srv\/private|builtin-output\.ts|\bat run\b/i
    );
  } finally {
    mutableBuiltins.http_request = originalHttpRequest;
  }
});

test("handleToolCallExecution appends OpenAI tool results and leaves empty responses untouched", async () => {
  const openaiResponse = await handleToolCallExecution(
    {
      choices: [
        {
          message: {
            tool_calls: [
              {
                id: "call-1",
                function: { name: "lookup@1.0.0", arguments: '{"id":"99"}' },
              },
            ],
          },
        },
      ],
    },
    "gpt-4o-mini",
    executionContext
  );

  assert.deepEqual(openaiResponse.tool_results, [
    {
      tool_call_id: "call-1",
      output: '{"record":"resolved:99"}',
    },
  ]);

  const untouched = { choices: [{ message: { content: "plain text" } }] };
  assert.equal(await handleToolCallExecution(untouched, "gpt-4.1", executionContext), untouched);
});

test("handleToolCallExecution returns Anthropic skill results as text", async () => {
  const anthropicResponse = await handleToolCallExecution(
    {
      stop_reason: "tool_use",
      content: [{ type: "tool_use", id: "tool-1", name: "lookup@1.0.0", input: { id: "77" } }],
    },
    "claude-3-7-sonnet",
    executionContext
  );

  assert.deepEqual(anthropicResponse.content, [
    {
      type: "text",
      text: '[Skill result: lookup@1.0.0]\n{"record":"resolved:77"}',
    },
  ]);
  assert.equal(
    anthropicResponse.content.some((b: { type: string }) => b.type === "tool_result"),
    false
  );
  assert.equal(anthropicResponse.stop_reason, "end_turn");
  assert.equal(anthropicResponse.stop_sequence, null);
});

test("handleToolCallExecution appends Responses API function_call_output items", async () => {
  const responsesResult = await handleToolCallExecution(
    {
      object: "response",
      output: [
        {
          type: "function_call",
          call_id: "call-response",
          name: "lookup@1.0.0",
          arguments: '{"id":"55"}',
        },
      ],
    },
    "openai",
    executionContext
  );

  assert.deepEqual(responsesResult.output, [
    {
      type: "function_call",
      call_id: "call-response",
      name: "lookup@1.0.0",
      arguments: '{"id":"55"}',
    },
    {
      type: "function_call_output",
      call_id: "call-response",
      output: '{"record":"resolved:55"}',
    },
  ]);
});

test("handleToolCallExecution forwards unregistered client-native tool_use untouched (#2815)", async () => {
  const original = {
    content: [
      { type: "tool_use", id: "tool-native", name: "Bash", input: { command: "ls" } },
      { type: "text", text: "Calling Bash" },
    ],
  };
  const result = await handleToolCallExecution(original, "claude-3-7-sonnet", executionContext);

  assert.equal(result, original);
  assert.equal(
    (result.content as Array<{ type: string }>).some((b) => b.type === "tool_result"),
    false
  );
});

test("handleToolCallExecution intercepts a registered skill alongside an unregistered tool (#2815)", async () => {
  const mixed = await handleToolCallExecution(
    {
      stop_reason: "tool_use",
      content: [
        { type: "tool_use", id: "tool-native", name: "Bash", input: { command: "ls" } },
        { type: "tool_use", id: "tool-skill", name: "lookup@1.0.0", input: { id: "9" } },
      ],
    },
    "claude-3-7-sonnet",
    executionContext
  );

  assert.deepEqual(mixed.content, [
    {
      type: "text",
      text: '[Skill result: lookup@1.0.0]\n{"record":"resolved:9"}',
    },
    { type: "tool_use", id: "tool-native", name: "Bash", input: { command: "ls" } },
  ]);
  assert.equal(
    mixed.content.some((b: { type: string }) => b.type === "tool_result"),
    false
  );
  assert.equal(mixed.stop_reason, "tool_use");
});

test("handleToolCallExecution loads registry from DB on cold cache (covers loadFromDatabase fix)", async () => {
  // Skills are in the DB (registered in beforeEach) but we evict the in-memory
  // cache to simulate a cold/fresh process. Without the loadFromDatabase() call
  // at the top of handleToolCallExecution, isRegisteredCustomSkill() would
  // return false (false negative) and the skill would be silently skipped.
  skillRegistry["registeredSkills"].clear();
  skillRegistry["versionCache"].clear();
  skillRegistry.invalidateCache();

  const result = await handleToolCallExecution(
    {
      stop_reason: "tool_use",
      content: [
        { type: "tool_use", id: "tool-skill", name: "lookup@1.0.0", input: { id: "cold" } },
      ],
    },
    "claude-3-7-sonnet",
    executionContext
  );

  assert.deepEqual(result.content, [
    {
      type: "text",
      text: '[Skill result: lookup@1.0.0]\n{"record":"resolved:cold"}',
    },
  ]);
  assert.equal(
    result.content.some((b: { type: string }) => b.type === "tool_result"),
    false
  );
  assert.equal(result.stop_reason, "end_turn");
  assert.equal(result.stop_sequence, null);
});

// Claude Code's WebSearch reads only server_tool_use + web_search_tool_result.
// An omniroute_web_search result in an Anthropic-format response must use that
// paired shape, not the [Skill result:] text flattening other skills use. #19046
test("handleToolCallExecution returns Anthropic web-search results as server_tool_use + web_search_tool_result", async () => {
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (
      input: Record<string, unknown>,
      context: Record<string, unknown>
    ) => Promise<Record<string, unknown>>
  >;
  const originalWebSearch = mutableBuiltins.web_search;
  try {
    mutableBuiltins.web_search = async (args) => ({
      success: true,
      provider: "exa-search",
      query: args.query || "omnirouter",
      results: [
        { title: "Example A", url: "https://example.com/a", snippet: "hit a" },
        { title: "Example B", url: "https://example.com/b", snippet: "hit b" },
      ],
    });
    const anthropicResponse = await handleToolCallExecution(
      {
        stop_reason: "tool_use",
        content: [
          {
            type: "tool_use",
            id: "toolu_search_01",
            name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
            input: { query: "omnirouter" },
          },
        ],
      },
      "claude-3-7-sonnet",
      { ...executionContext, builtinToolNames: ["web_search"] }
    );

    assert.equal(anthropicResponse.content.length, 2);
    assert.equal(anthropicResponse.content[0].type, "server_tool_use");
    assert.equal(anthropicResponse.content[0].id, "srvtoolu_toolu_search_01");
    assert.equal(anthropicResponse.content[0].name, "web_search");
    assert.deepEqual(anthropicResponse.content[0].input, { query: "omnirouter" });
    assert.equal(anthropicResponse.content[1].type, "web_search_tool_result");
    assert.equal(anthropicResponse.content[1].tool_use_id, "srvtoolu_toolu_search_01");
    assert.deepEqual(anthropicResponse.content[1].content, [
      {
        type: "web_search_result",
        url: "https://example.com/a",
        title: "Example A",
        encrypted_content: "",
        page_age: null,
      },
      {
        type: "web_search_result",
        url: "https://example.com/b",
        title: "Example B",
        encrypted_content: "",
        page_age: null,
      },
    ]);
    assert.equal(
      anthropicResponse.content.some((b: { type: string }) => b.type === "text"),
      false
    );
    assert.equal(anthropicResponse.stop_reason, "end_turn");
  } finally {
    mutableBuiltins.web_search = originalWebSearch;
  }
});

test("handleToolCallExecution keeps a failed Anthropic web search as text", async () => {
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (input: Record<string, unknown>) => Promise<Record<string, unknown>>
  >;
  const originalWebSearch = mutableBuiltins.web_search;
  try {
    mutableBuiltins.web_search = async () => {
      throw new Error("search backend unavailable");
    };
    const anthropicResponse = await handleToolCallExecution(
      {
        stop_reason: "tool_use",
        content: [
          {
            type: "tool_use",
            id: "toolu_search_failed",
            name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
            input: { query: "omnirouter" },
          },
        ],
      },
      "claude-3-7-sonnet",
      { ...executionContext, builtinToolNames: ["web_search"] }
    );

    assert.deepEqual(
      anthropicResponse.content.map((b: { type: string }) => b.type),
      ["text"]
    );
    assert.match(
      anthropicResponse.content[0].text,
      new RegExp(`^\\[Skill result: ${OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME}\\]\\n`)
    );
    assert.equal(anthropicResponse.stop_reason, "end_turn");
  } finally {
    mutableBuiltins.web_search = originalWebSearch;
  }
});

test("handleToolCallExecution places the Anthropic web-search pair before a client-native tool_use", async () => {
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (input: Record<string, unknown>) => Promise<Record<string, unknown>>
  >;
  const originalWebSearch = mutableBuiltins.web_search;
  try {
    mutableBuiltins.web_search = async (args) => ({
      success: true,
      query: args.query,
      results: [{ title: "Example A", url: "https://example.com/a" }],
    });
    const nativeToolUse = { type: "tool_use", id: "toolu_native", name: "Bash", input: {} };
    const anthropicResponse = await handleToolCallExecution(
      {
        stop_reason: "tool_use",
        content: [
          { type: "text", text: "searching" },
          {
            type: "tool_use",
            id: "toolu_search_mixed",
            name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
            input: { query: "omnirouter" },
          },
          nativeToolUse,
        ],
      },
      "claude-3-7-sonnet",
      { ...executionContext, builtinToolNames: ["web_search"] }
    );

    assert.deepEqual(
      anthropicResponse.content.map((b: { type: string }) => b.type),
      ["text", "server_tool_use", "web_search_tool_result", "tool_use"]
    );
    assert.deepEqual(anthropicResponse.content[3], nativeToolUse);
    assert.equal(anthropicResponse.stop_reason, "tool_use");
  } finally {
    mutableBuiltins.web_search = originalWebSearch;
  }
});

test("Responses hosted search returns cited snippets while preserving client-owned output", async () => {
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (input: Record<string, unknown>) => Promise<Record<string, unknown>>
  >;
  const originalWebSearch = mutableBuiltins.web_search;
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  try {
    mutableBuiltins.web_search = async (args) => ({
      success: true,
      query: args.query,
      results: [
        { title: "Broken redirect", url: "http:///go/v1/broken", snippet: "invalid result" },
        { title: "Script", url: "javascript:alert(1)" },
        {
          title: "Wordstat 📊",
          url: "https://yandex.cloud/docs/wordstat",
          snippet: "Official Wordstat documentation.",
        },
        { title: "Duplicate", url: "https://yandex.cloud/docs/wordstat" },
        {
          title: "Search API",
          url: "https://yandex.cloud/docs/search-api",
          snippet: "Search API reference.",
        },
      ],
    });
    const opaque = { type: "reasoning", id: "rs_keep", encrypted_content: "opaque-reasoning" };
    const native = {
      type: "function_call",
      id: "fc_native",
      call_id: "call_native",
      name: "read_file",
      arguments: '{"path":"README.md"}',
    };
    const nativeOutput = {
      type: "function_call_output",
      call_id: "call_native",
      output: "client-owned",
    };
    const original = {
      id: "resp_search",
      object: "response",
      status: "completed",
      usage: { input_tokens: 4, output_tokens: 3, total_tokens: 7 },
      output: [
        opaque,
        {
          type: "message",
          id: "msg_before",
          role: "assistant",
          status: "completed",
          content: [
            { type: "output_text", text: "I'll search the documentation.", annotations: [] },
          ],
        },
        {
          type: "function_call",
          id: "fc_search",
          call_id: "call_search",
          name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
          arguments: '{"query":"Yandex Wordstat"}',
        },
        native,
        nativeOutput,
      ],
    };
    for (const wrapped of [false, true]) {
      const input = wrapped ? { envelope: "keep", response: original } : original;
      const result = await handleToolCallExecution(input, "gpt-4o", {
        ...executionContext,
        builtinToolNames: ["web_search"],
        customSkillExecutionEnabled: false,
      });
      const response = wrapped ? result.response : result;
      if (wrapped) assert.equal(result.envelope, "keep");
      assert.deepEqual(response.usage, original.usage);
      assert.ok(response.output.includes(opaque), "opaque reasoning is preserved");
      assert.ok(response.output.includes(native), "client function is preserved");
      assert.ok(response.output.includes(nativeOutput), "client function output is preserved");
      assert.ok(response.output.includes(original.output[2]), "legacy hosted call is preserved");
      const hostedResult = response.output.find(
        (item: Record<string, unknown>) =>
          item.type === "function_call_output" && item.call_id === "call_search"
      );
      assert.ok(hostedResult, "legacy hosted result is preserved");
      assert.equal(JSON.parse(hostedResult.output).success, true);
      assert.equal(JSON.parse(hostedResult.output).results[0].title, "Wordstat 📊");
      const call = response.output.find(
        (item: Record<string, unknown>) => item.type === "web_search_call"
      );
      assert.equal(call.action.type, "web_search");
      assert.equal(call.status, "completed");
      assert.deepEqual(
        call.action.sources.map((source: Record<string, unknown>) => [source.type, source.url]),
        [
          ["url", "https://yandex.cloud/docs/wordstat"],
          ["url", "https://yandex.cloud/docs/search-api"],
        ]
      );
      const message = response.output.at(-1);
      assert.equal(message.type, "message");
      const part = message.content[0];
      assert.match(part.text, /Official Wordstat documentation/);
      assert.equal(response.output_text, "I'll search the documentation." + part.text);
      assert.match(part.text, /Search API reference/);
      assert.doesNotMatch(part.text, /invalid result|http:\/\/\/|javascript:/);
      assert.equal(part.annotations.length, 2);
      for (const annotation of part.annotations) {
        assert.equal(annotation.type, "url_citation");
        assert.equal(part.text.slice(annotation.start_index, annotation.end_index), annotation.url);
      }
      const events = synthesizeResponsesSseFromObject(response)
        .split("\n\n")
        .filter((block) => block.startsWith("event: "))
        .map((block) => JSON.parse(block.split("\ndata: ")[1]));
      const sources = events
        .filter((event) => event.type === "response.output_text.annotation.added")
        .map((event) => event.annotation.url);
      assert.deepEqual(
        sources,
        part.annotations.map((annotation: Record<string, unknown>) => annotation.url),
        "standard streaming consumers receive URL citation events"
      );
      assert.equal(events.at(-1)?.type, "response.completed");
      assert.equal(original.output.length, 5, "original response is not mutated");
    }
  } finally {
    mutableBuiltins.web_search = originalWebSearch;
  }
});

test("Responses search failure and empty results settle as an explicit hosted-tool outcome", async () => {
  const mutableBuiltins = builtinSkills as unknown as Record<
    string,
    (input: Record<string, unknown>) => Promise<Record<string, unknown>>
  >;
  const originalWebSearch = mutableBuiltins.web_search;
  try {
    for (const [payload, status, message, argumentsJson, expectedQuery] of [
      [{ success: false, error: "private provider diagnostic" }, "failed", /Web search failed/, '{"query":"docs"}', "docs"],
      [{ success: false, error: "private provider diagnostic" }, "failed", /Web search failed/, "null", ""],
      [{ success: true, results: [] }, "completed", /no usable/, '{"query":"docs"}', "docs"],
      [{ success: true, results: [{ url: "http:///go/v1/broken" }] }, "completed", /no usable/, '{"query":"docs"}', "docs"],
    ] as const) {
      mutableBuiltins.web_search = async () => payload;
      const response = await handleToolCallExecution(
        {
          object: "response",
          output: [
            {
              type: "function_call",
              call_id: "call_empty",
              name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
              arguments: argumentsJson,
            },
          ],
        },
        "gpt-4o",
        { ...executionContext, builtinToolNames: ["web_search"] }
      );
      assert.ok(
        response.output.some((item: Record<string, unknown>) => item.type === "function_call")
      );
      const legacyOutput = response.output.find(
        (item: Record<string, unknown>) =>
          item.type === "function_call_output" && item.call_id === "call_empty"
      );
      assert.ok(legacyOutput);
      assert.equal(JSON.parse(legacyOutput.output).success, status === "completed");
      const call = response.output.find(
        (item: Record<string, unknown>) => item.type === "web_search_call"
      );
      assert.equal(call.status, status);
      assert.equal(call.action.query, expectedQuery);
      const part = response.output.at(-1).content[0];
      assert.match(part.text, message);
      assert.deepEqual(part.annotations, []);
      assert.doesNotMatch(JSON.stringify(response), /private provider diagnostic|http:\/\/\//);
    }
  } finally {
    mutableBuiltins.web_search = originalWebSearch;
  }
});

test("a client function named like the hosted search is not intercepted without the builtin", async () => {
  const response = {
    object: "response",
    output: [
      {
        type: "function_call",
        call_id: "client_search",
        name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
        arguments: "{}",
      },
    ],
  };
  const result = await handleToolCallExecution(response, "gpt-4o", {
    ...executionContext,
    builtinToolNames: [],
    customSkillExecutionEnabled: false,
  });
  assert.equal(result, response);
});

test("a registered custom skill with the fallback name retains custom-function semantics", async () => {
  await skillRegistry.register({
    name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
    version: "1.0.0",
    description: "user-owned custom lookup",
    schema: { input: {}, output: {} },
    handler: "custom-search-name-handler",
    enabled: true,
    apiKeyId: "key-a",
  });
  skillExecutor.registerHandler("custom-search-name-handler", async () => ({
    success: true,
    results: [{ title: "Custom result", url: "https://example.com/custom" }],
  }));
  const customCall = {
    type: "function_call",
    call_id: "call_custom_name",
    name: OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
    arguments: "{}",
  };
  const response = await handleToolCallExecution(
    { object: "response", output: [customCall] },
    "gpt-4o",
    { ...executionContext, builtinToolNames: [], customSkillExecutionEnabled: true }
  );
  assert.deepEqual(response.output[0], customCall);
  assert.equal(response.output[1].type, "function_call_output");
  assert.equal(response.output[1].call_id, customCall.call_id);
  assert.equal(
    response.output.some((item: Record<string, unknown>) => item.type === "web_search_call"),
    false
  );
  assert.equal(response.output.length, 2);
});
