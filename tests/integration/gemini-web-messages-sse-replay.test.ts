import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));

function bufferGeminiMessagesReplay(
  stream: ReadableStream<Uint8Array>,
  key: string | null,
  signal: AbortSignal
) {
  return bufferReplay(stream, key, signal, getIdempotencyWindowMs);
}

const harness = await createChatPipelineHarness("gemini-web-messages-sse-replay");
const { getIdempotencyWindowMs } = await import("../../src/lib/idempotencyLayer.ts");
const { GeminiWebExecutor } = await import("../../open-sse/executors/gemini-web.ts");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const { PATCH: patchSettings } = await import("../../src/app/api/settings/route.ts");
const {
  bufferGeminiMessagesReplay: bufferReplay,
  readGeminiMessagesReplay,
  reserveGeminiMessagesReplay,
  trackGeminiMessagesReplayTurn,
} = await import("../../open-sse/handlers/chatCore/geminiMessagesReplay.ts");
const { ANTHROPIC_PING_FRAME } = await import("../../open-sse/utils/earlyStreamKeepalive.ts");
const { wrapReadableStreamWithFinalize } =
  await import("../../open-sse/handlers/chatCore/streamFinalize.ts");
const { acquireTurnExecution, acquireTurnExecutionWithWait } =
  await import("../../open-sse/handlers/chatCore/turnExecutionGuard.ts");
const { observeWaitingMessagesReplay, readIdempotencyResponse } =
  await import("../../open-sse/handlers/chatCore/idempotency.ts");

test.after(async () => {
  await harness.cleanup();
  mock.restoreAll();
});

const requestBody = {
  model: "gweb/gemini-3.1-pro",
  stream: true,
  max_tokens: 128,
  messages: [{ role: "user", content: "Look up the fixture." }],
  tools: [
    {
      name: "lookup",
      description: "Read a disposable fixture.",
      input_schema: { type: "object", properties: { path: { type: "string" } } },
    },
  ],
};

// On a slow machine the cold first request can outlast the early keepalive threshold and the
// default 5 s receipt window. Neither is what the HTTP test below is about.
const HTTP_REPLAY_WINDOW_MS = 60_000;
const earlyPing = new TextDecoder().decode(ANTHROPIC_PING_FRAME);

/** Drop only the pings the route sends while it still waits for the handler's own reply. */
function withoutEarlyPings(wire: string): string {
  let start = 0;
  while (wire.startsWith(earlyPing, start)) start += earlyPing.length;
  return wire.slice(start);
}

function readCompletedTool(wire: string): string {
  const events = wire
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  const tool = events.find((event) => event.content_block?.type === "tool_use")?.content_block;
  assert.equal(tool?.name, "lookup");
  assert.equal(events.at(-1)?.type, "message_stop");
  assert.equal(events.findLast((event) => event.delta?.stop_reason)?.delta.stop_reason, "tool_use");
  return tool.id;
}

