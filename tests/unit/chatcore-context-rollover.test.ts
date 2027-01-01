// Context rollover (append-preserving-ccr) through handleChatCore: with the feature on, old
// history is archived into ordered CCR markers past the trigger, and a request whose retained
// tail alone still exceeds the input budget is NOT left unhandled — the last-resort compaction
// pass still runs, so the request succeeds instead of being rejected or sent oversized.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-context-rollover-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { DEFAULT_CONTEXT_ROLLOVER_CONFIG } =
  await import("../../open-sse/services/compression/types.ts");

const TEST_PROVIDER = "test-rollover-prov";
const TEST_MODEL = "test-rollover-model";
const ENV_CONTEXT_LIMIT = "CONTEXT_LENGTH_TEST_ROLLOVER_PROV";

const originalFetch = globalThis.fetch;
const originalEnvContext = process.env[ENV_CONTEXT_LIMIT];
let upstreamPayload: { messages?: Array<{ role?: string; content?: unknown }> } | null = null;

let gatewayTest = false;
test.before(async () => {
  core.resetDbInstance();
  globalThis.fetch = async (url: RequestInfo | URL, init: RequestInit = {}) => {
    if (String(url instanceof Request ? url.url : url).includes("/__omniroute_event")) {
      return new Response(null, { status: 204 });
    }
    upstreamPayload = init.body ? JSON.parse(String(init.body)) : null;
    const hash = JSON.stringify(upstreamPayload).match(/retrieve hash=([0-9a-f]{24})/)?.[1];
    const tool = {
      id: "read_1",
      type: "function",
      function: { name: "context_archive_retrieve", arguments: JSON.stringify({ hash }) },
    };
    const needBlock =
      gatewayTest && !!hash && !upstreamPayload?.messages?.some((m) => m.role === "tool");
    if ((upstreamPayload as { stream?: boolean })?.stream) {
      const chunks = needBlock
        ? [
            {
              choices: [
                {
                  index: 0,
                  delta: {
                    role: "assistant",
                    tool_calls: [
                      { index: 0, ...tool, function: { name: "context_archive_", arguments: "" } },
                    ],
                  },
                  finish_reason: null,
                },
              ],
            },
            {
              choices: [
                {
                  index: 0,
                  delta: {
                    tool_calls: [
                      {
                        index: 0,
                        function: { name: "retrieve", arguments: tool.function.arguments },
                      },
                    ],
                  },
                  finish_reason: "tool_calls",
                },
              ],
            },
          ]
        : [
            {
              choices: [
                { index: 0, delta: { role: "assistant", content: "ok" }, finish_reason: null },
              ],
            },
            {
              choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
              usage: { prompt_tokens: 100, completion_tokens: 1, total_tokens: 101 },
            },
          ];
      return new Response(
        chunks
          .map(
            (c) =>
              "data: " +
              JSON.stringify({
                id: "chatcmpl-test",
                object: "chat.completion.chunk",
                model: TEST_MODEL,
                ...c,
              }) +
              "\n\n"
          )
          .join("") + "data: [DONE]\n\n",
        { status: 200, headers: { "content-type": "text/event-stream" } }
      );
    }
    return new Response(
      JSON.stringify({
        id: "chatcmpl-rollover",
        object: "chat.completion",
        created: Date.now(),
        model: TEST_MODEL,
        choices: [
          needBlock
            ? {
                index: 0,
                message: { role: "assistant", content: null, tool_calls: [tool] },
                finish_reason: "tool_calls",
              }
            : { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 100, completion_tokens: 1, total_tokens: 101 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  if (originalEnvContext === undefined) delete process.env[ENV_CONTEXT_LIMIT];
  else process.env[ENV_CONTEXT_LIMIT] = originalEnvContext;
  await new Promise((r) => setTimeout(r, 200));
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function buildHistory(turns: number) {
  const messages: Array<{ role: string; content: string }> = [];
  for (let i = 0; i < turns; i++) {
    messages.push({ role: "user", content: `Turn ${i} user request: ` + "word ".repeat(250) });
    messages.push({
      role: "assistant",
      content: `Turn ${i} assistant reply: ` + "answer ".repeat(250),
    });
  }
  messages.push({ role: "user", content: "What did we decide in turn 0?" });
  return messages;
}

function run(
  messages: Array<{ role: string; content: string }>,
  {
    conversationId,
    sessionHeader,
    keyEngines,
    authenticated = true,
    privacy,
    modelId = TEST_MODEL,
    comboName,
    limits,
    events,
    stream = false,
    withRetrieveTool = false,
    compressionHeader,
  }: {
    conversationId?: string;
    sessionHeader?: string;
    authenticated?: boolean;
    privacy?: "key" | "header";
    modelId?: string;
    comboName?: string;
    limits?: Record<string, number>;
    events?: string[];
    stream?: boolean;
    keyEngines?: string[];
    withRetrieveTool?: boolean;
    compressionHeader?: string;
  } = {}
) {
  const headers = new Headers({ accept: "application/json" });
  if (sessionHeader) headers.set("X-Session-Id", sessionHeader);
  if (privacy === "header") headers.set("x-omniroute-no-log", "true");
  if (compressionHeader !== undefined) headers.set("x-omniroute-compression", compressionHeader);
  const body = {
    model: modelId,
    ...limits,
    messages,
    stream,
    ...(withRetrieveTool
      ? { tools: [{ type: "function", function: { name: "omni_tools__omniroute_ccr_retrieve" } }] }
      : {}),
  };
  return handleChatCore({
    conversationId,
    body,
    modelInfo: { provider: TEST_PROVIDER, model: modelId, extendedContext: false },
    credentials: {
      apiKey: "sk-test",
      providerSpecificData: { baseUrl: "https://test-rollover.example.test" },
    },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body,
      headers,
    },
    ...(authenticated ? { apiKeyInfo: { id: "gateway-test" } } : {}),
    ...(privacy ? { apiKeyInfo: { id: "privacy-" + privacy, noLog: privacy === "key" } } : {}),
    ...(keyEngines ? { apiKeyInfo: { id: "policy-test", compressionEngines: keyEngines } } : {}),
    userAgent: "unit-test",
    isCombo: !!comboName,
    comboName,
    log: {
      debug() {},
      info(_tag: string, m: string) {
        events?.push(m);
      },
      warn(_tag: string, m: string) {
        events?.push(m);
      },
      error() {},
    },
  });
}

function upstreamText() {
  return JSON.stringify(upstreamPayload?.messages ?? []);
}

test("past the trigger, old history is archived into ordered CCR markers upstream", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "10000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  upstreamPayload = null;
  const messages = buildHistory(15);

  const result = await run(messages);

  assert.equal(result.success, true, String((result as { error?: string }).error));
  assert.ok(upstreamPayload, "expected an upstream dispatch");
  assert.match(upstreamText(), /\[CCR retrieve hash=[0-9a-f]{24} chars=\d+\]/);
  assert.match(upstreamText(), /\[CCR context rollover\]/);
  const sent = upstreamPayload.messages ?? [];
  const lastUser = sent.findLastIndex((m) => m.role === "user");
  assert.equal(sent[lastUser]?.content, "What did we decide in turn 0?");
  assert.ok(
    sent
      .slice(lastUser + 1)
      .some((m) => m.role === "tool" && String(m.content).includes("Turn 0 assistant reply:")),
    "keyword retrieval appends the original exchange after the question"
  );
});

test("a protected tail over budget is rejected without dropping history", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "4000";
  // minRetainedMessages=100 keeps every message direct, so the rollover cannot archive
  // anything and the body stays above the 4000-token window.
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: {
      ...DEFAULT_CONTEXT_ROLLOVER_CONFIG,
      enabled: true,
      minRetainedMessages: 100,
    },
  });
  upstreamPayload = null;
  const messages = buildHistory(10);

  const result = await run(messages);

  assert.equal(result.success, false);
  assert.match(String(result.error), /input exceeds|context length/i);
  assert.equal(upstreamPayload, null);
});

test("an oversized newest turn cannot evict live CCR markers", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "12000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  const history = buildHistory(20);
  const send = (messages: typeof history) =>
    run(structuredClone(messages), { conversationId: "protected" });
  assert.equal((await send(history)).success, true);
  const prefix = upstreamText().match(/retrieve hash=[0-9a-f]{24}/g);
  assert.ok(prefix?.length);
  upstreamPayload = null;
  const tail = { role: "assistant", content: "OK" };
  const oversized = await send([
    ...history,
    tail,
    { role: "user", content: "enormous ".repeat(18000) },
  ]);
  assert.equal(oversized.success, false);
  assert.equal(upstreamPayload, null);
  assert.equal(
    (await send([...history, tail, { role: "user", content: "short retry" }])).success,
    true
  );
  assert.deepEqual(
    upstreamText()
      .match(/retrieve hash=[0-9a-f]{24}/g)
      ?.slice(0, prefix.length),
    prefix
  );
});

test("an excluded model keeps the normal pipeline (no CCR archive markers)", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "10000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: {
      ...DEFAULT_CONTEXT_ROLLOVER_CONFIG,
      enabled: true,
      excludedModelKeys: [`${TEST_PROVIDER}/${TEST_MODEL}`],
    },
  });
  upstreamPayload = null;

  const result = await run(buildHistory(15));

  assert.equal(result.success, true, String((result as { error?: string }).error));
  assert.doesNotMatch(upstreamText(), /\[CCR context rollover\]/);
});

