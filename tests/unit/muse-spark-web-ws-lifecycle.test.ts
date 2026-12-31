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

function makeInput(connectionId: string, stream = false) {
  return {
    model: "muse-spark-thinking",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream,
    credentials: {
      apiKey: "ecto_1_sess=test123",
      connectionId,
      providerSpecificData: { authorization: "ecto1:test-auth-token" },
    },
    signal: null,
    log: null,
  } as unknown as Parameters<MuseSparkWebExecutor["execute"]>[0];
}

async function readSseContent(response: Response): Promise<{ content: string; chunks: string[] }> {
  const raw = await response.text();
  const chunks: string[] = [];
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const parsed = JSON.parse(line.slice("data: ".length));
    const deltaContent = parsed?.choices?.[0]?.delta?.content;
    if (typeof deltaContent === "string") {
      chunks.push(deltaContent);
    }
  }
  return { content: chunks.join(""), chunks };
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

test("muse-spark-web (#24593): final snapshot settles after short grace window instead of 30 s idle timeout", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      let resolved = false;
      const pending = new MuseSparkWebExecutor()
        .execute(makeInput("conn-ws-24593-settle"))
        .then((res) => {
          resolved = true;
          return res;
        });
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      state.ws.onmessage({ data: fullFrame("Quick hello") });
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-settle",
          sections: [{ view_model: { primitive: { text: "Quick hello" } } }],
        }),
      });
      // Advance 1.5 s (well below the 30 s idle timeout): the turn must settle.
      mock.timers.tick(1_500);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, true, "wsChat should settle shortly after receivedFinalSnapshot");
      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      assert.equal(body.choices[0].message.content, "Quick hello");
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web (#24593): trailing frame within final-snapshot grace window resets settle timer and is absorbed", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      let resolved = false;
      const pending = new MuseSparkWebExecutor()
        .execute(makeInput("conn-ws-24593-settle-reset"))
        .then((res) => {
          resolved = true;
          return res;
        });
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-reset",
          sections: [{ view_model: { primitive: { text: "Part 1" } } }],
        }),
      });
      mock.timers.tick(600);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, false, "must still wait within the grace window");

      // Late enrichment frame arrives before the grace window expires.
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-reset",
          sections: [{ view_model: { primitive: { text: "Part 1 and Part 2" } } }],
        }),
      });
      mock.timers.tick(600);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, false, "trailing frame must reset the grace window");

      // An empty keepalive/ping frame (0x0a) after the final snapshot must NOT reset the settle timer.
      state.ws.onmessage({ data: Buffer.from([0x0a]) });
      mock.timers.tick(500);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(
        resolved,
        true,
        "must settle once grace window elapses after last content frame"
      );
      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      assert.equal(body.choices[0].message.content, "Part 1 and Part 2");
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web (#24593): interleaved patch and final snapshot with {{IE_n}} markers do not duplicate or mid-slice streamed tail", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-24593-dup", true));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      const part1 =
        "서울은 지금 맑고 **1°C**예요. 오늘 최고 **4°C**, 최저 **-6°C**로 예보됐고, 일몰은 오후 5시 22분입니다.";
      const part2 =
        "\n\n저녁 7시부터는 0°C 이하로 떨어지니, 늦게까지 밖에 계실 계획이면 따뜻하게 입으시는 게 좋겠어요.";
      const snapshotWithEntities = `${part1} {{IE_0}}e2dc{{/IE_0}}{{IE_1}}e2dc{{/IE_1}}${part2}`;

      state.ws.onmessage({ data: patchFrame(part1) });
      state.ws.onmessage({ data: patchFrame(part2) });
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-weather",
          sections: [{ view_model: { primitive: { text: snapshotWithEntities } } }],
        }),
      });
      state.ws.onclose({ code: 1000 });
      const result = await pending;
      assert.equal(result.response.status, 200);
      const { content } = await readSseContent(result.response);
      assert.doesNotMatch(content, /\{\{\/?IE_\d+\}\}/, "no {{IE_n}} markers may leak");
      assert.ok(!content.includes("e2dc"), "inline entity id payload must not leak");
      assert.equal(
        content.split("저녁 7시부터는").length - 1,
        1,
        `tail paragraph must appear once, got: ${content}`
      );
      assert.equal(content, `${part1}${part2}`);
    });
  } finally {
    restore();
  }
});