test("Messages replays completed Gemini SSE for an authenticated turn", async (t) => {
  await harness.seedConnection("gemini-web", { apiKey: "__Secure-1PSID=offline-test-fixture" });
  const firstCaller = await harness.seedApiKey();
  const anotherCaller = await harness.seedApiKey({ name: "other fixture caller" });
  const noLogCaller = await harness.seedApiKey({ name: "private fixture caller", noLog: true });
  const entered = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  const cancelStarted = Promise.withResolvers<void>();
  let generation = 0;
  let cancelled = false;
  t.mock.method(GeminiWebExecutor.prototype, "execute", async ({ body, model, signal }) => {
    const number = ++generation;
    if (number === 1) {
      entered.resolve();
      await release.promise;
    }
    const prompt = JSON.stringify(body);
    if (!cancelled && prompt.includes("Cancelable turn")) {
      cancelled = true;
      cancelStarted.resolve();
      await new Promise<void>((resolve) => {
        if (signal?.aborted) resolve();
        else signal?.addEventListener("abort", () => resolve(), { once: true });
      });
      return {
        response: new Response('{"error":"Request aborted"}', { status: 499 }),
        url: "http://localhost/fixture",
        headers: {},
        transformedBody: body,
      };
    }
    return {
      response: harness.buildOpenAIToolCallResponse({
        model,
        toolName: "lookup",
        toolCallId: `call_fixture_${number}`,
        argumentsObject: { path: "fixture.txt" },
      }),
      url: "http://localhost/fixture",
      headers: {},
      transformedBody: body,
    };
  });

  async function send({
    authKey = firstCaller.key,
    session = "fixture-session",
    idempotencyKey = "fixture-turn",
    body = requestBody,
    headers = {},
    signal,
  }: {
    authKey?: string | null;
    session?: string;
    idempotencyKey?: string;
    body?: typeof requestBody & { system?: string; streaming?: boolean; non_stream?: boolean };
    headers?: Record<string, string>;
    signal?: AbortSignal;
  } = {}) {
    const request = harness.buildRequest({
      url: "http://localhost/v1/messages",
      authKey,
      headers: {
        "anthropic-version": "2023-06-01",
        "x-claude-code-session-id": session,
        "idempotency-key": idempotencyKey,
        ...headers,
      },
      body,
    });
    const response = await POST(signal ? new Request(request, { signal }) : request, {});
    const replayed = response.headers.get("x-omniroute-idempotent");
    const wire = await response.text();
    return {
      status: response.status,
      type: response.headers.get("content-type"),
      replayed,
      // A replay is compared as sent: a stored ping would be a defect.
      wire: replayed ? wire : withoutEarlyPings(wire),
    };
  }

  await harness.settingsDb.updateSettings({ idempotencyWindowMs: HTTP_REPLAY_WINDOW_MS });
  const first = send();
  await entered.promise;
  const concurrent = send();
  release.resolve();
  const [original, duplicate] = await Promise.all([first, concurrent]);
  const later = await send();
  assert.equal(original.status, 200);
  assert.match(original.type ?? "", /^text\/event-stream/);
  const originalId = readCompletedTool(original.wire);
  assert.equal(generation, 1, "identical retries make one provider generation");
  for (const replay of [duplicate, later]) {
    assert.equal(replay.status, 200);
    assert.equal(replay.replayed, "true");
    assert.match(replay.type ?? "", /^text\/event-stream/);
    assert.equal(replay.wire, original.wire, "the entire Anthropic event sequence is replayed");
    assert.equal(readCompletedTool(replay.wire), originalId);
  }

  const distinct = [
    { authKey: anotherCaller.key },
    { session: "another-session" },
    { body: { ...requestBody, system: "Use the fixture directory." } },
    { idempotencyKey: "deliberate-new-turn" },
    { body: { ...requestBody, model: "gweb/gemini-4-hydrogen" } },
  ];
  for (const options of distinct) {
    const response = await send(options);
    assert.equal(response.status, 200);
    assert.equal(response.replayed, null);
    assert.notEqual(readCompletedTool(response.wire), originalId);
  }
  assert.equal(generation, 6);

  for (const options of [
    { authKey: null },
    { authKey: noLogCaller.key },
    { session: "" },
    { session: "s".repeat(129) },
    { idempotencyKey: "" },
    { idempotencyKey: "k".repeat(257) },
    { headers: { "cache-control": "no-store" } },
    { headers: { "x-omniroute-no-cache": "true" } },
  ]) {
    const before = generation;
    const one = await send(options);
    const two = await send(options);
    assert.equal(one.status, 200);
    assert.equal(two.status, 200);
    assert.equal(two.replayed, null);
    assert.notEqual(readCompletedTool(one.wire), readCompletedTool(two.wire));
    assert.equal(generation - before, 2);
  }

  await t.test("warming a receipt never bypasses newly enabled credential redaction", async () => {
    const options = { idempotencyKey: "credential-policy-turn" };
    const first = await send(options);
    assert.equal((await send(options)).replayed, "true");
    const before = generation;
    const setRedaction = async (credentialRedactionEnabled: boolean) => {
      const response = await patchSettings(
        new Request("http://localhost/api/settings", {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ credentialRedactionEnabled }),
        })
      );
      assert.equal(response.status, 200);
      assert.equal(
        (await harness.settingsDb.getSettings()).credentialRedactionEnabled,
        credentialRedactionEnabled
      );
    };
    await setRedaction(true);
    try {
      const afterToggle = await send(options);
      assert.equal(afterToggle.status, 200);
      assert.equal(afterToggle.replayed, null);
      assert.notEqual(readCompletedTool(afterToggle.wire), readCompletedTool(first.wire));
      assert.equal(generation, before + 1);
    } finally {
      await setRedaction(false);
    }
  });

  await t.test("the normal stream aliases decide which kind of reply is cached", async () => {
    const jsonOptions = {
      idempotencyKey: "explicit-json-alias",
      body: { ...requestBody, non_stream: true },
    };
    const json = await send(jsonOptions);
    const jsonRetry = await send(jsonOptions);
    assert.match(json.type ?? "", /^application\/json/);
    assert.match(jsonRetry.type ?? "", /^application\/json/);
    assert.equal(jsonRetry.replayed, "true");
    assert.equal(jsonRetry.wire, json.wire);

    const sseOptions = {
      idempotencyKey: "explicit-streaming-alias",
      body: { ...requestBody, stream: false, streaming: true },
    };
    const sse = await send(sseOptions);
    const sseRetry = await send(sseOptions);
    assert.match(sse.type ?? "", /^text\/event-stream/);
    assert.match(sseRetry.type ?? "", /^text\/event-stream/);
    assert.equal(sseRetry.replayed, "true");
    assert.equal(sseRetry.wire, sse.wire);
  });

  await t.test("a changed compression directive starts a fresh Messages turn", async () => {
    const options = { idempotencyKey: "compression-directive-turn" };
    const withoutOverride = await send(options);
    const before = generation;
    const disabled = await send({ ...options, headers: { "x-omniroute-compression": "off" } });
    const disabledRetry = await send({
      ...options,
      headers: { "X-OmniRoute-Compression": " off " },
    });
    assert.equal(disabled.status, 200);
    assert.equal(disabled.replayed, null);
    assert.notEqual(readCompletedTool(disabled.wire), readCompletedTool(withoutOverride.wire));
    assert.equal(disabledRetry.replayed, "true");
    assert.equal(disabledRetry.wire, disabled.wire);
    assert.equal(generation, before + 1);
  });

  await t.test(
    "expired receipts held by acquired waiters still use the replay budget",
    async (t) => {
      const pinned: Array<{
        scope: ReturnType<typeof replayContext>;
        key: string;
        release: () => void;
      }> = [];
      const textFrameStart =
        'event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"text":"';
      const textFrameEnd = '"}}\n\n';
      const payloadBytes =
        1024 * 1024 - Buffer.byteLength(toolPrefix + textFrameStart + textFrameEnd + toolTerminal);
      const largeReply =
        toolPrefix + textFrameStart + "x".repeat(payloadBytes) + textFrameEnd + toolTerminal;
      await harness.settingsDb.updateSettings({ idempotencyWindowMs: 1 });
      t.mock.timers.enable({ apis: ["Date"], now: new Date() });
      try {
        for (let index = 0; index < 8; index += 1) {
          const key = replayKey(300 + index);
          const scope = replayContext();
          const wrapRelease = (release: () => void) => trackGeminiMessagesReplayTurn(key, release);
          const original = acquireTurnExecution(key, wrapRelease);
          assert.equal(reserveGeminiMessagesReplay(key), true);
          const duplicate = acquireTurnExecutionWithWait(key, {
            pollMs: 1,
            wrapRelease,
            onWaiting: () => observeWaitingMessagesReplay(key, scope),
          });
          try {
            const buffered = bufferGeminiMessagesReplay(
              new Response(largeReply).body!,
              key,
              new AbortController().signal
            );
            assert.equal((await new Response(buffered).arrayBuffer()).byteLength, 1024 * 1024);
            t.mock.timers.tick(2);
            assert.equal(readGeminiMessagesReplay(key), null);
          } finally {
            original.release();
          }
          const waiter = await duplicate;
          assert.equal(waiter.acquired, true);
          pinned.push({ key, scope, release: waiter.release });
        }

        const before = generation;
        const options = { authKey: anotherCaller.key, idempotencyKey: "replay-capacity-turn" };
        const overflow = await send(options);
        assert.equal(overflow.status, 200);
        assert.equal(overflow.replayed, null);
        const overflowTool = readCompletedTool(overflow.wire);
        assert.equal(generation, before + 1);

        const pinnedTurn = pinned.pop()!;
        try {
          const receipt = await readIdempotencyResponse(pinnedTurn.key, pinnedTurn.scope);
          assert.equal((await receipt?.response.arrayBuffer())?.byteLength, 1024 * 1024);
        } finally {
          pinnedTurn.release();
        }
        await harness.settingsDb.updateSettings({ idempotencyWindowMs: HTTP_REPLAY_WINDOW_MS });
        const next = await send(options);
        assert.equal(next.status, 200);
        assert.equal(next.replayed, null);
        assert.notEqual(readCompletedTool(next.wire), overflowTool);
        assert.equal(generation, before + 2);
        const replay = await send(options);
        assert.equal(replay.replayed, "true");
        assert.equal(replay.wire, next.wire);
      } finally {
        for (const waiter of pinned) waiter.release();
        t.mock.timers.reset();
        await harness.settingsDb.updateSettings({ idempotencyWindowMs: HTTP_REPLAY_WINDOW_MS });
      }
    }
  );

  const controller = new AbortController();
  const cancelOptions = {
    body: { ...requestBody, messages: [{ role: "user", content: "Cancelable turn" }] },
    idempotencyKey: "cancel-fixture-turn",
  };
  const pending = send({ ...cancelOptions, signal: controller.signal });
  await cancelStarted.promise;
  controller.abort();
  const interrupted = await pending;
  assert.equal(interrupted.status, 499);
  assert.doesNotMatch(interrupted.wire, /content_block_start/);
  const afterAbort = await send(cancelOptions);
  assert.equal(afterAbort.status, 200);
  assert.equal(afterAbort.replayed, null);
  const afterCompleted = await send(cancelOptions);
  assert.equal(afterCompleted.replayed, "true");
  assert.equal(afterCompleted.wire, afterAbort.wire);
});

