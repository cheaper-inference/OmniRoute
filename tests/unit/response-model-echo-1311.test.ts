import test from "node:test";
import assert from "node:assert/strict";

import {
  echoModelInObject,
  echoModelInSseLine,
  createModelEchoTransform,
} from "../../open-sse/services/responseModelEcho.ts";

// #1311: echo the requested alias/combo name back in the response model field so strict
// clients (Claude Desktop) that validate response.model === request.model stop 401-ing.

test("echoModelInObject rewrites a string model field", () => {
  const obj = { id: "x", model: "gpt-5.5", choices: [] };
  echoModelInObject(obj, "claude-sonnet-cx");
  assert.equal(obj.model, "claude-sonnet-cx");
});

test("echoModelInObject is a no-op when echoModel is falsy or model is absent", () => {
  const a = { model: "gpt-5.5" };
  echoModelInObject(a, null);
  assert.equal(a.model, "gpt-5.5");
  const b = { id: "x" } as Record<string, unknown>;
  echoModelInObject(b, "alias");
  assert.equal(b.model, undefined);
});

test("echoModelInSseLine rewrites a data chunk and leaves [DONE]/comments alone", () => {
  assert.equal(
    echoModelInSseLine('data: {"id":"1","model":"gpt-5.5","choices":[]}', "claude-sonnet-cx"),
    'data: {"id":"1","model":"claude-sonnet-cx","choices":[]}'
  );
  assert.equal(echoModelInSseLine("data: [DONE]", "claude-sonnet-cx"), "data: [DONE]");
  assert.equal(echoModelInSseLine(": keep-alive", "claude-sonnet-cx"), ": keep-alive");
  assert.equal(echoModelInSseLine("", "claude-sonnet-cx"), "");
});

test("createModelEchoTransform rewrites model across a streamed SSE response", async () => {
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const input = new ReadableStream({
    start(controller) {
      // split a frame across two chunks to exercise the cross-boundary buffer
      controller.enqueue(enc.encode('data: {"id":"1","model":"gpt-'));
      controller.enqueue(enc.encode('5.5","choices":[{"delta":{"content":"hi"}}]}\n\n'));
      controller.enqueue(enc.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  const out = input.pipeThrough(createModelEchoTransform("claude-sonnet-cx"));
  let text = "";
  for await (const chunk of out as unknown as AsyncIterable<Uint8Array>) {
    text += dec.decode(chunk, { stream: true });
  }
  assert.ok(text.includes('"model":"claude-sonnet-cx"'), text);
  assert.ok(!text.includes("gpt-5.5"), "upstream model name must be gone");
  assert.ok(text.includes("data: [DONE]"), "DONE sentinel preserved");
  assert.ok(text.includes('"content":"hi"'), "content preserved");
});

test("model echo preserves malformed data and non-string model fields verbatim", () => {
  for (const line of [
    "data:  ",
    'data: {"model":',
    "data:  [1,2]",
    'data: { "model": 7, "response":{"model":null} }',
    'data: {"response":[{"model":"nested"}]}',
  ]) {
    assert.equal(echoModelInSseLine(line, "alias"), line);
  }
  const unchanged = 'data: {"model":"original"}';
  assert.equal(echoModelInSseLine(unchanged, null), unchanged);
});

test("model echo updates both response levels without touching output item models", () => {
  const payload = { model: "outer", response: { model: "inner", output: [{ model: "item" }] } };
  assert.deepEqual(echoModelInObject(payload, "alias"), {
    model: "alias",
    response: { model: "alias", output: [{ model: "item" }] },
  });
  const partial = { response: { model: 42 } };
  assert.deepEqual(echoModelInObject(partial, "alias"), { response: { model: 42 } });
});

test("flush rewrites a final Responses event split inside a UTF-8 character without a newline", async () => {
  const bytes = new TextEncoder().encode(
    'event: response.completed\ndata: {"response":{"model":"upstream","text":"café"}}'
  );
  const split = bytes.indexOf(0xc3) + 1;
  const input = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.slice(0, split));
      controller.enqueue(bytes.slice(split));
      controller.close();
    },
  });
  const output = await new Response(input.pipeThrough(createModelEchoTransform("alias"))).text();
  assert.equal(
    output,
    'event: response.completed\ndata: {"response":{"model":"alias","text":"café"}}'
  );
});

test("createModelEchoTransform with no echoModel passes bytes through unchanged", async () => {
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const input = new ReadableStream({
    start(controller) {
      controller.enqueue(enc.encode('data: {"model":"gpt-5.5"}\n\n'));
      controller.close();
    },
  });
  const out = input.pipeThrough(createModelEchoTransform(null));
  let text = "";
  for await (const chunk of out as unknown as AsyncIterable<Uint8Array>) {
    text += dec.decode(chunk, { stream: true });
  }
  assert.ok(text.includes('"model":"gpt-5.5"'));
});

test("echoModelInSseLine rewrites the model of an Anthropic message_start event", () => {
  const line =
    'data: {"type":"message_start","message":{"id":"msg_1","role":"assistant","model":"gpt-5.5","content":[]}}';
  assert.equal(
    echoModelInSseLine(line, "claude-sonnet-cx"),
    line.replace("gpt-5.5", "claude-sonnet-cx")
  );
});

test("echoModelInSseLine leaves a message object of other events alone", () => {
  const line = 'data: {"type":"error","message":{"model":"gpt-5.5"}}';
  assert.equal(echoModelInSseLine(line, "claude-sonnet-cx"), line);
});
