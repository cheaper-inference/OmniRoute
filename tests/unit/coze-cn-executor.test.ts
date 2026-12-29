import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { setTimeout as wait } from "node:timers/promises";

import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getExecutor, hasSpecializedExecutor } from "@omniroute/open-sse/executors/index.ts";
import { normalizeExecutorResult } from "@omniroute/open-sse/handlers/chatCore/upstreamTimeouts.ts";
import { isNoSameConnectionReplayResponse } from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { POST } from "@/app/api/v1/chat/completions/route.ts";
import { createApiKey } from "@/lib/db/apiKeys.ts";
import { resetDbInstance } from "@/lib/db/core.ts";

import { chatWhileUpstreamFails, connectForChat, networkFailure } from "./_helpers/droppedChat.ts";
import { assertRegistryWave } from "./_helpers/freeProviderWave.ts";
import {
  header,
  isNeverReplayed,
  scriptUpstream,
  sentBody,
  shortenTimeouts,
  unanswered,
  unfinished,
  type Reply,
} from "./_helpers/scriptedUpstream.ts";

const KEY = "unit-coze-token-31cd";
const CHAT_URL = "https://api.coze.cn/v3/chat";
const BOT = "73428668000000";
const QUESTION = [{ role: "user", content: "What day is it?" }];

test.after(resetDbInstance);

const event = (name: string, data: unknown) =>
  `event:${name}\ndata:${typeof data === "string" ? data : JSON.stringify(data)}\n\n`;
const message = (step: "delta" | "completed", content: string, fields: object = {}) =>
  event(`conversation.message.${step}`, {
    id: "msg-1",
    role: "assistant",
    type: "answer",
    content,
    content_type: "text",
    ...fields,
  });
const STARTED = event("conversation.chat.created", {
  id: "chat-1",
  status: "created",
  last_error: { code: 0, msg: "" },
});
const FINISHED = event("conversation.chat.completed", {
  id: "chat-1",
  status: "completed",
  usage: { token_count: 633, output_count: 19, input_count: 614 },
});
const DONE = event("done", '"[DONE]"');
const REASONING = message("delta", "", { reasoning_content: "Look at the date." });
const REFUSED = event("conversation.chat.failed", { code: 4013, msg: "too many requests" });
const ANSWER = [
  STARTED,
  message("completed", '{"name":"calendar"}', { id: "call-1", type: "function_call" }),
  REASONING,
  message("delta", "Wednes"),
  message("delta", "day, 水."),
  message("completed", "Wednesday, 水."),
  message("completed", "Anything else?", { id: "next-1", type: "follow_up" }),
  FINISHED,
  DONE,
].join("");

const sse = { headers: { "Content-Type": "text/event-stream; charset=utf-8" } };

/** Sends the text in pieces of three bytes, which cut lines and characters. */
const inPieces = (text: string) => async () => {
  const bytes = new TextEncoder().encode(text);
  return new Response(
    new ReadableStream({
      start(controller) {
        for (let i = 0; i < bytes.length; i += 3) controller.enqueue(bytes.slice(i, i + 3));
        controller.close();
      },
    }),
    sse
  );
};

interface Chat {
  messages?: unknown[];
  stream?: boolean;
  signal?: AbortSignal;
  apiKeyId?: string;
}

async function chat(
  t: TestContext,
  { messages = QUESTION, stream = false, signal, apiKeyId }: Chat,
  ...replies: Reply[]
) {
  const calls = scriptUpstream(t, ...replies);
  const executor = await getExecutor("coze-cn");
  const result = await executor.execute({
    model: BOT,
    body: { model: BOT, messages, stream },
    stream,
    signal,
    apiKeyId,
    credentials: { apiKey: KEY },
  });
  return { response: normalizeExecutorResult(result).response, calls };
}

const errorOf = async (response: Response) => {
  const text = await response.text();
  assert.ok(!text.includes(KEY), text);
  return [response.status, JSON.parse(text).error.message];
};