test("an anonymous caller with a legacy tool keeps the normal pipeline", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "10000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  upstreamPayload = null;

  const result = await run(buildHistory(15), { authenticated: false, withRetrieveTool: true });

  assert.equal(result.success, true, String((result as { error?: string }).error));
  assert.doesNotMatch(upstreamText(), /\[CCR context rollover\]/);
});

test("the request compression opt-out prevents context rollover", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "10000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  upstreamPayload = null;
  const messages = buildHistory(15);

  const result = await run(messages, { compressionHeader: "off" });

  assert.equal(result.success, true, String((result as { error?: string }).error));
  assert.ok(upstreamPayload, "expected an upstream dispatch");
  assert.doesNotMatch(upstreamText(), /\[CCR (?:context rollover|retrieve hash=)/);
  assert.equal(upstreamPayload.messages?.at(-1)?.content, messages.at(-1)?.content);
});

test("global compression off leaves the history intact even with rollover configured", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: false,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 10 },
  });
  upstreamPayload = null;
  const messages = buildHistory(15);
  const result = await run(messages);
  assert.equal(result.success, true);
  assert.ok(upstreamPayload, "expected an upstream dispatch");
  assert.doesNotMatch(upstreamText(), /\[CCR (?:context rollover|retrieve hash=)/);
  assert.equal(upstreamPayload.messages?.length, messages.length);
});

