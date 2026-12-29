import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #20121: Claude clients stream (Claude Code always does). The web-search fallback runs only
// on the non-streaming path, so a streaming Claude request to GitHub Copilot must run the search
// non-streaming and replay the result as SSE, as Cursor does (cursor-claude-search-stream.test.ts).
// With SERVER_OWNED_TOOL_LOOP_ENABLED on, the model answers from the search and the client gets
// that final message. With it off (the default), the replayed stream carries the search results,
// and the model's full answer needs the option on.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-github-search-stream-"));
process.env.DATA_DIR = dataDir;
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

/** The same Messages reply as SSE, the only form the Enterprise proxy sends. */
async function claudeStreamReply(body: Body, first: boolean, query: string): Promise<Response> {
  const { content, stop_reason, stop_sequence, usage, ...message } = (await claudeReply(
    body,
    first,
    query
  ).json()) as Body & { content: Body[]; usage: { input_tokens: number; output_tokens: number } };
  const events: Body[] = [
    {
      type: "message_start",
      message: {
        ...message,
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: usage.input_tokens, output_tokens: 0 },
      },
    },
    ...content.flatMap((block, index): Body[] => [
      {
        type: "content_block_start",
        index,
        content_block: block.type === "text" ? { ...block, text: "" } : { ...block, input: {} },
      },
      {
        type: "content_block_delta",
        index,
        delta:
          block.type === "text"
            ? { type: "text_delta", text: block.text }
            : { type: "input_json_delta", partial_json: JSON.stringify(block.input) },
      },
      { type: "content_block_stop", index },
    ]),
    {
      type: "message_delta",
      delta: { stop_reason, stop_sequence },
      usage: { output_tokens: usage.output_tokens },
    },
    { type: "message_stop" },
  ];
  return new Response(
    events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""),
    { headers: { "content-type": "text/event-stream" } }
  );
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

type Target = {
  label: string;
  provider: string;
  model: string;
  /** The stream flag the executor receives: the Enterprise proxy only answers as a stream. */
  upstreamStream: boolean;
  reply: (body: Body, first: boolean, query: string) => Response | Promise<Response>;
};

const targets: Target[] = [
  {
    label: "Claude target",
    provider: "github",
    model: "claude-sonnet-5",
    upstreamStream: false,
    reply: claudeReply,
  },
  {
    label: "OpenAI target",
    provider: "github",
    model: "kimi-k3",
    upstreamStream: false,
    reply: openAiReply,
  },
  {
    label: "Enterprise, Claude target",
    provider: "ghe-copilot",
    model: "claude-sonnet-5",
    upstreamStream: true,
    reply: claudeStreamReply,
  },
];

type ClientEndpoint = "/v1/messages" | "/v1/responses";
type ClientRequest = { endpoint?: ClientEndpoint; stream?: boolean; extra?: Body };

const prompt = "Search who created Python, then answer with a source.";
const clientBodies: Record<ClientEndpoint, Body> = {
  "/v1/messages": {
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
    tools: [{ type: "web_search_20250305", name: "web_search" }],
  },
  "/v1/responses": { input: prompt, tools: [{ type: "web_search" }] },
};

// The option is read per request, so each case sets it and restores it only after the client
// stream has been read in full.
async function runSearch(
  t: TestContext,
  target: Target,
  query: string,
  toolLoop: boolean,
  { endpoint = "/v1/messages", stream = true, extra = {} }: ClientRequest = {}
) {
  const previous = process.env.SERVER_OWNED_TOOL_LOOP_ENABLED;
  process.env.SERVER_OWNED_TOOL_LOOP_ENABLED = String(toolLoop);
  try {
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
      async ({ body, stream: upstreamStream }: { body: Body; stream: boolean }) => {
        streams.push(upstreamStream);
        calls.push(structuredClone(body));
        const response = await target.reply(body, calls.length === 1, query);
        return {
          response,
          url: "https://copilot.example.test",
          headers: {},
          transformedBody: body,
        };
      }
    );
    const body = {
      model: `${target.provider}/${target.model}`,
      stream,
      ...clientBodies[endpoint],
      ...extra,
    };
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: target.provider, model: target.model },
      credentials: { accessToken: "test-token", providerSpecificData: {} },
      log,
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
      },
      userAgent: "unit-test",
    });
    const sse = await result.response.text();
    return { result, sse, calls, streams, searches: () => searches };
  } finally {
    if (previous === undefined) delete process.env.SERVER_OWNED_TOOL_LOOP_ENABLED;
    else process.env.SERVER_OWNED_TOOL_LOOP_ENABLED = previous;
  }
}

