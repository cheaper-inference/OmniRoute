import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { EventEmitter } from "node:events";

/**
 * Executors that read tool calls out of the model's text. When the request declares no tool, or
 * sends `tool_choice: "none"`, the block stays text, whole, and the prompt stops asking for one.
 */
const dataDir = mkdtempSync(join(tmpdir(), "text-call-not-permitted-"));
process.env.DATA_DIR = dataDir;
process.env.CURSOR_AGENT_CLI_VERSION = "2026.05.07-42ddaca";

const { CursorExecutor } = await import("../../open-sse/executors/cursor.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const deepseek = await import("../../open-sse/executors/deepseek-web.ts");
const { TwinmindExecutor } = await import("../../open-sse/executors/twinmind.ts");
const { SyntxExecutor } = await import("../../open-sse/executors/syntx.ts");
const { __resetSyntxSessionsForTests } = await import("../../open-sse/services/syntxSessions.ts");
const { encodeBytes, encodeString } =
  await import("../../open-sse/utils/cursorAgentProtobuf/wire.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { openaiToAntigravityRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { extractRequestToolMetadata } =
  await import("../../open-sse/handlers/chatCore/requestToolIdentity.ts");

const realFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = realFetch;
});
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

type Body = Record<string, unknown>;
type Answer = { text: string; calls: string[]; finish: string | undefined };

const TOOL = {
  type: "function",
  function: {
    name: "read_file",
    description: "Read a file",
    parameters: { type: "object", properties: { path: { type: "string" } } },
  },
};
const ASK = [{ role: "user", content: "Show me the example from the page." }];
/** The same question after a turn that used the tool. */
const AFTER_TOOL = [
  { role: "user", content: "Read notes.txt." },
  {
    role: "assistant",
    content: null,
    tool_calls: [
      {
        id: "call_1",
        type: "function",
        function: { name: "read_file", arguments: '{"path":"notes.txt"}' },
      },
    ],
  },
  { role: "tool", tool_call_id: "call_1", name: "read_file", content: "the notes say hello" },
  ...ASK,
];

/** A conversation with no tool call in it yet. */
const EARLIER_TURNS = [
  { role: "system", content: "Answer in one line." },
  { role: "user", content: "My cat is called Mia." },
  { role: "assistant", content: "Nice name." },
  ...ASK,
];
/** Each `tool_choice` that lets the model call `read_file`. */
const CHOICES_THAT_ALLOW_A_CALL = [
  undefined,
  null,
  "auto",
  "required",
  "any",
  { type: "auto" },
  { type: "any" },
  { type: "required" },
  { type: "function", function: { name: "read_file" } },
  { type: "function", name: "read_file" },
  { type: "tool", name: "read_file" },
  {
    type: "allowed_tools",
    allowed_tools: {
      mode: "auto",
      tools: [{ type: "function", function: { name: "read_file" } }],
    },
  },
  { type: "allowed_tools", mode: "auto", tools: [{ type: "function", name: "read_file" }] },
];

const JWT = `eyJhbGciOiJub25lIn0.${Buffer.from(
  JSON.stringify({ sub: "1", exp: Math.floor(Date.now() / 1000) + 3600 })
).toString("base64url")}.x`;

function readJson(body: Body): Answer {
  const choice = (body.choices as Body[])[0];
  const message = choice.message as { content?: string | null; tool_calls?: Body[] };
  return {
    text: message.content ?? "",
    calls: (message.tool_calls ?? []).map((call) => (call.function as { name: string }).name),
    finish: choice.finish_reason as string,
  };
}

function readSse(wire: string): Answer {
  const answer: Answer = { text: "", calls: [], finish: undefined };
  for (const line of wire.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const choice = (JSON.parse(line.slice(6)) as { choices?: Body[] }).choices?.[0];
    if (!choice) continue;
    const delta = (choice.delta ?? {}) as { content?: string; tool_calls?: Body[] };
    answer.text += delta.content ?? "";
    for (const call of delta.tool_calls ?? []) {
      answer.calls.push((call.function as { name: string }).name);
    }
    if (choice.finish_reason) answer.finish = choice.finish_reason as string;
  }
  return answer;
}

type Run = { answer: Answer; prompt: string };
type Execute = (input: never) => Promise<{ response: Response }>;

async function run(executor: object, body: Body, stream: boolean, credentials: Body) {
  const execute = (executor as { execute: Execute }).execute.bind(executor);
  const { response } = await execute({
    model: body.model,
    body,
    stream,
    credentials,
    signal: null,
  } as never);
  assert.equal(response.status, 200, `status ${response.status}`);
  const wire = await response.text();
  return stream ? readSse(wire) : readJson(JSON.parse(wire));
}