test("gateway owns retrieval even when the client offers a legacy tool", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "10000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: {
      ...DEFAULT_CONTEXT_ROLLOVER_CONFIG,
      enabled: true,
      currentPromptPipeline: ["lite"],
    },
  });
  const db = core.getDbInstance();
  const count = () =>
    (
      db
        .prepare("SELECT count(*) AS n FROM compression_analytics WHERE mode='context-rollover'")
        .get() as { n: number }
    ).n;
  const before = count();
  const messages = buildHistory(15);
  messages.at(-1)!.content = "question  \n\n\nanswer";
  assert.equal((await run(messages, { withRetrieveTool: true })).success, true);
  assert.match(upstreamText(), /actual context_archive_retrieve tool call/);
  assert.equal(count() - before, 1);
  assert.equal(upstreamPayload?.messages?.at(-1)?.content, "question\n\nanswer");
});

test("explicit API-key plans override rollover before archive storage", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 10 },
  });
  const { getCcrStoreStats } =
    await import("../../open-sse/services/compression/engines/ccr/index.ts");
  for (const keyEngines of [[], ["lite"]]) {
    const messages = buildHistory(15);
    assert.equal((await run(messages, { keyEngines })).success, true);
    assert.doesNotMatch(upstreamText(), /CCR retrieve hash=/);
    assert.equal(getCcrStoreStats("policy-test").entries, 0);
  }
});

for (const stream of [false, true]) {
  test("gateway retrieves archived history without client tools, stream=" + stream, async () => {
    process.env[ENV_CONTEXT_LIMIT] = "10000";
    await updateCompressionSettings({
      enabled: true,
      defaultMode: "off",
      contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
    });
    gatewayTest = true;
    try {
      const messages = buildHistory(15);
      const result = await run(messages, { stream, authenticated: true, withRetrieveTool: false });
      assert.equal(result.success, true, String((result as { error?: string }).error));
      const answer = await result.response.text();
      assert.ok(answer.includes("ok"), answer.slice(0, 180));
      assert.doesNotMatch(answer, /context_archive_retrieve|retrieve hash=|read_1/);
      const wire = upstreamPayload as unknown as {
        tools?: Array<{ function: { name: string } }>;
        messages: Array<{ role: string; content: string }>;
      };
      assert.equal(
        wire.tools?.filter((t) => t.function.name === "context_archive_retrieve").length,
        1
      );
      assert.equal(
        wire.messages.filter((m) => m.content?.startsWith("[CCR context rollover]")).length,
        1
      );
      assert.ok(
        wire.messages.some((m) => m.role === "tool" && m.content.includes(messages[0].content))
      );
    } finally {
      gatewayTest = false;
    }
  });
}

