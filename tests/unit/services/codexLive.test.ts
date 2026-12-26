import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CODEX_LIVE_CALL_URL,
  CODEX_LIVE_MODEL,
  createCodexLiveCall,
} from "../../../open-sse/services/realtime/codexLive.ts";
import { CODEX_LIVE_MAX_SDP_BYTES } from "../../../open-sse/services/realtime/codexLiveSdp.ts";
import {
  createProxyDispatcher,
  getDefaultDispatcher,
} from "../../../open-sse/utils/proxyDispatcher.ts";

const OFFER = [
  "v=0",
  "o=- 123 2 IN IP4 127.0.0.1",
  "s=-",
  "t=0 0",
  "m=audio 9 UDP/TLS/RTP/SAVPF 111",
  "a=rtpmap:111 opus/48000/2",
  "a=sendrecv",
  "",
].join("\r\n");
const ANSWER = OFFER.replace("o=- 123", "o=- 456");
const ACCOUNT = {
  accessToken: "test-access-token",
  accountId: "test-account-id",
  proxyConfig: null,
};
const LOCATION = "/v1/live/rtc_test";
type CapturedRequest = Parameters<NonNullable<Parameters<typeof createCodexLiveCall>[1]>>;

test("posts a fixed native Codex session with server-owned credentials and egress", async () => {
  const account = { ...ACCOUNT, proxyConfig: "http://127.0.0.1:8123" };
  const requests: CapturedRequest[] = [];
  const result = await createCodexLiveCall({ sdp: OFFER, account }, async (...request) => {
    requests.push(request);
    return new Response(ANSWER, {
      status: 201,
      headers: { location: LOCATION },
    });
  });
  assert.equal(result.ok, true);
  assert.equal(result.sdp, ANSWER);
  assert.equal(result.callId, "rtc_test");
  assert.match(result.sessionId, /^[0-9a-f-]{36}$/);

  assert.equal(requests.length, 1);
  const [url, options] = requests[0];
  assert.equal(url, CODEX_LIVE_CALL_URL);
  assert.equal(
    url,
    "https://chatgpt.com/backend-api/codex/realtime/calls?intent=quicksilver&architecture=avas"
  );
  assert.equal(options.dispatcher, createProxyDispatcher(account.proxyConfig));
  assert.equal(options.redirect, "error");
  assert.equal(options.method, "POST");
  assert.deepEqual(options.headers, {
    authorization: "Bearer test-access-token",
    "chatgpt-account-id": "test-account-id",
    "content-type": "application/json",
    "openai-alpha": "quicksilver=v2",
    "x-session-id": result.sessionId,
    "voice-session-id": result.sessionId,
  });

  const body = JSON.parse(String(options.body));
  assert.deepEqual(Object.keys(body), ["sdp", "session"]);
  assert.equal(body.sdp, OFFER);
  assert.equal(body.session.model, CODEX_LIVE_MODEL);
  assert.equal(body.session.model, "gpt-live-1.1-codex");
  assert.deepEqual(body.session.delegation, { type: "client" });
  assert.match(body.session.instructions, /voice/);
  assert.match(body.session.instructions, /without delegating/);
  assert.equal(body.session.audio, undefined);
});

test("sends explicit agent instructions and enables client delegation in the native SDP POST", async () => {
  const instructions = "Nutze den Assistenten für den persönlichen Testwert.";
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: ACCOUNT, instructions },
    async (_url, options) => {
      assert.deepEqual(JSON.parse(String(options.body)), {
        sdp: OFFER,
        session: {
          model: CODEX_LIVE_MODEL,
          instructions,
          delegation: { type: "client" },
        },
      });
      return new Response(ANSWER, { headers: { location: LOCATION } });
    }
  );
  assert.equal(result.ok, true);
});

test("sets the requested voice in native Codex audio output configuration", async () => {
  const voice = "ember";
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: ACCOUNT, instructions: "", voice },
    async (_url, options) => {
      assert.deepEqual(JSON.parse(String(options.body)), {
        sdp: OFFER,
        session: {
          model: CODEX_LIVE_MODEL,
          instructions: "",
          delegation: { type: "client" },
          audio: { output: { voice } },
        },
      });
      return new Response(ANSWER, { headers: { location: LOCATION } });
    }
  );
  assert.equal(result.ok, true);
});

test("sends startup conversation items as native initial_items", async () => {
  const initialItems = [
    {
      type: "message" as const,
      role: "developer" as const,
      content: [{ type: "input_text" as const, text: "Answer in Portuguese." }],
    },
    {
      type: "message" as const,
      role: "assistant" as const,
      content: [{ type: "output_text" as const, text: "Combinado." }],
    },
  ];
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: ACCOUNT, instructions: "", initialItems },
    async (_url, options) => {
      assert.deepEqual(JSON.parse(String(options.body)).session.initial_items, initialItems);
      return new Response(ANSWER, { headers: { location: LOCATION } });
    }
  );
  assert.equal(result.ok, true);
});

