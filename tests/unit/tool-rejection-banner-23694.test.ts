import test from "node:test";
import assert from "node:assert/strict";

const {
  hasUsableContentText,
  isUsefulSummary,
  isMuteDirectTurn,
  isUselessEmptyTurn,
  judgeBufferedTurn,
  readBoundedResponseOutcome,
  summarizeReplayedUpstreamTurn,
  FLUSH_EMPTY_RETRY_MAX_BYTES,
} = await import("../../open-sse/utils/emptyTurnRetry.ts");
const { runEmptyTurnRetryLoop } =
  await import("../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const BANNERS = [
  "⚠ Could not execute tool call(s): the reply used a tool-call format this model channel does not support.",
  "⚠ Could not execute tool(s): max_results expected integer, got string",
  "⚠️ Could not execute tool call(s): unsupported format",
  "Could not execute tool: invalid argument",
  "Could not execute tools: invalid argument",
  "Could not execute tool(s): invalid argument",
  "Could not execute tool call: invalid argument",
  "Could not execute tool calls: invalid argument",
  "Could not execute tool call(s): invalid argument",
];

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
function chatStream(...entries: Array<{ content?: string; finish?: string | null }>): string {
  return (
    entries
      .map((entry) =>
        frame({
          id: "chatcmpl-banner",
          object: "chat.completion.chunk",
          model: "probe",
          choices: [
            {
              delta: entry.content === undefined ? {} : { content: entry.content },
              finish_reason: entry.finish ?? null,
            },
          ],
        })
      )
      .join("") + "data: [DONE]\n\n"
  );
}

function sseResponse(body: string, status = 200): Response {
  return new Response(body, { status, headers: { "content-type": "text/event-stream" } });
}

const summaryBase = {
  finishReason: "stop",
  contentText: "",
  reasoningText: "",
  forwardedValuableChunk: false,
  hasValidUsage: false,
  toolCallsPresent: false,
};

test("every standalone banner opening is unusable content", () => {
  for (const banner of BANNERS) {
    assert.equal(hasUsableContentText(banner), false, banner);
  }
});

test("quoted, prefixed and continued banners stay usable content", () => {
  assert.equal(
    hasUsableContentText("I saw the banner:\n⚠ Could not execute tool(s): invalid argument"),
    true
  );
  assert.equal(
    hasUsableContentText("The upstream said: ⚠ Could not execute tool(s): invalid argument"),
    true
  );
  assert.equal(
    hasUsableContentText("⚠ Could not execute tool(s): invalid argument\nHere is the answer"),
    true
  );
  assert.equal(
    hasUsableContentText("Could not execute tool call because the tool is unavailable."),
    true
  );
  assert.equal(hasUsableContentText("Normal answer."), true);
});

test("a banner left after draft markup is stripped is unusable", () => {
  assert.equal(
    hasUsableContentText("<summary>draft</summary>\n⚠ Could not execute tool(s): invalid argument"),
    false
  );
  assert.equal(hasUsableContentText("<summary>draft</summary>\nNormal answer."), true);
});

test("the incremental probe holds a banner and its prefixes", () => {
  for (const banner of BANNERS) {
    assert.equal(isUsefulSummary({ ...summaryBase, contentText: banner }), false, banner);
  }
  for (const prefix of [
    "⚠",
    "⚠ ",
    "⚠ Could",
    "⚠ Could not execute tool",
    "⚠ Could not execute tool call",
    "Could not execute tool(s)",
    "Could not execute tool call(s)",
  ]) {
    assert.equal(isUsefulSummary({ ...summaryBase, contentText: prefix }), false, prefix);
  }
});

test("the incremental probe keeps early-passing normal answers", () => {
  for (const content of [
    "Can you help me?",
    "Could you help me?",
    "Could not execute tool call because the tool is unavailable.",
    "⚠ Note: the tool is unavailable.",
    "I saw the banner:\n⚠ Could not execute tool(s): x",
  ]) {
    assert.equal(isUsefulSummary({ ...summaryBase, contentText: content }), true, content);
  }
});