test("private retrieval requires an owner and an available tool name", async () => {
  const { eligibleChat } = await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const body = { messages: buildHistory(15) };
  assert.equal(eligibleChat(body, undefined), false);
  assert.equal(eligibleChat({ ...body, tool_choice: "none" }, "owner"), false);
  assert.equal(
    eligibleChat(
      { ...body, tools: [{ type: "function", function: { name: "context_archive_retrieve" } }] },
      "owner"
    ),
    false
  );
  assert.equal(eligibleChat(body, "owner"), true);
});

test("private retrieval only reads hashes minted for this request and owner", async () => {
  const { attachRetrieval, runRetrieval, eligibleChat } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const { tryStoreBlock } =
    await import("../../open-sse/services/compression/engines/ccr/index.ts");
  const stored = tryStoreBlock("private archive text", "owner-x", {
    source: "compression",
    contentType: "text/plain; purpose=append-preserving-history-section",
  });
  if (!stored.stored) throw Error("fixture failed");
  const marker = { role: "assistant", content: "[CCR retrieve hash=" + stored.hash + " chars=20]" };
  const body = { messages: [marker] };
  assert.equal(eligibleChat(body, null), false);
  assert.equal(eligibleChat({ ...body, tool_choice: "none" }, "owner-x"), false);
  assert.equal(
    attachRetrieval(body, body, "owner-x", 10000, () => 5),
    null
  );
  for (const [owner, hash] of [
    ["owner-y", stored.hash],
    ["owner-x", "b".repeat(24)],
  ]) {
    const ctx = attachRetrieval({ messages: [] }, body, owner, 10000, () => 5)!;
    let sends = 0;
    const r = await runRetrieval(ctx.body, ctx.state, async (next) => {
      if (++sends === 2) assert.doesNotMatch(JSON.stringify(next), /private archive text/);
      return {
        response: Response.json({
          choices: [
            {
              message:
                sends === 1
                  ? {
                      role: "assistant",
                      tool_calls: [
                        {
                          id: "call",
                          type: "function",
                          function: {
                            name: "context_archive_retrieve",
                            arguments: JSON.stringify({ hash }),
                          },
                        },
                      ],
                    }
                  : { role: "assistant", content: "done" },
            },
          ],
          usage: { prompt_tokens: 300, completion_tokens: 2, total_tokens: 302 },
        }),
      };
    });
    assert.equal(ctx.state.delivered, 0);
    assert.equal((await r.response.json()).usage.total_tokens, 604);
  }
});

test("gateway tools appear only when a request actually rolls over", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 10 },
  });
  for (const [n, settings] of [
    [1, {}],
    [15, { keyEngines: [] }],
    [15, { compressionHeader: "off" }],
  ] as const) {
    assert.ok(
      (await run(buildHistory(n), { authenticated: true, withRetrieveTool: false, ...settings }))
        .success
    );
    assert.doesNotMatch(
      JSON.stringify(upstreamPayload),
      /context_archive_retrieve|CCR context rollover|CCR retrieve hash=/
    );
  }
});

test("gateway passes unrelated tools through and bounds repeated lookups", async () => {
  const { attachRetrieval, runRetrieval } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const hash = "a".repeat(24);
  const request = {
    messages: [{ role: "assistant", content: "[CCR retrieve hash=" + hash + " chars=20]" }],
  };
  const ctx = attachRetrieval({ messages: [] }, request, "bounded", 10000, () => 1)!;
  const reply = (name: string) => ({
    response: Response.json({
      choices: [
        {
          message: {
            role: "assistant",
            tool_calls: [
              {
                type: "function",
                id: "id",
                function: { name, arguments: JSON.stringify({ hash }) },
              },
            ],
          },
        },
      ],
    }),
  });
  const external = await runRetrieval(ctx.body, ctx.state, async () => reply("get_weather"));
  assert.match(await external.response.text(), /get_weather/);
  assert.equal(ctx.state.attempts, 0);
  let sends = 0;
  const finished = await runRetrieval(ctx.body, ctx.state, async (next) => {
    sends++;
    if (sends === 4) assert.equal(next.tools, undefined);
    return reply("context_archive_retrieve");
  });
  assert.equal(sends, 4);
  assert.doesNotMatch(await finished.response.text(), /context_archive_retrieve|tool_calls/);
  assert.equal(ctx.state.attempts, 3);
});