/** The parsed chunks of a stream, and the error that ended it. */
async function readChunks(response: Response) {
  const chunks: { choices: { delta: Record<string, string>; finish_reason: string }[] }[] = [];
  let text = "";
  let failure: (Error & { statusCode?: number }) | undefined;
  const decoder = new TextDecoder();
  const reader = response.body.getReader();
  try {
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      text += decoder.decode(part.value, { stream: true });
    }
  } catch (error) {
    failure = error as Error;
  }
  const events = text.split("\n\n").filter(Boolean);
  const done = events.at(-1) === "data: [DONE]" && events.pop() !== undefined;
  for (const item of events) chunks.push(JSON.parse(item.slice("data: ".length)));
  const join = (field: string) =>
    chunks.map(({ choices }) => choices[0]?.delta[field] ?? "").join("");
  return { chunks, done, failure, content: join("content"), reasoning: join("reasoning_content") };
}

test("Coze China is a chat provider whose model id is the bot id", () => {
  assertRegistryWave([
    {
      id: "coze-cn",
      alias: "coze-cn",
      chatUrl: CHAT_URL,
      modelsUrl: undefined,
      executor: "coze-cn",
      aggregator: false,
      endpoint: CHAT_URL,
    },
  ]);
  assert.ok(hasSpecializedExecutor("coze-cn"));
  assert.ok(REGISTRY["coze-cn"].passthroughModels);
  assert.deepEqual(getProviderModels("coze-cn"), []);
  assert.notEqual(REGISTRY.coze.baseUrl, CHAT_URL);
});

test("a chat is always streamed from Coze and comes back whole", async (t) => {
  const messages = [
    { role: "system", content: "Be brief." },
    ...QUESTION,
    { role: "assistant", content: "Ask me later." },
    { role: "assistant", content: null, tool_calls: [] },
    { role: "user", content: [{ type: "text", text: "And now?" }] },
  ];
  const { response, calls } = await chat(t, { messages }, inPieces(ANSWER));
  assert.equal(response.status, 200);
  const { object, model, choices, usage } = await response.json();
  assert.deepEqual([object, model], ["chat.completion", BOT]);
  assert.deepEqual(choices, [
    {
      index: 0,
      message: {
        role: "assistant",
        content: "Wednesday, 水.",
        reasoning_content: "Look at the date.",
      },
      finish_reason: "stop",
    },
  ]);
  assert.deepEqual(usage, { prompt_tokens: 614, completion_tokens: 19, total_tokens: 633 });

  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.deepEqual([call.init.method, call.url], ["POST", CHAT_URL]);
  assert.equal(header(call, "Authorization"), `Bearer ${KEY}`);
  assert.equal(call.init.redirect, "error");
  assert.ok(isNeverReplayed(call), "every chat uses up a call");
  const { user_id: user, ...sent } = sentBody(call);
  assert.match(user, /^[0-9a-f]{32}$/);
  assert.deepEqual(sent, {
    bot_id: BOT,
    stream: true,
    auto_save_history: false,
    additional_messages: [
      { role: "user", type: "question", content: "Be brief.", content_type: "text" },
      { role: "user", type: "question", content: "What day is it?", content_type: "text" },
      { role: "assistant", type: "answer", content: "Ask me later.", content_type: "text" },
      { role: "user", type: "question", content: "And now?", content_type: "text" },
    ],
  });
});

test("every OmniRoute key is a user of its own for Coze, and its ID stays here", async (t) => {
  await connectForChat("coze-cn");
  const calls = scriptUpstream(t, inPieces(ANSWER));
  const userOf = async (key?: string) => {
    const asked = calls.length;
    const response = await POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(key ? { Authorization: `Bearer ${key}` } : {}),
        },
        body: JSON.stringify({ model: `coze-cn/${BOT}`, messages: QUESTION }),
      })
    );
    assert.equal(response.status, 200, await response.text());
    assert.equal(calls.length, asked + 1);
    return sentBody(calls.at(-1)).user_id;
  };

  const ana = await createApiKey("ana", "test-machine");
  const bia = await createApiKey("bia", "test-machine");
  const users = [await userOf(ana.key), await userOf(bia.key), await userOf()];
  assert.equal(new Set(users).size, 3, users.join());
  assert.deepEqual([await userOf(ana.key), await userOf(bia.key), await userOf()], users);

  const sent = JSON.stringify(
    calls.map(({ url, init }) => [url, [...new Headers(init.headers)], init.body])
  );
  for (const { id, key } of [ana, bia]) {
    assert.ok(id && !sent.includes(id), "the key's ID was sent");
    assert.ok(!sent.includes(key), "the key was sent");
  }
});

