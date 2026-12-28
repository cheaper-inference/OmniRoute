/**
 * A client that stops reading must not make an idle clock cut the response.
 *
 * With the client-facing queue capped in bytes, a client that is not reading holds back the
 * whole pipeline: nothing more is asked of the provider, so no chunk arrives to restart the
 * clocks. That wait is the client's, not provider silence. Three clocks watch for silence: the
 * byte-stall watchdog (both SSE_STALL_WATCHDOG modes), the no-output watchdog, and the idle
 * check inside createSSEStream. Each one must wait while the client holds the stream, and must
 * still end a provider that really went quiet.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";

const core = await import("../../src/lib/db/core.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");
const { createPassthroughStreamWithLogger, createSSETransformStreamWithLogger } =
  await import("../../open-sse/utils/stream.ts");
const { createByteLengthQueueStrategies } =
  await import("../../open-sse/utils/byteQueueStrategy.ts");
const { STREAM_IDLE_TIMEOUT_MS } = await import("../../open-sse/config/constants.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => core.resetDbInstance());

const encoder = new TextEncoder();
const STALL_MS = 600_000;
// Interval mode checks every 5 s, and the createSSEStream check runs every 10 s.
const CHECK_SLACK_MS = 10_001;
const MODES = ["timer", "interval"] as const;
type Mode = (typeof MODES)[number];

const chatFrame = (content: string) =>
  `data: ${JSON.stringify({
    id: "c1",
    object: "chat.completion.chunk",
    model: "m",
    choices: [{ index: 0, delta: { content } }],
  })}\n\n`;
// About 200 KiB: far more than every queue between the provider and the client can hold.
const FRAMES = Array.from({ length: 200 }, (_, i) => chatFrame(`<${i}>` + "x".repeat(1024)));
const DONE = "data: [DONE]\n\n";

/** A provider that sends `frames` as fast as it is asked, then ends or goes silent. */
function provider(frames: string[], ending: "close" | "silent") {
  const state = { sent: 0, cancelled: false };
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        if (state.sent < frames.length) {
          controller.enqueue(encoder.encode(frames[state.sent++]));
          return;
        }
        if (ending === "close") controller.close();
        else return new Promise<void>(() => {});
      },
      cancel() {
        state.cancelled = true;
      },
    },
    { highWaterMark: 0 }
  );
  return { state, response: new Response(body) };
}

function controllerWithLog(extra: Record<string, unknown> = {}) {
  const errors: string[] = [];
  const disconnects: string[] = [];
  const controller = createStreamController({
    onError(event: { message: string }) {
      errors.push(event.message);
      return true;
    },
    onDisconnect(event: { reason: string }) {
      disconnects.push(event.reason);
    },
    ...extra,
  });
  return { controller, errors, disconnects };
}

function withMode<T>(mode: Mode, fn: () => T): T {
  const saved = process.env.SSE_STALL_WATCHDOG;
  process.env.SSE_STALL_WATCHDOG = mode;
  try {
    return fn();
  } finally {
    if (saved === undefined) delete process.env.SSE_STALL_WATCHDOG;
    else process.env.SSE_STALL_WATCHDOG = saved;
  }
}

const passthrough = () =>
  new TransformStream<Uint8Array, Uint8Array>(
    undefined,
    ...createByteLengthQueueStrategies(16 * 1024)
  );

/** Let the pipeline run until it has nothing left to do. Only the mocked clock moves timers. */
async function settle() {
  for (let i = 0; i < 400; i++) await new Promise<void>((resolve) => setImmediate(resolve));
}

/** Read in the background, so a test can move the clock while a read is waiting. */
function drain(reader: ReadableStreamDefaultReader<Uint8Array>) {
  const decoder = new TextDecoder();
  const result = { text: "", done: false };
  void (async () => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      result.text += decoder.decode(value, { stream: true });
    }
    result.done = true;
  })();
  return result;
}

function useFakeClock(t: TestContext) {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval", "Date"] });
}

