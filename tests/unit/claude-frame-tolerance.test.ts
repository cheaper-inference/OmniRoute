import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { createStreamController, pipeWithDisconnect } from "../../open-sse/utils/streamHandler.ts";
import { createSSEDataLineNormalizer } from "../../open-sse/utils/streamHelpers.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

// Which extra frames a Claude upstream may send. A frame that says nothing must not fail a
// complete turn. A frame that forges the end of the turn, or that loses content, must.

const CLIENTS = {
  claude: { format: FORMATS.CLAUDE, complete: "end_turn+stop" },
  chat: { format: FORMATS.OPENAI, complete: "stop" },
  responses: { format: FORMATS.OPENAI_RESPONSES, complete: "completed" },
} as const;
type Client = keyof typeof CLIENTS;
const CLIENT_NAMES = Object.keys(CLIENTS) as Client[];

const event = (type: string, extra: object = {}) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...extra })}\n\n`;
const start = event("message_start", {
  message: {
    id: "msg_1",
    type: "message",
    role: "assistant",
    content: [],
    model: "synthetic",
    usage: { input_tokens: 10, output_tokens: 1 },
  },
});
const text =
  event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }) +
  event("content_block_delta", { index: 0, delta: { type: "text_delta", text: "hello" } });
const endTurn =
  event("content_block_stop", { index: 0 }) +
  event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 2 } });
const body = start + text + endTurn;
const stop = event("message_stop");
const complete = body + stop;
const done = "data: [DONE]\n\n";
const overloaded = '{"error":{"type":"overloaded_error","message":"Overloaded"}}';

/** How the client sees the end of the turn. */
function readEnd(client: Client, output: string): string {
  const last = (pattern: RegExp) => [...output.matchAll(pattern)].pop()?.[1];
  if (client === "responses") {
    if (/response\.failed|event: error/.test(output)) return "error";
    return last(/event: response\.(completed|incomplete)/g) ?? "none";
  }
  if (client === "chat") {
    return /"error":/.test(output) ? "error" : (last(/"finish_reason":"([a-z_]+)"/g) ?? "none");
  }
  // A Claude client only sees a failure in a typed error event. A raw provider error inside a
  // turn that then closes normally is not one.
  const failed = /event: error\ndata: \{"type":"error"/.test(output);
  const reason = failed ? "error" : (last(/"stop_reason":"([a-z_]+)"/g) ?? "none");
  return output.includes("event: message_stop") ? `${reason}+stop` : reason;
}

async function run(client: Client, wire: string, chunk = wire.length) {
  const statuses: number[] = [];
  const failures: string[] = [];
  const { format } = CLIENTS[client];
  const transform = createSSEStream({
    mode: client === "claude" ? "passthrough" : "translate",
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: format,
    clientResponseFormat: format,
    model: "synthetic",
    provider: "synthetic",
    pendingRequestId: false,
    onComplete: (x) => {
      statuses.push(x.status);
    },
    onFailure: (x) => {
      failures.push(`${x.code}: ${x.message}`);
      return true;
    },
  });
  const bytes = new TextEncoder().encode(wire);
  let offset = 0;
  const upstream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= bytes.length) return controller.close();
      controller.enqueue(bytes.slice(offset, offset + chunk));
      offset += chunk;
    },
  });
  // The disconnect-aware pipe is what closes a cut stream for the client.
  const piped = pipeWithDisconnect(
    new Response(upstream, { headers: { "content-type": "text/event-stream" } }),
    transform,
    createStreamController({
      provider: "synthetic",
      model: "synthetic",
      clientResponseFormat: format,
    })
  );
  const output = await new Response(piped).text();
  return { statuses, failures, end: readEnd(client, output), output };
}

const LINE_ENDINGS = { LF: "\n", CRLF: "\r\n", CR: "\r" };

/** Every line ending, delivered whole, byte by byte and in 7-byte pieces. */
async function runAll(
  client: Client,
  wire: string,
  check: (result: Awaited<ReturnType<typeof run>>, label: string) => void | Promise<void>
) {
  for (const [name, newline] of Object.entries(LINE_ENDINGS)) {
    const framed = wire.replaceAll("\n", newline);
    for (const chunk of [framed.length, 1, 7]) {
      await check(await run(client, framed, chunk), `${name}, ${chunk}-byte chunks`);
    }
  }
}

function assertComplete(client: Client, result: Awaited<ReturnType<typeof run>>, label: string) {
  const { statuses, failures, end, output } = result;
  assert.deepEqual(
    { statuses, failures, end },
    { statuses: [200], failures: [], end: CLIENTS[client].complete },
    label
  );
  assert.match(output, /hello/, label);
  if (client === "claude") assert.ok(!output.includes("[DONE]"), label);
}

const untyped = (wire: string) => wire.replace(/"type":"(message|content_block)_\w+",?/g, "");
const midStream = (frame: string) => start + frame + text + frame + endTurn + stop;

const TOLERATED: Record<string, string> = {
  "a complete turn (control)": complete,
  "one [DONE] after the stop (control)": complete + done,
  "[DONE] sent twice (control)": complete + done + done,
  "[DONE] twice in one frame": complete + "data: [DONE]\ndata: [DONE]\n\n",
  "[DONE] named done": complete + "event: done\n" + done,
  "[DONE] named message": complete + "event: message\n" + done,
  "[DONE] with an empty event name": complete + "event:\n" + done,
  "[DONE] in the message_stop frame": body + stop.replace(/\n$/, "") + done,
  "[DONE] before the message_stop": body + done + stop,
  "ping with an empty object": midStream("event: ping\ndata: {}\n\n"),
  "ping with an empty object after the stop": complete + "event: ping\ndata: {}\n\n",
  "ping with empty data": midStream("event: ping\ndata:\n\n"),
  "ping with text": midStream("event: ping\ndata: keep-alive\n\n"),
  "an unnamed frame with empty data": midStream("data:\n\n"),
  "an unnamed frame with plain text": midStream("data: keep-alive\n\n"),
  "usage without a type after the stop":
    complete + 'data: {"usage":{"input_tokens":10,"output_tokens":2}}\n\n',
  "an unknown event without a type": complete + 'event: cost\ndata: {"cost":0.01}\n\n',
  "events typed only by their name": untyped(complete),
  "message_stop with an empty object": body + "event: message_stop\ndata: {}\n\n",
  "pings and text before the turn": "event: ping\ndata: {}\n\ndata: keep-alive\n\n" + complete,
  "an empty keepalive block": midStream("event: keepalive\ndata: {}\n\n"),
  "a keepalive block with text": midStream("event: keepalive\ndata: waiting\n\n"),
  "text in a frame with another name": midStream("event: heartbeat\ndata: alive\n\n"),
  "text in a frame named message": complete + "event: message\ndata: keep-alive\n\n",
  "message_stop with the object form of [DONE]":
    body + 'event: message_stop\ndata: {"done":true}\n\n',
  "the object form of [DONE]": body + 'data: {"done":true}\n\n' + stop,
  "a usage chunk without choices after the stop":
    complete + 'data: {"choices":[],"usage":{"prompt_tokens":10},"error":null}\n\n',
  "an OpenAI usage chunk with every known field": midStream(
    'data: {"id":"c1","object":"chat.completion.chunk","created":1,"model":"m","provider":"p",' +
      '"service_tier":"auto","system_fingerprint":"f","choices":[],"error":null,"cost":{"total":0.01},' +
      '"usage":{"completion_tokens":2}}\n\n'
  ),
  "ping named twice": midStream("event: ping\nevent: ping\ndata: {}\n\n"),
  "a typed message_stop after an empty event line (control)":
    body + 'event: message_stop\nevent:\ndata: {"type":"message_stop"}\n\n',
};
for (const [name, wire] of Object.entries(TOLERATED)) {
  for (const client of CLIENT_NAMES) {
    test(`${client} client: ${name} does not fail a complete turn`, async () => {
      await runAll(client, wire, (result, label) => assertComplete(client, result, label));
    });
  }
}

test("claude client: a ping always leaves with its type (#8744)", async () => {
  for (const data of ["data: {}", "data:", "data: keep-alive"]) {
    const { output } = await run("claude", midStream(`event: ping\n${data}\n\n`));
    const pings = [...output.matchAll(/event: ping\ndata: (.*)\n/g)].map((match) => match[1]);
    assert.deepEqual(
      pings.filter((payload) => payload !== '{"type":"ping"}'),
      [],
      data
    );
    assert.match(output, /hello/, data);
    assert.equal(readEnd("claude", output), "end_turn+stop", data);
  }
});

// These frames say nothing about a Claude turn, so they cannot change what a cut stream becomes.
const SILENT: Record<string, string> = {
  "a [DONE]": done,
  "an empty keepalive block": "event: keepalive\ndata: {}\n\n",
};
const CUTS: Record<string, string> = {
  "before the message_delta": start + text,
  "after the message_delta": body,
};
for (const [name, wire] of Object.entries(CUTS)) {
  for (const client of CLIENT_NAMES) {
    for (const [marker, frame] of Object.entries(SILENT)) {
      test(`${client} client: a stream cut ${name} ends the same with ${marker}`, async () => {
        const { statuses, end, failures } = await run(client, wire);
        await runAll(client, wire + frame, (result, label) => {
          assert.deepEqual(
            { statuses: result.statuses, end: result.end, failures: result.failures },
            { statuses, end, failures },
            label
          );
          if (client === "claude") assert.notEqual(result.end, "end_turn+stop", label);
        });
      });
    }
  }
}

// Text that the answer outlived was not the reason for the cut.
for (const client of CLIENT_NAMES) {
  test(`${client} client: plain text before the last content does not change a cut`, async () => {
    const { statuses, end, failures } = await run(client, start + text);
    await runAll(client, start + "data: keep-alive\n\n" + text, (result, label) => {
      assert.deepEqual(
        { statuses: result.statuses, end: result.end, failures: result.failures },
        { statuses, end, failures },
        label
      );
    });
  });
}

const UNTYPED_ERRORS: Record<string, string> = {
  "an unnamed error": `data: ${overloaded}\n\n`,
  "a named error": `event: error\ndata: ${overloaded}\n\n`,
  "an unnamed error followed by [DONE]": `data: ${overloaded}\n\n` + done,
  "a bare error followed by [DONE]": `${overloaded}\n\n` + done,
  "a bare error followed by plain text": `${overloaded}\n\ndata: keep-alive\n\n`,
  "an error that also carries done": `data: ${overloaded.replace(/}$/, ',"done":true}')}\n\n`,
  "an error inside a keepalive block": `event: keepalive\ndata: ${overloaded}\n\n`,
  "an error inside a content event": `event: content_block_delta\ndata: ${overloaded}\n\n`,
  "a named error with only a message": 'event: error\ndata: {"message":"Overloaded"}\n\n',
};
for (const [name, frame] of Object.entries(UNTYPED_ERRORS)) {
  for (const client of CLIENT_NAMES) {
    test(`${client} client: ${name} without a type keeps the provider's cause`, async () => {
      await runAll(client, start + text + frame, ({ statuses, failures, end }, label) => {
        assert.ok(!statuses.includes(200), label);
        assert.equal(end, "error", label);
        assert.equal(failures.length, 1, label);
        assert.match(failures[0], /Overloaded/, label);
      });
    });
  }
}

