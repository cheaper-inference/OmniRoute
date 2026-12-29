import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-deferred-"));
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createUsageGrace } = await import("../../open-sse/utils/streamIdleTimeout.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const enc = new TextEncoder();
const dec = new TextDecoder();
const base = { id: "chatcmpl-live", model: "gpt-test" };
const sse = (o: unknown) => enc.encode(`data: ${JSON.stringify(o)}\n\n`);

test("live Chat-to-Responses stream completes after 3 s without usage or [DONE]", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  let out = "";
  void (async () => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      out += dec.decode(value, { stream: true });
    }
  })();
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  };
  try {
    await writer.write(
      sse({ ...base, choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: null }] })
    );
    await writer.write(sse({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }));
    await settle();
    assert.equal((out.match(/response\.completed/g) || []).length, 0);
    mock.timers.tick(3000);
    await settle();
    assert.equal((out.match(/event: response\.completed/g) || []).length, 1, out.slice(-300));
  } finally {
    mock.timers.reset();
    await writer.close().catch(() => {});
    await settle();
    core.resetDbInstance();
  }
});

test("cancelling the client read clears the grace timer: no completion work runs afterwards", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let converted = 0;
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
    reqLogger: {
      appendConvertedChunk() {
        converted++;
      },
    },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  };
  try {
    await writer.write(
      sse({ ...base, choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: null }] })
    );
    await writer.write(sse({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }));
    await settle();
    const before = converted;
    await reader.cancel();
    mock.timers.tick(3000);
    await settle();
    assert.equal(converted, before, "a cancelled stream must not translate or log more events");
  } finally {
    mock.timers.reset();
    await writer.abort().catch(() => {});
    core.resetDbInstance();
  }
});

test("a failing deferred completion errors the live stream instead of leaving it silent", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let failNext = false;
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
    reqLogger: {
      appendConvertedChunk() {
        if (failNext) throw new Error("deferred completion write failed");
      },
    },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  let readError: unknown = null;
  void (async () => {
    try {
      for (;;) {
        const { done } = await reader.read();
        if (done) return;
      }
    } catch (error) {
      readError = error;
    }
  })();
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  };
  try {
    await writer.write(
      sse({ ...base, choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: null }] })
    );
    await writer.write(sse({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }));
    await settle();
    failNext = true;
    mock.timers.tick(3000);
    await settle();
    assert.ok(readError instanceof Error, "the client must receive a terminal error");
    assert.match((readError as Error).message, /deferred completion write failed/);
  } finally {
    mock.timers.reset();
    await writer.abort().catch(() => {});
    core.resetDbInstance();
  }
});

/** A finished Chat-to-Responses stream, no usage yet. Its text fills the queue; nobody reads it. */
async function openHeldStream(onConverted: () => void = () => {}, textSize = 64 * 1024) {
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
    reqLogger: { appendConvertedChunk: onConverted },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  const settle = async () => {
    for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r));
  };
  const text = "x".repeat(textSize);
  // The chunks that arrive with the finish reason are the last ones the full queue lets in.
  void writer
    .write(
      enc.encode(
        `data: ${JSON.stringify({ ...base, choices: [{ index: 0, delta: { content: text }, finish_reason: null }] })}\n\n` +
          `data: ${JSON.stringify({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] })}\n\n`
      )
    )
    .catch(() => {});
  const state = { out: "" };
  const read = () =>
    void (async () => {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        state.out += dec.decode(value, { stream: true });
      }
    })().catch(() => {});
  const completed = () =>
    state.out
      .split("\n")
      .filter((line) => line.startsWith("data:") && line.includes('"type":"response.completed"'))
      .map((line) => JSON.parse(line.slice(5)));
  // Start the transform: the first read pulls one chunk and leaves the rest in the queue.
  state.out += dec.decode((await reader.read()).value, { stream: true });
  await settle();
  return { writer, reader, read, completed, settle };
}

test("the grace for the usage chunk does not run out while the client is not reading", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  const held = await openHeldStream();
  try {
    mock.timers.tick(3000);
    mock.timers.tick(3000);
    await held.settle();
    held.read();
    await held.writer.write(
      sse({
        ...base,
        choices: [],
        usage: { prompt_tokens: 1234, completion_tokens: 567, total_tokens: 1801 },
      })
    );
    await held.settle();
    const completed = held.completed();
    assert.equal(completed.length, 1);
    assert.equal(completed[0].response.usage?.input_tokens, 1234, "the usage must not be lost");
    assert.equal(completed[0].response.usage?.output_tokens, 567);
  } finally {
    mock.timers.reset();
    await held.writer.close().catch(() => {});
    core.resetDbInstance();
  }
});

test("a client that reads again just before the grace ends keeps its usage", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  const held = await openHeldStream();
  try {
    mock.timers.tick(2999);
    held.read();
    await held.settle();
    // The queue has room again, but the usage chunk is still on its way.
    mock.timers.tick(1);
    await held.settle();
    await held.writer.write(
      sse({
        ...base,
        choices: [],
        usage: { prompt_tokens: 1234, completion_tokens: 567, total_tokens: 1801 },
      })
    );
    await held.settle();
    const completed = held.completed();
    assert.equal(completed.length, 1);
    assert.equal(completed[0].response.usage?.input_tokens, 1234, "the usage must not be lost");
  } finally {
    mock.timers.reset();
    await held.writer.close().catch(() => {});
    core.resetDbInstance();
  }
});