for (const mode of MODES) {
  const open = (
    upstream: ReturnType<typeof provider>,
    log: ReturnType<typeof controllerWithLog>,
    opts: Record<string, number> = {}
  ) =>
    withMode(mode, () =>
      pipeWithDisconnect(upstream.response, passthrough(), log.controller, {
        stallTimeoutMs: STALL_MS,
        activeTimeoutMs: 0,
        ...opts,
      })
    );

  test(`${mode}: a client that stops reading past the stall budget still gets the whole response`, async (t) => {
    useFakeClock(t);
    const upstream = provider([...FRAMES, DONE], "close");
    const log = controllerWithLog();
    const reader = open(upstream, log).getReader();
    await settle();
    assert.ok(upstream.state.sent < FRAMES.length, "the client is holding the provider back");

    t.mock.timers.tick(STALL_MS * 3);
    await settle();
    assert.deepEqual(log.errors, [], "waiting for the client is not provider silence");
    assert.equal(upstream.state.cancelled, false);

    const result = drain(reader);
    await settle();
    assert.equal(result.done, true);
    assert.equal(result.text, FRAMES.join("") + DONE);
    assert.deepEqual(log.errors, []);
  });

  test(`${mode}: a provider that goes silent while the client reads is still cut`, async (t) => {
    useFakeClock(t);
    const upstream = provider(FRAMES.slice(0, 3), "silent");
    const log = controllerWithLog();
    const result = drain(open(upstream, log).getReader());
    await settle();

    t.mock.timers.tick(STALL_MS - 1);
    await settle();
    assert.deepEqual(log.errors, [], "not before the budget");
    t.mock.timers.tick(CHECK_SLACK_MS);
    await settle();
    assert.deepEqual(log.errors, ["stream stall timeout"]);
    assert.equal(result.done, true);
    assert.match(result.text, /stream stall timeout/);
    assert.equal(log.controller.signal.aborted, true);
  });

  test(`${mode}: a zero-size client queue is not mistaken for a held client`, async (t) => {
    useFakeClock(t);
    const upstream = provider(FRAMES.slice(0, 1), "silent");
    const log = controllerWithLog();
    const reader = open(upstream, log, { highWaterMark: 0 }).getReader();
    // The client took everything there is. The queue is empty, yet it has no room to report.
    await reader.read();
    await settle();
    t.mock.timers.tick(STALL_MS + CHECK_SLACK_MS);
    await settle();
    assert.deepEqual(log.errors, ["stream stall timeout"]);
  });

  test(`${mode}: the stall budget starts over when a held client reads again`, async (t) => {
    useFakeClock(t);
    const upstream = provider(FRAMES, "silent");
    const log = controllerWithLog();
    const reader = open(upstream, log).getReader();
    await settle();
    t.mock.timers.tick(STALL_MS * 2);
    await settle();
    assert.deepEqual(log.errors, []);

    // The client catches up; from here on it is the provider that has nothing to send.
    const result = drain(reader);
    await settle();
    assert.ok(
      result.text.startsWith(FRAMES.join("")),
      "everything sent before the silence arrived"
    );
    t.mock.timers.tick(STALL_MS - 1);
    await settle();
    assert.deepEqual(log.errors, [], "the budget is a full one");
    t.mock.timers.tick(CHECK_SLACK_MS);
    await settle();
    assert.deepEqual(log.errors, ["stream stall timeout"]);
    assert.equal(result.done, true);
  });

  test(`${mode}: no clock runs again after the provider finished behind a held client`, async (t) => {
    useFakeClock(t);
    // Enough to fill the client queue, little enough for the rest to fit behind it.
    const frames = [...FRAMES.slice(0, 20), DONE];
    const upstream = provider(frames, "close");
    const log = controllerWithLog();
    const reader = open(upstream, log).getReader();
    await settle();
    assert.equal(upstream.state.sent, frames.length, "the provider is done");

    t.mock.timers.tick(STALL_MS * 3);
    await settle();
    // Resume, then stop again right before the end.
    await reader.read();
    await settle();
    t.mock.timers.tick(STALL_MS * 3);
    await settle();
    assert.deepEqual(log.errors, []);
    const result = drain(reader);
    await settle();
    assert.equal(result.done, true);
    assert.deepEqual(log.errors, []);
  });

  test(`${mode}: a client that leaves while holding the stream releases the provider`, async (t) => {
    useFakeClock(t);
    const upstream = provider(FRAMES, "silent");
    const log = controllerWithLog();
    const reader = open(upstream, log).getReader();
    await settle();
    await reader.cancel("client_closed");
    await settle();
    assert.equal(upstream.state.cancelled, true);
    assert.deepEqual(log.disconnects, ["client_closed"]);

    t.mock.timers.tick(STALL_MS * 3);
    await settle();
    assert.deepEqual(log.errors, [], "no late stall for a request that already ended");
  });

  test(`${mode}: an aborted request releases a held provider and stops the clock`, async (t) => {
    useFakeClock(t);
    const abort = new AbortController();
    const upstream = provider(FRAMES, "silent");
    const log = controllerWithLog({ clientAbortSignal: abort.signal });
    const reader = open(upstream, log).getReader();
    await settle();
    abort.abort();
    await settle();
    assert.equal(log.disconnects.length, 1);
    const result = drain(reader);
    await settle();
    assert.equal(result.done, true);
    assert.equal(upstream.state.cancelled, true);

    t.mock.timers.tick(STALL_MS * 3);
    await settle();
    assert.deepEqual(log.errors, []);
  });

  test(`${mode}: the total lifetime cap still ends a stream the client never resumes`, async (t) => {
    useFakeClock(t);
    const upstream = provider(FRAMES, "silent");
    const log = controllerWithLog();
    open(upstream, log, { activeTimeoutMs: STALL_MS * 2 });
    await settle();
    t.mock.timers.tick(STALL_MS * 2);
    await settle();
    assert.deepEqual(log.errors, ["stream active timeout"]);
    assert.equal(log.controller.signal.aborted, true);
  });
}