test("muse-spark-web (#24593): mid-text revision and split {{IE_n}} patch chunks stay deduplicated in stream mode", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-24593-rev", true));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      state.ws.onmessage({ data: patchFrame("The temp is 1C") });
      state.ws.onmessage({ data: patchFrame(" {{IE_") });
      state.ws.onmessage({ data: patchFrame("0}}e2dc") });
      state.ws.onmessage({ data: patchFrame("{{/IE_0}}.") });
      state.ws.onmessage({ data: patchFrame("\n\nBring a coat.") });
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-rev",
          sections: [
            {
              view_model: {
                primitive: { text: "The temp is **1°C** {{IE_0}}e2dc{{/IE_0}}.\n\nBring a coat." },
              },
            },
          ],
        }),
      });
      state.ws.onclose({ code: 1000 });
      const result = await pending;
      assert.equal(result.response.status, 200);
      const { content } = await readSseContent(result.response);
      assert.equal(content, "The temp is **1°C**.\n\nBring a coat.");
    });
  } finally {
    restore();
  }
});

test("muse-spark-web (#24593): non-primitive.text rich widget sections are preserved as readable fallback without metadata noise", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-24593-widgets", true));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      // A spinner / metadata-only frame must NOT be mistaken for a final snapshot.
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-widgets",
          sections: [{ view_model: { __typename: "GenAISpinnerViewModel", id: "spin-1" } }],
        }),
      });
      mock.timers.tick(2_000);

      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-widgets",
          sections: [
            {
              view_model: {
                __typename: "GenAISingleLayoutViewModel",
                primitive: {
                  __typename: "GenAIMarkdownTextUXPrimitive",
                  text: "Seoul is 1°C. {{IE_0}}e2dc{{/IE_0}}",
                },
              },
            },
            {
              view_model: {
                __typename: "GenAISingleLayoutViewModel",
                primitive: {
                  __typename: "GenAIWeatherHourlyUXPrimitive",
                  title: "Hourly Forecast",
                  items: [
                    {
                      time: "19:00",
                      temperature: "0°C",
                      condition: "Clear",
                      icon_url: "https://static.meta.ai/clear.png",
                    },
                    {
                      time: "20:00",
                      temperature: "-1°C",
                      condition: "Clear",
                      icon_url: "https://static.meta.ai/clear.png",
                    },
                  ],
                },
              },
            },
            {
              view_model: {
                __typename: "GenAISingleLayoutViewModel",
                primitive: {
                  __typename: "GenAIMarkdownTableUXPrimitive",
                  headers: ["Hour", "Temp"],
                  rows: [
                    ["21:00", "-2°C"],
                    ["22:00", "-3°C"],
                  ],
                },
              },
            },
          ],
        }),
      });
      state.ws.onclose({ code: 1000 });
      const result = await pending;
      assert.equal(result.response.status, 200);
      const { content } = await readSseContent(result.response);
      assert.match(content, /Seoul is 1°C\./);
      assert.match(content, /Hourly Forecast/);
      assert.match(content, /19:00.*0°C.*Clear/);
      assert.match(content, /20:00.*-1°C.*Clear/);
      assert.match(content, /Hour \| Temp/);
      assert.match(content, /21:00 \| -2°C/);
      assert.doesNotMatch(content, /GenAI/);
      assert.doesNotMatch(content, /static\.meta\.ai/);
      assert.doesNotMatch(content, /\{\{\/?IE_\d+\}\}/);
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web (#24593): full snapshot with leading/middle spinner preserves JSON-Pointer section indices for subsequent patches", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-24593-idx", true));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      state.ws.onmessage({
        data: JSON.stringify({
          type: "full",
          response: {
            sections: [
              { view_model: { __typename: "GenAISpinnerViewModel", label: "Loading..." } },
              { view_model: { primitive: { text: "Hello" } } },
            ],
          },
        }),
      });
      state.ws.onmessage({
        data: JSON.stringify({
          type: "patch",
          operations: [
            { op: "delta", path: "/sections/1/view_model/primitive/text", value: " world" },
          ],
        }),
      });
      state.ws.onmessage({
        data: JSON.stringify({
          type: "full",
          response: {
            sections: [
              { view_model: { primitive: { text: "Hello world" } } },
              {
                view_model: {
                  __typename: "GenAIThinkingViewModel",
                  title: "Thinking",
                  summary: "Internal",
                },
              },
              { view_model: { primitive: { text: "Second" } } },
            ],
          },
        }),
      });
      state.ws.onmessage({
        data: JSON.stringify({
          type: "patch",
          operations: [{ op: "delta", path: "/sections/2/view_model/primitive/text", value: "!" }],
        }),
      });
      state.ws.onclose({ code: 1000 });

      const result = await pending;
      assert.equal(result.response.status, 200);
      const { content } = await readSseContent(result.response);
      assert.equal(content, "Hello world\n\nSecond!");
    });
  } finally {
    restore();
  }
});