const encoder = new TextEncoder();
const toolPrefix = [
  'event: message_start\ndata: {"type":"message_start"}\n\n',
  'event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"fixture","name":"lookup","input":{}}}\n\n',
  'event: content_block_stop\ndata: {"type":"content_block_stop","index":0}\n\n',
].join("");
const toolTerminal = [
  'event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"tool_use"}}\n\n',
  'event: message_stop\ndata: {"type":"message_stop"}\n\n',
].join("");
const toolWire = toolPrefix + toolTerminal;

function replayKey(index: number): string {
  return `gemini-messages-sse:${index.toString(16).padStart(64, "0")}`;
}

function controlledStream() {
  let controller!: ReadableStreamDefaultController<Uint8Array>;
  const cancelled = Promise.withResolvers<void>();
  const stream = new ReadableStream<Uint8Array>({
    start(value) {
      controller = value;
    },
    cancel() {
      cancelled.resolve();
    },
  });
  return { stream, controller, cancelled: cancelled.promise };
}

function captureReservedReplay(
  stream: ReadableStream<Uint8Array>,
  key: string,
  signal: AbortSignal
) {
  const owner = acquireTurnExecution(key, (release) => trackGeminiMessagesReplayTurn(key, release));
  assert.equal(owner.acquired, true);
  assert.equal(reserveGeminiMessagesReplay(key), true);
  return wrapReadableStreamWithFinalize(
    bufferGeminiMessagesReplay(stream, key, signal),
    owner.release
  );
}

