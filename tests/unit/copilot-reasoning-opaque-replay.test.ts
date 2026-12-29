import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-copilot-opaque-"));
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { GithubExecutor } = await import("../../open-sse/executors/github.ts");
const { GheCopilotExecutor } = await import("../../open-sse/executors/ghe-copilot.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };
const MODEL = "gemini-3.8-flash";
const OPAQUE = "b3BhcXVlLXN0YXRlLTE=";
const OPAQUE_LAST = "b3BhcXVlLXN0YXRlLTI=";

type Json = Record<string, unknown>;
type Message = Record<string, unknown>;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function sse(deltas: Json[]): string {
  const chunks = deltas.map((delta, i) => ({
    id: "chatcmpl-copilot-opaque",
    object: "chat.completion.chunk",
    created: 1,
    model: MODEL,
    choices: [{ index: 0, delta, finish_reason: i === deltas.length - 1 ? "stop" : null }],
  }));
  return chunks.map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("") + "data: [DONE]\n\n";
}

async function call(body: Json, upstream: () => Response): Promise<{ sent: Json; text: string }> {
  let sent: Json = {};
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    sent = JSON.parse(String(init?.body ?? "{}"));
    return upstream();
  }) as typeof fetch;
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "github", model: MODEL, extendedContext: false },
    credentials: {
      accessToken: "gho-synthetic",
      copilotToken: "copilot-synthetic",
      copilotTokenExpiresAt: Math.floor(Date.now() / 1000) + 3600,
      connectionId: "conn-opaque",
      providerSpecificData: {},
    },
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: body.stream ? "text/event-stream" : "application/json" }),
    },
    connectionId: "conn-opaque",
    userAgent: "unit-test",
  } as unknown as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.success, true);
  return { sent, text: await result.response!.text() };
}

function streamedDeltas(text: string): Json[] {
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0]?.delta as Json)
    .filter(Boolean);
}

const turn1 = {
  model: "github/gemini-3.8-flash",
  stream: true,
  messages: [{ role: "user", content: "plan it" }],
};
const upstreamStream = () =>
  new Response(
    sse([
      { role: "assistant", reasoning_text: "think " },
      { reasoning_text: "more", reasoning_opaque: OPAQUE },
      { content: "done" },
      { reasoning_opaque: OPAQUE_LAST },
    ]),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );

test("a Copilot chat stream keeps reasoning_opaque, also on a chunk that carries nothing else", async () => {
  const { text } = await call(turn1, upstreamStream);
  const opaque = streamedDeltas(text)
    .map((delta) => delta.reasoning_opaque)
    .filter((value) => typeof value === "string");
  assert.deepEqual(opaque, [OPAQUE, OPAQUE_LAST]);
});

test("a Copilot chat JSON response keeps reasoning_opaque next to reasoning_text", async () => {
  const { text } = await call({ ...turn1, stream: false }, () =>
    Response.json({
      id: "chatcmpl-copilot-opaque",
      object: "chat.completion",
      created: 1,
      model: MODEL,
      choices: [
        {
          index: 0,
          finish_reason: "stop",
          message: {
            role: "assistant",
            content: "done",
            reasoning_text: "think more",
            reasoning_opaque: OPAQUE,
          },
        },
      ],
    })
  );
  const message = JSON.parse(text).choices[0].message as Message;
  assert.equal(message.reasoning_opaque, OPAQUE);
  assert.equal(message.reasoning_text, "think more");
});

test("call N+1 replays the reasoning_opaque and reasoning_text that call N returned", async () => {
  const first = await call(turn1, upstreamStream);
  const deltas = streamedDeltas(first.text);
  const assistant: Message = {
    role: "assistant",
    content: deltas.map((d) => d.content ?? "").join(""),
    reasoning_text: deltas.map((d) => d.reasoning_text ?? "").join(""),
    // opencode replays the latest opaque value with the concatenated reasoning text.
    reasoning_opaque: deltas.map((d) => d.reasoning_opaque).findLast((v) => typeof v === "string"),
  };
  assert.equal(assistant.reasoning_opaque, OPAQUE_LAST);

  const second = await call(
    {
      ...turn1,
      messages: [...(turn1.messages as Message[]), assistant, { role: "user", content: "go on" }],
    },
    () => new Response(sse([{ role: "assistant", content: "ok" }]), { status: 200 })
  );
  const replayed = (second.sent.messages as Message[])[1];
  assert.equal(replayed.reasoning_opaque, OPAQUE_LAST);
  assert.equal(replayed.reasoning_text, "think more");
  assert.equal(replayed.content, "done");
});

test("an assistant turn that carries reasoning_opaque with only reasoning_content replays it as reasoning_text", () => {
  const out = new GithubExecutor().transformRequest(
    MODEL,
    {
      messages: [
        { role: "user", content: "plan it" },
        {
          role: "assistant",
          content: "done",
          reasoning_content: "think more",
          reasoning_opaque: OPAQUE,
        },
        { role: "user", content: "go on" },
      ],
    },
    true,
    {}
  ) as { messages: Message[] };
  assert.equal(out.messages[1].reasoning_opaque, OPAQUE);
  assert.equal(out.messages[1].reasoning_text, "think more");
  assert.equal(out.messages[1].reasoning_content, undefined);
});

test("an assistant turn with reasoning text but no reasoning_opaque still loses its reasoning fields", () => {
  for (const executor of [new GithubExecutor(), new GheCopilotExecutor()]) {
    const out = executor.transformRequest(
      MODEL,
      {
        messages: [
          { role: "user", content: "a" },
          { role: "assistant", content: "b", reasoning_text: "x", reasoning_content: "x" },
          { role: "user", content: "c" },
        ],
      },
      true,
      {}
    ) as { messages: Message[] };
    assert.equal(out.messages[1].reasoning_text, undefined);
    assert.equal(out.messages[1].reasoning_content, undefined);
    assert.equal(out.messages[1].reasoning_opaque, undefined);
  }
});

test("GHE Copilot keeps reasoning_opaque on replay; an empty or non-string value is dropped", () => {
  const executor = new GheCopilotExecutor();
  const out = executor.transformRequest(
    MODEL,
    {
      messages: [
        { role: "user", content: "a" },
        { role: "assistant", content: "b", reasoning_text: "x", reasoning_opaque: OPAQUE },
        { role: "user", content: "c" },
        { role: "assistant", content: "d", reasoning_text: "y", reasoning_opaque: "" },
        { role: "user", content: "e" },
        { role: "assistant", content: "f", reasoning_opaque: 7 },
        { role: "user", content: "g" },
      ],
    },
    true,
    {}
  ) as { messages: Message[] };
  assert.equal(out.messages[1].reasoning_opaque, OPAQUE);
  assert.equal(out.messages[1].reasoning_text, "x");
  assert.equal(out.messages[3].reasoning_opaque, undefined);
  assert.equal(out.messages[3].reasoning_text, undefined);
  assert.equal(out.messages[5].reasoning_opaque, undefined);
});

test("a Claude model on Copilot never receives reasoning_opaque", () => {
  const out = new GithubExecutor().transformRequest(
    "claude-sonnet-4",
    {
      messages: [
        { role: "user", content: "a" },
        { role: "assistant", content: "b", reasoning_text: "x", reasoning_opaque: OPAQUE },
        { role: "user", content: "c" },
      ],
    },
    true,
    {}
  ) as { messages: Message[] };
  assert.equal(out.messages[1].reasoning_opaque, undefined);
  assert.equal(out.messages[1].reasoning_text, undefined);
});