test("muse-spark-web (#24593): labeled spinner/thinking/status and entity-only snapshots never leak or prematurely settle at 1 s", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      let resolved = false;
      const pending = new MuseSparkWebExecutor()
        .execute(makeInput("conn-ws-24593-non-answer"))
        .then((res) => {
          resolved = true;
          return res;
        });
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      // Untyped non-answer frames must neither leak nor arm the 1 s final-snapshot settle timer.
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-non-answer",
          sections: [
            { view_model: { __typename: "GenAISpinnerViewModel", label: "Searching weather..." } },
            {
              view_model: {
                __typename: "GenAIThinkingViewModel",
                title: "Thinking",
                summary: "Analyzing...",
              },
            },
            { view_model: { __typename: "GenAIStatusViewModel", time: 1735444800, value: 1 } },
            { view_model: { primitive: { text: "{{IE_0}}e2dc{{/IE_0}}" } } },
          ],
        }),
      });
      mock.timers.tick(5_000);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(
        resolved,
        false,
        "non-answer/entity-only frames must not trigger 1 s settlement"
      );

      // Send a real full frame, then an entity-only snapshot (must NOT wipe valid content).
      state.ws.onmessage({ data: fullFrame("Final answer") });
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-non-answer",
          sections: [{ view_model: { primitive: { text: "{{IE_0}}e2dc{{/IE_0}}" } } }],
        }),
      });
      mock.timers.tick(5_000);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, false, "entity-only snapshot must not arm final-snapshot settlement");

      // Now send the real untyped final snapshot, then an identical echo 600 ms later.
      const finalSnap = JSON.stringify({
        response_id: "resp-24593-non-answer",
        sections: [{ view_model: { primitive: { text: "Final answer" } } }],
      });
      state.ws.onmessage({ data: finalSnap });
      mock.timers.tick(600);
      await new Promise((resolve) => setImmediate(resolve));
      state.ws.onmessage({ data: finalSnap }); // identical echo must NOT reset the 1 s settle timer
      mock.timers.tick(500);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, true, "identical post-final echo must not defer 1 s settlement");

      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      assert.equal(body.choices[0].message.content, "Final answer");
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web (#24593): table titles precede rows, numeric object cells keep 0, and CJK punctuation / line indentation stay intact", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(makeInput("conn-ws-24593-edge", false));
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-edge",
          sections: [
            {
              view_model: {
                primitive: {
                  text: "서울은 1°C예요 {{IE_0}}e2dc{{/IE_0}}。 [Seoul {{IE_1}}abcd{{/IE_1}}]\n        {{IE_2}}ef01{{/IE_2}}Indented",
                },
              },
            },
            {
              view_model: {
                primitive: {
                  __typename: "GenAIMarkdownTableUXPrimitive",
                  title: "Hourly Temperatures",
                  headers: ["Hour", "Temp"],
                  rows: [[{ value: 0 }, { text: "-2°C" }]],
                },
              },
            },
          ],
        }),
      });
      state.ws.onclose({ code: 1000 });

      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      const content = body.choices[0].message.content as string;
      assert.equal(
        content,
        "서울은 1°C예요。 [Seoul]\n        Indented\n\nHourly Temperatures\nHour | Temp\n0 | -2°C"
      );
    });
  } finally {
    restore();
  }
});

