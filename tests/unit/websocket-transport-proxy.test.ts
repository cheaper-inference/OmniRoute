// WebSocket connections to a provider use the proxy that applies to the request, like HTTP calls.
// A local proxy records every CONNECT; it refuses them, so nothing leaves the machine.
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net, { type AddressInfo } from "node:net";
import WebSocket, { WebSocketServer } from "ws";
import {
  CodexExecutor,
  __setCodexWebSocketTransportForTesting,
} from "../../open-sse/executors/codex.ts";
import { CopilotWebExecutor } from "../../open-sse/executors/copilot-web.ts";
import { geminiLiveTranscribe } from "../../open-sse/executors/geminiLiveTranscribe.ts";
import { runM365Turn } from "../../open-sse/executors/m365Turn.ts";
import {
  MuseSparkWebExecutor,
  __setMuseSparkFreshTokenFetcherForTesting,
} from "../../open-sse/executors/muse-spark-web.ts";
import { runUcTurn } from "../../open-sse/executors/uc/ws.ts";
import { runUcTtsSocket } from "../../open-sse/handlers/uc/ucTts.ts";
import { runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import { webSocketProxyOptions } from "../../open-sse/utils/webSocketProxy.ts";

const targets: string[] = [];
const proxyServer = http.createServer();
proxyServer.on("connect", (request, socket) => {
  targets.push(String(request.url));
  socket.end("HTTP/1.1 502 Refused by the test\r\n\r\n");
});
const realFetch = globalThis.fetch;
const realWebSocket = globalThis.WebSocket;
let proxy: { type: string; host: string; port: number };

test.before(async () => {
  await new Promise<void>((resolve) => proxyServer.listen(0, "127.0.0.1", resolve));
  proxy = { type: "http", host: "127.0.0.1", port: (proxyServer.address() as AddressInfo).port };
  __setMuseSparkFreshTokenFetcherForTesting(async () => ({ ok: false as const, error: "test" }));
});
test.beforeEach(() => {
  targets.length = 0;
});
test.after(() => {
  globalThis.fetch = realFetch;
  globalThis.WebSocket = realWebSocket;
  __setMuseSparkFreshTokenFetcherForTesting(undefined);
  __setCodexWebSocketTransportForTesting(undefined);
  proxyServer.close();
});

const viaProxy = (run: () => Promise<unknown>, config: unknown = proxy) =>
  runWithProxyContext(config, () => run().catch((error: unknown) => error));

const ucTurn = () =>
  runUcTurn({ jwt: "jwt", uid: "u", model: "m", text: "hi", history: [], timeoutMs: 5000 });

const geminiLiveTurn = (baseUrl?: string) => {
  const wav = Buffer.alloc(48);
  wav.write("RIFF", 0);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(16000, 24);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(4, 40);
  return geminiLiveTranscribe(
    { apiKey: "test-key", ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}) },
    { model: "m", audioBuffer: wav }
  );
};

const transports: Record<string, () => Promise<unknown>> = {
  "UC chat": ucTurn,
  "UC speech": () =>
    runUcTtsSocket({ jwt: "jwt", uid: "u", text: "hi", voice: "jade", timeoutMs: 5000 } as never),
  "Microsoft 365": () =>
    runM365Turn({
      url: "wss://substrate.office.com/chat?ConversationId=c1",
      invocation: { type: 4, invocationId: "0", target: "chat", arguments: [] },
      idleTimeoutMs: 5000,
      timeoutMs: 5000,
    } as never),
  "Gemini Live": () => geminiLiveTurn(),
  "Copilot web": async () => {
    // The built-in WebSocket cannot take a proxy; a direct attempt must not happen here.
    globalThis.WebSocket = class {
      constructor() {
        targets.push("direct");
        throw new Error("direct connection");
      }
    } as never;
    const chat = new CopilotWebExecutor() as unknown as {
      wsChat(id: string, prompt: string, mode: string): Promise<ReadableStream>;
    };
    try {
      await new Response(await chat.wsChat("c1", "hi", "chat")).text();
    } finally {
      globalThis.WebSocket = realWebSocket;
    }
  },
  "Muse Spark": async () => {
    globalThis.fetch = (async () => Response.json({})) as typeof fetch;
    try {
      await new MuseSparkWebExecutor().execute({
        model: "muse-spark-thinking",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: {
          apiKey: "ecto_1_sess=test",
          connectionId: "c1",
          providerSpecificData: { authorization: "ecto1:test" },
        },
        signal: null,
        log: null,
      } as never);
    } finally {
      globalThis.fetch = realFetch;
    }
  },
};