// ─── Cursor Composer ────────────────────────────────────────────────────────

const COMPOSER_BLOCK =
  "<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>\nread_file\n<｜tool▁sep｜>path\nnotes.txt\n" +
  "<｜tool▁call▁end｜><｜tool▁calls▁end｜>";

function frame(payload: Buffer) {
  const header = Buffer.alloc(5);
  header.writeUInt32BE(payload.length, 1);
  return Buffer.concat([header, payload]);
}

const TEXT_FIELD = 1;
const THINKING_FIELD = 4;

async function cursor(body: Body, stream: boolean, field: number, pieces: string[]) {
  const executor = new CursorExecutor();
  const deltas = pieces.map((text) =>
    frame(encodeBytes(1, encodeBytes(field, encodeString(1, text))))
  );
  const turnEnded = frame(encodeBytes(1, encodeBytes(14, Buffer.alloc(0))));
  Object.assign(executor, {
    buildRequest: async () => ({ body: Buffer.alloc(0), blobStore: new Map() }),
    openH2: async () => ({
      status: 200,
      req: Object.assign(new EventEmitter(), { close() {}, pause() {}, resume() {} }),
      client: Object.assign(new EventEmitter(), { close() {} }),
      initialBytes: Buffer.concat([...deltas, turnEnded]),
    }),
  });
  // The only fetch: the server configuration, which names the agent host.
  const host = encodeString(1, "https://api5.cursor.sh");
  const config = encodeBytes(27, Buffer.concat([host, encodeString(2, "https://api5.cursor.sh")]));
  globalThis.fetch = (async () => new Response(Uint8Array.from(config).buffer)) as typeof fetch;
  return run(executor, body, stream, { accessToken: "synthetic-token" });
}

/** Composer writes the visible reply after `</think>`, in the thinking field. */
const composer = (body: Body, stream: boolean, pieces: string[]) =>
  cursor({ model: "composer-2.5", ...body }, stream, THINKING_FIELD, ["plan</think>", ...pieces]);

const COMPOSER_REPLY = `The page says:\n${COMPOSER_BLOCK}\nThat is the example.`;
const SPLIT = [COMPOSER_REPLY.slice(0, 30), COMPOSER_REPLY.slice(30, 70), COMPOSER_REPLY.slice(70)];

for (const stream of [true, false]) {
  const mode = stream ? "stream" : "json";
  for (const pieces of [[COMPOSER_REPLY], SPLIT]) {
    for (const [name, body] of [
      ["no tools", { messages: ASK }],
      ["tool_choice none", { messages: ASK, tools: [TOOL], tool_choice: "none" }],
    ] as const) {
      test(`Cursor Composer, ${mode}, ${pieces.length} piece(s), ${name}: the block stays text`, async () => {
        const answer = await composer(body, stream, pieces);
        assert.deepEqual(answer, { text: COMPOSER_REPLY, calls: [], finish: "stop" });
      });
    }
  }
  test(`Cursor Composer, ${mode}, declared tool: the block is a call`, async () => {
    const answer = await composer({ messages: ASK, tools: [TOOL] }, stream, SPLIT);
    assert.deepEqual(answer.calls, ["read_file"]);
    assert.equal(answer.finish, "tool_calls");
    assert.doesNotMatch(answer.text, /tool▁calls/);
  });
}

// ─── Cursor, a call written the way the history shows it ─────────────────────

const NARRATED_CALL =
  'Assistant called tool read_file (call_9) with arguments: {"path":"notes.txt"}';
const NARRATED_REPLY = `The page says:\n${NARRATED_CALL}\nThat is the example.`;
const narrated = (body: Body, stream: boolean, pieces: string[]) =>
  cursor({ model: "kimi-k3", ...body }, stream, TEXT_FIELD, pieces);

