/**
 * #23658 through the streaming tail: for a Responses client the stream state is built from the
 * provider-shaped body, which may have lost the client's tool_choice. The tail hands the
 * client's own tool_choice to the stream, so a textual tool call stays text under "none".
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  cleanup,
  CONN,
  costRules,
  createChatStreamController,
  finalizePendingScope,
  history,
  MODEL,
  PROVIDER,
  runStreamingTail,
} from "./_helpers/pendingTerminalCleanup.ts";

test.beforeEach(() => {
  history.clearPendingRequests();
  costRules.resetCostData();
});
test.after(async () => {
  history.clearPendingRequests();
  costRules.resetCostData();
  await cleanup();
});

const sse = (event: object) => `data: ${JSON.stringify(event)}\n\n`;
const chatChunk = (delta: object, finish: string | null = null) =>
  sse({
    id: "c1",
    object: "chat.completion.chunk",
    model: MODEL,
    choices: [{ index: 0, delta, finish_reason: finish }],
    ...(finish ? { usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } } : {}),
  });

test('the tail passes the client\'s tool_choice "none" when the provider body has none (#23658)', async () => {
  const id = history.trackPendingRequest(MODEL, PROVIDER, CONN, true, {
    clientRequest: { input: "hi" },
  });
  assert.ok(id);
  // The Responses client's request, and the Chat body sent upstream without its tool_choice.
  const body = {
    model: MODEL,
    stream: true,
    input: "hi",
    tools: [{ type: "function", name: "exec_command", parameters: { type: "object" } }],
    tool_choice: "none",
  };
  const finalBody = {
    model: MODEL,
    stream: true,
    messages: [{ role: "user", content: "hi" }],
    tools: [
      { type: "function", function: { name: "exec_command", parameters: { type: "object" } } },
    ],
  };
  const markup =
    '<invoke name="exec_command">\n<parameter name="cmd">echo hello</parameter>\n</invoke>';
  const encoder = new TextEncoder();
  const upstream = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(encoder.encode(chatChunk({ content: markup })));
      c.enqueue(encoder.encode(chatChunk({}, "stop")));
      c.enqueue(encoder.encode("data: [DONE]\n\n"));
      c.close();
    },
  });
  const controller = createChatStreamController({
    getClientDisconnectFinalize: () => null,
    getPipelineStreamError: () => null,
    pendingScope: { id, model: MODEL, provider: PROVIDER, connectionId: CONN },
    finalizePendingScope,
    onDisconnect: null,
    provider: PROVIDER,
    model: MODEL,
    connectionId: CONN,
    pendingRequestId: id,
    clientResponseFormat: "openai-responses",
    clientAbortSignal: null,
    allowCompletedToolHandoffGrace: false,
  });
  const { result } = await runStreamingTail({
    agentGoalPolicy: { detected: false },
    body,
    bodyForCacheWrite: body,
    clientResponseFormat: "openai-responses",
    targetFormat: "openai",
    apiKeyInfo: {},
    provider: PROVIDER,
    model: MODEL,
    effectiveModel: MODEL,
    currentModel: MODEL,
    modelInfo: { model: MODEL },
    connectionId: CONN,
    pendingConnId: CONN,
    pendingRequestId: id,
    credentials: { connectionId: CONN },
    getCurrentConnectionId: () => CONN,
    executor: {},
    startTime: Date.now(),
    stream: true,
    providerResponse: new Response(upstream, { headers: { "content-type": "text/event-stream" } }),
    providerHeaders: {},
    translatedBody: finalBody,
    finalBody,
    clientRawRequest: new Request("http://localhost/v1/responses"),
    streamController: controller,
    registerStreamFinalizers: () => {},
    reqLogger: {},
    log: { debug: () => {}, warn: () => {}, info: () => {} },
    resolveReportedServiceTier: () => null,
    attachCompressionUsageReceiptAfterAnalytics: () => {},
    persistAttemptLogs: () => {},
    persistFailureUsage: () => {},
    releaseTurnExecution: () => {},
  });

  const raw = await result.response.text();
  const calls: string[] = [];
  let text = "";
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(line.slice(6));
    } catch {
      continue;
    }
    if (data.type === "response.output_text.delta") text += String(data.delta);
    const item = data.item as { type?: string; name?: string } | undefined;
    if (data.type === "response.output_item.done" && item?.type === "function_call") {
      calls.push(String(item.name));
    }
  }
  assert.deepEqual(calls, [], "the textual call must not become a function_call");
  assert.match(text, /<invoke name="exec_command">[\s\S]*echo hello/);
});
