import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import test, { type TestContext } from "node:test";
import { setImmediate } from "node:timers/promises";

import { HttpsProxyAgent } from "https-proxy-agent";
import WebSocket from "ws";

import {
  activateCodexLiveControl,
  type CodexLiveAgentSideband,
} from "../../src/server/realtime/codexLiveControl.ts";

class MockSocket extends EventEmitter {
  readyState: number = WebSocket.CONNECTING;
  bufferedAmount = 0;
  frames: string[] = [];
  closeRequested = false;
  deferWrites = false;
  callbacks: ((error?: Error) => void)[] = [];

  open() {
    this.readyState = WebSocket.OPEN;
    this.emit("open");
  }

  remoteClose(code: number) {
    this.readyState = WebSocket.CLOSED;
    this.emit("close", code);
  }

  close() {
    this.closeRequested = true;
    this.readyState = WebSocket.CLOSING;
  }

  send(frame: string, callback?: (error?: Error) => void) {
    this.frames.push(frame);
    if (!callback) return;
    if (this.deferWrites) this.callbacks.push(callback);
    else callback();
  }

  receive(value: unknown, isBinary = false) {
    this.emit("message", Buffer.from(JSON.stringify(value)), isBinary);
  }

  terminate() {
    if (this.readyState !== WebSocket.CLOSED) this.remoteClose(1006);
  }

  reject(statusCode: number) {
    const destroy = () => undefined;
    this.emit("unexpected-response", undefined, { statusCode, destroy });
  }
}

function openTestObserver(
  t: TestContext,
  proxyConfig: string | null = null,
  agent?: CodexLiveAgentSideband
) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const requests: { socket: MockSocket; url: string; options: WebSocket.ClientOptions }[] = [];
  const onClose = t.mock.fn();
  const control = activateCodexLiveControl(
    {
      account: { accessToken: "fixture-token", accountId: "fixture-account", proxyConfig },
      callId: "rtc_fixture-1",
      sessionId: "local-session-id",
      agent,
      onClose,
    },
    (url, options) => {
      const socket = new MockSocket();
      requests.push({ socket, url: url.href, options });
      return socket as unknown as WebSocket;
    }
  );

  t.after(() => control.close());
  return { control, onClose, requests };
}

function openTestAgent(t: TestContext) {
  const agent = {
    markProviderReady: t.mock.fn(),
    markProviderUnavailable: t.mock.fn(),
    requestDelegation: t.mock.fn(),
    providerEnded: t.mock.fn(),
  };
  return { ...openTestObserver(t, null, agent), agent };
}

function delegation(content: unknown[], target = "client") {
  return {
    type: "delegation.created",
    item: { type: "delegation", target, id: "delegation-1", content },
  };
}

test("GPT-Live attaches with the captured account via the selected proxy and sends no setup event", (t) => {
  const { requests, onClose } = openTestObserver(t, "http://proxy.test:8080?family=ipv4");
  const [{ url, options, socket }] = requests;

  assert.equal(url, "wss://api.openai.com/v1/live/rtc_fixture-1");
  assert.equal(options.followRedirects, false);
  assert.ok(options.agent instanceof HttpsProxyAgent);
  assert.deepEqual(options.headers, {
    authorization: "Bearer fixture-token",
    "chatgpt-account-id": "fixture-account",
    "openai-alpha": "quicksilver=v2",
    "x-session-id": "local-session-id",
    "voice-session-id": "local-session-id",
  });
  socket.open();
  socket.receive(delegation([{ type: "input_text", text: "voice-only input" }]));
  assert.deepEqual(socket.frames, []);
  assert.equal(onClose.mock.callCount(), 0);

  socket.remoteClose(1000);
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live retries an initial 404 without releasing the active call", (t) => {
  const { requests, onClose } = openTestObserver(t);
  requests[0].socket.reject(404);
  assert.equal(onClose.mock.callCount(), 0);
  t.mock.timers.tick(100);
  assert.equal(requests.length, 2);
  assert.equal(requests[1].url, requests[0].url);

  requests[1].socket.open();
  requests[1].socket.remoteClose(1006);
  assert.equal(onClose.mock.callCount(), 0);
  t.mock.timers.tick(300);
  requests[2].socket.reject(404);
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live bounds failed sideband attempts and retains tracking after transport ambiguity", (t) => {
  const { requests, onClose } = openTestObserver(t);
  for (const delay of [100, 300, 800, 2000, 5000]) {
    requests.at(-1)?.socket.reject(503);
    t.mock.timers.tick(delay);
  }
  requests.at(-1)?.socket.reject(503);
  t.mock.timers.tick(10_000);
  assert.equal(requests.length, 6);
  assert.equal(onClose.mock.callCount(), 0);

  t.mock.timers.tick(60 * 60_000);
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live does not retry rejected credentials or release live tracking prematurely", (t) => {
  const { requests, onClose } = openTestObserver(t);
  requests[0].socket.reject(401);
  t.mock.timers.tick(10_000);
  assert.equal(requests.length, 1);
  assert.equal(onClose.mock.callCount(), 0);

  t.mock.timers.tick(60 * 60_000);
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live expiry requests hang-up on the still-attached sideband", (t) => {
  const { requests, onClose } = openTestObserver(t);
  const [{ socket }] = requests;
  socket.open();
  t.mock.timers.tick(60 * 60_000);

  assert.deepEqual(socket.frames, ['{"type":"session.close"}']);
  assert.equal(socket.closeRequested, false);
  assert.equal(onClose.mock.callCount(), 0);
  socket.remoteClose(1000);
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live close during attachment sends one native hang-up and bounds shutdown", (t) => {
  const { control, requests, onClose } = openTestObserver(t);
  const [{ socket }] = requests;
  control.close();
  assert.equal(onClose.mock.callCount(), 0);
  socket.open();
  control.close();
  assert.deepEqual(socket.frames, ['{"type":"session.close"}']);
  assert.equal(socket.closeRequested, false);

  t.mock.timers.tick(1000);
  assert.equal(socket.readyState, WebSocket.CLOSED);
  assert.equal(onClose.mock.callCount(), 1);
  control.close();
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live refuses unsafe call identifiers before starting a socket", () => {
  assert.throws(
    () =>
      activateCodexLiveControl(
        {
          account: {
            accessToken: "fixture-token",
            accountId: "fixture-account",
            proxyConfig: null,
          },
          callId: "../other",
          sessionId: "local-session-id",
          onClose: () => undefined,
        },
        () => {
          assert.fail("unsafe identifier reached the socket factory");
        }
      ),
    /Invalid Codex Live call identifier/
  );
});

