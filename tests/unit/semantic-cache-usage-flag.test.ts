// `cache_creation_in_prompt` stays on the usage that billing reads. A client must get the usage it
// always got, both live and when the semantic cache replays the streamed answer.
import test from "node:test";
import assert from "node:assert/strict";

import { checkSemanticCache } from "../../open-sse/handlers/chatCore/semanticCache.ts";
import { storeStreamingSemanticCacheResponse } from "../../open-sse/handlers/chatCore/streamingSemanticCacheStore.ts";
import { pickCacheCreationInPrompt } from "../../open-sse/utils/pickCacheCreationTokens.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

type JsonRecord = Record<string, unknown>;
type Completed = { status: number; usage: JsonRecord; responseBody: JsonRecord };

const frames = (events: JsonRecord[]) =>
  events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");

const chatStream = (details: JsonRecord) =>
  frames(
    [
      { choices: [{ index: 0, delta: { content: "ok" }, finish_reason: null }] },
      { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
      {
        choices: [],
        usage: {
          prompt_tokens: 10,
          completion_tokens: 5,
          total_tokens: 15,
          prompt_tokens_details: details,
        },
      },
    ].map((chunk) => ({ id: "c", object: "chat.completion.chunk", ...chunk }))
  ) + "data: [DONE]\n\n";

const responsesStream = (details: JsonRecord) => {
  const message = {
    id: "msg_1",
    type: "message",
    role: "assistant",
    content: [{ type: "output_text", text: "ok" }],
  };
  return frames([
    { type: "response.created", response: { id: "resp_1", object: "response", output: [] } },
    { type: "response.output_text.delta", item_id: "msg_1", output_index: 0, delta: "ok" },
    {
      type: "response.completed",
      response: {
        id: "resp_1",
        object: "response",
        status: "completed",
        output: [message],
        usage: {
          input_tokens: 10,
          output_tokens: 5,
          total_tokens: 15,
          input_tokens_details: details,
        },
      },
    },
  ]);
};

const claudeStream = frames([
  { type: "message_start", message: { id: "msg_1", content: [], usage: { input_tokens: 10 } } },
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "ok" } },
  { type: "content_block_stop", index: 0 },
  { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 5 } },
  { type: "message_stop" },
]);

/** The one usage object in a stream sent to a client. */
function usageOf(text: string): JsonRecord {
  const sent = text
    .split("\n")
    .filter((line) => line.startsWith("data: {") && line.includes('"usage":{'))
    .map((line) => JSON.parse(line.slice(6)).usage);
  assert.equal(sent.length, 1);
  return sent[0];
}

/** Stream an answer to an OpenAI client, let it be cached, and ask for it again both ways. */
async function streamAndReplay(name: string, upstream: string, format: string) {
  let completed: Completed | undefined;
  const source = new Response(upstream).body;
  assert.ok(source);
  const live = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: format === "openai" ? "passthrough" : "translate",
        sourceFormat: "openai",
        targetFormat: format,
        clientResponseFormat: "openai",
        provider: "openai",
        model: "gpt-4o",
        onComplete: (payload: Completed) => {
          completed = payload;
        },
      })
    )
  ).text();
  assert.ok(completed);
  const billed = structuredClone(completed.usage);

  const body = { messages: [{ role: "user", content: name }], temperature: 0 };
  const scope = { model: "gpt-4o", provider: "openai", apiKeyId: "flag-key" };
  storeStreamingSemanticCacheResponse({
    enabled: true,
    streamStatus: completed.status,
    streamResponseBody: completed.responseBody,
    streamUsage: completed.usage,
    body,
    headers: {},
    ...scope,
  });
  assert.deepEqual({ ...completed.usage }, billed, "storing must not change the billed usage");

  const replay = async (stream: boolean) => {
    const hit = await checkSemanticCache({
      ...scope,
      semanticCacheEnabled: true,
      body: { ...body, stream },
      clientRawRequest: { headers: {}, endpoint: "/v1/chat/completions" },
      stream,
      reqLogger: { logConvertedResponse: () => {} },
      effectiveServiceTier: undefined,
      pendingScope: { id: null, model: "gpt-4o", provider: "openai", connectionId: null },
      startTime: Date.now(),
      log: null,
      persistAttemptLogs: () => {},
    } as Parameters<typeof checkSemanticCache>[0]);
    assert.ok(hit, "expected a cache hit");
    return hit.response.text();
  };
  return {
    live: usageOf(live),
    billed,
    json: JSON.parse(await replay(false)).usage as JsonRecord,
    sse: usageOf(await replay(true)),
  };
}

for (const flag of [false, true]) {
  test(`cached replay: a rebuilt usage doesn't show the flag (${flag})`, async () => {
    const result = await streamAndReplay(
      `flag only ${flag}`,
      chatStream({ cached_tokens: 3, cache_creation_tokens: 4, cache_creation_in_prompt: flag }),
      "openai"
    );
    const expected = {
      prompt_tokens: 10,
      completion_tokens: 5,
      total_tokens: 15,
      cache_creation_input_tokens: 4,
      cached_tokens: 3,
      usage_evidence: {
        input: { source: "reported" },
        output: { source: "reported" },
        cacheRead: { source: "reported" },
        cacheCreation: { source: "reported" },
      },
    };
    assert.deepEqual(result.json, expected);
    assert.deepEqual(result.sse, expected);
    assert.equal(pickCacheCreationInPrompt(result.billed), flag, "billing still needs the flag");
  });

  test(`cached replay: details with real counts are kept whole (${flag})`, async () => {
    const details = {
      cached_tokens: 3,
      cache_creation_tokens: 4,
      cache_creation_in_prompt: flag,
    };
    const result = await streamAndReplay(
      `real counts ${flag}`,
      responsesStream(details),
      "openai-responses"
    );
    assert.equal(pickCacheCreationInPrompt(result.billed), flag);
    assert.deepEqual(result.json.prompt_tokens_details, details);
    assert.deepEqual(result.sse.prompt_tokens_details, details);
  });
}

test("cached replay: a flag without a cache write isn't shown either", async () => {
  const result = await streamAndReplay(
    "no write",
    chatStream({ cached_tokens: 3, cache_creation_in_prompt: false }),
    "openai"
  );
  assert.equal(result.json.cached_tokens, 3);
  assert.equal("prompt_tokens_details" in result.json, false);
  assert.equal("prompt_tokens_details" in result.sse, false);
});

// Without a cache write the Claude code has always sent details that hold only the flag.
test("Claude upstream without a cache write: the client's usage is unchanged", async () => {
  const result = await streamAndReplay("claude", claudeStream, "claude");
  assert.deepEqual(result.live.prompt_tokens_details, { cache_creation_in_prompt: false });
  assert.deepEqual(result.json.prompt_tokens_details, { cache_creation_in_prompt: true });
  assert.deepEqual(result.sse.prompt_tokens_details, { cache_creation_in_prompt: true });
});