for (const stream of [true, false]) {
  const mode = stream ? "stream" : "json";
  for (const [name, body] of [
    ["no tools", { messages: ASK }],
    ["tool_choice none", { messages: ASK, tools: [TOOL], tool_choice: "none" }],
  ] as const) {
    test(`Cursor, ${mode}, ${name}: a narrated call stays text`, async () => {
      const answer = await narrated(body, stream, [NARRATED_REPLY]);
      assert.deepEqual(answer, { text: NARRATED_REPLY, calls: [], finish: "stop" });
    });
    test(`Cursor, ${mode}, ${name}: a narrated call split at every character stays text`, async () => {
      const answer = await narrated(body, stream, [...NARRATED_REPLY]);
      assert.deepEqual(answer, { text: NARRATED_REPLY, calls: [], finish: "stop" });
    });
    test(`Cursor, ${mode}, ${name}: a narrated call cut inside its arguments stays text`, async () => {
      const half = NARRATED_REPLY.slice(0, 80);
      const answer = await narrated(body, stream, [half.slice(0, 30), half.slice(30)]);
      assert.deepEqual(answer, { text: half, calls: [], finish: "stop" });
    });
  }
  test(`Cursor, ${mode}, no tools: a narrated result is still removed`, async () => {
    const reply = `${NARRATED_REPLY}\nTool result (call_9): hello\nDone.`;
    const answer = await narrated({ messages: ASK }, stream, [reply]);
    assert.deepEqual(answer, { text: `${NARRATED_REPLY}\nDone.`, calls: [], finish: "stop" });
  });
  test(`Cursor, ${mode}, declared tool: a narrated call is a call`, async () => {
    const pieces = [NARRATED_REPLY.slice(0, 40), NARRATED_REPLY.slice(40)];
    const answer = await narrated({ messages: ASK, tools: [TOOL] }, stream, pieces);
    assert.deepEqual([answer.calls, answer.finish], [["read_file"], "tool_calls"]);
    assert.equal(answer.text, "The page says:\nThat is the example.");
  });
  for (const choice of CHOICES_THAT_ALLOW_A_CALL) {
    test(`Cursor, ${mode}, tool_choice ${JSON.stringify(choice)}: both forms are a call`, async () => {
      const body = { messages: ASK, tools: [TOOL], tool_choice: choice };
      for (const answer of [
        await composer(body, stream, [COMPOSER_REPLY]),
        await narrated(body, stream, [NARRATED_REPLY]),
      ]) {
        assert.deepEqual([answer.calls, answer.finish], [["read_file"], "tool_calls"]);
      }
    });
  }
}

// ─── Antigravity, collected reply ───────────────────────────────────────────

const TEXTUAL = (name: string) =>
  `The page says:\n[Tool call: ${name}]\nArguments: {"path":"notes.txt"}`;

async function antigravity(request: Body | undefined, text: string): Promise<Answer> {
  const events = [
    { response: { candidates: [{ content: { parts: [{ text }] } }] } },
    { response: { candidates: [{ content: { parts: [] }, finishReason: "STOP" }] } },
  ];
  const { response } = await new AntigravityExecutor().collectStreamToResponse(
    new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("")),
    "gemini-3.7-flash-low",
    "https://example.test/v1internal:streamGenerateContent",
    {},
    request ? { request } : {}
  );
  return readJson((await response.json()) as Body);
}

const functionDeclarations = [{ name: "read_file" }, { name: "list_files" }];
const mode = (name: string, allowedFunctionNames?: string[]) => ({
  functionCallingConfig: { mode: name, ...(allowedFunctionNames && { allowedFunctionNames }) },
});

for (const [name, request, written] of [
  ["no tools", { contents: [] }, "read_file"],
  ["mode NONE", { tools: [{ functionDeclarations }], toolConfig: mode("NONE") }, "read_file"],
  ["a tool that is not declared", { tools: [{ functionDeclarations }] }, "delete_file"],
  [
    "a declared tool that is not the forced one",
    { tools: [{ functionDeclarations }], toolConfig: mode("ANY", ["list_files"]) },
    "read_file",
  ],
] as const) {
  test(`Antigravity, ${name}: the block stays text`, async () => {
    const answer = await antigravity(request, TEXTUAL(written));
    assert.deepEqual(answer, { text: TEXTUAL(written), calls: [], finish: "stop" });
  });
}

for (const [name, request] of [
  ["declared tool", { tools: [{ functionDeclarations }], toolConfig: mode("VALIDATED") }],
  ["forced tool", { tools: [{ functionDeclarations }], toolConfig: mode("ANY", ["read_file"]) }],
] as const) {
  test(`Antigravity, ${name}: the block is a call`, async () => {
    const answer = await antigravity(request, TEXTUAL("read_file"));
    assert.deepEqual([answer.calls, answer.finish], [["read_file"], "tool_calls"]);
  });
}

for (const written of ["Read_File", "functions.read_file", "default_api:read_file"]) {
  test(`Antigravity, a declared tool written as ${written}: the block is a call`, async () => {
    const answer = await antigravity({ tools: [{ functionDeclarations }] }, TEXTUAL(written));
    assert.deepEqual([answer.calls, answer.finish], [[written], "tool_calls"]);
  });
}