test("the user code of a key belongs to this installation", async (t) => {
  const userHere = async () => {
    const { calls } = await chat(t, { apiKeyId: "key-1" }, inPieces(ANSWER));
    t.mock.restoreAll();
    return sentBody(calls[0]).user_id;
  };
  const here = await userHere();
  assert.equal(await userHere(), here);
  const secret = process.env.API_KEY_SECRET;
  t.after(() => {
    process.env.API_KEY_SECRET = secret;
  });
  process.env.API_KEY_SECRET = "the secret of another installation";
  assert.notEqual(await userHere(), here);
});

test("without the secret of the installation, Coze is not called", async (t) => {
  const secret = process.env.API_KEY_SECRET;
  t.after(() => {
    process.env.API_KEY_SECRET = secret;
  });
  let sent = 0;
  const answer = async () => {
    sent += 1;
    return new Response();
  };
  for (const missing of [undefined, "", "  "]) {
    if (missing === undefined) delete process.env.API_KEY_SECRET;
    else process.env.API_KEY_SECRET = missing;
    await assert.rejects(chat(t, { apiKeyId: "key-1" }, answer), /API_KEY_SECRET is required/);
  }
  assert.equal(sent, 0);
});

test("a streamed chat is translated event by event", async (t) => {
  const { response } = await chat(t, { stream: true }, inPieces(ANSWER));
  assert.match(response.headers.get("content-type"), /text\/event-stream/);
  const { chunks, done, failure, content, reasoning } = await readChunks(response);
  assert.deepEqual([failure, done], [undefined, true]);
  assert.deepEqual([content, reasoning], ["Wednesday, 水.", "Look at the date."]);
  assert.equal(chunks[0].choices[0].delta.role, "assistant");
  assert.equal(chunks.at(-1).choices[0].finish_reason, "stop");
  assert.deepEqual((chunks.at(-1) as { usage?: unknown }).usage, {
    prompt_tokens: 614,
    completion_tokens: 19,
    total_tokens: 633,
  });
});

test("an answer that arrives in one message is delivered once", async (t) => {
  const answer = STARTED + message("completed", "Wednesday.") + FINISHED;
  const { response } = await chat(t, {}, new Response(answer, sse));
  assert.equal((await response.json()).choices[0].message.content, "Wednesday.");
});

test("an answer keeps the blank lines before its first words", async (t) => {
  const answer = STARTED + message("delta", "\n") + message("delta", "Wednesday.") + FINISHED;
  const { response } = await chat(t, { stream: true }, new Response(answer, sse));
  assert.equal((await readChunks(response)).content, "\nWednesday.");
});

const CODES = [
  [4000, 400],
  [4013, 429],
  [4015, 400],
  [4016, 400],
  [4028, 402],
  [4100, 401],
  [4101, 401],
  [701231, 502],
];

test("a Coze refusal becomes the matching HTTP status, wherever it arrives", async (t) => {
  for (const [code, expected] of CODES) {
    const refusal = { code, msg: `refused for ${KEY}\n    at chat (/srv/coze/chat.go:1:1)` };
    const lastError = { status: "failed", last_error: refusal };
    for (const reply of [
      Response.json(refusal),
      Response.json(refusal, { status: 403 }),
      new Response(STARTED + event("conversation.chat.failed", refusal) + DONE, sse),
      new Response(STARTED + event("conversation.chat.failed", lastError) + DONE, sse),
      new Response(event("error", refusal), sse),
    ]) {
      const http = code === 701231 && reply.status === 403 ? 403 : expected;
      const { response } = await chat(t, { stream: code % 2 === 0 }, reply);
      t.mock.restoreAll();
      const [status, text] = await errorOf(response);
      assert.equal(status, http, `${code}: ${text}`);
      assert.match(text, new RegExp(`^Coze error ${code}: refused for `));
      assert.doesNotMatch(text, /srv/);
    }
  }
});

