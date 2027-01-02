import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { PROVIDERS } from "@omniroute/open-sse/config/constants.ts";
import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { getExecutor, hasSpecializedExecutor } from "@omniroute/open-sse/executors/index.ts";
import { normalizeExecutorResult } from "@omniroute/open-sse/handlers/chatCore/upstreamTimeouts.ts";
import { isNoSameConnectionReplayResponse } from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";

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

const KEY = "unit-iask-key-77ab";
const QUERY_URL = "https://api.iask.ai/v1/query";
const QUESTION = [{ role: "user", content: "What is the capital of Portugal?" }];
const ANSWER = { response: { message: "Lisbon." } };

test.after(resetDbInstance);

interface Ask {
  messages?: unknown[];
  stream?: boolean;
  signal?: AbortSignal;
}

async function ask(
  t: TestContext,
  { messages = QUESTION, stream = false, signal }: Ask,
  ...replies: Reply[]
) {
  const calls = scriptUpstream(t, ...replies);
  const executor = await getExecutor("iask");
  const result = await executor.execute({
    model: "question",
    body: { model: "question", messages, stream },
    stream,
    signal,
    credentials: { apiKey: KEY },
  });
  const { response } = normalizeExecutorResult(result);
  return {
    status: response.status,
    headers: response.headers,
    text: await response.text(),
    askedOnce: isNoSameConnectionReplayResponse(response),
    calls,
  };
}

test("iAsk is a chat provider with one model and its own executor", () => {
  assertRegistryWave([
    {
      id: "iask",
      alias: "iask",
      chatUrl: QUERY_URL,
      modelsUrl: undefined,
      executor: "iask",
      aggregator: false,
      endpoint: QUERY_URL,
    },
  ]);
  assert.ok(hasSpecializedExecutor("iask"));
  assert.deepEqual(
    getProviderModels("iask").map(({ id }) => id),
    ["question"]
  );
});

test("a chat becomes one iAsk question and the answer comes back as a completion", async (t) => {
  const { status, text, calls } = await ask(t, {}, ANSWER);
  assert.equal(status, 200, text);
  const { object, model, choices } = JSON.parse(text);
  assert.deepEqual([object, model], ["chat.completion", "question"]);
  assert.deepEqual(choices, [
    { index: 0, message: { role: "assistant", content: "Lisbon." }, finish_reason: "stop" },
  ]);

  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.deepEqual([call.init.method, call.url], ["POST", QUERY_URL]);
  assert.equal(header(call, "Authorization"), `Bearer ${KEY}`);
  assert.equal(call.init.redirect, "error");
  assert.ok(isNeverReplayed(call), "an answer is billed");
  assert.deepEqual(sentBody(call), {
    prompt: QUESTION[0].content,
    mode: "question",
    detail_level: "detailed",
    stream: false,
  });
});

test("a streamed iAsk chat is asked whole and sent as OpenAI events", async (t) => {
  const { headers, text, calls } = await ask(t, { stream: true }, ANSWER);
  assert.match(headers.get("content-type"), /text\/event-stream/);
  assert.equal(sentBody(calls[0]).stream, false);
  const events = text.split("\n\n").filter(Boolean);
  assert.equal(events.pop(), "data: [DONE]");
  const choices = events.map((event) => JSON.parse(event.slice("data: ".length)).choices[0]);
  assert.equal(choices.map(({ delta }) => delta.content ?? "").join(""), "Lisbon.");
  assert.equal(choices.at(-1).finish_reason, "stop");
});

test("a longer conversation reaches iAsk as one labeled prompt", async (t) => {
  const messages = [
    { role: "system", content: "Be brief." },
    ...QUESTION,
    { role: "assistant", content: "Lisbon." },
    { role: "user", content: [{ type: "text", text: "And of Spain?" }] },
  ];
  const { calls } = await ask(t, { messages }, ANSWER);
  assert.equal(
    sentBody(calls[0]).prompt,
    "System: Be brief.\n\nUser: What is the capital of Portugal?\n\nAssistant: Lisbon.\n\nUser: And of Spain?"
  );
});

test("a chat without text is refused before any call", async (t) => {
  for (const messages of [[], [{ role: "user", content: " " }]]) {
    const { status, text, calls } = await ask(t, { messages }, ANSWER);
    assert.equal(status, 400);
    assert.match(text, /text/);
    assert.equal(calls.length, 0);
    t.mock.restoreAll();
  }
});