test("Antigravity, a declared name inside a longer one: the block stays text", async () => {
  const written = TEXTUAL("thread_file");
  const request = { tools: [{ functionDeclarations: [{ name: "read_file" }] }] };
  const answer = await antigravity(request, written);
  assert.deepEqual(answer, { text: written, calls: [], finish: "stop" });
});

/** The request as the chat route gives it to the executor: tools renamed, without the name map. */
function antigravityRequest(names: string[], forced?: string): Body {
  const body = {
    messages: ASK,
    tools: names.map((name) => ({ ...TOOL, function: { ...TOOL.function, name } })),
    ...(forced && { tool_choice: { type: "function", function: { name: forced } } }),
  };
  const sent = openaiToAntigravityRequest("gemini-3.7-flash-low", body, false, {
    projectId: "p-1",
  }) as unknown as Body;
  extractRequestToolMetadata(sent);
  assert.equal("_toolNameMap" in sent, false);
  return sent.request as Body;
}

const LONG_NAME = `mcp__files__${"read_one_".repeat(8)}file`;
for (const [declared, written] of [
  ["mcp__docs__read", "mcp__docs__read"],
  ["mcp__docs__read", "mcp_docs_read"],
  ["mcp__docs__read", "MCP__Docs__Read"],
  ["mcp__docs__read", "functions.mcp__docs__read"],
  ["mcp__docs__read", "default_api:mcp__docs__read"],
  ["fs.read-file", "fs.read-file"],
  ["fs.read-file", "functions.fs.read-file"],
  ["docs:read", "docs:read"],
  [LONG_NAME, LONG_NAME],
]) {
  test(`Antigravity, ${declared} renamed in the request and written as ${written}: a call`, async () => {
    for (const forced of [undefined, declared]) {
      const request = antigravityRequest([declared, "list_files"], forced);
      const answer = await antigravity(request, TEXTUAL(written));
      assert.deepEqual([answer.calls, answer.finish], [[written], "tool_calls"]);
    }
  });
}

test("Antigravity, a renamed tool and a name that is not declared: the block stays text", async () => {
  const written = TEXTUAL("mcp__docs__write");
  const answer = await antigravity(antigravityRequest(["mcp__docs__read"]), written);
  assert.deepEqual(answer, { text: written, calls: [], finish: "stop" });
});

test("Antigravity, two tools that get the same name: each keeps its own permission", async () => {
  const names = ["fs.read", "fs/read"];
  for (const written of names) {
    const declared = await antigravity(antigravityRequest(names), TEXTUAL(written));
    assert.deepEqual(declared.calls, [written]);
  }
  const forced = antigravityRequest(names, "fs/read");
  assert.deepEqual((await antigravity(forced, TEXTUAL("fs/read"))).calls, ["fs/read"]);
  assert.deepEqual((await antigravity(forced, TEXTUAL("fs.read"))).calls, []);
});

// ─── DeepSeek web ───────────────────────────────────────────────────────────

const json = (value: unknown) => Response.json(value);

async function deepseekWeb(body: Body, stream: boolean, text: string): Promise<Run> {
  let prompt = "";
  deepseek.tokenCache?.clear();
  deepseek.sessionCache?.clear();
  const reply = [
    'data: {"request_message_id":1,"response_message_id":2}',
    `data: ${JSON.stringify({
      v: { response: { message_id: 2, fragments: [{ id: 1, type: "RESPONSE", content: text }] } },
    })}`,
    'data: {"p":"response/status","o":"SET","v":"FINISHED"}',
    "event: close",
    'data: {"click_behavior":"none"}',
    "",
  ].join("\n\n");
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("/users/current")) {
      return json({ code: 0, data: { biz_data: { token: "synthetic-token" } } });
    }
    if (url.includes("/chat_session/create")) {
      return json({ code: 0, data: { biz_data: { chat_session: { id: "s-1" } } } });
    }
    if (url.includes("/chat_session/delete")) return json({ code: 0 });
    if (url.includes("/create_pow_challenge")) {
      const challenge = {
        algorithm: "DeepSeekHashV1",
        challenge: "311b26ae1e0fe7375e242958ce46db5552a6c67fea3f96880dcd846c63a74286",
        salt: "1122334455667788",
        signature: "sig123",
        difficulty: 1,
        expire_at: 1778891543095,
        expire_after: 300000,
        target_path: "/api/v0/chat/completion",
      };
      return json({ code: 0, data: { biz_data: { challenge } } });
    }
    prompt = (JSON.parse(String(init?.body)) as { prompt: string }).prompt;
    return new Response(reply, { headers: { "Content-Type": "text/event-stream" } });
  }) as typeof fetch;
  const answer = await run(
    new deepseek.DeepSeekWebExecutor(),
    { model: "default", ...body },
    stream,
    { apiKey: "synthetic-user-token" }
  );
  return { answer, prompt };
}