test("the replayed summary of a banner is mute, including split deltas", () => {
  const bodies = [
    chatStream({ content: BANNERS[0] }, { finish: "stop" }),
    chatStream(
      { content: "⚠ Could not " },
      { content: "execute tool(s): invalid argument" },
      { finish: "stop" }
    ),
    chatStream(
      { content: "Could not " },
      { content: "execute tool call(s): " },
      { content: "unsupported" },
      { finish: "stop" }
    ),
  ];
  for (const body of bodies) {
    const summary = summarizeReplayedUpstreamTurn(body, FORMATS.OPENAI, FORMATS.OPENAI);
    assert.ok(summary);
    assert.equal(isMuteDirectTurn(summary), true);
    assert.equal(isUselessEmptyTurn(summary), true);
  }

  // Same-format replay must not append each delta twice: the doubled prefix
  // (`⚠ Could not ⚠ Could not execute...`) would fail the banner classifier.
  const split = summarizeReplayedUpstreamTurn(
    chatStream(
      { content: "⚠ Could not " },
      { content: "execute tool(s): invalid argument" },
      { finish: "stop" }
    ),
    FORMATS.OPENAI,
    FORMATS.OPENAI
  );
  assert.equal(split?.contentText, "⚠ Could not execute tool(s): invalid argument");
});

test("the bounded read keeps a banner turn and the judge retries it", async () => {
  const bodies = [
    chatStream({ content: BANNERS[1] }, { finish: "stop" }),
    chatStream(
      { content: "⚠ Could not execute " },
      { content: "tool(s): invalid argument" },
      { finish: "stop" }
    ),
  ];
  for (const body of bodies) {
    const outcome = await readBoundedResponseOutcome(
      sseResponse(body),
      FLUSH_EMPTY_RETRY_MAX_BYTES,
      1000,
      { targetFormat: FORMATS.OPENAI, sourceFormat: FORMATS.OPENAI }
    );
    assert.equal(outcome.kind, "text", "a banner turn is read to its end");
    assert.equal(judgeBufferedTurn(outcome, FORMATS.OPENAI, FORMATS.OPENAI, false).kind, "retry");
  }
});

test("the bounded read still early-passes a normal answer", async () => {
  const outcome = await readBoundedResponseOutcome(
    sseResponse(chatStream({ content: "hello" }, { finish: "stop" })),
    FLUSH_EMPTY_RETRY_MAX_BYTES,
    1000,
    { targetFormat: FORMATS.OPENAI, sourceFormat: FORMATS.OPENAI }
  );
  assert.equal(outcome.kind, "early-pass");
  assert.equal(judgeBufferedTurn(outcome, FORMATS.OPENAI, FORMATS.OPENAI, false).kind, "pass");
});

test("the retry loop replays a banner-only 200 turn", async () => {
  let executions = 0;
  const result = await runEmptyTurnRetryLoop({
    providerResponse: sseResponse(
      chatStream(
        { content: "⚠ Could not execute " },
        { content: "tool(s): invalid argument" },
        { finish: "stop" }
      )
    ),
    credentials: { connectionId: "conn-original" },
    provider: "openai",
    currentModel: "gpt-4.1",
    model: "gpt-4.1",
    targetFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    isAborted: () => false,
    timeoutMs: 0,
    maxTimeoutMs: 0,
    maxRetries: 1,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://example.test",
    providerHeaders: {},
    correlationId: "c",
    traceId: "t",
    log: null,
    getProviderCredentials: async () => ({ connectionId: "conn-retry" }),
    executeProviderRequest: async () => {
      executions++;
      return { response: sseResponse(chatStream({ content: "real answer" }, { finish: "stop" })) };
    },
    noteOutcome: () => {},
    logTargetRequest: () => {},
    captureBody: (body: unknown) => body,
  });
  assert.equal(executions, 1, "the banner turn is retried on the next connection");
  assert.equal(result.adopted, true);
});
