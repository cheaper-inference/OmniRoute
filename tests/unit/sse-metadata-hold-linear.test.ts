import assert from "node:assert/strict";
import test from "node:test";

import { createMetadataHold, type MetadataWindow } from "../../src/lib/sseMetadataHold.ts";
import { createCredentialSseTransform } from "../../src/lib/streamingCredentialTransform.ts";
import {
  credentialMatchSafeCut,
  credentialSensitiveTailStart,
} from "../../src/lib/credentialStreamBoundary.ts";

import { flushOpenAiTextBuffers, type TextBufferStore } from "../../src/lib/sseTextBuffers.ts";
import { IN_PLACE_METADATA_KEYS } from "../../src/lib/sseMetadataKeys.ts";

const bytes = (text: string) => new TextEncoder().encode(text).length;

// Fixed-tail accounting double; production accumulation is tested through the SSE transform.
function windowWithTail(tail: string): MetadataWindow {
  const held = new Map<string, string>();
  return {
    process: (text, path, final) => {
      if (final) {
        const previous = held.get(path) ?? "";
        held.delete(path);
        return previous + text;
      }
      held.set(path, tail);
      return text;
    },
    holds: (path) => held.has(path),
    heldBytes: (path) => bytes(held.get(path) ?? ""),
    release: (path) => {
      const value = held.get(path) ?? "";
      held.delete(path);
      return value;
    },
  };
}

test("sensitive label indices are stable across repeated calls", () => {
  for (const [text, index] of [
    ["", 0],
    ["ordinary", 8],
    ["note password=abcdef", 5],
    ["note api-key=abcdef", 5],
    ["password=abcdef", 0],
    ["authorization=api-key=x", 0],
    ["password=api-key=x", 0],
  ] satisfies Array<[string, number]>) {
    assert.equal(credentialSensitiveTailStart(text), index);
    assert.equal(credentialSensitiveTailStart(text), index);
  }
});

test("complete matches are never split and unrelated cuts stay unchanged", () => {
  const prefix = "note ";
  const secret = "sk-proj-" + "a".repeat(24);
  const suffix = " end";
  const text = prefix + secret + suffix;
  const start = prefix.length;
  const end = start + secret.length;
  for (const [cut, expected] of [
    [0, 0],
    [start - 1, start - 1],
    [start, start],
    [start + 1, start],
    [end - 1, start],
    [end, end],
    [text.length, text.length],
  ]) {
    assert.equal(credentialMatchSafeCut(text, cut), expected, `cut ${cut}`);
  }
  assert.equal(credentialMatchSafeCut("", 0), 0);
  assert.equal(credentialMatchSafeCut("ordinary suffix", 8), 8);

  const second = "password=" + "b".repeat(12);
  const paired = text + " " + second;
  const secondStart = text.length + 1;
  assert.equal(credentialMatchSafeCut(paired, end + 1), end + 1);
  assert.equal(credentialMatchSafeCut(paired, secondStart + 10), secondStart);

  const image = "data:image/png;base64,YWJjZA==";
  assert.equal(credentialMatchSafeCut(prefix + image + suffix, start + 4), start);
});

test("ordinary prefix suffixes do not retain their whole metadata values", async () => {
  const values = Array.from({ length: 3 }, () => "a".repeat(400) + "s");
  const chunks = values.map(
    (value, index) =>
      `data: ${JSON.stringify({ choices: [], usage_evidence: { ["lane" + index]: value } })}\n\n`
  );
  chunks.push("data: [DONE]\n\n");
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
      controller.close();
    },
  });
  const output = await new Response(
    source.pipeThrough(createCredentialSseTransform({ maxBufferedBytes: 1024 }))
  ).text();
  for (const value of values) assert.ok(output.includes(value));
  assert.ok(output.endsWith("data: [DONE]\n\n"));
});