// ── No-output watchdog ──────────────────────────────────────────────────────

const CONTENT_STALL_MS = 80_000;
const responsesFrame = (payload: Record<string, unknown>) =>
  `event: ${payload.type}\ndata: ${JSON.stringify(payload)}\n\n`;
// Responses providers echo the instructions and tools here, so one frame can fill the queue.
// Several are needed to fill every queue ahead of the first output.
const LIFECYCLE = ["response.created", ...Array<string>(7).fill("response.in_progress")].map(
  (type) => responsesFrame({ type, response: { id: "r1", instructions: "i".repeat(40 * 1024) } })
);
const PING = responsesFrame({ type: "response.in_progress", response: { id: "r1" } });

const openResponses = (
  upstream: ReturnType<typeof provider>,
  log: ReturnType<typeof controllerWithLog>
) =>
  pipeWithDisconnect(upstream.response, passthrough(), log.controller, {
    stallTimeoutMs: STALL_MS,
    activeTimeoutMs: 0,
    contentStallTimeoutMs: CONTENT_STALL_MS,
  });

test("a client that stops reading before the first output is not cut as a silent model", async (t) => {
  useFakeClock(t);
  const frames = [
    ...LIFECYCLE,
    responsesFrame({ type: "response.output_text.delta", item_id: "m1", delta: "hello" }),
    responsesFrame({
      type: "response.completed",
      response: { id: "r1", status: "completed", output: [] },
    }),
  ];
  const upstream = provider(frames, "close");
  const log = controllerWithLog({ clientResponseFormat: FORMATS.OPENAI_RESPONSES });
  const reader = openResponses(upstream, log).getReader();
  await settle();
  assert.ok(upstream.state.sent < LIFECYCLE.length, "the output is still behind the held queue");
  t.mock.timers.tick(CONTENT_STALL_MS * 3);
  await settle();
  assert.deepEqual(log.errors, []);

  const result = drain(reader);
  await settle();
  assert.equal(result.done, true);
  assert.equal(result.text, frames.join(""));
  assert.deepEqual(log.errors, []);
});

test("a model that never says anything is still cut after the client reads again", async (t) => {
  useFakeClock(t);
  const upstream = provider([...LIFECYCLE, PING], "silent");
  const log = controllerWithLog({ clientResponseFormat: FORMATS.OPENAI_RESPONSES });
  const reader = openResponses(upstream, log).getReader();
  await settle();
  t.mock.timers.tick(CONTENT_STALL_MS * 2);
  await settle();
  assert.deepEqual(log.errors, []);

  const result = drain(reader);
  await settle();
  t.mock.timers.tick(CONTENT_STALL_MS - 1);
  await settle();
  assert.deepEqual(log.errors, []);
  t.mock.timers.tick(1);
  await settle();
  assert.equal(log.errors.length, 1);
  assert.match(log.errors[0], /^stream content stall/);
  assert.equal(result.done, true);
});

// ── createSSEStream idle check, wired as in production ──────────────────────

