import test from "node:test";
import assert from "node:assert/strict";

import {
  handleUcTextToSpeech,
  __setUcTtsWebSocketForTesting,
} from "../../open-sse/handlers/uc/ucTts.ts";

const UID = "b03dd963-d0c1-4193-99c9-f5a9d0c66b7f";
const SID = "sess_3EyqBpAa2C25iB8eJzZ2fwdsqLM";

const b64u = (value: unknown) =>
  Buffer.from(JSON.stringify(value))
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const jwt = `${b64u({ alg: "RS256" })}.${b64u({ uid: UID, sid: SID, exp: Math.floor(Date.now() / 1000) + 60 })}.sig`;

// Clerk token mint stub, so the handler reaches the audio socket.
const tokenFetch = (async () =>
  new Response(JSON.stringify({ object: "token", jwt }), {
    status: 200,
  })) as unknown as typeof fetch;

const credentials = {
  providerSpecificData: {
    ucClientCookie: "client.jwt.cookie",
    ucSid: SID,
    ucUid: UID,
    ucCookies: { __client: "client.jwt.cookie", __cf_bm: "cf", _cfuvid: "uv" },
  },
};

const audioFrame = (n: number) =>
  JSON.stringify({ data: Buffer.from(Uint8Array.from([0x49, 0x44, 0x33, n])).toString("base64") });

// Sends `chunks` audio frames after the start frame, then ends with `ending`.
function fakeSocket(chunks: number, ending: "error" | "close" | "hang") {
  return class FakeWs {
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: unknown }) => void) | null = null;
    onerror: (() => void) | null = null;
    onclose: (() => void) | null = null;
    readyState = 1;
    constructor() {
      setTimeout(() => this.onopen?.(), 0);
    }
    send() {
      setTimeout(() => {
        for (let i = 0; i < chunks; i++) this.onmessage?.({ data: audioFrame(i) });
        if (ending === "error") this.onerror?.();
        if (ending === "close") this.onclose?.();
      }, 0);
    }
    close() {}
  } as unknown as typeof import("ws").default;
}

const speak = (signal?: AbortSignal) =>
  handleUcTextToSpeech({
    text: "read this aloud",
    voice: "jade",
    credentials,
    fetchImpl: tokenFetch,
    signal,
  });

test("UC TTS: a socket error after some audio is a 502, not a truncated 200", async (t) => {
  t.after(__setUcTtsWebSocketForTesting(fakeSocket(2, "error")));
  const result = await speak();
  assert.equal(result.ok, false);
  assert.equal(result.status, 502);
  assert.equal(result.audio, undefined);
  assert.match(result.error ?? "", /connection error/);
});

test("UC TTS: an abort after some audio is a 502, not a truncated 200", async (t) => {
  t.after(__setUcTtsWebSocketForTesting(fakeSocket(2, "hang")));
  const controller = new AbortController();
  const pending = speak(controller.signal);
  setTimeout(() => controller.abort(), 20);
  const result = await pending;
  assert.equal(result.ok, false);
  assert.equal(result.status, 502);
  assert.equal(result.audio, undefined);
});

test("UC TTS: a socket error before any audio is still a 502", async (t) => {
  t.after(__setUcTtsWebSocketForTesting(fakeSocket(0, "error")));
  const result = await speak();
  assert.equal(result.ok, false);
  assert.equal(result.status, 502);
});

test("UC TTS: a clean close after audio is still a 200 with all the bytes", async (t) => {
  t.after(__setUcTtsWebSocketForTesting(fakeSocket(2, "close")));
  const result = await speak();
  assert.equal(result.ok, true);
  assert.equal(result.status, 200);
  assert.equal(result.audio?.length, 8);
  assert.equal(result.contentType, "audio/mpeg");
});
