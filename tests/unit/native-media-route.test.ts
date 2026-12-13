import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { mediaExamples } from "../helpers/claude-media-fixtures.ts";

const dir = mkdtempSync(join(tmpdir(), "omniroute-native-media-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = randomUUID();
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
const { POST: count } = await import("../../src/app/api/v1/messages/count_tokens/route.ts");
const { resolveEndpointCategory } =
  await import("../../src/shared/constants/endpointCategories.ts");

test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
});

const selectionId = randomUUID();
const model = "cx/gpt-6.2-astra";
const question = "Which sound?\nWhen?";
function command(args = '"G:\\private file.mp3" -- ' + question) {
  return [
    {
      role: "user",
      content: [
        {
          type: "text",
          text:
            "<command-message>omni-media</command-message>\n<command-name>/omni-media</command-name>\n<command-args>" +
            args +
            "</command-args>\n",
        },
        {
          type: "text",
          text:
            "Base directory for this skill: /private/profile\n\n[[omni-media:v1]]\n" + args + "\n",
        },
      ],
    },
    {
      role: "system",
      content: [
        {
          type: "text",
          text:
            "# Environment\n\nUserPromptExpansion hook additional context: [[omni-media:v1 count=1 selection=" +
            selectionId +
            "]]\n\nToday's date is 2026-12-12.",
        },
      ],
    },
  ];
}
function post(path: string, body: unknown) {
  return new Request("http://localhost/api/v1/" + path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function* ordinaryTurns() {
  for (const content of Object.values(mediaExamples)) {
    const user = { role: "user", content };
    yield [user];
    yield [
      user,
      { role: "assistant", content: "It is a literal." },
      { role: "user", content: "Continue." },
    ];
  }
}

test("token counts include leading examples verbatim in this turn and in history", async () => {
  const { countTextTokens } = await import("../../src/shared/utils/tiktokenCounter.ts");
  for (const messages of ordinaryTurns()) {
    const input_tokens = messages.reduce(
      (total, message) => total + countTextTokens(message.content, {}),
      0
    );
    const estimate = await count(post("messages/count_tokens", { messages }));
    assert.equal(estimate.status, 200);
    assert.deepEqual(await estimate.json(), { input_tokens, source: "local" });
  }
});

test("ordinary Messages and count_tokens accept documentation, quoted tags and code fences", async () => {
  const { readMediaTurn } = await import("../../src/lib/nativeMedia/intent.ts");
  for (const content of [
    "Please explain this docs example: [[omni-media:v1]]",
    'What is "<command-name>/omni-media</command-name>"?',
    "### Code\n\x60\x60\x60\n" + command()[0].content[0].text + "\x60\x60\x60",
  ]) {
    const messages = [
      { role: "system", content: "Treat [[omni-media:v1]] as a literal example" },
      { role: "user", content },
      { role: "assistant", content: "OK" },
      { role: "user", content },
    ];
    assert.equal(readMediaTurn({ messages }), null);
    const estimate = await count(post("messages/count_tokens", { messages }));
    assert.equal(estimate.status, 200);
    assert.equal((await estimate.json()).media_usage, undefined);
  }
});

test("native-media follows Files endpoint restrictions", () => {
  assert.equal(resolveEndpointCategory("/v1/native-media"), "files");
});

test("count_tokens estimates only the question locally without touching staging", async () => {
  const estimate = await count(
    post("messages/count_tokens", { messages: [{ role: "user", content: question }] })
  );
  const marked = await count(post("messages/count_tokens", { model, messages: command() }));
  assert.equal(marked.status, 200);
  assert.deepEqual(await marked.json(), {
    input_tokens: (await estimate.json()).input_tokens,
    source: "local",
    media_usage: "excluded",
  });
});

test("messages rejects a marked turn missing main request hints before any forwarding", async () => {
  const { POST } = await import("../../src/app/api/v1/messages/route.ts");
  const response = await POST(post("messages", { model, messages: command() }), {});
  assert.equal((await response.json()).error.reason, "native_media_client_incompatible");
});

test("both routes reject orphaned receipts and interrupted commands before forwarding", async (t) => {
  const { POST } = await import("../../src/app/api/v1/messages/route.ts");
  const outbound = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const [user, context] = command();
  for (const messages of [
    [{ role: "user", content: user.content[0].text.replace("</command-args>\n", "") }],
    [{ role: "user", content: user.content[1].text }],
    [{ role: "user", content: user.content[1].text.split("\n\n")[1] }],
    [context],
    [{ role: "user", content: "Continue." }, context],
  ]) {
    const body = { model, messages, max_tokens: 32 };
    for (const result of [
      await POST(post("messages", body), {}),
      await count(post("messages/count_tokens", body)),
    ]) {
      assert.equal(result.status, 404);
      const failure = await result.json();
      assert.equal(failure.error.reason, "native_media_unavailable");
      assert.doesNotMatch(JSON.stringify(failure), /private|command-args/);
      assert.equal(outbound.mock.callCount(), 0);
    }
  }
});

test("only an interrupted expansion loses its local path when the next question arrives", async () => {
  const { readMediaTurn } = await import("../../src/lib/nativeMedia/intent.ts");
  const [user, context] = command();
  const start = [
    { role: "user", content: mediaExamples.tag },
    { role: "assistant", content: "Yes." },
  ];
  const end = [
    { role: "assistant", content: "Cancelled." },
    { role: "user", content: mediaExamples.marker },
  ];
  const broken = { role: "user", content: user.content[0].text.replace("</command-args>\n", "") };
  const note = {
    role: "system",
    content:
      "The receipt prefix is UserPromptExpansion hook additional context: [[omni-media:v1]].",
  };
  for (const next of [context, note]) {
    const turn = readMediaTurn({ messages: [...start, broken, next, ...end] });
    assert.equal(turn?.intent, null);
    assert.deepEqual(turn?.body.messages, [
      ...start,
      { role: "user", content: "[Earlier media command]" },
      ...(next === note ? [note] : []),
      ...end,
    ]);
  }
});

test("only a typed command can bind, historical copies lose all paths and local references", async () => {
  const { readMediaTurn } = await import("../../src/lib/nativeMedia/intent.ts");
  const plain = {
    messages: [{ role: "user", content: 'Which example was "G:\\private file.mp3"?' }],
  };
  assert.equal(readMediaTurn(plain), null);
  assert.throws(() => readMediaTurn({ model, messages: [...command(), ...plain.messages] }), {
    reason: "native_media_unavailable",
  });
  assert.throws(
    () =>
      readMediaTurn({
        model,
        messages: [
          ...command(),
          { role: "assistant", content: [{ type: "tool_use", id: "one" }] },
          {
            role: "user",
            content: [
              { type: "tool_result", tool_use_id: "one" },
              { type: "text", text: "extra" },
            ],
          },
        ],
      }),
    { reason: "native_media_unavailable" }
  );
  const marked = readMediaTurn({ model, messages: command() });
  assert.deepEqual(marked?.intent, {
    selectionId,
    question,
    count: 1,
    index: 0,
    continuation: false,
  });
  assert.deepEqual(marked?.body.messages, [{ role: "user", content: question }]);
  const next = readMediaTurn({
    model,
    messages: [...command(), { role: "assistant", content: "OK" }, ...plain.messages],
  });
  assert.equal(next?.intent, null);
  assert.deepEqual(next?.body.messages, [
    { role: "user", content: question },
    { role: "assistant", content: "OK" },
    ...plain.messages,
  ]);
  assert.throws(() => readMediaTurn({ model, messages: command().slice(0, 1) }), {
    reason: "native_media_unavailable",
  });
  assert.throws(
    () => readMediaTurn({ model, messages: [{ role: "user", content: "[[omni-media:v1]]" }] }),
    { reason: "native_media_unavailable" }
  );
});

test("account preflight distinguishes unverified operations, missing models and invented capabilities", async () => {
  const { POST, PUT } = await import("../../src/app/api/v1/native-media/route.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { key } = await createApiKey("media-test", "fixture");
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "synthetic",
    isActive: true,
    testStatus: "active",
  });
  const data = {
    action: "check",
    sessionId: "session",
    promptId: "prompt",
    model,
    question,
    files: [{ mime: "audio/mpeg", size: 1234 }],
  };
  assert.equal((await POST(post("native-media", data))).status, 401);
  const preflight = post("native-media", data);
  preflight.headers.set("authorization", "Bearer " + key);
  const response = await POST(preflight);
  assert.equal(response.status, 422);
  assert.equal((await response.json()).error.reason, "native_media_unverified");
  for (const [fields, reason] of [
    [{ model: "cx/gpt-6.3-astra" }, "native_media_unverified"],
    [{ operations: { inlineAudio: "verified" } }, "native_media_invalid"],
  ] as const) {
    const req = post("native-media", { ...data, ...fields });
    req.headers.set("authorization", "Bearer " + key);
    const result = await POST(req);
    assert.equal((await result.json()).error.reason, reason);
  }
  const upload = new Request("http://localhost/api/v1/native-media", {
    method: "PUT",
    headers: {
      authorization: "Bearer " + key,
      "x-omni-selection-id": selectionId,
      "x-omni-file-index": "0",
      "content-type": "audio/mpeg",
    },
    body: "user bytes",
  });
  assert.equal((await PUT(upload)).status, 404);
  assert.equal(upload.bodyUsed, false);
});

test("a real typed invocation crosses authenticated check, stage, commit and the guarded Messages path", async (t) => {
  const { stageTurn } = await import("../../bin/cli/claude-media/stage.ts");
  const { mp3Fixture } = await import("../helpers/claude-media-fixtures.ts");
  const { writeFile } = await import("node:fs/promises");
  const { POST, PUT } = await import("../../src/app/api/v1/native-media/route.ts");
  const { POST: messages } = await import("../../src/app/api/v1/messages/route.ts");
  const { mediaGateway, resolveNativeRoute } = await import("../../src/lib/nativeMedia/codex.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection, getRawProviderConnections, updateProviderConnection } =
    await import("../../src/lib/db/providers.ts");
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  const { setCachedResponse, generateSignature, getCachedResponse } =
    await import("../../src/lib/semanticCache.ts");
  const { key, id } = await createApiKey("mock-file-transfer", "machine");
  // In the isolated test database enable both bridges and prime the text-only cache.
  await updateSettings({
    modalityBridgeAudioEnabled: true,
    modalityBridgeVideoEnabled: true,
    semanticCacheEnabled: true,
  });
  const signature = generateSignature(
    "gpt-6.2-astra",
    [{ role: "user", content: question }],
    0,
    undefined,
    id
  );
  setCachedResponse(signature, "gpt-6.2-astra", { content: "text-only" }, 10);
  assert.ok(getCachedResponse(signature));
  process.env.OMNIROUTE_RELAY_BACKEND = "bifrost";
  process.env.BIFROST_BASE_URL = "http://127.0.0.1:1";
  process.env.BIFROST_ENABLED = "1";
  const forwarded: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "http://127.0.0.1:1/anthropic/v1/messages");
    forwarded.push(String(init.body));
    return Response.json({ content: "ordinary" });
  });
  const account = { provider: "codex", authType: "oauth", isActive: true, testStatus: "active" };
  const alternate = await createProviderConnection({ ...account, name: "media-A", priority: 10 });
  const selected = await createProviderConnection({ ...account, name: "media-B", priority: 20 });
  const order = async () =>
    (await getRawProviderConnections({ provider: "codex", isActive: true }))
      .map((row) => row.id)
      .filter((id) => id === alternate.id || id === selected.id);
  assert.deepEqual(await order(), [alternate.id, selected.id]);
  const unpinned = post("native-media", {
    action: "check",
    model,
    sessionId: randomUUID(),
    promptId: randomUUID(),
    question,
    files: [{ mime: "audio/mpeg", size: 123 }],
  });
  unpinned.headers.set("authorization", "Bearer " + key);
  assert.equal((await POST(unpinned)).status, 409);
  const sessionId = randomUUID(),
    promptId = randomUUID();
  const args = '"mock file.mp3" -- ' + question;
  const audio = mp3Fixture();
  await writeFile(join(dir, "mock file.mp3"), audio);
  const sent: string[] = [];
  const chunks: Buffer[] = [];
  t.mock.method(mediaGateway, "resolve", async (req: Request, name: string, pin?: string) => {
    const account = await resolveNativeRoute(req, name, pin);
    assert.equal(account.target.connectionId, selected.id);
    return {
      ...account,
      operations: { ...account.operations, audioFile: "verified" },
      connector: {
        async upload(_file: unknown, bytes: AsyncIterable<Buffer>) {
          for await (const chunk of bytes) chunks.push(chunk);
          return {
            id: "mock-audio",
            mime: "audio/mpeg",
            connectionId: account.target.connectionId,
          };
        },
        async send(serialized: string) {
          sent.push(serialized);
          return new Response(
            synthesizeResponsesSseFromObject({
              id: "r2",
              object: "response",
              status: "completed",
              model: account.target.model,
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [{ type: "output_text", text: "sound" }],
                },
              ],
              usage: { input_tokens: 12, output_tokens: 3 },
            }),
            { headers: { "content-type": "text/event-stream" } }
          );
        },
      },
    };
  });
  const result = await stageTurn(
    {
      hook_event_name: "UserPromptExpansion",
      expansion_type: "slash_command",
      command_name: "omni-media",
      command_source: "userSettings",
      command_args: args,
      cwd: dir,
      prompt: "/omni-media " + args,
      session_id: sessionId,
      prompt_id: promptId,
    },
    {
      model,
      token: key,
      customHeaders: "x-omniroute-connection: " + selected.id,
      url: "http://localhost",
      request: async (url, init) => {
        const req = new Request(url, init);
        return req.method === "PUT" ? PUT(req) : POST(req);
      },
    }
  );
  await updateProviderConnection(String(alternate.id), { priority: 1000 });
  assert.deepEqual(await order(), [selected.id, alternate.id]);
  const marked = command(args);
  marked[1].content[0].text =
    "UserPromptExpansion hook additional context: " + result.hookSpecificOutput.additionalContext;
  const request = post("messages", {
    model,
    messages: marked,
    max_tokens: 128,
    temperature: 0,
    stream: false,
  });
  request.headers.set("authorization", "Bearer " + key);
  request.headers.set("x-omniroute-connection", String(selected.id));
  request.headers.set("x-claude-code-session-id", sessionId);
  request.headers.set("x-claude-code-prompt-id", promptId);
  request.headers.set("x-claude-code-request-class", "main");
  for (const requestClass of ["subagent", "title", "compact", "workflow"]) {
    const other = request.clone();
    other.headers.set("x-claude-code-request-class", requestClass);
    assert.equal(
      (await (await messages(other, {})).json()).error.reason,
      "native_media_client_incompatible"
    );
  }
  const replay = request.clone();
  const reply = await messages(request, {});
  const body = await reply.json();
  assert.equal(reply.status, 200, body.error?.reason);
  assert.equal(body.content[0].text, "sound");
  assert.deepEqual(Buffer.concat(chunks), audio);
  assert.doesNotMatch(sent[0], /omni-media|mock file|command-args|private\/profile/);
  assert.match(sent[0], /mock-audio/);
  assert.equal((await messages(replay, {})).status, 404);
  assert.equal(sent.length, 1);
  assert.deepEqual(forwarded, []);
  assert.deepEqual(getCachedResponse(signature), { content: "text-only" });
  const { getUsageHistory } = await import("../../src/lib/usageDb.ts");
  const history = (await getUsageHistory({ provider: "codex", model: "gpt-6.2-astra" })).filter(
    (row) => row.apiKeyId === id && row.success
  );
  assert.equal(history.length, 1);
  assert.equal(history[0].tokens.input, 12);
  assert.equal(history[0].tokens.output, 3);
  assert.doesNotMatch(JSON.stringify(history), /mock-audio|mock file|omni-media|private\/profile/);
  const parts = [
    { type: "text", text: "ordinary" },
    { type: "image", source: { type: "base64", media_type: "image/png", data: "AA==" } },
    {
      type: "document",
      source: { type: "base64", media_type: "application/pdf", data: "JVBERg==" },
    },
  ];
  const ordinary = post("messages", {
    model,
    stream: false,
    max_tokens: 128,
    messages: [
      ...marked,
      { role: "assistant", content: "sound" },
      { role: "user", content: parts },
    ],
  });
  ordinary.headers.set("authorization", "Bearer " + key);
  const replyText = await messages(ordinary, {});
  assert.equal(replyText.headers.get("x-routed-by"), "bifrost");
  assert.equal((await replyText.json()).content, "ordinary");
  assert.equal(forwarded.length, 1);
  assert.doesNotMatch(forwarded[0], /omni-media|mock file|command-args|private\/profile/);
  assert.deepEqual(JSON.parse(forwarded[0]).messages.at(-1).content, parts);
  for (const turns of [
    ...ordinaryTurns(),
    [{ role: "user", content: "Please explain this docs example: [[omni-media:v1]]" }],
    [{ role: "user", content: 'What is "<command-name>/omni-media</command-name>"?' }],
  ]) {
    const req = post("messages", {
      model,
      max_tokens: 128,
      stream: false,
      messages: turns,
    });
    req.headers.set("authorization", "Bearer " + key);
    const normal = await messages(req, {});
    assert.equal(normal.headers.get("x-routed-by"), "bifrost");
    assert.deepEqual(JSON.parse(forwarded.at(-1)!).messages, turns);
  }
  assert.equal(sent.length, 1);
});