function openSse(
  upstream: ReturnType<typeof provider>,
  log: ReturnType<typeof controllerWithLog>,
  failures: string[],
  opts: Record<string, number>
) {
  const transform = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "m",
    null,
    { messages: [{ role: "user", content: "hi" }] },
    null,
    null,
    (failure: { code?: string }) => {
      failures.push(String(failure.code));
      return true;
    }
  );
  return pipeWithDisconnect(upstream.response, transform, log.controller, {
    activeTimeoutMs: 0,
    ...opts,
  });
}

for (const [name, opts] of [
  ["with every default clock", {}],
  ["with only the transform's own idle check", { stallTimeoutMs: 0 }],
] as const) {
  test(`a held client keeps the whole response ${name}`, async (t) => {
    useFakeClock(t);
    const upstream = provider([...FRAMES, DONE], "close");
    const log = controllerWithLog();
    const failures: string[] = [];
    const reader = openSse(upstream, log, failures, opts).getReader();
    await settle();
    assert.ok(upstream.state.sent < FRAMES.length);
    t.mock.timers.tick(STREAM_IDLE_TIMEOUT_MS * 2);
    await settle();
    assert.deepEqual([log.errors, failures], [[], []]);

    const result = drain(reader);
    await settle();
    assert.equal(result.done, true);
    for (let i = 0; i < FRAMES.length; i++) assert.ok(result.text.includes(`<${i}>`), `frame ${i}`);
    assert.match(result.text, /\[DONE\]\s*$/);
    assert.deepEqual([log.errors, failures], [[], []]);
  });
}

test("a provider that dies behind a held client is still cut", async (t) => {
  useFakeClock(t);
  // Fills the client queue and leaves room behind it, so more is still being asked for.
  const upstream = provider(FRAMES.slice(0, 20), "silent");
  const log = controllerWithLog();
  const failures: string[] = [];
  const reader = openSse(upstream, log, failures, {}).getReader();
  await settle();
  assert.equal(upstream.state.sent, 20);
  t.mock.timers.tick(STREAM_IDLE_TIMEOUT_MS + CHECK_SLACK_MS);
  await settle();
  assert.deepEqual(failures, ["stream_idle_timeout"]);
  assert.equal(upstream.state.cancelled, true, "the provider is released without a client read");
  const result = drain(reader);
  await settle();
  assert.equal(result.done, true);
});

test("the transform's idle check still ends a provider that went silent", async (t) => {
  useFakeClock(t);
  const upstream = provider(FRAMES.slice(0, 3), "silent");
  const log = controllerWithLog();
  const failures: string[] = [];
  const result = drain(openSse(upstream, log, failures, { stallTimeoutMs: 0 }).getReader());
  await settle();
  t.mock.timers.tick(STREAM_IDLE_TIMEOUT_MS - 1);
  await settle();
  assert.deepEqual(failures, []);
  t.mock.timers.tick(CHECK_SLACK_MS);
  await settle();
  assert.deepEqual(failures, ["stream_idle_timeout"]);
  assert.equal(result.done, true);
});

test("the transform's idle check still ends a silent provider after a hold", async (t) => {
  useFakeClock(t);
  const upstream = provider(FRAMES, "silent");
  const log = controllerWithLog();
  const failures: string[] = [];
  const reader = openSse(upstream, log, failures, { stallTimeoutMs: 0 }).getReader();
  await settle();
  t.mock.timers.tick(STREAM_IDLE_TIMEOUT_MS * 2);
  await settle();
  assert.deepEqual(failures, []);
  const result = drain(reader);
  await settle();
  t.mock.timers.tick(STREAM_IDLE_TIMEOUT_MS - 1);
  await settle();
  assert.deepEqual(failures, []);
  t.mock.timers.tick(CHECK_SLACK_MS);
  await settle();
  assert.deepEqual(failures, ["stream_idle_timeout"]);
  assert.equal(result.done, true);
});