test("a private lookup cannot silently displace an external tool call", async () => {
  const { attachRetrieval, runRetrieval } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const hash = "b".repeat(24);
  const request = {
    messages: [{ role: "assistant", content: "[CCR retrieve hash=" + hash + " chars=20]" }],
  };
  const ctx = attachRetrieval({ messages: [] }, request, "mixed", 10000, () => 1)!;
  const calls = ["context_archive_retrieve", "get_weather"].map((name) => ({
    type: "function",
    id: name,
    function: { name, arguments: JSON.stringify({ hash }) },
  }));
  const mixed = await runRetrieval(ctx.body, ctx.state, async () => ({
    response: Response.json({ choices: [{ message: { role: "assistant", tool_calls: calls } }] }),
  }));
  assert.deepEqual((await mixed.response.json()).choices[0].message.tool_calls, [calls[1]]);
  assert.equal(ctx.state.attempts, 0);
});

test("no-log keys and headers skip both hot and durable rollover storage", async () => {
  const { countCcrBlocks } = await import("../../src/lib/db/ccrBlocks.ts");
  const { getCcrStoreStats, flushCcrDurableWrites } =
    await import("../../open-sse/services/compression/engines/ccr/index.ts");
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 10 },
  });
  for (const privacy of ["key", "header"] as const) {
    const owner = "privacy-" + privacy;
    const result = await run(buildHistory(15), { privacy, stream: privacy === "header" });
    assert.ok(result.success);
    await result.response.text();
    await flushCcrDurableWrites();
    assert.doesNotMatch(
      JSON.stringify(upstreamPayload),
      /context_archive_retrieve|CCR retrieve hash=/
    );
    assert.equal(getCcrStoreStats(owner).entries, 0);
    assert.equal(countCcrBlocks(owner), 0);
  }
});
test("tool-incompatible model receives the original conversation", async () => {
  const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
  const modelId = "test-no-tools-whisper";
  assert.equal(
    getResolvedModelCapabilities({ provider: TEST_PROVIDER, model: modelId }).toolCalling,
    false
  );
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 10 },
  });
  const result = await run(buildHistory(15), { modelId });
  assert.ok(result.success);
  assert.doesNotMatch(
    JSON.stringify(upstreamPayload),
    /context_archive_retrieve|CCR retrieve hash=/
  );
  assert.match(upstreamText(), /Turn 0 user request/);
});
test("generic compression plans cannot authorize an archive by configuration", async () => {
  const { registerBuiltinCompressionEngines } =
    await import("../../open-sse/services/compression/engines/index.ts");
  const { getCompressionEngine } =
    await import("../../open-sse/services/compression/engines/registry.ts");
  registerBuiltinCompressionEngines();
  const engine = getCompressionEngine("append-preserving-ccr")!;
  const body = { messages: buildHistory(15) };
  assert.equal(
    engine.apply(body, {
      principalId: "unauthorized",
      modelContextLimit: 2000,
      stepConfig: { archivePermission: true },
    }).compressed,
    false
  );
});
test("private retrieval errors remain request-scoped before and after stream commitment", async () => {
  const { isRequestScopedUpstreamFailure } =
    await import("../../open-sse/services/combo/comboPredicates.ts");
  const { ensureStreamReadiness } = await import("../../open-sse/utils/streamReadiness.ts");
  const { createStreamFailureFinalizers } =
    await import("../../open-sse/utils/streamFailureFinalization.ts");
  const { checkRetrievalWire, attachRetrieval } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const { ArchiveRetrievalError } =
    await import("../../open-sse/handlers/chatCore/archiveRetrievalError.ts");
  const body = {
    messages: [
      { role: "assistant", content: "[CCR retrieve hash=" + "f".repeat(24) + " chars=9]" },
    ],
  };
  const ctx = attachRetrieval({}, body, "owner", 5000, () => 1)!;
  assert.throws(() => checkRetrievalWire(body, ctx.state), ArchiveRetrievalError);
  const error = new ArchiveRetrievalError();
  assert.ok(isRequestScopedUpstreamFailure(error));
  const { runNonStreamingProviderLeg } =
    await import("../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts");
  const leg = await runNonStreamingProviderLeg({
    phase: "initial",
    setRequestWireState() {},
    executeProviderRequest: async () => {
      throw error;
    },
  } as unknown as Parameters<typeof runNonStreamingProviderLeg>[0]);
  assert.ok(leg.kind === "error");
  assert.equal(leg.result.errorCode, error.code);
  assert.equal(leg.result.status, 502);

  assert.equal(isRequestScopedUpstreamFailure({ status: 502 }), false);
  const response = new Response(
    new ReadableStream({
      start(c) {
        c.error(error);
      },
    }),
    { headers: { "content-type": "text/event-stream" } }
  );
  const ready = await ensureStreamReadiness(response, { timeoutMs: 500 });
  assert.ok(!ready.ok);
  assert.equal(ready.code, error.code);
  let code;
  const { onPipelineStreamError } = createStreamFailureFinalizers({
    isFailureCompletionRecorded: () => false,
    onStreamComplete() {},
    persistFailureUsage() {},
    onStreamFailure(f) {
      code = f.code;
    },
  });
  onPipelineStreamError({ error, message: error.message, statusCode: 502 });
  assert.equal(code, error.code);
});
test("fragmented mixed SSE calls preserve only external actions and reindex them", async () => {
  const { attachRetrieval, runRetrieval } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const body = {
    messages: [
      { role: "assistant", content: "[CCR retrieve hash=" + "f".repeat(24) + " chars=9]" },
    ],
  };
  const ctx = attachRetrieval({}, body, "owner", 5000, () => 1)!;
  const frames = [
    {
      delta: {
        tool_calls: [
          {
            index: 0,
            id: "hidden",
            function: { name: "context_archive_retrieve".slice(0, 5), arguments: "{" },
          },
          { index: 1, id: "real", function: { name: "get_weather", arguments: "{" } },
        ],
      },
    },
    {
      delta: {
        tool_calls: [
          { index: 1, function: { arguments: "}" } },
          { index: 0, function: { name: "context_archive_retrieve".slice(5), arguments: "}" } },
        ],
      },
    },
    { delta: {}, finish_reason: "tool_calls" },
  ];
  let sends = 0;
  const result = await runRetrieval(ctx.body, ctx.state, async () => {
    sends++;
    return {
      response: new Response(
        frames.map((x) => "data: " + JSON.stringify({ choices: [x] }) + "\n\n").join("") +
          "data: [DONE]\n\n",
        { headers: { "content-type": "text/event-stream" } }
      ),
    };
  });
  const text = await result.response.text();
  assert.equal(sends, 1);
  assert.doesNotMatch(text, /hidden|context_archive_retrieve|"index":1/);
  assert.equal(text.match(/"id":"real"/g)?.length, 1);
  assert.equal(text.match(/"index":0/g)?.length, 2);
  assert.match(text, /get_weather/);
  assert.match(text, /\[DONE\]/);
});