// No frame is wrong here: the provider went away. The code says so, because an invalid payload
// also puts the account on cooldown.
const UNFINISHED: Record<string, string> = {
  "a cut explained in plain text": start + text + "data: upstream connect error\n\n",
  "a cut explained in plain text, then [DONE]":
    start + text + "data: upstream connect error\n\n" + done,
  "plain text after the message_delta, then a cut": body + "data: keep-alive\n\n",
  "a stream with only [DONE]": done,
  "a stream with only pings and text": "event: ping\ndata: {}\n\ndata: keep-alive\n\n",
};
for (const [name, wire] of Object.entries(UNFINISHED)) {
  for (const client of CLIENT_NAMES) {
    test(`${client} client: ${name} fails as an early end`, async () => {
      await runAll(client, wire, ({ statuses, failures, end }, label) => {
        assert.ok(!statuses.includes(200), label);
        assert.equal(end, "error", label);
        assert.equal(failures.length, 1, label);
        assert.match(failures[0], /^stream_early_eof:/, label);
      });
    });
  }
}

const REJECTED: Record<string, string> = {
  "a stop forged inside a ping": body + 'event: ping\ndata: {"type":"message_stop"}\n\n',
  "a stop forged across two data lines":
    body + 'event: ping\ndata: {"type":"message_stop"}\ndata: {}\n\n',
  "a message_stop without data": body + "event: message_stop\n\n",
  "a message_stop that only carries [DONE]": body + "event: message_stop\n" + done,
  "a broken message_stop": body + 'event: message_stop\ndata: {"type":"message_stop"\n\n',
  "two payloads in one frame": body + 'data: {"type":"ping"}\ndata: {"type":"message_stop"}\n\n',
  "a bare error in the [DONE] frame": complete + '{"error":{"message":"busy"}}\n' + done,
  "an error event with empty data": complete + "event: error\ndata:\n\n",
  "an error event that only carries [DONE]": start + text + "event: error\n" + done,
  "a bare error in the {done:true} frame":
    complete + '{"error":{"message":"busy"}}\ndata: {"done":true}\n\n',
  "OpenAI content named as a ping":
    start +
    'event: ping\ndata: {"choices":[{"index":0,"delta":{"content":"lost"}}]}\n\n' +
    text +
    endTurn +
    stop,
  "Gemini content named as a content event":
    start +
    'event: content_block_delta\ndata: {"candidates":[{"content":{"parts":[{"text":"lost"}]}}]}\n\n' +
    text +
    endTurn +
    stop,
  "a stop whose name an empty event line clears":
    body + "event: message_stop\nevent:\ndata: {}\n\n",
  "a cut closed by a stop whose name an empty event line clears":
    start + text + "event: message_stop\nevent:\ndata: {}\n\n",
  "an untyped frame with two names": body + "event: ping\nevent: message_stop\ndata: {}\n\n",
  "a stop named by an uppercase Event line": body + "Event: message_stop\ndata: {}\n\n",
  "a stop named by an indented event line": body + " event: message_stop\ndata: {}\n\n",
  "a stop whose name an event line without a colon clears":
    body + "event: message_stop\nevent\ndata: {}\n\n",
  "a cut closed by a stop with an error beside it":
    start + text + "event: message_stop\nupstream error: overloaded\ndata: {}\n\n",
  "a cut closed by a stop with an error message inside it":
    start + text + 'event: message_stop\ndata: {"status":529,"message":"Overloaded"}\n\n',
  "a cut closed by a stop with an error flag":
    start + text + 'event: message_stop\ndata: {"error":true}\n\n',
  "a cut closed by a stop with an error number":
    start + text + 'event: message_stop\ndata: {"error":529}\n\n',
  "a cut closed by a stop inside a keepalive block":
    start + text + 'event: keepalive\ndata: {"type":"message_stop"}\n\n',
  "a stop that carries text": body + 'event: message_stop\ndata: {"text":"lost"}\n\n',
  "a stop that carries a message":
    body + 'event: message_stop\ndata: {"message":{"content":[{"type":"text","text":"lost"}]}}\n\n',
  "an event named like an object member": midStream('event: constructor\ndata: {"a":"lost"}\n\n'),
  "a content event without data":
    start + text + "event: content_block_delta\ndata:\n\n" + endTurn + stop,
  "OpenAI content on the Claude wire":
    start +
    'data: {"choices":[{"index":0,"delta":{"content":"lost"}}]}\n\n' +
    text +
    endTurn +
    stop,
};
// Content in a frame without a `type`: Responses, Gemini, Ollama, Cloudflare, older Claude, Bedrock
// Converse, wrapped chunks, and turn events with the wrong field. No client would see it.
const LOST_CONTENT = [
  'event: response.output_text.delta\ndata: {"delta":"lost"}',
  'data: {"output_index":0,"item":{"type":"message","content":[{"text":"lost"}]}}',
  'data: {"part":{"type":"output_text","text":"lost"}}',
  'data: {"response":{"output":[{"content":[{"text":"lost"}]}]}}',
  'data: {"response":{"candidates":[{"content":{"parts":[{"text":"lost"}]}}]}}',
  'data: {"model":"m","response":"lost","done":false}',
  'data: {"model":"m","response":"lost","done":true}',
  'event: ping\ndata: {"response":"lost"}',
  'event: keepalive\ndata: {"choices":[{"delta":{"content":"lost"}}]}',
  'event: keepalive\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"lost"}}',
  'data: {"message":{"role":"assistant","content":"","tool_calls":[{"function":{"name":"lost"}}]}}',
  'event: completion\ndata: {"completion":"lost","stop_reason":null}',
  'data: {"contentBlockDelta":{"delta":{"text":"lost"},"contentBlockIndex":0}}',
  'data: {"result":{"choices":[{"delta":{"content":"lost"}}]}}',
  'data: {"token":{"text":"lost"},"generated_text":null}',
  'data: {"reasoning_content":"lost"}',
  'data: {"tool_calls":[{"function":{"name":"lost"}}]}',
  'data: keep-alive\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"lost"}}',
  'data: data: {"choices":[{"delta":{"content":"lost"}}]}',
  'data: {"index":0,"delta":{"type":"text_delta","text":"lost"}}',
  'event: content_block_delta\ndata: {"index":0,"text":"lost"}',
  'event: content_block_delta\ndata: {"index":0,"delta":"lost"}',
  'event: content_block_delta\ndata: {"index":0,"delta":{"text":"lost"}}',
  "event: content_block_delta\ndata: {}",
  "event: content_block_start\ndata: {}",
  'event: content_block_stop\ndata: {"index":0,"delta":{"type":"text_delta","text":"lost"}}',
  'event: message_delta\ndata: {"text":"lost"}',
  'loose line\ndata: {"usage":{"output_tokens":2}}',
];
for (const frame of LOST_CONTENT)
  REJECTED[frame.replaceAll("\n", " / ")] = midStream(`${frame}\n\n`);