test("a text-tail flush does not replay metadata from its envelope template", () => {
  const buffers = {
    content: "tail",
    reasoning: "",
    reasoning_content: "",
    toolArgs: "",
    partialJson: "",
  };
  const store: TextBufferStore = { get: () => buffers, takeAll: () => [["0_0", buffers]] };
  const original = {
    id: "reply",
    object: "chat.completion.chunk",
    model: "sample",
    choices: [{ index: 0 }],
    usage_evidence: { source: "kept in its own frame" },
    tokens_per_second: 1,
    cost_in_usd_ticks: 2,
  };
  const output = flushOpenAiTextBuffers(store, original);
  for (const key of IN_PLACE_METADATA_KEYS) assert.equal(Object.hasOwn(output, key), false);
  assert.deepEqual(output, {
    id: "reply",
    object: "chat.completion.chunk",
    model: "sample",
    choices: [{ index: 0, delta: { content: "tail" } }],
  });
  assert.deepEqual(original.usage_evidence, { source: "kept in its own frame" });
});

test("clear discards queued ownership and allows fresh passthrough", () => {
  const hold = createMetadataHold(windowWithTail("t"), 4096);
  const first = { note: "" };
  const written: string[] = [];
  const sink = (text: string) => written.push(text);
  hold.redact(first, "note", "p", first, { stop: false, snapshot: false });
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  hold.clear();
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  hold.releaseAll(sink);
  assert.deepEqual(written, [JSON.stringify(first)]);
  hold.redact(first, "note", "p", first, { stop: false, snapshot: false });
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  hold.releaseAll(sink);
  assert.deepEqual(written, ['{"note":""}', '{"note":"t"}']);
});

test("deferred text is limited by UTF-8 bytes, not code units", () => {
  const first = { note: "" };
  const render = () => JSON.stringify(first);
  const text = "\u20ac".repeat(12);
  const limit = bytes(render()) + 1 + bytes(text) - 1;
  const hold = createMetadataHold(windowWithTail("t"), limit);
  const written: string[] = [];
  const sink = (value: string) => written.push(value);
  hold.redact(first, "note", "hold", first, { stop: false, snapshot: false });
  hold.writeFrame(first, render, sink);
  assert.throws(() => hold.write(text, sink), /buffer limit exceeded/);
  assert.deepEqual(written, []);
});

test("deferred text accepts the exact UTF-8 ceiling and refuses the next byte", () => {
  const first = { note: "" };
  const text = "\u20ac".repeat(12);
  const hold = createMetadataHold(
    windowWithTail("t"),
    bytes(JSON.stringify(first)) + 1 + bytes(text)
  );
  const written: string[] = [];
  const sink = (value: string) => written.push(value);
  hold.redact(first, "note", "hold", first, { stop: false, snapshot: false });
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  assert.doesNotThrow(() => hold.write(text, sink));
  assert.deepEqual(written, [], "the exact-size write stays behind the unresolved frame");
  assert.throws(() => hold.write("x", sink), /buffer limit exceeded/);
  assert.deepEqual(written, [], "overflow does not flush unresolved metadata");
  hold.clear();
  hold.write("fresh", sink);
  assert.deepEqual(written, ["fresh"]);
});

test("a shrinking frame refresh frees bytes while another tail blocks draining", () => {
  // Joining a surrogate pair replaces six JSON escape bytes with four UTF-8 bytes.
  const first = { blocker: "\ud800", moving: "\ud800" };
  const second = { moving: "" };
  const expectedFirst = { blocker: "\ud800", moving: "\ud800\udc00" };
  const padding = "padding";
  const tail = "\udc00";
  assert.equal(bytes(JSON.stringify(first)) - bytes(JSON.stringify(expectedFirst)), 2);
  const limit =
    bytes(JSON.stringify(expectedFirst)) +
    bytes(tail) +
    bytes(JSON.stringify(second)) +
    bytes(padding);
  const hold = createMetadataHold(windowWithTail(tail), limit);
  const written: string[] = [];
  const sink = (value: string) => written.push(value);
  hold.redact(first, "blocker", "blocker", first, { stop: false, snapshot: false });
  hold.redact(first, "moving", "moving", first, { stop: false, snapshot: false });
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  hold.redact(second, "moving", "moving", second, { stop: false, snapshot: true });
  assert.deepEqual(first, expectedFirst);
  hold.writeFrame(second, () => JSON.stringify(second), sink);
  assert.doesNotThrow(() => hold.write(padding, sink));
  assert.deepEqual(written, []);
  hold.releaseAll(sink);
  assert.deepEqual(written, [
    JSON.stringify({ ...expectedFirst, blocker: "\ud800\udc00" }),
    JSON.stringify(second),
    padding,
  ]);
});

