import { test, mock } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import WebSocket from "ws";
import {
  MuseSparkWebExecutor,
  __resetMuseSparkConversationCacheForTesting,
  __setMuseSparkFreshTokenFetcherForTesting,
  __setMuseSparkWebSocketForTesting,
} from "../../open-sse/executors/muse-spark-web.ts";

// The browser pool is never reached: a failed fresh-token fetch makes the executor use the static token.
__setMuseSparkFreshTokenFetcherForTesting(async () => ({ ok: false as const, error: "test" }));
test.after(() => __setMuseSparkFreshTokenFetcherForTesting(undefined));

function makeInput(connectionId: string) {
  return {
    model: "muse-spark-thinking",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {
      apiKey: "ecto_1_sess=test123",
      connectionId,
      providerSpecificData: { authorization: "ecto1:test-auth-token" },
    },
    signal: null,
    log: null,
  } as unknown as Parameters<MuseSparkWebExecutor["execute"]>[0];
}

// A scripted socket: the test drives onopen / onmessage / onclose by hand.
type ScriptedWsInstance = {
  readyState: number;
  onopen: () => void;
  onmessage: (event: { data: unknown }) => void;
  onclose: (event: { code: number }) => void;
};

function scriptedSocket() {
  const state = { ws: null as unknown as ScriptedWsInstance, ready: Promise.resolve() };
  let markReady!: () => void;
  state.ready = new Promise<void>((resolve) => (markReady = resolve));
  class ScriptedWs {
    readyState = 0;
    onopen = () => {};
    onmessage = (_event: { data: unknown }) => {};
    onclose = (_event: { code: number }) => {};
    onerror = () => {};
    constructor() {
      state.ws = this;
      markReady();
    }
    send() {}
    close() {}
  }
  return { state, ScriptedWs };
}

const fullFrame = (text: string) =>
  JSON.stringify({
    type: "full",
    response: { sections: [{ view_model: { primitive: { text } } }] },
  });
const patchFrame = (value: string) =>
  JSON.stringify({
    type: "patch",
    operations: [{ op: "delta", path: "/sections/0/view_model/primitive/text", value }],
  });

async function withStubbedFetch<T>(fn: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response("{}", { status: 200 })) as typeof fetch;
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("muse-spark-web: a turn that keeps streaming past 30 s in total is not timed out", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-idle"));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      state.ws.onmessage({ data: fullFrame("A") });
      for (const part of ["B", "C", "D", "E"]) {
        mock.timers.tick(10_000); // a frame every 10 s, 40 s in total
        await new Promise((resolve) => setImmediate(resolve));
        state.ws.onmessage({ data: patchFrame(part) });
      }
      state.ws.onclose({ code: 1000 });
      const result = await pending;
      const body = await result.response.json();
      assert.equal(result.response.status, 200, JSON.stringify(body).slice(0, 200));
      assert.match(JSON.stringify(body), /ABCDE/);
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web: a full snapshot without the final response still times out 30 s after the last frame", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-silent"));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      // A typed `full` event can still be followed by more answer text; only the
      // untyped final response snapshot means the turn is complete.
      state.ws.onmessage({ data: fullFrame("A") });
      mock.timers.tick(30_000);
      const result = await pending;
      const body = await result.response.json();
      assert.equal(result.response.status, 502);
      assert.match(body.error.message, /Meta AI WS timed out \(readyState=1\)/);
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web: a complete answer returned on an open socket succeeds after the idle timeout (#22989)", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-stays-open"));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      // Replays the reported capture (#22989): five status/answer frames, then the
      // final snapshot while Meta keeps the socket open. The parser only matches
      // frame 5 (`type: "full"`); frame 6 has the same text without an event type.
      const responseId = "11111111-2222-3333-4444-555555555555";
      const sections = [
        {
          view_model: {
            __typename: "GenAISingleLayoutViewModel",
            primitive: { __typename: "GenAIMarkdownTextUXPrimitive", text: "OK" },
          },
        },
      ];
      const withHeader = (type: number, prefixBytes: number, json?: unknown, trailerBytes = 0) => {
        const prefix = Buffer.alloc(prefixBytes);
        prefix[0] = type;
        const parts = [prefix];
        if (json !== undefined) parts.push(Buffer.from(JSON.stringify(json), "utf-8"));
        if (trailerBytes > 0) parts.push(Buffer.alloc(trailerBytes));
        return Buffer.concat(parts);
      };
      state.ws.onmessage({ data: withHeader(0x0a, 1) });
      state.ws.onmessage({ data: withHeader(0x0f, 6, { code: 200 }) });
      state.ws.onmessage({ data: withHeader(0x0c, 8) });
      state.ws.onmessage({ data: withHeader(0x0d, 129) });
      state.ws.onmessage({
        data: withHeader(
          0x0d,
          25,
          { seq: 0, type: "full", response: { response_id: responseId, sections } },
          99
        ),
      });
      state.ws.onmessage({
        data: withHeader(0x0d, 29, { response_id: responseId, sections }, 174),
      });
      mock.timers.tick(30_000);
      const result = await pending;
      const body = await result.response.json();
      assert.equal(result.response.status, 200, JSON.stringify(body).slice(0, 200));
      assert.equal(body.choices[0].message.content, "OK");
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web: a 401 on the WebSocket handshake maps to HTTP 401", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const server = http.createServer((_req, res) => res.end("{}"));
  server.on("upgrade", (_req, socket) => {
    socket.end("HTTP/1.1 401 Unauthorized\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as AddressInfo).port;
  // A real ws client, pointed at the loopback server instead of Meta.
  class LoopbackWs extends WebSocket {
    constructor(_url: string, options: ConstructorParameters<typeof WebSocket>[2]) {
      super(`ws://127.0.0.1:${port}/ws`, options);
    }
  }
  const restore = __setMuseSparkWebSocketForTesting(LoopbackWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const result = await new MuseSparkWebExecutor().execute(makeInput("conn-ws-401"));
      const body = await result.response.json();
      assert.equal(result.response.status, 401, JSON.stringify(body).slice(0, 200));
    });
  } finally {
    restore();
    server.close();
  }
});

async function statusAfterClose(code: number): Promise<number> {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    return await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(makeInput(`conn-ws-close-${code}`));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      state.ws.onmessage({ data: fullFrame("half an answer") });
      state.ws.onclose({ code });
      return (await pending).response.status;
    });
  } finally {
    restore();
  }
}

test("muse-spark-web: close codes 1000 and 1005 after text still succeed", async () => {
  assert.equal(await statusAfterClose(1000), 200);
  assert.equal(await statusAfterClose(1005), 200);
});