test("GPT-Live agent readiness follows the upstream upgrade and reconnect", async (t) => {
  const { agent, control, onClose, requests } = openTestAgent(t);
  assert.equal(agent.markProviderReady.mock.callCount(), 0);
  await assert.rejects(control.appendContext("before attachment"), /unavailable/);
  requests[0].socket.reject(404);
  t.mock.timers.tick(100);

  requests[1].socket.open();
  assert.equal(agent.markProviderReady.mock.callCount(), 1);
  assert.deepEqual(requests[1].socket.frames, []);
  requests[1].socket.remoteClose(1006);
  assert.equal(agent.markProviderUnavailable.mock.callCount(), 1);
  assert.equal(agent.providerEnded.mock.callCount(), 0);
  await assert.rejects(control.appendContext("between attachments"), /unavailable/);
  t.mock.timers.tick(300);

  requests[2].socket.open();
  assert.equal(agent.markProviderReady.mock.callCount(), 2);
  requests[2].socket.remoteClose(1000);
  assert.deepEqual(
    agent.providerEnded.mock.calls.map((call) => call.arguments),
    [["provider_closed"]]
  );
  assert.equal(onClose.mock.callCount(), 1);
});

test("GPT-Live projects only client delegation text out of provider events", (t) => {
  const { agent, requests } = openTestAgent(t);
  const [{ socket }] = requests;
  socket.open();
  socket.emit("message", Buffer.from("{"), false);
  const text = { type: "input_text", text: "Find the " };
  socket.receive(delegation([text]), true);
  socket.receive(delegation([text], "server"));
  socket.receive(delegation([{ type: "input_text", text: "ä".repeat(8193) }]));
  socket.receive({ type: "turn.done", turn: { role: "user", transcript: "private audio" } });
  socket.receive({ type: "output_audio.delta", audio: "AAAA" });
  socket.receive({ type: "response.function_call_arguments.done", arguments: "{}" });
  socket.receive(
    delegation([
      text,
      { type: "input_audio", audio: "AAAA" },
      { type: "input_text", text: "private test value", unchecked: "ignore" },
    ])
  );

  assert.deepEqual(
    agent.requestDelegation.mock.calls.map((call) => call.arguments),
    [
      [
        {
          request_id: "delegation-1",
          task: "Find the private test value",
        },
      ],
    ]
  );
});