test("a completed receipt exists before a tool frame can be read", async () => {
  const key = replayKey(1);
  const { stream, controller } = controlledStream();
  const buffered = captureReservedReplay(stream, key, new AbortController().signal);
  const reader = buffered.getReader();
  const firstRead = reader.read();

  controller.enqueue(encoder.encode(toolPrefix));
  assert.equal(readGeminiMessagesReplay(key), null);
  controller.enqueue(encoder.encode(toolTerminal));
  controller.close();

  const first = await firstRead;
  assert.equal(new TextDecoder().decode(first.value), toolWire);
  assert.equal(await readGeminiMessagesReplay(key)?.text(), toolWire);
  await reader.cancel();
  assert.equal(await readGeminiMessagesReplay(key)?.text(), toolWire);
});

test("cancelled or failed partial tool frames leave no executable output or receipt", async () => {
  const abortedKey = replayKey(2);
  const { stream, controller, cancelled } = controlledStream();
  const abort = new AbortController();
  const buffered = captureReservedReplay(stream, abortedKey, abort.signal);
  controller.enqueue(encoder.encode(toolPrefix));
  abort.abort();
  await buffered.cancel();
  await cancelled;
  assert.equal(readGeminiMessagesReplay(abortedKey), null);

  const errorFrame =
    'event: error\ndata: {"type":"error","error":{"type":"api_error","message":"Fixture failure"}}\n\n';
  const failedKey = replayKey(3);
  const failed = captureReservedReplay(
    new Response(toolPrefix + errorFrame).body!,
    failedKey,
    new AbortController().signal
  );
  assert.equal(await new Response(failed).text(), errorFrame);
  assert.equal(readGeminiMessagesReplay(failedKey), null);

  const incompleteKey = replayKey(4);
  for (const partial of [toolPrefix, toolWire.slice(0, -5)]) {
    const incomplete = captureReservedReplay(
      new Response(partial).body!,
      incompleteKey,
      new AbortController().signal
    );
    const reply = await new Response(incomplete).text();
    assert.match(reply, /^event: error/);
    assert.doesNotMatch(reply, /content_block_start/);
    assert.equal(readGeminiMessagesReplay(incompleteKey), null);
  }
});