for (const [name, wire] of Object.entries(REJECTED)) {
  for (const client of CLIENT_NAMES) {
    test(`${client} client: ${name} still fails`, async () => {
      await runAll(client, wire, ({ statuses, failures, end }, label) => {
        assert.ok(!statuses.includes(200), label);
        assert.equal(failures.length, 1, label);
        assert.equal(end, "error", label);
      });
    });
  }
}

test("an accepted frame keeps the provider's own text, and only a changed one is rewritten", () => {
  const frame = (...lines: string[]) =>
    createSSEDataLineNormalizer(undefined, { guardClaude: true }).normalize([...lines, ""]);
  const usage = 'data: {"usage": {"output_tokens": 2.0}}';
  const blockStop = 'data: {"type": "content_block_stop", "index": 1.0}';
  assert.deepEqual(frame(usage), [usage, ""]);
  assert.deepEqual(frame("event: content_block_stop", blockStop), [
    "event: content_block_stop",
    blockStop,
    "",
  ]);
  // The [DONE] line goes, the payload next to it stays as it came.
  assert.deepEqual(frame(blockStop, "data: [DONE]"), [blockStop, ""]);
  assert.deepEqual(frame("event: ping", "data: {}"), ["event: ping", 'data: {"type":"ping"}', ""]);
  assert.deepEqual(frame('data: {"type": "ping", "done": true}'), ['data: {"type":"ping"}', ""]);
});