for (const [name, run] of Object.entries(transports)) {
  test(`${name}: the socket goes through the proxy`, { timeout: 15_000 }, async () => {
    await viaProxy(run);
    assert.equal(targets.length, 1);
    assert.match(targets[0], /^[a-z0-9.-]+:443$/);
    assert.notEqual(targets[0], "direct");
  });
}

test("Codex: the socket gets the proxy", async () => {
  const seen: unknown[] = [];
  __setCodexWebSocketTransportForTesting((async (_url: string, options: { proxy?: string }) => {
    seen.push(options.proxy);
    throw new Error("stop here");
  }) as never);
  const turn = async () => {
    const result = await new CodexExecutor().execute({
      model: "gpt-5.5",
      body: { input: [{ role: "user", content: "hi" }], stream: true },
      stream: true,
      credentials: {
        accessToken: "test",
        providerSpecificData: { codexTransport: "websocket" },
      },
      signal: null,
      log: null,
    } as never);
    await (result as { response: Response }).response.text();
  };
  await viaProxy(turn);
  await turn();
  assert.deepEqual(seen, [`http://127.0.0.1:${proxy.port}`, undefined]);
});

test("a relay cannot carry a WebSocket: the turn fails and nothing is sent", async () => {
  const relay = { type: "vercel", host: "relay.invalid", relayAuth: "test" };
  const result = (await viaProxy(ucTurn, relay)) as { error?: string };
  assert.match(String(result.error), /relay/i);
  assert.deepEqual(targets, []);
});

test("an https: address uses TLS through the proxy, like wss:", { timeout: 15_000 }, async () => {
  const requested: string[] = [];
  const firstBytes: Buffer[] = [];
  const accepting = http.createServer();
  accepting.on("connect", (request, client) => {
    requested.push(String(request.url));
    client.on("error", () => client.destroy());
    client.once("data", (data) => {
      firstBytes.push(Buffer.from(data));
      client.destroy();
    });
    client.write("HTTP/1.1 200 Connection Established\r\n\r\n");
  });
  await new Promise<void>((resolve) => accepting.listen(0, "127.0.0.1", resolve));
  const { port } = accepting.address() as AddressInfo;
  try {
    for (const scheme of ["wss", "https"]) {
      await viaProxy(() => geminiLiveTurn(`${scheme}://provider.invalid/live`), {
        type: "http",
        host: "127.0.0.1",
        port,
      });
    }
    assert.deepEqual(requested, ["provider.invalid:443", "provider.invalid:443"]);
    assert.equal(firstBytes.length, 2);
    for (const bytes of firstBytes) {
      assert.equal(bytes[0], 0x16, "the tunnel must start with a TLS handshake");
      assert.equal(bytes.includes("test-key"), false);
    }
  } finally {
    accepting.close();
  }
});

test("messages travel both ways through the proxy", { timeout: 15_000 }, async () => {
  const upstream = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  upstream.on("connection", (peer) => peer.on("message", (data) => peer.send(`echo ${data}`)));
  await new Promise<void>((resolve) => upstream.once("listening", resolve));
  const forwarding = http.createServer();
  let requested = "";
  forwarding.on("connect", (request, client) => {
    requested = String(request.url);
    const out = net.connect((upstream.address() as AddressInfo).port, "127.0.0.1", () => {
      client.write("HTTP/1.1 200 Connection Established\r\n\r\n");
      client.pipe(out).pipe(client);
    });
    out.on("error", () => client.destroy());
    client.on("error", () => out.destroy());
  });
  await new Promise<void>((resolve) => forwarding.listen(0, "127.0.0.1", resolve));
  const { port } = forwarding.address() as AddressInfo;
  try {
    const answer = await runWithProxyContext({ type: "http", host: "127.0.0.1", port }, () => {
      const url = "ws://provider.invalid/chat";
      const socket = new WebSocket(url, webSocketProxyOptions(url) as WebSocket.ClientOptions);
      return new Promise<string>((resolve, reject) => {
        socket.on("open", () => socket.send("hello"));
        socket.on("message", (data) => {
          socket.close();
          resolve(String(data));
        });
        socket.on("error", reject);
      });
    });
    assert.equal(answer, "echo hello");
    assert.equal(requested, "provider.invalid:80");
  } finally {
    upstream.close();
    forwarding.close();
  }
});