function replayContext() {
  return {
    provider: "gemini-web",
    model: "gemini-3.1-pro",
    effectiveServiceTier: undefined,
    startTime: Date.now(),
    log: undefined,
    geminiMessages: { disabled: false, forcedConnectionId: null, isPrivate: async () => false },
  };
}

test("an existing turn waiter can replay its own receipt after the shared window expires", async (t) => {
  const key = replayKey(10);
  const scope = replayContext();
  await harness.settingsDb.updateSettings({ idempotencyWindowMs: 1 });
  t.mock.timers.enable({ apis: ["Date"], now: new Date() });
  const held = acquireTurnExecution(key, (release) => trackGeminiMessagesReplayTurn(key, release));
  assert.equal(held.acquired, true);
  assert.equal(reserveGeminiMessagesReplay(key), true);
  try {
    let observing = false;
    const duplicate = acquireTurnExecutionWithWait(key, {
      pollMs: 25,
      timeoutMs: 500,
      onWaiting() {
        observing = true;
        return observeWaitingMessagesReplay(key, scope);
      },
    });
    assert.equal(observing, true);
    const buffered = bufferGeminiMessagesReplay(
      new Response(toolWire).body!,
      key,
      new AbortController().signal
    );
    assert.equal(await new Response(buffered).text(), toolWire);
    t.mock.timers.tick(2);
    assert.equal(readGeminiMessagesReplay(key), null);
    held.release();
    const waiting = await duplicate;
    assert.equal(waiting.acquired, true);
    try {
      const completed = await readIdempotencyResponse(key, scope);
      assert.equal(await completed?.response.text(), toolWire);
    } finally {
      waiting.release();
    }
  } finally {
    held.release();
    t.mock.timers.reset();
    await harness.settingsDb.updateSettings({ idempotencyWindowMs: 5000 });
  }
});