// A distinct query per case: the search cache would otherwise answer the later cases.
for (const [target, query] of [
  [targets[0], "who created Python"],
  [targets[1], "who designed Python"],
  [targets[2], "who started Python"],
] as const) {
  test(`GitHub Copilot ${target.label}: Claude streaming search runs non-streaming and returns a final Messages stream (#20121)`, async (t) => {
    const { result, sse, calls, streams, searches } = await runSearch(t, target, query, true);
    assert.deepEqual(
      streams,
      [target.upstreamStream, target.upstreamStream],
      "the search must run before the client stream is replayed"
    );
    assert.equal(result.success, true);
    assert.equal(searches(), 1);
    assert.match(JSON.stringify(calls[1]), /Created by Guido van Rossum/);
    assert.equal(result.response.headers.get("content-type"), "text/event-stream");
    assert.match(sse, /event: message_start/);
    assert.match(sse, /Guido van Rossum/);
    assert.match(sse, /"stop_reason":"end_turn"/);
    assert.match(sse, /event: message_stop/);
    assert.doesNotMatch(sse, /omniroute_web_search/);
  });
}

for (const [target, query] of [
  [targets[0], "who invented Python"],
  [targets[1], "who wrote Python"],
  [targets[2], "who authored Python"],
] as const) {
  test(`GitHub Copilot ${target.label}: with the tool loop off, Claude streaming search still runs and streams the search results (#20121)`, async (t) => {
    const { result, sse, streams, searches } = await runSearch(t, target, query, false);
    assert.ok(streams.length > 0, "the provider must be called");
    assert.ok(
      streams.every((stream) => stream === target.upstreamStream),
      "the search must run before the client stream is replayed"
    );
    assert.equal(result.success, true);
    assert.doesNotMatch(sse, /omniroute_web_search/, "the client never declared this tool");
    assert.equal(searches(), 1);
    assert.equal(result.response.headers.get("content-type"), "text/event-stream");
    assert.match(sse, /event: message_start/);
    assert.match(sse, /"type":"server_tool_use"[^\n]*"name":"web_search"/);
    assert.match(sse, new RegExp(query));
    assert.match(sse, /"type":"web_search_tool_result"[^\n]*"url":"https:\/\/www\.python\.org\/"/);
    assert.match(sse, /event: message_stop/);
  });
}

// The fallback runs non-streaming, so its answer is stored as JSON. A repeat that asks for a
// stream must not be served that JSON; a repeat that asks for JSON still is. A Responses answer
// that carries the search call is never stored, so that client is covered with a model that
// answers without searching.
const answersDirectly: Target = {
  ...targets[1],
  label: "OpenAI target answering without a search",
  reply: (body, _first, query) => openAiReply(body, false, query),
};
for (const [target, endpoint, query, firstEvent] of [
  [targets[0], "/v1/messages", "who released Python", "message_start"],
  [targets[2], "/v1/messages", "who published Python", "message_start"],
  [answersDirectly, "/v1/responses", "who maintained Python", "response.created"],
] as const) {
  test(`GitHub Copilot ${target.label}: a repeated ${endpoint} streaming search at temperature 0 still gets a stream`, async (t) => {
    const extra = { temperature: 0, metadata: { user_id: query } };
    const send = (stream: boolean) =>
      runSearch(t, target, query, true, { endpoint, stream, extra });

    for (const attempt of ["first", "repeated"]) {
      const { result, sse } = await send(true);
      assert.equal(result.response.headers.get("content-type"), "text/event-stream", attempt);
      assert.match(sse, new RegExp(`event: ${firstEvent}`), attempt);
      assert.match(sse, /Guido van Rossum/, attempt);
    }

    const json = await send(false);
    assert.equal(json.result.response.headers.get("x-omniroute-cache"), "HIT");
    assert.equal(json.result.response.headers.get("content-type"), "application/json");
    assert.equal(json.calls.length, 0, "the stored answer is served without an upstream call");
  });
}