test("streaming lookup limits end with a usable response and only client tools", async () => {
  const { attachRetrieval, runRetrieval, checkRetrievalWire } =
    await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
  const hash = "c".repeat(24);
  const external = { type: "function", function: { name: "weather" } };
  const body = {
    messages: [{ role: "assistant", content: "[CCR retrieve hash=" + hash + " chars=9]" }],
    tools: [external],
  };
  for (const [batch, total] of [
    [1, 4],
    [3, 3],
    [5, 2],
  ]) {
    const ctx = attachRetrieval({}, body, "limit", 5000, () => 1)!;
    let sends = 0;
    const result = await runRetrieval(ctx.body, ctx.state, async (next) => {
      checkRetrievalWire(next, ctx.state);
      sends++;
      const last = sends === total;
      if (last) assert.deepEqual(next.tools, [external]);
      const delta = last
        ? { content: "finished" }
        : {
            tool_calls: Array.from({ length: batch }, (_, index) => ({
              index,
              id: "r" + sends + index,
              type: "function",
              function: { name: "context_archive_retrieve", arguments: JSON.stringify({ hash }) },
            })),
          };
      const event = {
        choices: [{ delta, finish_reason: last ? "stop" : "tool_calls" }],
        usage: { total_tokens: 5 },
      };
      return {
        response: new Response("data: " + JSON.stringify(event) + "\n\ndata: [DONE]\n\n", {
          headers: { "content-type": "text/event-stream" },
        }),
      };
    });
    const text = await result.response.text();
    assert.equal(sends, total);
    assert.match(text, /finished/);
    assert.doesNotMatch(text, /context_archive_retrieve/);
    assert.equal(text.match(/\[DONE\]/g)?.length, 1);
    assert.ok(text.includes('"total_tokens":' + total * 5));
  }
});