test("staging requires a key permitted to use both Files and Messages", async () => {
  const { POST } = await import("../../src/app/api/v1/native-media/route.ts");
  const { createApiKey, updateApiKeyPermissions, revokeApiKey } =
    await import("../../src/lib/db/apiKeys.ts");
  const { key, id } = await createApiKey("media-permissions", "test");
  const check = async () => {
    const request = post("native-media", {
      action: "check",
      sessionId: randomUUID(),
      promptId: randomUUID(),
      model,
      question,
      files: [{ mime: "audio/mpeg", size: 1234 }],
    });
    request.headers.set("authorization", "Bearer " + key);
    return POST(request);
  };
  for (const allowedEndpoints of [["files"], ["chat"]]) {
    await updateApiKeyPermissions(id, { allowedEndpoints });
    assert.equal((await check()).status, 403);
  }
  await updateApiKeyPermissions(id, {
    allowedEndpoints: ["files", "chat"],
    scopes: ["lease:exclusive"],
    allowedConnections: [randomUUID()],
  });
  assert.equal((await check()).status, 403);
  await revokeApiKey(id);
  assert.equal((await check()).status, 401);
});

test("preflight rejects a pinned WebSocket account before any original upload", async () => {
  const { POST } = await import("../../src/app/api/v1/native-media/route.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { key } = await createApiKey("media-ws", "fixture");
  const account = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "ws",
    isActive: true,
    providerSpecificData: { codexTransport: "websocket", workspaceId: "ws-fixture" },
  });
  const req = post("native-media", {
    action: "check",
    model,
    sessionId: "one",
    promptId: "one",
    question,
    files: [{ mime: "audio/mpeg", size: 100 }],
  });
  req.headers.set("authorization", "Bearer " + key);
  req.headers.set("x-omniroute-connection", String(account.id));
  const response = await POST(req);
  assert.equal(response.status, 422);
  assert.equal((await response.json()).error.reason, "native_media_unsupported");
});