test("deferred frames count non-ASCII payloads as UTF-8", () => {
  const first = { note: "" };
  const second = { text: "\u20ac".repeat(12) };
  const limit = bytes(JSON.stringify(first)) + 1 + bytes(JSON.stringify(second)) - 1;
  const hold = createMetadataHold(windowWithTail("t"), limit);
  const written: string[] = [];
  const sink = (value: string) => written.push(value);
  hold.redact(first, "note", "hold", first, { stop: false, snapshot: false });
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  assert.throws(
    () => hold.writeFrame(second, () => JSON.stringify(second), sink),
    /buffer limit exceeded/
  );
  assert.deepEqual(written, [], "an oversized frame must not bypass the blocked head");
});

test("the production window charges non-ASCII held tails as UTF-8", async () => {
  const transform = createCredentialSseTransform({ maxDeferredBytes: 1500 });
  const writer = transform.writable.getWriter();
  const consumed = (async () => {
    const reader = transform.readable.getReader();
    for (;;) {
      if ((await reader.read()).done) return;
    }
  })();
  const rejected = assert.rejects(consumed, /buffer limit exceeded/);
  const payload = { choices: [], usage_evidence: { note: "\u20ac".repeat(600) + "sk-proj-" } };
  const serialized = JSON.stringify(payload);
  assert.ok(serialized.length < 1500, "the complete envelope fits if charged as code units");
  assert.ok(bytes(payload.usage_evidence.note) > 1500);
  try {
    await writer.write(new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`));
    // controller.error rejects subsequent writes, not the write that invoked transform.
    await assert.rejects(writer.write(new Uint8Array()), /buffer limit exceeded/);
    await rejected;
  } finally {
    await writer.abort(new Error("buffer limit exceeded: test cleanup"));
  }
});

test("a carried value does not make its frame wait and leaves once", () => {
  const hold = createMetadataHold(windowWithTail("t"), 1_000);
  const written: string[] = [];
  const sink = (value: string) => written.push(value);
  const first = { note: "abc" };
  hold.carry(first, "note", "note");
  hold.writeFrame(first, () => JSON.stringify(first), sink);
  assert.deepEqual(written, [JSON.stringify({ note: "abc" })]);
  assert.deepEqual(hold.takeCarried(), { note: "t" });
  assert.equal(hold.takeCarried(), null);
});

test("a carried value returns under its key, not under its escaped path", () => {
  const hold = createMetadataHold(windowWithTail("t"), 1_000);
  hold.carry({ "a/b": "abc" }, "a/b", "a~1b");
  assert.deepEqual(hold.takeCarried(), { "a/b": "t" });
});

test("a carried value taken over by a final value is not handed out again", () => {
  const hold = createMetadataHold(windowWithTail("t"), 1_000);
  hold.carry({ note: "abc" }, "note", "note");
  const last = { note: "def" };
  hold.redact(last, "note", "note", last, { stop: true, snapshot: false });
  assert.equal(last.note, "tdef");
  assert.equal(hold.takeCarried(), null);
});

test("queued frames are rendered a linear number of times", () => {
  const hold = createMetadataHold(windowWithTail("t"), 1_000_000);
  let renders = 0;
  const written: string[] = [];
  const first = { note: "" };
  hold.redact(first, "note", "hold", first, { stop: false, snapshot: false });
  const frameCount = 128;
  for (let index = 0; index < frameCount; index++) {
    const value = index === 0 ? first : { index };
    hold.writeFrame(
      value,
      () => {
        renders++;
        return JSON.stringify(value);
      },
      (text) => written.push(text)
    );
  }
  assert.deepEqual(written, [], "the first frame still owns an unresolved tail");
  hold.releaseAll((text) => written.push(text));
  assert.deepEqual(
    written.map((text) => JSON.parse(text)),
    [{ note: "t" }, ...Array.from({ length: frameCount - 1 }, (_, index) => ({ index: index + 1 }))]
  );
  // One initial render per frame, plus the owning frame after its tail is released.
  assert.equal(renders, frameCount + 1);
});

test("text with no token boundary is not read again once it is longer than the window", async () => {
  const VALUES = 1_000;
  const value = "sk-";
  const put = `event: content_block_delta\ndata: ${JSON.stringify({
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "" },
    usage_evidence: value,
  })}\n\n`;
  const stop = 'event: message_stop\ndata: {"type":"message_stop"}\n\n';
  const matchAll = String.prototype.matchAll;
  let read = 0;
  String.prototype.matchAll = function (this: string, pattern: RegExp) {
    read += this.length;
    return matchAll.call(this, pattern);
  };
  try {
    const source = new Response(put.repeat(VALUES) + stop).body!;
    const out = await new Response(source.pipeThrough(createCredentialSseTransform())).text();
    assert.equal(out.split("[REDACTED:").length, 2);
    assert.ok(!out.includes(value));
  } finally {
    String.prototype.matchAll = matchAll;
  }
  // Reading all of it each time would take VALUES / 2 times its length, for every pattern.
  const length = VALUES * value.length;
  assert.ok(read < length * 5_000, `${read} characters read for ${length}`);
});

test("a waiting frame is rendered again once, however many held fields return to it", () => {
  const hold = createMetadataHold(windowWithTail("t"), 1_000_000);
  const fieldCount = 4_000;
  const value: Record<string, string> = {};
  for (let index = 0; index < fieldCount; index++) value["k" + index] = "";
  for (const key of Object.keys(value))
    hold.redact(value, key, key, value, { stop: false, snapshot: false });
  let renders = 0;
  const written: string[] = [];
  const sink = (text: string) => written.push(text);
  const render = () => {
    renders++;
    return JSON.stringify(value);
  };
  hold.writeFrame(value, render, sink);
  assert.deepEqual(written, [], "the frame still owns its tails");
  hold.releaseUntouched({});
  hold.write("next", sink);
  // One render to charge the frame, one when it leaves with every tail back in place.
  assert.equal(renders, 2);
  const expected = Object.fromEntries(Object.keys(value).map((key) => [key, "t"]));
  assert.deepEqual(written, [JSON.stringify(expected), "next"]);
});

test("returned tails are charged as they are written, to the byte", () => {
  // A line break takes one byte in the window and two in the frame.
  const tail = "\n\u20ac";
  const keys = Array.from({ length: 40 }, (_, index) => "k" + index);
  const first = { note: "" };
  const final = Object.fromEntries(keys.map((key) => [key, "v" + tail]));
  const exact = bytes(JSON.stringify(first)) + bytes(tail) + bytes(JSON.stringify(final));
  for (const { limit, fits } of [
    { limit: exact, fits: true },
    { limit: exact - 1, fits: false },
  ]) {
    const hold = createMetadataHold(windowWithTail(tail), limit);
    const written: string[] = [];
    const sink = (text: string) => written.push(text);
    const second = Object.fromEntries(keys.map((key) => [key, "v"]));
    const blocker = { ...first };
    hold.redact(blocker, "note", "note", blocker, { stop: false, snapshot: false });
    hold.writeFrame(blocker, () => JSON.stringify(blocker), sink);
    for (const key of keys) hold.redact(second, key, key, second, { stop: false, snapshot: false });
    hold.writeFrame(second, () => JSON.stringify(second), sink);
    // The first frame keeps its tail, so the second one stays queued with its tails returned.
    const release = () => hold.releaseUntouched(blocker);
    if (fits) assert.doesNotThrow(release);
    else assert.throws(release, /buffer limit exceeded/);
    assert.deepEqual(written, []);
  }
});

test("a path over the length limit is refused before the window sees it", () => {
  let calls = 0;
  const inner = windowWithTail("t");
  const window: MetadataWindow = {
    ...inner,
    process: (...args) => {
      calls++;
      return inner.process(...args);
    },
  };
  const hold = createMetadataHold(window, 1_000_000);
  const value = { note: "v" };
  const mode = { stop: false, snapshot: false };
  assert.doesNotThrow(() => hold.redact(value, "note", "p".repeat(1_024), value, mode));
  assert.equal(calls, 1);
  const long = "p".repeat(1_025);
  assert.throws(() => hold.redact(value, "note", long, value, mode), /path limit exceeded/);
  assert.throws(() => hold.carry(value, "note", long), /path limit exceeded/);
  assert.equal(calls, 1);
});

test("a queued tail transfer releases its charge while another path blocks draining", () => {
  const first = { blocker: "", moving: "" };
  const second = { moving: "" };
  const limit = bytes(JSON.stringify(first)) + bytes(JSON.stringify(second)) + 2;
  const hold = createMetadataHold(windowWithTail("t"), limit);
  hold.redact(first, "blocker", "blocker", first, { stop: false, snapshot: false });
  hold.redact(first, "moving", "moving", first, { stop: false, snapshot: false });
  const written: string[] = [];
  hold.writeFrame(
    first,
    () => JSON.stringify(first),
    (value) => written.push(value)
  );
  hold.redact(second, "moving", "moving", second, { stop: false, snapshot: false });
  assert.doesNotThrow(() =>
    hold.writeFrame(
      second,
      () => JSON.stringify(second),
      (value) => written.push(value)
    )
  );
  assert.equal(written.length, 0, "the unrelated blocker keeps both frames queued");
  hold.releaseAll((value) => written.push(value));
  assert.deepEqual(
    written.map((value) => JSON.parse(value)),
    [{ blocker: "t", moving: "" }, { moving: "t" }]
  );
});

test("rolling blocked heads preserve frame identity and wire order", () => {
  const hold = createMetadataHold(windowWithTail("t"), 4096);
  const written: string[] = [];
  const sink = (text: string) => {
    if (text) written.push(text);
  };
  let previous = { index: 0, note: "" };
  hold.redact(previous, "note", "p0", previous, { stop: false, snapshot: false });
  hold.writeFrame(previous, () => JSON.stringify(previous), sink);
  for (let index = 1; index < 256; index++) {
    const current = { index, note: "" };
    hold.redact(current, "note", `p${index}`, current, { stop: false, snapshot: false });
    hold.writeFrame(current, () => JSON.stringify(current), sink);
    hold.redact(previous, "note", `p${index - 1}`, previous, { stop: true, snapshot: false });
    hold.write("", sink);
    assert.equal(written.length, index);
    previous = current;
  }
  hold.releaseAll(sink);
  assert.deepEqual(
    written.map((text) => JSON.parse(text)),
    Array.from({ length: 256 }, (_, index) => ({ index, note: "t" }))
  );
});

test("JSON escaping of a released tail cannot overrun the queue limit", () => {
  const first = { note: "" };
  const tail = "\n".repeat(16);
  const limit = bytes(JSON.stringify(first)) + bytes(tail);
  const hold = createMetadataHold(windowWithTail(tail), limit);
  hold.redact(first, "note", "hold", first, { stop: false, snapshot: false });
  const written: string[] = [];
  hold.writeFrame(
    first,
    () => JSON.stringify(first),
    (value) => written.push(value)
  );
  assert.throws(() => hold.releaseAll((value) => written.push(value)), /buffer limit exceeded/);
  assert.equal(written.length, 0, "an oversized deferred frame must not be emitted");
});