test("combo window never enables adaptive compression for an unsourced model when rollover is off", async () => {
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const { DEFAULT_CONTEXT_BUDGET } =
    await import("../../open-sse/services/compression/adaptiveCompression/types.ts");
  const comboName = "rollover-adaptive-isolation";
  delete process.env[ENV_CONTEXT_LIMIT];
  await createCombo({
    name: comboName,
    models: [TEST_PROVIDER + "/" + TEST_MODEL],
    context_length: 30000,
  } as never);
  const settings = {
    enabled: true,
    defaultMode: "off" as const,
    autoTriggerTokens: 0,
    contextBudget: {
      ...DEFAULT_CONTEXT_BUDGET,
      mode: "floor" as const,
      policy: "absolute" as const,
      absoluteBudget: 256,
      ladderOverride: [{ engine: "lite" }],
    },
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: false },
  };
  try {
    await updateCompressionSettings(settings);
    const messages = buildHistory(5);
    const events: string[] = [];
    assert.ok((await run(messages, { comboName, events })).success);
    assert.equal(events.filter((x) => x.includes("Combo context limit: 30000")).length, 1);
    assert.equal(
      events.some((x) => x.includes("adaptive budget-exceeded")),
      false
    );
    assert.deepEqual(upstreamPayload?.messages, messages);
    // A genuinely known model window still activates the operator's adaptive plan.
    process.env[ENV_CONTEXT_LIMIT] = "50000";
    events.length = 0;
    assert.ok((await run(messages, { comboName, events })).success);
    assert.ok(events.some((x) => x.includes("adaptive budget-exceeded")));
  } finally {
    await updateCompressionSettings({ contextBudget: DEFAULT_CONTEXT_BUDGET });
  }
});

test("oversized forwarded output reservations cannot create rollover markers or disk entries", async () => {
  const { countCcrBlocks } = await import("../../src/lib/db/ccrBlocks.ts");
  const { flushCcrDurableWrites, getCcrStoreStats } =
    await import("../../open-sse/services/compression/engines/ccr/index.ts");
  process.env[ENV_CONTEXT_LIMIT] = "30000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  await flushCcrDurableWrites();
  const before = [countCcrBlocks(), getCcrStoreStats().entries];
  for (const field of ["max_tokens", "max_completion_tokens", "max_output_tokens"]) {
    for (const reserve of [30000, 40000]) {
      const messages = buildHistory(4);
      messages[0].content += " unique " + field + reserve;
      const response = await run(messages, { limits: { [field]: reserve } });
      assert.ok(response.success);
      assert.doesNotMatch(upstreamText(), /CCR retrieve hash=|CCR context rollover/);
      assert.deepEqual(upstreamPayload?.messages, messages);
      await flushCcrDurableWrites();
      assert.deepEqual([countCcrBlocks(), getCcrStoreStats().entries], before);
    }
  }
});

test("rollover uses the combo limit and the actual remaining input on eligible turns", async () => {
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const comboName = "rollover-combo-output";
  delete process.env[ENV_CONTEXT_LIMIT];
  await createCombo({
    name: comboName,
    models: [TEST_PROVIDER + "/" + TEST_MODEL],
    context_length: 30000,
  } as never);
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true },
  });
  for (const reserve of [1000, 22000, 30000]) {
    const events: string[] = [];
    const result = await run(buildHistory(15), {
      comboName,
      limits: { max_tokens: reserve },
      events,
    });
    assert.ok(result.success);
    assert.equal(events.filter((x) => x.includes("Combo context limit: 30000")).length, 1);
    assert.equal(upstreamText().includes("CCR retrieve hash="), reserve === 22000);
  }
});