test("a pause at any point of the response does not cost a Responses client its usage", async (t) => {
  useFakeClock(t);
  const chunk = (fields: object) =>
    `data: ${JSON.stringify({ id: "c1", object: "chat.completion.chunk", model: "m", ...fields })}\n\n`;
  const frames = [
    ...FRAMES.slice(0, 20),
    chunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
    chunk({
      choices: [],
      usage: { prompt_tokens: 1234, completion_tokens: 567, total_tokens: 1801 },
    }),
    DONE,
  ];
  const lost: number[] = [];
  let pausedAt = 1;
  for (let finished = false; !finished; pausedAt++) {
    const transform = createSSETransformStreamWithLogger(
      FORMATS.OPENAI,
      FORMATS.OPENAI_RESPONSES,
      "openai",
      null,
      null,
      "m",
      null,
      { model: "m", input: "hi" }
    );
    const reader = pipeWithDisconnect(
      provider(frames, "close").response,
      transform,
      controllerWithLog({ clientResponseFormat: FORMATS.OPENAI_RESPONSES }).controller,
      { stallTimeoutMs: STALL_MS, activeTimeoutMs: 0 }
    ).getReader();
    const decoder = new TextDecoder();
    let text = "";
    for (let reads = 1; ; reads++) {
      const { done, value } = await reader.read();
      if (done) {
        finished = reads <= pausedAt;
        break;
      }
      text += decoder.decode(value, { stream: true });
      if (reads !== pausedAt) continue;
      await settle();
      t.mock.timers.tick(5_000);
      await settle();
    }
    const completed = text
      .split("\n")
      .filter((line) => line.startsWith("data:") && line.includes('"type":"response.completed"'))
      .map((line) => JSON.parse(line.slice(5)));
    assert.equal(completed.length, 1);
    if (completed[0].response.usage?.input_tokens !== 1234) lost.push(pausedAt);
  }
  assert.ok(pausedAt > 10, "the pause was tried at many points");
  assert.deepEqual(lost, [], "reads after which a 5 s pause lost the usage");
});

/** A Responses client on a Chat provider that ends its output, then sends no usage and stays open. */
function openWithoutUsage(log: ReturnType<typeof controllerWithLog>, activeTimeoutMs: number) {
  const finish = `data: ${JSON.stringify({
    id: "c1",
    object: "chat.completion.chunk",
    model: "m",
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
  })}\n\n`;
  const upstream = provider([...FRAMES.slice(0, 20), finish], "silent");
  const transform = createSSETransformStreamWithLogger(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "openai",
    null,
    null,
    "m",
    null,
    { model: "m", input: "hi" }
  );
  const stream = pipeWithDisconnect(upstream.response, transform, log.controller, {
    stallTimeoutMs: STALL_MS,
    activeTimeoutMs,
  });
  return { upstream, reader: stream.getReader() };
}

test("a client that never reads again is still ended by the lifetime cap while usage is awaited", async (t) => {
  useFakeClock(t);
  const log = controllerWithLog();
  const capMs = 1_260_000;
  const { upstream, reader } = openWithoutUsage(log, capMs);
  await reader.read();
  await settle();
  for (let elapsed = 3_000; elapsed < capMs; elapsed += 3_000) t.mock.timers.tick(3_000);
  await settle();
  assert.deepEqual(log.errors, [], "nothing ends it before the cap");
  t.mock.timers.tick(3_000);
  await settle();
  assert.equal(log.errors.length, 1);
  assert.match(log.errors[0], /stream active timeout/);
  assert.equal(upstream.state.cancelled, true);

  let started = 0;
  const mockedSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
    started++;
    return mockedSetTimeout(...args);
  }) as typeof setTimeout;
  try {
    t.mock.timers.tick(60_000);
    await settle();
  } finally {
    globalThis.setTimeout = mockedSetTimeout;
  }
  assert.equal(started, 0, "no wait keeps starting over after the cap ended the stream");
});

test("a client that keeps stopping and reading still gets its completion when no usage comes", async (t) => {
  useFakeClock(t);
  const log = controllerWithLog();
  const { reader } = openWithoutUsage(log, 1_260_000);
  const decoder = new TextDecoder();
  let text = "";
  let reads = 0;
  let pending: Promise<void> | null = null;
  // One read, then two seconds without reading, over and over.
  for (let turn = 0; turn < 100 && !text.includes('"type":"response.completed"'); turn++) {
    pending ??= reader.read().then(({ value }) => {
      if (value) text += decoder.decode(value, { stream: true });
      reads++;
      pending = null;
    });
    await settle();
    t.mock.timers.tick(2_000);
  }
  await settle();
  assert.ok(reads > 5, "the queue filled and emptied several times");
  assert.equal(text.match(/^event: response\.completed$/gm)?.length, 1);
  assert.deepEqual(log.errors, [], "it completed by itself, before any timeout");
});
