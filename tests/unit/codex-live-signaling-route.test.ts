import assert from "node:assert/strict";
import { test } from "node:test";
import { CODEX_LIVE_MAX_SDP_BYTES } from "@omniroute/open-sse/services/realtime/codexLiveSdp.ts";
import { handleCodexLiveSignaling } from "../../src/app/api/v1/realtime/calls/signaling.ts";

const MODEL_QUERY = "?model=codex/gpt-live-1.1-codex";
const OFFER = [
  "v=0",
  "o=- 123 1 IN IP4 127.0.0.1",
  "s=-",
  "t=0 0",
  "a=group:BUNDLE 0",
  "m=audio 9 UDP/TLS/RTP/SAVPF 111",
  "c=IN IP4 0.0.0.0",
  "a=mid:0",
  "a=sendrecv",
  "a=rtcp-mux",
  "a=rtpmap:111 opus/48000/2",
  "",
].join("\r\n");
const ANSWER = OFFER.replace("123 1", "456 1");
const ACCOUNT = {
  accessToken: "upstream-secret",
  accountId: "upstream-account",
  connectionId: "stored-connection",
  proxyConfig: null,
  sidebandProxyConfig: "http://sideband-proxy.example",
};
const CALL = { callId: "private-call", sessionId: "private-session" };

type Dependencies = Parameters<typeof handleCodexLiveSignaling>[1];

function offerRequest(body: BodyInit = OFFER, options: RequestInit & { path?: string } = {}) {
  const { headers, path = "/v1/realtime/calls", ...init } = options;
  return new Request(`https://omniroute.example${path}${MODEL_QUERY}`, {
    ...init,
    method: "POST",
    headers: { "Content-Type": "application/sdp", ...headers },
    body,
    duplex: "half",
  } as RequestInit);
}

function signalingHarness(overrides: Partial<Dependencies> = {}) {
  const events: string[] = [];
  let endSession: () => void = () => assert.fail("No sideband session");
  const deps: Dependencies = {
    async authorize(request) {
      assert.equal(request.bodyUsed, false);
      events.push("authorize");
      return {
        ok: true,
        account: ACCOUNT,
        async checkBeforeDispatch() {
          assert.equal(request.bodyUsed, true);
          events.push("dispatch-check");
          return null;
        },
        releaseSignaling: () => events.push("release-signaling"),
        release: () => events.push("release"),
      };
    },
    async createCall({ sdp, account, signal }) {
      assert.equal(sdp, OFFER);
      assert.equal(account, ACCOUNT);
      assert.equal(signal.aborted, false);
      events.push("create");
      return { ok: true, sdp: ANSWER, ...CALL };
    },
    activateControl({ callId, sessionId, account, onClose }) {
      assert.deepEqual({ callId, sessionId }, CALL);
      assert.deepEqual(account, { ...ACCOUNT, proxyConfig: ACCOUNT.sidebandProxyConfig });
      events.push("activate");
      endSession = onClose;
      return {
        close() {
          events.push("close");
          endSession();
        },
      };
    },
    ...overrides,
  };
  return {
    events,
    post: (request: Request) => handleCodexLiveSignaling(request, deps),
    endSession: () => endSession(),
  };
}

test("the public route accepts preflight and requires Bearer authorization before SDP parsing", async () => {
  const { OPTIONS, POST } = await import("../../src/app/api/v1/realtime/calls/route.ts");
  const preflight = OPTIONS();
  assert.equal(preflight.status, 204);
  assert.match(preflight.headers.get("access-control-allow-headers") ?? "", /Authorization/);
  for (const path of ["/v1/realtime/calls", "/api/v1/realtime/calls"]) {
    const response = await POST(offerRequest("malformed", { path }));
    assert.equal(response.status, 401);
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
});

test("Codex Live hands off the private sideband and returns only the SDP answer", async () => {
  for (const path of ["/v1/realtime/calls", "/api/v1/realtime/calls"]) {
    const harness = signalingHarness();
    const abort = new AbortController();
    const response = await harness.post(offerRequest(OFFER, { path, signal: abort.signal }));

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/sdp");
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("location"), null);
    assert.equal(await response.text(), ANSWER);
    abort.abort();
    assert.deepEqual(harness.events, [
      "authorize",
      "dispatch-check",
      "create",
      "activate",
      "dispatch-check",
      "release-signaling",
    ]);
    harness.endSession();
    assert.deepEqual(harness.events, [
      "authorize",
      "dispatch-check",
      "create",
      "activate",
      "dispatch-check",
      "release-signaling",
      "release",
    ]);
  }
});

test("a denied request never reads SDP or creates a call", async () => {
  let canceled = false;
  const body = new ReadableStream<Uint8Array>(
    {
      pull() {
        assert.fail("Unauthorized SDP stream was read");
      },
      cancel() {
        canceled = true;
      },
    },
    { highWaterMark: 0 }
  );
  const harness = signalingHarness({
    async authorize() {
      return {
        ok: false,
        response: Response.json({ error: "denied" }, { status: 401 }),
      };
    },
  });
  const response = await harness.post(offerRequest(body));

  assert.equal(response.status, 401);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(canceled, true);
  assert.deepEqual(harness.events, []);
});