test("rollover deducts the output reserve once and respects independent input caps", async () => {
  const { rolloverInputBudget } =
    await import("../../open-sse/services/compression/contextRollover/inputBudget.ts");
  assert.equal(rolloverInputBudget(null, 50), null);
  assert.equal(rolloverInputBudget(10000, null), 10000);
  assert.equal(rolloverInputBudget(10000, 2000, 6000), 6000);
  assert.equal(rolloverInputBudget(10000, 2000, 9000), 8000);
  assert.equal(rolloverInputBudget(10000, 9999), 1);
  assert.equal(rolloverInputBudget(10000, 10000), null);
  assert.equal(rolloverInputBudget(10000, 10001), null);
  const { appendPreservingCcrEngine } =
    await import("../../open-sse/services/compression/engines/appendPreservingCcr/index.ts");
  const body = { messages: buildHistory(3) };
  for (const reserve of [10000, 10001]) {
    const result = appendPreservingCcrEngine.apply(body, {
      modelContextLimit: 10000,
      requestMaxTokens: reserve,
      principalId: "budget-direct",
    });
    assert.equal(result.compressed, false);
    assert.equal(result.body, body);
  }
});
test("full-history clients keep a fixed archive until the projected window triggers again", async () => {
  process.env[ENV_CONTEXT_LIMIT] = "12000";
  await updateCompressionSettings({
    enabled: true,
    defaultMode: "off",
    contextRollover: {
      ...DEFAULT_CONTEXT_ROLLOVER_CONFIG,
      enabled: true,
      triggerPercent: 90,
      preserveRecentPercent: 10,
    },
  });
  const history = buildHistory(19);
  history[history.length - 1].content = "Continue.";
  const send = async (id: string) => {
    const result = await run(structuredClone(history), { conversationId: id });
    assert.equal(result.success, true);
    const messages = upstreamPayload!.messages!;
    const markers = messages.filter((m) => String(m.content).startsWith("[CCR retrieve hash="));
    return { markers, messages };
  };
  const first = await send("static");
  assert.ok(first.markers.length > 0);
  const append = (i: number) =>
    history.push(
      { role: "assistant", content: "response " + i + " " + "reply ".repeat(220) },
      { role: "user", content: "follow-up " + i + " " + "question ".repeat(140) }
    );
  for (let i = 1; i <= 3; i++) {
    append(i);
    const next = await send("static");
    assert.deepEqual(next.markers, first.markers);
    assert.ok(next.messages.length > first.messages.length);
    assert.equal(next.messages.at(-1)?.content, history.at(-1)?.content);
  }
  const separate = await send("independent");
  assert.ok(separate.markers.length > first.markers.length);
  for (let i = 4; i <= 15; i++) append(i);
  const second = await send("static");
  assert.ok(second.markers.length > first.markers.length);
  assert.deepEqual(second.markers.slice(0, first.markers.length), first.markers);
  append(16);
  assert.deepEqual((await send("static")).markers, second.markers);
  history[0].content = "Edited early message. " + "replacement ".repeat(140);
  assert.notDeepEqual((await send("static")).markers[0], first.markers[0]);
});

test("calibrated pressure rolls over before the uncalibrated character threshold", async () => {
  const { recordEstimatorCalibrationFromUsage } =
    await import("../../open-sse/services/estimatorCalibration.ts");
  const { estimateCompressionTokens } =
    await import("../../open-sse/services/compression/stats.ts");
  const { estimateCalibratedFinalInputTokens } =
    await import("../../open-sse/handlers/chatCore/contextEstimation.ts");
  const { prepareGatewayRollover } =
    await import("../../open-sse/handlers/chatCore/contextRollover.ts");
  const model = "calibrated-ccr-test";
  const body = { messages: buildHistory(12) };
  const limit = Math.ceil(estimateCompressionTokens(body) * 1.4);
  for (let i = 0; i < 20; i++)
    recordEstimatorCalibrationFromUsage({
      provider: TEST_PROVIDER,
      model,
      estimatedTokens: 10000,
      toolsPresent: false,
      usage: { prompt_tokens: 16000 },
    });
  const probe = await prepareGatewayRollover({
    body,
    provider: TEST_PROVIDER,
    model,
    principalId: "calibration-test",
    modelContextLimit: limit,
    requestMaxTokens: 0,
    inputCap: null,
    estimateTokens: (v) => estimateCompressionTokens(v as object),
    config: { ...DEFAULT_CONTEXT_ROLLOVER_CONFIG, enabled: true, triggerPercent: 90 },
  });
  assert.ok(estimateCompressionTokens(body) < probe.trigger);
  assert.ok(estimateCalibratedFinalInputTokens(body, TEST_PROVIDER, model) > probe.trigger);
  assert.equal(probe.reason, "archived");
});
