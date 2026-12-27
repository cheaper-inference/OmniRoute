import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { chromium } from "playwright";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
const harness = await createChatPipelineHarness("gemini-web-messages-tools");
const { POST } = await import("../../src/app/api/v1/messages/handler.ts");
const { resetGeminiBrowserLeaseForTests } =
  await import("../../open-sse/executors/gemini-web/browserLease.ts");

test.after(async () => {
  await resetGeminiBrowserLeaseForTests();
  await harness.cleanup();
  mock.restoreAll();
});

type ToolUse = {
  type: "tool_use";
  id: string;
  name: string;
  input: { path: string };
};
type ContentBlock = ToolUse | { type: "text"; text: string };
type StreamEvent = {
  index?: number;
  content_block?: ContentBlock;
  delta?: { stop_reason?: string; partial_json?: string; text?: string };
};

test("Messages keeps two Gemini tool results paired with their own calls in JSON and SSE", async (t) => {
  // The fenced example in the opening reply stays text only under the strict binding (#22350).
  const previousStrict = process.env.GEMINI_WEB_STRICT_TOOL_BINDING;
  process.env.GEMINI_WEB_STRICT_TOOL_BINDING = "true";
  t.after(() => {
    if (previousStrict === undefined) delete process.env.GEMINI_WEB_STRICT_TOOL_BINDING;
    else process.env.GEMINI_WEB_STRICT_TOOL_BINDING = previousStrict;
  });
  const submitted: string[] = [];
  const paths = ["first.txt", "second.txt"];
  const opening = ["I will look up both fixture paths.", "~~~xml", "<tool>", "~~~"].join("\n");
  const launch = async () => ({
    close: async () => {},
    newContext: async () => {
      let prompt = "";
      let reply = "";
      return {
        close: async () => {},
        addCookies: async () => {},
        cookies: async () => [],
        newPage: async () => ({
          on() {},
          async goto(url: string) {
            assert.equal(new URL(url).hostname, "gemini.google.com");
          },
          async click() {},
          async waitForSelector() {
            return { click: async () => {} };
          },
          async waitForTimeout(ms: number) {
            await sleep(ms >= 10_000 ? 10_000 : 5, undefined, {
              ref: ms < 10_000,
            });
          },
          async evaluate(expression: string) {
            if (/"sublabel":/.test(expression)) {
              return {
                testId: "bard-mode-option-pro",
                checked: true,
                locked: false,
              };
            }
            if (/mode-picker-sign-in-button/.test(expression)) return false;
            assert.match(expression, /model-response/);
            return {
              queries: Number(Boolean(reply)),
              responses: Number(Boolean(reply)),
              busy: false,
              text: reply,
            };
          },
          keyboard: {
            async insertText(value: string) {
              prompt = value;
            },
            async press(key: string) {
              if (key !== "Enter") return;
              submitted.push(prompt);
              if (prompt.includes("Assistant requested tool")) {
                reply = "Both results received.";
                return;
              }
              const nonce = prompt.match(/secret binding "_nonce": "([^"]+)"/)?.[1];
              assert.ok(nonce);
              const toolBlocks = paths
                .map(
                  (path) =>
                    `<tool>${JSON.stringify({ name: "lookup", arguments: { path }, _nonce: nonce })}</tool>`
                )
                .join("\n");
              reply = `${opening}\n${toolBlocks}`;
            },
          },
        }),
      };
    },
  });
  t.mock.method(chromium, "launch", launch as unknown as typeof chromium.launch);
  await harness.seedConnection("gemini-web", { apiKey: "__Secure-1PSID=offline-test-fixture" });
  const { key } = await harness.seedApiKey();

  const tools = [
    {
      name: "lookup",
      description: "Retrieve a fixture path",
      input_schema: {
        $schema: "http://json-schema.org/draft-07/schema#",
        $id: "urn:omniroute:test:gemini-web-messages:lookup",
        type: "object",
        properties: { path: { type: "string" } },
        required: ["path"],
        additionalProperties: false,
      },
    },
  ];
  const firstUser = { role: "user", content: "Look up the two fixture paths." };

  function send(messages: unknown[], stream: boolean) {
    return POST(
      harness.buildRequest({
        url: "http://localhost/v1/messages",
        authKey: key,
        headers: { "anthropic-version": "2023-06-01" },
        body: {
          model: "gweb/gemini-3.1-pro",
          max_tokens: 128,
          messages,
          tools,
          stream,
        },
      }),
      {}
    );
  }

  const jsonResponse = await send([firstUser], false);
  assert.equal(jsonResponse.status, 200);
  const json: { content: ContentBlock[]; stop_reason: string } = await jsonResponse.json();
  assert.equal(json.stop_reason, "tool_use");
  assert.deepEqual(json.content[0], { type: "text", text: opening });
  const calls = json.content.filter((block) => block.type === "tool_use");
  assert.deepEqual(
    calls.map(({ name, input }) => [name, input.path]),
    paths.map((path) => ["lookup", path])
  );
  const [first, second] = calls;
  assert.notEqual(first.id, second.id);

  const streamResponse = await send([firstUser], true);
  assert.equal(streamResponse.status, 200);
  const events: StreamEvent[] = (await streamResponse.text())
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  const streamCalls = events.flatMap(({ index, content_block }) =>
    content_block?.type === "tool_use" ? [{ index, content_block }] : []
  );
  const firstStreamTool = events.findIndex((event) => event.content_block?.type === "tool_use");
  assert.equal(
    events
      .slice(0, firstStreamTool)
      .map(({ delta }) => delta?.text ?? "")
      .join(""),
    opening
  );
  assert.deepEqual(
    streamCalls.map(({ content_block }) => content_block?.name),
    ["lookup", "lookup"]
  );
  assert.deepEqual(
    streamCalls.map(({ index }) =>
      JSON.parse(
        events
          .filter((event) => event.index === index)
          .map((event) => event.delta?.partial_json ?? "")
          .join("")
      )
    ),
    paths.map((path) => ({ path }))
  );
  const streamIds = streamCalls.map(({ content_block }) => content_block?.id);
  assert.equal(new Set([first.id, second.id, ...streamIds]).size, 4);
  assert.equal(
    events.findLast((event) => event.delta?.stop_reason)?.delta?.stop_reason,
    "tool_use"
  );

  const continuation = await send(
    [
      firstUser,
      { role: "assistant", content: json.content },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: second.id,
            is_error: true,
            content: "Fixture error",
          },
          { type: "tool_result", tool_use_id: first.id, content: "" },
        ],
      },
    ],
    false
  );
  assert.equal(continuation.status, 200);
  const finalReply = await continuation.json();
  assert.equal(finalReply.stop_reason, "end_turn");
  assert.deepEqual(finalReply.content, [{ type: "text", text: "Both results received." }]);
  assert.equal(submitted.length, 3);
  assert.ok(submitted[2].includes(`Tool result [${first.id}]: [empty result]`));
  assert.ok(submitted[2].includes(`Tool result [${second.id}]: [tool_error: true]\nFixture error`));
});