test("iAsk failures keep their status and never show the key", async (t) => {
  const refusal = (status: number, message: string) =>
    Response.json({ error: { code: "invalid_params", message } }, { status });
  for (const [expected, reply, message] of [
    [400, refusal(400, `prompt is too long for ${KEY}`), /prompt is too long/],
    [401, refusal(401, "Unknown key\n    at check (/srv/app/keys.js:3:1)"), /Unknown key/],
    [500, new Response(`<html>${KEY}</html>`, { status: 500 }), /./],
    [502, { response: {} }, /no answer/],
    [502, { response: { message: " \n" } }, /no answer/],
    [502, new Response(`not JSON ${KEY}`), /no answer/],
    [502, new Error(`socket closed for ${KEY}`), /request failed/],
  ] as [number, Reply, RegExp][]) {
    for (const stream of [false, true]) {
      const own = reply instanceof Response && !stream ? reply.clone() : reply;
      const { status, text } = await ask(t, { stream }, own);
      t.mock.restoreAll();
      assert.equal(status, expected, text);
      assert.match(JSON.parse(text).error.message, message);
      assert.ok(!text.includes(KEY) && !text.includes("/srv/app"), text);
    }
  }
});

test("iAsk requests end at the time limit, also when the answer never finishes", async (t) => {
  for (const reply of [unanswered, unfinished('{"response":'), unfinished("{", { status: 500 })]) {
    shortenTimeouts(t);
    const { status, text } = await ask(t, {}, reply);
    t.mock.restoreAll();
    assert.deepEqual([status, JSON.parse(text).error.message], [504, "iAsk request timed out"]);
  }
});

test("a failure that may be billed is marked, and any other can be tried again", async (t) => {
  for (const [reply, askedOnce] of [
    [networkFailure("ECONNRESET"), true],
    [unanswered, true],
    [{ response: {} }, true],
    [{ response: { message: " \n" } }, true],
    [networkFailure("ECONNREFUSED"), false],
    [Response.json({ error: { message: "try later" } }, { status: 503 }), false],
    [ANSWER, false],
  ] as [Reply, boolean][]) {
    shortenTimeouts(t);
    const answer = await ask(t, {}, reply);
    t.mock.restoreAll();
    assert.equal(answer.askedOnce, askedOnce, answer.text);
  }
});

test("a question lost after it was sent is not asked again, not even by a combo", async (t) => {
  const failing = { provider: "iask", model: "question", reply: networkFailure("ECONNRESET") };
  for await (const { chat, status, sent } of chatWhileUpstreamFails(t, failing)) {
    assert.deepEqual([status, sent], [502, 1], chat);
  }
});

for (const [limit, timeoutMs] of [
  ["the provider's time limit", undefined],
  ["the time limit of the connection", 500],
] as const) {
  test(`a question still open at ${limit} is not asked again, not even by a combo`, async (t) => {
    const config: { timeoutMs?: number } = PROVIDERS.iask;
    if (!timeoutMs) config.timeoutMs = 500;
    t.after(() => delete config.timeoutMs);
    const failing = { provider: "iask", model: "question", reply: unanswered, timeoutMs };
    for await (const { chat, status, sent, ready } of chatWhileUpstreamFails(t, failing)) {
      assert.deepEqual([status, sent, ready], [504, 1, true], chat);
    }
  });
}

test("a cancelled iAsk request is not reported as a provider failure", async (t) => {
  const reason = new Error("client left");
  await assert.rejects(ask(t, { signal: AbortSignal.abort(reason) }, unanswered), reason);

  const account = await connectForChat("iask");
  const client = new AbortController();
  const calls = scriptUpstream(t, (init) => {
    setTimeout(() => client.abort(), 20);
    return unanswered(init);
  });
  const { status } = await account.ask("iask/question", false, client.signal);
  assert.deepEqual([status, calls.length, await account.isReady()], [499, 1, true]);
});

test("without a time limit an iAsk request ends with its answer or its caller", async (t) => {
  t.mock.method(await getExecutor("iask"), "getTimeoutMs", () => 0);
  const late = new Promise<Response>((resolve) => {
    setTimeout(() => resolve(Response.json(ANSWER)), 50);
  });
  const { status, text } = await ask(t, {}, (init) => Promise.race([unanswered(init), late]));
  assert.equal(status, 200, text);

  const client = new AbortController();
  const reason = new Error("client left");
  setTimeout(() => client.abort(reason), 20);
  await assert.rejects(ask(t, { signal: client.signal }, unanswered), reason);
});

test("the iAsk key check reads the list of modes, which costs nothing", async (t) => {
  const calls = scriptUpstream(t, { modes: [] }, new Response(null, { status: 401 }));
  const accepted = await validateProviderApiKey({ provider: "iask", apiKey: KEY });
  const refused = await validateProviderApiKey({ provider: "iask", apiKey: KEY });
  assert.deepEqual([accepted.valid, refused.error], [true, "Invalid API key"]);
  assert.deepEqual(
    calls.map((call) => [call.init.method, call.url, header(call, "Authorization")]),
    Array(2).fill(["GET", "https://api.iask.ai/v1/modes", `Bearer ${KEY}`])
  );
});