test("an answer without a usable reason still has an HTTP status", async (t) => {
  for (const [reply, expected] of [
    [new Response(`<html>${KEY}</html>`, { status: 503 }), [503, "Coze returned HTTP 503"]],
    [new Response(`<html>${KEY}</html>`), [502, "Coze returned HTTP 200"]],
    [new Error(`cannot connect with ${KEY}`), [502, "Coze request failed"]],
    [new Response(STARTED + DONE, sse), [502, "Coze ended the answer early"]],
    [new Response(STARTED + FINISHED + DONE, sse), [502, "Coze returned no answer"]],
    [new Response(STARTED + REASONING + FINISHED + DONE, sse), [502, "Coze returned no answer"]],
    [
      new Response(STARTED + message("delta", "\n") + FINISHED + DONE, sse),
      [502, "Coze returned no answer"],
    ],
    [
      new Response(STARTED + event("conversation.chat.requires_action", {}) + DONE, sse),
      [400, "This Coze bot needs a caller-side tool, which is not supported"],
    ],
  ] as [Reply, [number, string]][]) {
    const { response } = await chat(t, {}, reply);
    t.mock.restoreAll();
    assert.deepEqual(await errorOf(response), expected);
  }
});

test("a failure after the first words ends the stream, or the whole answer", async (t) => {
  const failed = event("conversation.chat.failed", { code: 4028, msg: `no calls for ${KEY}` });
  const cut = STARTED + message("delta", "Wednes") + failed;

  const streamed = await chat(t, { stream: true }, new Response(cut, sse));
  assert.equal(streamed.response.status, 200);
  const { content, done, failure } = await readChunks(streamed.response);
  assert.deepEqual([content, done, failure.statusCode], ["Wednes", false, 402]);
  assert.match(failure.message, /^Coze error 4028: no calls for /);
  assert.ok(!failure.message.includes(KEY));
  t.mock.restoreAll();

  const whole = await chat(t, {}, new Response(cut, sse));
  assert.equal((await errorOf(whole.response))[0], 402);
  t.mock.restoreAll();

  const mute = STARTED + REASONING + FINISHED + DONE;
  const reasoned = await readChunks(
    (await chat(t, { stream: true }, new Response(mute, sse))).response
  );
  assert.deepEqual([reasoned.reasoning, reasoned.done], ["Look at the date.", false]);
  assert.equal(reasoned.failure.message, "Coze returned no answer");
});

test("the connection to Coze is closed once the chat ends", async (t) => {
  for (const ending of [FINISHED, REFUSED]) {
    for (const stream of [false, true]) {
      let closed = false;
      // Coze sends the last event and leaves the connection open.
      const open = new ReadableStream<Uint8Array>({
        start(controller) {
          const text = STARTED + message("delta", "Wednesday.") + ending;
          controller.enqueue(new TextEncoder().encode(text));
        },
        cancel() {
          closed = true;
        },
      });
      const { response } = await chat(t, { stream }, new Response(open, sse));
      t.mock.restoreAll();
      // The refusal also ends the stream with an error.
      await response.text().catch(() => "");
      assert.ok(closed, `${stream ? "streamed" : "whole"}, after ${ending}`);
    }
  }
});

test("a chat that never answers or never finishes ends at the time limit", async (t) => {
  for (const stream of [false, true]) {
    for (const reply of [unanswered, unfinished(STARTED, sse), unfinished("{")]) {
      shortenTimeouts(t);
      const { response } = await chat(t, { stream }, reply);
      t.mock.restoreAll();
      assert.deepEqual(await errorOf(response), [504, "Coze request timed out"]);
    }
  }
});

test("the time limit covers a whole answer, and a stream until its first words", async (t) => {
  /** Sends the first words at once, and the rest after the time limit. */
  const slow = async ({ signal }: RequestInit) => {
    const send = async (controller: ReadableStreamDefaultController<Uint8Array>) => {
      const enqueue = (text: string) => controller.enqueue(new TextEncoder().encode(text));
      signal.addEventListener("abort", () => controller.error(signal.reason));
      enqueue(STARTED + message("delta", "Wednes"));
      await wait(100);
      if (signal.aborted) return;
      enqueue(message("delta", "day.") + FINISHED + DONE);
      controller.close();
    };
    return new Response(new ReadableStream({ start: (controller) => void send(controller) }), sse);
  };
  shortenTimeouts(t);
  const streamed = await chat(t, { stream: true }, slow);
  const { content, done, failure } = await readChunks(streamed.response);
  assert.deepEqual([content, done, failure], ["Wednesday.", true, undefined]);
  t.mock.restoreAll();

  shortenTimeouts(t);
  const whole = await chat(t, {}, slow);
  assert.deepEqual(await errorOf(whole.response), [504, "Coze request timed out"]);
});

