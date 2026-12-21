import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #20121: Claude clients stream (Claude Code always does). The web-search fallback runs only
// on the non-streaming path, so a streaming Claude request to GitHub Copilot must run the search
// non-streaming and replay the final message as SSE, as Cursor does
// (cursor-claude-search-stream.test.ts).
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-github-search-stream-"));
process.env.DATA_DIR = dataDir;
process.env.SERVER_OWNED_TOOL_LOOP_ENABLED = "true";
process.env.APP_LOG_LEVEL = "error";
const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { GithubExecutor } = await import("../../open-sse/executors/github.ts");

const name = "omniroute_web_search";
const finalText = "Guido van Rossum. https://www.python.org/";
const log = { debug() {}, info() {}, warn() {}, error() {} };

test.before(async () => {
  await createProviderConnection({
    provider: "brave-search",
    authType: "apikey",
    name: "test search",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
});

test.after(async () => {
  const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  await closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Body = Record<string, unknown>;

function declaredSearchName(body: Body): string {
  const tools = Array.isArray(body.tools) ? (body.tools as Body[]) : [];
  for (const tool of tools) {
    const fn = tool.function as Body | undefined;
    const toolName = typeof tool.name === "string" ? tool.name : fn?.name;
    if (typeof toolName === "string" && toolName.endsWith(name)) return toolName;
  }
  return name;
}

function claudeReply(body: Body, first: boolean, query: string): Response {
  return Response.json({
    id: first ? "msg_search_1" : "msg_search_2",
    type: "message",
    role: "assistant",
    model: "claude-sonnet-5",
    content: first
      ? [
          {
            type: "tool_use",
            id: "toolu_search",
            name: declaredSearchName(body),
            input: { query },
          },
        ]
      : [{ type: "text", text: finalText }],
    stop_reason: first ? "tool_use" : "end_turn",
    stop_sequence: null,
    usage: { input_tokens: 20, output_tokens: 10 },
  });
}

function openAiReply(body: Body, first: boolean, query: string): Response {
  return Response.json({
    id: "chatcmpl-github-search-test",
    object: "chat.completion",
    model: "kimi-k3",
    choices: [
      {
        index: 0,
        finish_reason: first ? "tool_calls" : "stop",
        message: first
          ? {
              role: "assistant",
              content: null,
              tool_calls: [
                {
                  id: "call_search",
                  type: "function",
                  function: {
                    name: declaredSearchName(body),
                    arguments: JSON.stringify({ query }),
                  },
                },
              ],
            }
          : { role: "assistant", content: finalText },
      },
    ],
    usage: { prompt_tokens: 20, completion_tokens: 10, total_tokens: 30 },
  });
}

for (const target of [
  // A distinct query per case: the search cache would otherwise answer the second case.
  {
    label: "Claude target",
    model: "claude-sonnet-5",
    reply: claudeReply,
    query: "who created Python",
  },
  { label: "OpenAI target", model: "kimi-k3", reply: openAiReply, query: "who designed Python" },
]) {
  test(`GitHub Copilot ${target.label}: Claude streaming search runs non-streaming and returns a final Messages stream (#20121)`, async (t) => {
    let searches = 0;
    t.mock.method(globalThis, "fetch", async (url: RequestInfo | URL) => {
      assert.match(String(url), /api\.search\.brave\.com/);
      searches++;
      return Response.json({
        web: {
          results: [
            {
              title: "Python history",
              url: "https://www.python.org/",
              description: "Created by Guido van Rossum.",
            },
          ],
        },
      });
    });
    const calls: Body[] = [];
    const streams: boolean[] = [];
    t.mock.method(
      GithubExecutor.prototype,
      "execute",
      async ({ body, stream }: { body: Body; stream: boolean }) => {
        streams.push(stream);
        calls.push(structuredClone(body));
        const response = target.reply(body, calls.length === 1, target.query);
        return {
          response,
          url: "https://copilot.example.test",
          headers: {},
          transformedBody: body,
        };
      }
    );
    const body = {
      model: `gh/${target.model}`,
      max_tokens: 1024,
      stream: true,
      messages: [
        { role: "user", content: "Search who created Python, then answer with a source." },
      ],
      tools: [{ type: "web_search_20250305", name: "web_search" }],
    };
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "github", model: target.model },
      credentials: { accessToken: "test-token", providerSpecificData: {} },
      log,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({ accept: "text/event-stream" }),
      },
      userAgent: "unit-test",
    });
    assert.deepEqual(
      streams,
      [false, false],
      "the search must run before the client stream is replayed"
    );
    assert.equal(result.success, true);
    assert.equal(searches, 1);
    assert.match(JSON.stringify(calls[1]), /Created by Guido van Rossum/);
    assert.equal(result.response.headers.get("content-type"), "text/event-stream");
    const sse = await result.response.text();
    assert.match(sse, /event: message_start/);
    assert.match(sse, /Guido van Rossum/);
    assert.match(sse, /"stop_reason":"end_turn"/);
    assert.match(sse, /event: message_stop/);
    assert.doesNotMatch(sse, /omniroute_web_search/);
  });
}
