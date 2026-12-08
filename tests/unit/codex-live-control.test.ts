import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import test, { type TestContext } from "node:test";

import { HttpsProxyAgent } from "https-proxy-agent";
import WebSocket from "ws";

import { activateCodexLiveControl } from "../../src/server/realtime/codexLiveControl.ts";

class MockSocket extends EventEmitter {
  readyState: number = WebSocket.CONNECTING;
  frames: string[] = [];
  closeRequested = false;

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

  send(frame: string) {
    this.frames.push(frame);
  }

  terminate() {
    if (this.readyState !== WebSocket.CLOSED) this.remoteClose(1006);
  }

  reject(statusCode: number) {
    const destroy = () => undefined;
    this.emit("unexpected-response", undefined, { statusCode, destroy });
  }
}

function openTestObserver(t: TestContext, proxyConfig: string | null = null) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const requests: { socket: MockSocket; url: string; options: WebSocket.ClientOptions }[] = [];
  const onClose = t.mock.fn();
  const control = activateCodexLiveControl(
    {
      account: { accessToken: "fixture-token", accountId: "fixture-account", proxyConfig },
      callId: "rtc_fixture-1",
      sessionId: "local-session-id",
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
  assert.equal(socket.closeRequested, true);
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
  assert.equal(socket.closeRequested, true);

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