test("a chat that may have counted is marked, and any other can be tried again", async (t) => {
  for (const [reply, askedOnce] of [
    [networkFailure("ECONNRESET"), true],
    [unanswered, true],
    [new Response(STARTED + DONE, sse), true],
    [new Response(STARTED + FINISHED + DONE, sse), true],
    [new Response(STARTED + REFUSED + DONE, sse), true],
    [new Response(STARTED + event("conversation.chat.requires_action", {}) + DONE, sse), true],
    [new Response(ANSWER, sse), true],
    [networkFailure("ECONNREFUSED"), false],
    [Response.json({ code: 4013, msg: "too many requests" }), false],
  ] as [Reply, boolean][]) {
    shortenTimeouts(t);
    const { response } = await chat(t, {}, reply);
    t.mock.restoreAll();
    assert.equal(isNoSameConnectionReplayResponse(response), askedOnce, await response.text());
  }
});

for (const [when, reply, expected, timeoutMs] of [
  ["lost after it was sent", networkFailure("ECONNRESET"), 502, undefined],
  ["still open at the time limit", unanswered, 504, 500],
] as [string, Reply, number, number | undefined][]) {
  test(`a chat ${when} is not sent again, not even by a combo`, async (t) => {
    const failing = { provider: "coze-cn", model: BOT, reply, timeoutMs };
    for await (const { chat, status, sent } of chatWhileUpstreamFails(t, failing)) {
      assert.deepEqual([status, sent], [expected, 1], chat);
    }
  });
}

// OmniRoute may ask again on its own in a chat with a goal, and after a tool result.
const AGENT_CHAT = [
  { role: "user", content: "/goal Find out what day it is." },
  {
    role: "assistant",
    content: null,
    tool_calls: [{ id: "call-1", type: "function", function: { name: "today", arguments: "{}" } }],
  },
  { role: "tool", tool_call_id: "call-1", content: "2026-12-26" },
];

const CONNECTION_LOST = event("conversation.chat.failed", {
  code: 5000,
  msg: "the connection was terminated",
});

for (const [when, text] of [
  ["ends without words", STARTED + FINISHED + DONE],
  ["ends after a blank line", STARTED + message("delta", "\n") + FINISHED + DONE],
  ["ends after its reasoning", STARTED + REASONING + FINISHED + DONE],
  ["is cut after its reasoning", STARTED + REASONING],
  ["is cut after its first words", STARTED + message("delta", "Wednes")],
  ["is refused after it began", STARTED + REFUSED],
  ["fails after its reasoning", STARTED + REASONING + CONNECTION_LOST],
]) {
  test(`a chat that ${when} is not sent again`, async (t) => {
    const reply = async () => new Response(text, sse);
    for (const messages of [QUESTION, AGENT_CHAT]) {
      const failing = { provider: "coze-cn", model: BOT, reply, messages };
      const repeated: string[] = [];
      for await (const { chat, sent } of chatWhileUpstreamFails(t, failing)) {
        if (sent !== 1) repeated.push(`${sent} times ${chat}`);
      }
      assert.deepEqual(repeated, []);
    }
  });
}

test("a chat Coze cannot take is refused before any call", async (t) => {
  const many = (count: number) => Array.from({ length: count }, () => QUESTION[0]);
  for (const [messages, expected] of [
    [[], /text/],
    [[{ role: "user", content: " " }], /text/],
    [many(101), /100 messages/],
  ] as [unknown[], RegExp][]) {
    const { response, calls } = await chat(t, { messages }, inPieces(ANSWER));
    t.mock.restoreAll();
    const [status, text] = await errorOf(response);
    assert.equal(status, 400);
    assert.match(text, expected);
    assert.equal(calls.length, 0);
  }
  const { response } = await chat(t, { messages: many(100) }, inPieces(ANSWER));
  assert.equal(response.status, 200);
});

test("a client that leaves closes the Coze request", async (t) => {
  const reason = new Error("client left");
  await assert.rejects(chat(t, { signal: AbortSignal.abort(reason) }, unanswered), reason);
  t.mock.restoreAll();

  const open = unfinished(STARTED + message("delta", "Wednes"), sse);
  const { response, calls } = await chat(t, { stream: true }, open);
  const reader = response.body.getReader();
  await reader.read();
  await reader.cancel();
  assert.ok(calls[0].init.signal.aborted);
});