test("GPT-Live writes only bounded speakable session and delegation context", async (t) => {
  const { control, requests } = openTestAgent(t);
  const [{ socket }] = requests;
  socket.open();
  await control.appendContext("A context update");
  await control.appendContext("A quiet update", "commentary");
  await control.sendResult({
    request_id: "delegation-1",
    text: "a".repeat(499) + "🔑ß",
  });
  await assert.rejects(control.appendContext("ä".repeat(8193)), /Invalid Codex Live context/);
  await assert.rejects(
    control.sendResult({ request_id: " ", text: "ignore" }),
    /Invalid Codex Live delegation identifier/
  );
  socket.bufferedAmount = 128 * 1024;
  await assert.rejects(control.appendContext("busy"), /sideband busy/);

  assert.deepEqual(
    socket.frames.map((frame) => JSON.parse(frame)),
    [
      {
        type: "session.context.append",
        channel: "speakable",
        content: [{ type: "input_text", text: "A context update" }],
      },
      {
        type: "session.context.append",
        channel: "commentary",
        content: [{ type: "input_text", text: "A quiet update" }],
      },
      {
        type: "delegation.context.append",
        channel: "speakable",
        delegation_item_id: "delegation-1",
        content: [{ type: "input_text", text: "a".repeat(499) }],
      },
      {
        type: "delegation.context.append",
        channel: "speakable",
        delegation_item_id: "delegation-1",
        content: [{ type: "input_text", text: "🔑ß" }],
      },
    ]
  );
});

test("GPT-Live waits for all native write callbacks before accepting a result", async (t) => {
  const { control, requests } = openTestAgent(t);
  const [{ socket }] = requests;
  socket.open();
  socket.deferWrites = true;
  const accepted = t.mock.fn();
  const write = control.sendResult({ request_id: "delegation-1", text: "a".repeat(1001) });
  const completed = write.then(accepted);
  assert.equal(socket.callbacks.length, 3);
  socket.callbacks[0]();
  socket.callbacks[1]();
  await setImmediate();
  assert.equal(accepted.mock.callCount(), 0);
  socket.callbacks[2]();
  await completed;
  assert.equal(accepted.mock.callCount(), 1);
});

for (const failure of ["callback", "close", "timeout"] as const) {
  test(`GPT-Live ends agent control after an ambiguous native write ${failure}`, async (t) => {
    const { agent, control, requests, onClose } = openTestAgent(t);
    const [{ socket }] = requests;
    socket.open();
    socket.deferWrites = true;
    const write = control.sendResult({ request_id: "delegation-1", text: "a".repeat(501) });
    const rejected = assert.rejects(write, /sideband write interrupted/);
    socket.callbacks[0]();
    if (failure === "callback") socket.callbacks[1](new Error("socket write error"));
    if (failure === "close") socket.remoteClose(1006);
    if (failure === "timeout") t.mock.timers.tick(10_000);
    await rejected;
    t.mock.timers.tick(10_000);
    assert.equal(requests.length, 1);
    assert.deepEqual(
      agent.providerEnded.mock.calls.map((call) => call.arguments),
      [["provider_failed"]]
    );
    assert.equal(onClose.mock.callCount(), 0);
  });
}

test("GPT-Live provider errors terminate agent control while retaining ambiguous audio tracking", (t) => {
  const { agent, onClose, requests } = openTestAgent(t);
  const [{ socket }] = requests;
  socket.open();
  socket.receive({ type: "error", error: { message: "private upstream details" } });
  assert.deepEqual(
    agent.providerEnded.mock.calls.map((call) => call.arguments),
    [["provider_failed"]]
  );
  assert.deepEqual(socket.frames, ['{"type":"session.close"}']);
  assert.equal(socket.closeRequested, false);
  t.mock.timers.tick(1000);
  assert.equal(socket.readyState, WebSocket.CLOSED);
  assert.equal(onClose.mock.callCount(), 0);
  t.mock.timers.tick(60 * 60_000);
  assert.equal(requests.length, 1);
  assert.equal(onClose.mock.callCount(), 1);
  assert.equal(agent.providerEnded.mock.callCount(), 1);
});

test("GPT-Live keeps tracking when the controller ends a call during a retry gap", (t) => {
  const { control, onClose, requests } = openTestAgent(t);
  const [{ socket }] = requests;
  socket.open();
  socket.remoteClose(1006);
  control.close();
  t.mock.timers.tick(10_000);
  assert.equal(requests.length, 1);
  assert.equal(onClose.mock.callCount(), 0);
  t.mock.timers.tick(60 * 60_000);
  assert.equal(onClose.mock.callCount(), 1);
});

for (const setup of [openTestAgent, openTestObserver]) {
  for (const local of [true, false]) {
    test(`${setup.name} honors session.closed after ${local ? "local" : "remote"} hangup`, (t) => {
      const { control, requests, onClose } = setup(t);
      const [{ socket }] = requests;
      socket.open();
      if (local) control.close();
      socket.receive({ type: "session.closed" });
      assert.equal(onClose.mock.callCount(), 1);
      socket.remoteClose(1006);
      t.mock.timers.tick(1000);
      assert.equal(requests.length, 1);
      assert.equal(onClose.mock.callCount(), 1);
    });
  }
}