test("staggered waiters share one completed replacement after an aborted turn", async (t) => {
  const key = replayKey(11);
  const firstContext = replayContext();
  const laterContext = replayContext();
  const wrapRelease = (release: () => void) => trackGeminiMessagesReplayTurn(key, release);
  await harness.settingsDb.updateSettings({ idempotencyWindowMs: 1 });
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: new Date() });
  const original = acquireTurnExecution(key, wrapRelease);
  assert.equal(reserveGeminiMessagesReplay(key), true);
  const first = acquireTurnExecutionWithWait(key, {
    pollMs: 100,
    timeoutMs: 500,
    wrapRelease,
    onWaiting: () => observeWaitingMessagesReplay(key, firstContext),
  });
  const later = acquireTurnExecutionWithWait(key, {
    pollMs: 200,
    timeoutMs: 500,
    wrapRelease,
    onWaiting: () => observeWaitingMessagesReplay(key, laterContext),
  });
  try {
    const abort = new AbortController();
    const { stream, controller, cancelled } = controlledStream();
    const partial = bufferGeminiMessagesReplay(stream, key, abort.signal);
    controller.enqueue(encoder.encode(toolPrefix));
    abort.abort();
    await partial.cancel();
    await cancelled;
    original.release();

    t.mock.timers.tick(100);
    const replacement = await first;
    assert.equal(replacement.acquired, true);
    try {
      assert.equal(await readIdempotencyResponse(key, firstContext), null);
      assert.equal(reserveGeminiMessagesReplay(key), true);
      const buffered = bufferGeminiMessagesReplay(
        new Response(toolWire).body!,
        key,
        new AbortController().signal
      );
      assert.equal(await new Response(buffered).text(), toolWire);
    } finally {
      replacement.release();
    }

    t.mock.timers.tick(100);
    assert.equal(readGeminiMessagesReplay(key), null);
    const waiter = await later;
    assert.equal(waiter.acquired, true);
    try {
      const receipt = await readIdempotencyResponse(key, laterContext);
      assert.equal(await receipt?.response.text(), toolWire);
      assert.equal(await readIdempotencyResponse(key, replayContext()), null);
    } finally {
      waiter.release();
    }
  } finally {
    original.release();
    t.mock.timers.reset();
    await harness.settingsDb.updateSettings({ idempotencyWindowMs: 5000 });
  }
});

test("a released producer cannot give its completed bytes to a replacement turn", async () => {
  const key = replayKey(12);
  const wrapRelease = (release: () => void) => trackGeminiMessagesReplayTurn(key, release);
  const first = acquireTurnExecution(key, wrapRelease);
  assert.equal(first.acquired, true);
  assert.equal(reserveGeminiMessagesReplay(key), true);
  const stopWaiting = observeWaitingMessagesReplay(key, replayContext());
  assert.ok(stopWaiting);
  const delayed = controlledStream();
  const signal = new AbortController().signal;
  const oldOutput = new Response(bufferGeminiMessagesReplay(delayed.stream, key, signal)).text();
  first.release();
  const replacement = acquireTurnExecution(key, wrapRelease);
  try {
    assert.equal(replacement.acquired, true);
    assert.equal(reserveGeminiMessagesReplay(key), true);
    delayed.controller.enqueue(encoder.encode(toolWire));
    delayed.controller.close();
    assert.equal(await oldOutput, "");
    assert.equal(readGeminiMessagesReplay(key), null);
  } finally {
    replacement.release();
    stopWaiting();
  }
});

test("replay storage is short-lived and enforces reply, entry and aggregate byte limits", async (t) => {
  const signal = new AbortController().signal;
  async function record(index: number, reply: string): Promise<string> {
    const buffered = captureReservedReplay(new Response(reply).body!, replayKey(index), signal);
    return new Response(buffered).text();
  }

  const oversized = await record(5, toolPrefix + "x".repeat(1024 * 1024));
  assert.match(oversized, /^event: error/);
  assert.doesNotMatch(oversized, /content_block_start/);
  assert.equal(readGeminiMessagesReplay(replayKey(5)), null);

  for (let index = 100; index <= 164; index++) await record(index, toolWire);
  assert.equal(readGeminiMessagesReplay(replayKey(100)), null);
  assert.ok(readGeminiMessagesReplay(replayKey(164)));

  const largeEvent = `event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"text":"${"x".repeat(980 * 1024)}"}}\n\n`;
  for (let index = 200; index <= 208; index++) {
    await record(index, toolPrefix + largeEvent + toolTerminal);
  }
  assert.equal(readGeminiMessagesReplay(replayKey(200)), null);
  assert.ok(readGeminiMessagesReplay(replayKey(208)));

  // Advancing only the wall clock makes the read-time expiry proof independent of the sweep.
  t.mock.timers.enable({ apis: ["Date"], now: new Date() });
  t.mock.timers.tick(60_001);
  assert.equal(readGeminiMessagesReplay(replayKey(208)), null);
});