test("a real historical attachment is sanitized before ordinary token counting", async () => {
  const history = [
    ...command(),
    { role: "assistant", content: "ok" },
    { role: "user", content: "continue" },
  ];
  const estimate = await count(post("messages/count_tokens", { messages: history }));
  const control = await count(
    post("messages/count_tokens", {
      messages: [{ role: "user", content: question }, ...history.slice(2)],
    })
  );
  assert.equal(estimate.status, 200);
  assert.deepEqual(await estimate.json(), await control.json());
});

test("the command recognizer binds only adjacent receipts and matching tool results", async () => {
  const { readMediaTurn } = await import("../../src/lib/nativeMedia/intent.ts");
  const [user, context] = command();
  const assistant = { role: "assistant", content: [{ type: "tool_use", id: "first" }] };
  const result = (id: string) => ({
    role: "user",
    content: [{ type: "tool_result", tool_use_id: id, content: "result" }],
  });
  const examples = Object.values(mediaExamples).flatMap((text) => [
    { role: "user", content: [{ type: "text", text }] },
    { role: "assistant", content: "Yes." },
  ]);
  const matched = readMediaTurn({
    messages: [...examples, user, context, assistant, result("first")],
  });
  assert.deepEqual(matched?.body.messages, [
    ...examples,
    { role: "user", content: question },
    assistant,
    result("first"),
  ]);
  assert.deepEqual(matched?.intent?.toolIds, ["first"]);
  assert.equal(matched?.intent?.continuation, true);
  const unrelated = { role: "system", content: "The syntax uses [[omni-media:v1]]." };
  for (const messages of [
    [user, context, assistant, result("second")],
    [user, unrelated, context],
    [user, { ...context, content: [...context.content, ...context.content] }],
    [user, { ...context, content: context.content[0].text.replace("count=1", "count=2") }],
    [{ ...user, content: user.content.slice(1) }, context],
  ])
    assert.throws(() => readMediaTurn({ messages }), { reason: "native_media_unavailable" });
  const historical = readMediaTurn({
    messages: [
      user,
      { role: "assistant", content: "Cancelled" },
      { role: "user", content: "Can we talk?" },
    ],
  });
  assert.equal(historical?.intent, null);
  assert.doesNotMatch(JSON.stringify(historical), /private|command-args|omni-media/);
});

test("pinned admission preserves quota, expired authorization, policy and disconnection failures", async () => {
  const { POST } = await import("../../src/app/api/v1/native-media/route.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { key } = await createApiKey("status-fixture", "fixture");
  for (const [testStatus, expected] of [
    ["credits_exhausted", 429],
    ["expired", 401],
    ["banned", 403],
    ["disconnected", 503],
  ] as const) {
    const account = await createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name: "status-" + testStatus,
      isActive: testStatus !== "disconnected",
      testStatus,
      providerSpecificData: { workspaceId: randomUUID() },
    });
    const req = post("native-media", {
      action: "check",
      sessionId: randomUUID(),
      promptId: randomUUID(),
      model,
      question,
      files: [{ mime: "audio/mpeg", size: 1234 }],
    });
    req.headers.set("authorization", "Bearer " + key);
    req.headers.set("x-omniroute-connection", String(account.id));
    assert.equal((await POST(req)).status, expected);
  }
});