// ─── TwinMind ───────────────────────────────────────────────────────────────

const sse = (events: unknown[]) =>
  events
    .map((event) => `data: ${typeof event === "string" ? event : JSON.stringify(event)}\n\n`)
    .join("");

async function twinmind(body: Body, stream: boolean, text: string): Promise<Run> {
  let prompt = "";
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    prompt = (JSON.parse(String(init?.body)) as { query: string }).query;
    return new Response(sse([{ type: "text_delta", content: text }]));
  }) as typeof fetch;
  const answer = await run(new TwinmindExecutor(), { model: "auto", ...body }, stream, {
    apiKey: JWT,
  });
  return { answer, prompt };
}

// ─── SYNTX ──────────────────────────────────────────────────────────────────

async function syntx(body: Body, stream: boolean, text: string): Promise<Run> {
  let prompt = "";
  __resetSyntxSessionsForTests();
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/api/v1/chats")) return json({ uuid: "chat-1" });
    if (url.includes("/api/v1/llm/generate")) {
      prompt = (JSON.parse(String(init?.body)) as { text: string }).text;
      return json({ job_id: "job-1", stream_url: "https://sse.syntx.ai/stream/job-1?token=abc" });
    }
    if (url.startsWith("https://sse.syntx.ai/stream/")) {
      return new Response(sse([{ type: "content", content: text }, "[DONE]"]));
    }
    return json({ models: [] });
  }) as typeof fetch;
  const answer = await run(
    new SyntxExecutor(),
    { model: "gpt-5-nano-2025-08-07", ...body },
    stream,
    { apiKey: JWT }
  );
  return { answer, prompt };
}

// ─── The three that teach the format in the prompt ──────────────────────────

const CALL = '{"name": "read_file", "arguments": {"path": "notes.txt"}}';
for (const [provider, ask, block, contract] of [
  ["DeepSeek web", deepseekWeb, `<tool>${CALL}</tool>`, /<tool>/],
  ["TwinMind", twinmind, `<tool_call>\n${CALL}\n</tool_call>`, /# Tool Calling|catalog tools/],
  ["SYNTX", syntx, `<tool_call>\n${CALL}\n</tool_call>`, /# Tool Calling/],
] as const) {
  const reply = `The page says:\n${block}\nThat is the example.`;
  for (const stream of [true, false]) {
    const mode = stream ? "stream" : "json";
    for (const choice of ["none", { type: "none" }]) {
      test(`${provider}, ${mode}, tool_choice ${JSON.stringify(choice)}: the block stays text`, async () => {
        const body = { messages: ASK, tools: [TOOL], tool_choice: choice };
        const { answer, prompt } = await ask(body, stream, reply);
        assert.deepEqual(answer, { text: reply, calls: [], finish: "stop" });
        assert.doesNotMatch(prompt, contract);
        assert.doesNotMatch(prompt, /read_file/);
        assert.match(prompt, /Show me the example from the page\./);
      });
    }
    test(`${provider}, ${mode}, tool_choice none after a tool turn: the result stays in the prompt`, async () => {
      const body = { messages: AFTER_TOOL, tools: [TOOL], tool_choice: "none" };
      const { answer, prompt } = await ask(body, stream, reply);
      assert.deepEqual(answer, { text: reply, calls: [], finish: "stop" });
      assert.match(prompt, /the notes say hello/);
      assert.match(prompt, /Show me the example from the page\./);
    });
    test(`${provider}, ${mode}, tool_choice none before any tool turn: the whole conversation is sent`, async () => {
      const body = { messages: EARLIER_TURNS, tools: [TOOL], tool_choice: "none" };
      const { prompt } = await ask(body, stream, reply);
      for (const { content } of EARLIER_TURNS) assert.ok(prompt.includes(content), content);
    });
    for (const choice of CHOICES_THAT_ALLOW_A_CALL) {
      test(`${provider}, ${mode}, tool_choice ${JSON.stringify(choice)}: the block is a call`, async () => {
        const body = { messages: ASK, tools: [TOOL], tool_choice: choice };
        const { answer, prompt } = await ask(body, stream, reply);
        assert.deepEqual([answer.calls, answer.finish], [["read_file"], "tool_calls"]);
        assert.match(prompt, contract);
      });
    }
  }
}