test("a queue that filled and emptied during the grace does not cost the usage", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  // Little text, so the grace begins with room in the queue.
  const held = await openHeldStream(undefined, 16);
  try {
    const late = { content: "x".repeat(64 * 1024) };
    void held.writer
      .write(sse({ ...base, choices: [{ index: 0, delta: late, finish_reason: null }] }))
      .catch(() => {});
    await held.settle();
    mock.timers.tick(2999);
    held.read();
    await held.settle();
    // Room again when the grace ends, but the usage chunk is still on its way.
    mock.timers.tick(1);
    await held.settle();
    await held.writer.write(
      sse({
        ...base,
        choices: [],
        usage: { prompt_tokens: 1234, completion_tokens: 567, total_tokens: 1801 },
      })
    );
    await held.settle();
    const completed = held.completed();
    assert.equal(completed.length, 1);
    assert.equal(completed[0].response.usage?.input_tokens, 1234, "the usage must not be lost");
  } finally {
    mock.timers.reset();
    await held.writer.close().catch(() => {});
    core.resetDbInstance();
  }
});

test("a held stream still completes when the client reads again and no usage comes", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  const held = await openHeldStream();
  try {
    mock.timers.tick(3000);
    held.read();
    await held.settle();
    mock.timers.tick(3000);
    await held.settle();
    assert.equal(held.completed().length, 0, "that grace began before the client read again");
    mock.timers.tick(3000);
    await held.settle();
    assert.equal(held.completed().length, 1);
  } finally {
    mock.timers.reset();
    await held.writer.close().catch(() => {});
    core.resetDbInstance();
  }
});

test("cancelling a held stream clears the restarted grace timer", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let converted = 0;
  const held = await openHeldStream(() => converted++);
  const mockedSetTimeout = globalThis.setTimeout;
  try {
    mock.timers.tick(3000);
    const before = converted;
    await held.reader.cancel();
    let started = 0;
    globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
      started++;
      return mockedSetTimeout(...args);
    }) as typeof setTimeout;
    mock.timers.tick(6000);
    await held.settle();
    assert.equal(converted, before);
    assert.equal(started, 0, "the grace must not keep starting over on a stream that ended");
  } finally {
    globalThis.setTimeout = mockedSetTimeout;
    mock.timers.reset();
    await held.writer.abort().catch(() => {});
    core.resetDbInstance();
  }
});

test("a client that leaves while the finish chunk is being handled leaves no grace timer behind", async () => {
  mock.timers.enable({ apis: ["setTimeout", "Date"] });
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  void reader.read().catch(() => {});
  const mockedSetTimeout = globalThis.setTimeout;
  let started = 0;
  try {
    await writer.write(
      sse({ ...base, choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }] })
    );
    // Past the yield window, so the transform gives up its turn before it handles the next chunk.
    mock.timers.tick(20);
    void writer
      .write(sse({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }))
      .catch(() => {});
    for (let i = 0; i < 20; i++) await Promise.resolve();
    globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
      started++;
      return mockedSetTimeout(...args);
    }) as typeof setTimeout;
    await reader.cancel();
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 20; j++) await new Promise((r) => setImmediate(r));
      mock.timers.tick(3000);
    }
    assert.equal(started, 0, "an ended stream must not start the grace");
  } finally {
    globalThis.setTimeout = mockedSetTimeout;
    mock.timers.reset();
    await writer.abort().catch(() => {});
    core.resetDbInstance();
  }
});

test("batched output that fills the queue after the grace began does not cost the usage", async () => {
  const previous = process.env.SSE_FRAME_COALESCE_MS;
  process.env.SSE_FRAME_COALESCE_MS = "20";
  mock.timers.enable({ apis: ["setTimeout"] });
  const settle = async () => {
    for (let i = 0; i < 40; i++) await new Promise((r) => setImmediate(r));
  };
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-test",
    body: { input: "hi" },
  });
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  const send = (chunk: object) => void writer.write(sse({ ...base, ...chunk })).catch(() => {});
  const decoder = new TextDecoder();
  let text = "";
  try {
    send({
      choices: [{ index: 0, delta: { role: "assistant", content: "" }, finish_reason: null }],
    });
    text += decoder.decode((await reader.read()).value, { stream: true });
    await settle();
    mock.timers.tick(20);
    await settle();
    // The client stops reading. The batch still holds the output when the grace begins.
    send({ choices: [{ index: 0, delta: { content: "x".repeat(8192) }, finish_reason: null }] });
    send({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] });
    await settle();
    mock.timers.tick(20);
    await settle();
    send({
      choices: [],
      usage: { prompt_tokens: 1234, completion_tokens: 567, total_tokens: 1801 },
    });
    await settle();
    mock.timers.tick(3000);
    await settle();
    void (async () => {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        text += decoder.decode(value, { stream: true });
      }
    })().catch(() => {});
    await settle();
    mock.timers.tick(20);
    await settle();
    const completed = text
      .split("\n")
      .filter((line) => line.startsWith("data:") && line.includes('"type":"response.completed"'))
      .map((line) => JSON.parse(line.slice(5)));
    assert.equal(completed.length, 1);
    assert.equal(completed[0].response.usage?.input_tokens, 1234, "the usage must not be lost");
  } finally {
    mock.timers.reset();
    if (previous === undefined) delete process.env.SSE_FRAME_COALESCE_MS;
    else process.env.SSE_FRAME_COALESCE_MS = previous;
    await writer.close().catch(() => {});
    core.resetDbInstance();
  }
});

test("ending the grace drops the wait in progress", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    let expired = 0;
    const grace = createUsageGrace();
    grace.start({ desiredSize: 1 }, () => expired++);
    grace.end();
    mock.timers.tick(3000);
    assert.equal(expired, 0);
  } finally {
    mock.timers.reset();
  }
});