test("only bounded UTF-8 WebRTC audio SDP can reach Codex", async () => {
  const cases: Array<[BodyInit, Record<string, string>, number]> = [
    [OFFER, { "Content-Type": "application/json" }, 415],
    [OFFER, { "Content-Encoding": "gzip" }, 415],
    [OFFER, { "Content-Length": String(CODEX_LIVE_MAX_SDP_BYTES + 1) }, 413],
    ["x".repeat(CODEX_LIVE_MAX_SDP_BYTES + 1), { "Content-Length": "10" }, 413],
    [new Uint8Array([0xe2, 0x82]), {}, 400],
    [JSON.stringify({ sdp: OFFER }), {}, 400],
    [OFFER.replace("m=audio", "m=video"), {}, 400],
    [OFFER.replace("m=audio 9", "m=audio 0"), {}, 400],
    [`${OFFER}m=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n`, {}, 400],
    [`${OFFER}m=audio 9 UDP/TLS/RTP/SAVPF 111\r\n`, {}, 400],
  ];
  for (const [body, headers, status] of cases) {
    const harness = signalingHarness();
    const response = await harness.post(offerRequest(body, { headers }));
    assert.equal(response.status, status);
    assert.deepEqual(harness.events, ["authorize", "release-signaling", "release"]);
  }
});

test("a stalled or canceled SDP upload releases its reservation", async () => {
  for (const cancel of [false, true]) {
    const abort = new AbortController();
    let canceled = false;
    const body = new ReadableStream<Uint8Array>(
      {
        pull() {
          if (cancel) abort.abort();
        },
        cancel() {
          canceled = true;
        },
      },
      { highWaterMark: 0 }
    );
    const harness = signalingHarness({ uploadTimeoutMs: 5 });
    const response = await harness.post(offerRequest(body, { signal: abort.signal }));

    assert.equal(response.status, cancel ? 499 : 408);
    assert.equal(canceled, true);
    assert.deepEqual(harness.events, ["authorize", "release-signaling", "release"]);
  }
});

test("dispatch admission can deny a validated offer before Codex receives it", async () => {
  let releasedSignaling = false;
  let released = false;
  const harness = signalingHarness({
    async authorize(request) {
      return {
        ok: true,
        account: ACCOUNT,
        async checkBeforeDispatch() {
          assert.equal(request.bodyUsed, true);
          return Response.json({ error: "revoked" }, { status: 403 });
        },
        releaseSignaling() {
          releasedSignaling = true;
        },
        release() {
          released = true;
        },
      };
    },
  });
  const response = await harness.post(offerRequest());

  assert.equal(response.status, 403);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(releasedSignaling, true);
  assert.equal(released, true);
  assert.deepEqual(harness.events, []);
});

test("revocation while awaiting Codex closes the call without giving the peer an answer", async () => {
  let allowed = true;
  let releasedSignaling = false;
  let released = false;
  const harness = signalingHarness({
    async authorize() {
      return {
        ok: true,
        account: ACCOUNT,
        async checkBeforeDispatch() {
          return allowed ? null : Response.json({ error: "revoked" }, { status: 403 });
        },
        releaseSignaling() {
          releasedSignaling = true;
        },
        release() {
          released = true;
        },
      };
    },
    async createCall() {
      allowed = false;
      return { ok: true, sdp: ANSWER, ...CALL };
    },
  });
  const response = await harness.post(offerRequest());

  assert.equal(response.status, 403);
  assert.doesNotMatch(await response.text(), /v=0/);
  assert.deepEqual(harness.events, ["activate", "close"]);
  assert.equal(releasedSignaling, true);
  assert.equal(released, true);
});

test("an allocated upstream call is closed if signaling fails or the caller disconnects", async () => {
  for (const disconnect of [false, true]) {
    const abort = new AbortController();
    const harness = signalingHarness({
      async createCall() {
        if (disconnect) abort.abort();
        return {
          ok: false,
          status: 502,
          code: "codex_live_upstream_error",
          message: "Codex Live returned an invalid answer",
          call: CALL,
        };
      },
    });
    const response = await harness.post(offerRequest(OFFER, { signal: abort.signal }));

    assert.equal(response.status, disconnect ? 499 : 502);
    assert.doesNotMatch(await response.text(), /private-call|private-session|upstream-secret/);
    assert.deepEqual(harness.events, [
      "authorize",
      "dispatch-check",
      "activate",
      "release-signaling",
      "close",
      "release",
    ]);
  }
});

test("unexpected internal errors return a constant response and release the reservation", async () => {
  const harness = signalingHarness({
    async createCall() {
      throw new Error(ACCOUNT.accessToken);
    },
  });
  const response = await harness.post(offerRequest());

  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /upstream-secret/);
  assert.deepEqual(harness.events, ["authorize", "dispatch-check", "release-signaling", "release"]);
});