test("omits initial_items when no startup items are given", async () => {
  for (const initialItems of [undefined, []]) {
    const result = await createCodexLiveCall(
      { sdp: OFFER, account: ACCOUNT, instructions: "", initialItems },
      async (_url, options) => {
        assert.equal("initial_items" in JSON.parse(String(options.body)).session, false);
        return new Response(ANSWER, { headers: { location: LOCATION } });
      }
    );
    assert.equal(result.ok, true);
  }
});

test("reads a UUID call id from an absolute Location on explicit direct egress", async () => {
  const callId = "9e0612c1-b46d-49ba-b869-0f47a753ecc9";
  const requests: CapturedRequest[] = [];
  const result = await createCodexLiveCall({ sdp: OFFER, account: ACCOUNT }, async (...request) => {
    requests.push(request);
    return new Response(ANSWER, {
      headers: {
        location: `https://api.openai.com/v1/live/${callId}?control=1`,
      },
    });
  });

  assert.equal(result.ok, true);
  assert.equal(result.callId, callId);
  assert.equal(requests[0][1].dispatcher, getDefaultDispatcher("chatgpt.com"));
});

test("sanitizes upstream rejection and cancels its unread body", async () => {
  for (const [upstreamStatus, status, code] of [
    [401, 403, "codex_live_access_denied"],
    [403, 403, "codex_live_access_denied"],
    [429, 429, "codex_live_rate_limited"],
    [500, 502, "codex_live_upstream_error"],
  ] as const) {
    let calls = 0;
    let cancelled = false;
    const upstream = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode("private upstream error"));
        },
        cancel() {
          cancelled = true;
        },
      }),
      { status: upstreamStatus }
    );
    const result = await createCodexLiveCall({ sdp: OFFER, account: ACCOUNT }, async () => {
      calls++;
      return upstream;
    });

    assert.equal(result.ok, false);
    assert.equal(result.status, status);
    assert.equal(result.code, code);
    assert.equal(result.call, undefined);
    assert.doesNotMatch(JSON.stringify(result), /private upstream error|test-access-token/);
    assert.equal(calls, 1);
    assert.equal(cancelled, true);
  }
});

test("rejects a missing or invalid Location without treating its host as a call ID", async () => {
  for (const headers of [
    {},
    { location: "https://rtc_not_a_call.example/unknown" },
    { location: "/v1/live/rtc_with%2Fslash" },
  ]) {
    const result = await createCodexLiveCall(
      { sdp: OFFER, account: ACCOUNT },
      async () => new Response(ANSWER, { headers })
    );
    assert.equal(result.ok, false);
    assert.equal(result.status, 502);
    assert.equal(result.call, undefined);
  }
});

test("keeps the call identity available for cleanup when accepted signaling has unusable SDP", async () => {
  for (const body of ["not an SDP answer", "x".repeat(CODEX_LIVE_MAX_SDP_BYTES + 1)]) {
    const result = await createCodexLiveCall(
      { sdp: OFFER, account: ACCOUNT },
      async () => new Response(body, { headers: { location: LOCATION } })
    );
    assert.equal(result.ok, false);
    assert.equal(result.status, 502);
    assert.equal(result.call?.callId, "rtc_test");
    assert.match(result.call?.sessionId ?? "", /^[0-9a-f-]{36}$/);
  }
});

test("cancels the upstream body read and returns known call identity after disconnect", async () => {
  const abort = new AbortController();
  const upstream = new ReadableStream({
    pull() {
      queueMicrotask(() => abort.abort(new Error("private cancellation details")));
    },
  });
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: ACCOUNT, signal: abort.signal },
    async () => new Response(upstream, { headers: { location: LOCATION } })
  );

  assert.equal(result.ok, false);
  assert.equal(result.status, 499);
  assert.equal(result.call?.callId, "rtc_test");
  assert.doesNotMatch(JSON.stringify(result), /private cancellation details/);
});

test("pre-cancelled callers never dispatch a call", async () => {
  let dispatched = false;
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: ACCOUNT, signal: AbortSignal.abort() },
    async () => {
      dispatched = true;
      throw new Error("unexpected network operation");
    }
  );

  assert.equal(result.ok, false);
  assert.equal(result.status, 499);
  assert.equal(dispatched, false);
});

test("an invalid selected proxy never falls back to direct egress", async () => {
  let dispatched = false;
  const result = await createCodexLiveCall(
    { sdp: OFFER, account: { ...ACCOUNT, proxyConfig: "" } },
    async () => {
      dispatched = true;
      throw new Error("unexpected network operation");
    }
  );

  assert.equal(result.ok, false);
  assert.equal(result.status, 502);
  assert.equal(dispatched, false);
});

test("the native session forwards the selected 1.2 model without changing the 1.1 default", async () => {
  for (const model of ["gpt-live-1.2-codex", CODEX_LIVE_MODEL] as const) {
    const result = await createCodexLiveCall(
      { sdp: OFFER, account: ACCOUNT, model },
      async (_, init) => {
        assert.equal(JSON.parse(String(init.body)).session.model, model);
        return new Response(ANSWER, { status: 201, headers: { location: LOCATION } });
      }
    );
    assert.equal(result.ok, true);
  }
});