test("muse-spark-web (#24593): whitespace-only snapshots do not trigger 1 s settlement and keep later indented answers", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      mock.timers.enable({ apis: ["setTimeout"] });
      let resolved = false;
      const pending = new MuseSparkWebExecutor()
        .execute(makeInput("conn-ws-24593-ws-only", false))
        .then((res) => {
          resolved = true;
          return res;
        });
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      // Whitespace-only or whitespace+entity snapshots must keep waiting on the 30 s idle timer.
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-ws-only",
          sections: [{ view_model: { primitive: { text: "\n\n" } } }],
        }),
      });
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-ws-only",
          sections: [{ view_model: { primitive: { text: "   {{IE_0}}e2dc{{/IE_0}} \n" } } }],
        }),
      });
      mock.timers.tick(1_500);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, false, "whitespace-only snapshots must not settle at 1 s");

      // A real answer arriving later settles promptly and retains valid leading indentation.
      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-ws-only",
          sections: [{ view_model: { primitive: { text: "    Indented real answer" } } }],
        }),
      });
      mock.timers.tick(1_000);
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(resolved, true, "real answer snapshot should settle after 1 s grace window");

      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      assert.equal(body.choices[0].message.content, "    Indented real answer");
    });
  } finally {
    mock.timers.reset();
    restore();
  }
});

test("muse-spark-web (#24593): widget table fallback preserves empty cells for column alignment and keeps repeated rows", async () => {
  __resetMuseSparkConversationCacheForTesting();
  const { state, ScriptedWs } = scriptedSocket();
  const restore = __setMuseSparkWebSocketForTesting(ScriptedWs as unknown as typeof WebSocket);
  try {
    await withStubbedFetch(async () => {
      const pending = new MuseSparkWebExecutor().execute(
        makeInput("conn-ws-24593-table-cells", false)
      );
      await state.ready;
      state.ws.readyState = 1;
      state.ws.onopen();

      state.ws.onmessage({
        data: JSON.stringify({
          response_id: "resp-24593-table-cells",
          sections: [
            {
              view_model: {
                primitive: {
                  __typename: "GenAIMarkdownTableUXPrimitive",
                  title: "Hourly Forecast",
                  headers: ["Hour", "Temp", "Condition"],
                  rows: [
                    ["09:00", "", "Clear"],
                    ["", "", ""],
                    ["10:00", "2°C", "Cloudy"],
                    ["10:00", "2°C", "Cloudy"],
                  ],
                },
              },
            },
          ],
        }),
      });
      state.ws.onclose({ code: 1000 });

      const result = await pending;
      assert.equal(result.response.status, 200);
      const body = await result.response.json();
      assert.equal(
        body.choices[0].message.content,
        [
          "Hourly Forecast",
          "Hour | Temp | Condition",
          "09:00 |  | Clear",
          "10:00 | 2°C | Cloudy",
          "10:00 | 2°C | Cloudy",
        ].join("\n")
      );
    });
  } finally {
    restore();
  }
});
