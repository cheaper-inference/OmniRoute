import assert from "node:assert/strict";
import test from "node:test";

import { fromOllamaNativeChat } from "../../open-sse/executors/ollamaCloudResponse.ts";
import { NonStreamingResponseTooLargeError } from "../../open-sse/utils/responseBodyCap.ts";

function translate(body: string, stream = false) {
  return fromOllamaNativeChat(
    new Response(body, {
      headers: {
        "content-type": stream ? "application/x-ndjson" : "application/json",
        "content-length": String(body.length),
        "content-encoding": "gzip",
      },
    }),
    "fallback"
  );
}

test("Ollama native JSON distinguishes malformed, invalid and incomplete replies", async () => {
  const empty = new Response(null, { status: 204 });
  assert.equal(fromOllamaNativeChat(empty, "fallback"), empty);
  await assert.rejects(translate("{").text(), /invalid JSON/);
  await assert.rejects(translate('{"done":"yes"}').text(), /invalid chat response/);
  for (const raw of ['{"done":false,"message":{}}', '{"done":true}']) {
    await assert.rejects(translate(raw).text(), /incomplete chat response/);
  }
});

test("Ollama JSON drops stale transport headers and preserves a length stop without usage", async () => {
  const response = translate('{"done":true,"done_reason":"length","message":{}}');
  assert.equal(response.headers.has("content-length"), false);
  assert.equal(response.headers.has("content-encoding"), false);
  const result = await response.json();
  assert.equal(result.model, "fallback");
  assert.deepEqual(result.choices, [
    { index: 0, message: { role: "assistant", content: "" }, finish_reason: "length" },
  ]);
  assert.equal(result.usage, undefined);
});

test("Ollama tool calls preserve serialized arguments and default absent arguments to an object", async () => {
  const calls = [{ name: "first", arguments: '{"x":1}' }, { name: "second" }];
  const raw = JSON.stringify({
    done: true,
    message: { tool_calls: calls.map((fn) => ({ function: fn })) },
  });
  const result = await translate(raw).json();
  const choice = result.choices[0];
  assert.equal(choice.finish_reason, "tool_calls");
  assert.equal(choice.message.content, null);
  assert.deepEqual(choice.message.tool_calls[0].function, calls[0]);
  assert.deepEqual(choice.message.tool_calls[1].function, { name: "second", arguments: "{}" });
});

test("Ollama NDJSON accepts a final unterminated line but rejects premature EOF", async () => {
  const prefix = '\n{"done":false,"message":{"content":"hi"}}\n';
  await assert.rejects(
    translate(prefix, true).text(),
    /closed the stream before the final response/
  );
  const text = await translate(prefix + '{"done":true}', true).text();
  assert.match(text, /"finish_reason":"stop"/);
  assert.ok(text.endsWith("data: [DONE]\n\n"));
});

test("Ollama error frames end the stream once and suppress later output", async () => {
  const error = '{"error":"temporarily unavailable"}';
  const json = await translate(error).json();
  assert.ok(json.error);
  const text = await translate(
    error + '\n{"done":true,"message":{"content":"late"}}\n',
    true
  ).text();
  assert.equal(text, `data: ${JSON.stringify(json)}\n\ndata: [DONE]\n\n`);
});

test("Ollama enforces the response cap on JSON and both complete and pending NDJSON lines", async (t) => {
  const previous = process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
    else process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = previous;
  });
  process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = "8";
  const raw = '{"done":true}';
  await assert.rejects(translate(raw).text(), NonStreamingResponseTooLargeError);
  for (const line of [raw, raw + "\n"]) {
    await assert.rejects(translate(line, true).text(), /oversized NDJSON line/);
  }
});

test("Ollama omits cache details when the cached count exceeds the prompt count", async () => {
  const raw = JSON.stringify({
    done: true,
    message: { content: "ok" },
    prompt_eval_count: 3,
    prompt_eval_cached_count: 7,
    eval_count: 2,
  });
  const result = await translate(raw).json();
  assert.deepEqual(result.usage, { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 });
});
