import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import { CODEX_LIVE_MAX_SDP_BYTES } from "@omniroute/open-sse/services/realtime/codexLiveSdp.ts";
import { handleCodexLiveSignaling } from "../../src/app/api/v1/realtime/calls/signaling.ts";
import { createCodexAgentHub } from "../../src/server/realtime/codexAgentHub.ts";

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
const BEARER = "test-router-secret";
const INSTRUCTIONS = "Es ist Zeit für den persönlichen Testwert.";
const GRANT = { authorize: async () => null };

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

function agentForm(
  sdp = OFFER,
  session = JSON.stringify({ mode: "agent", instructions: INSTRUCTIONS })
) {
  const form = new FormData();
  form.append("sdp", sdp);
  form.append("session", session);
  return form;
}

function agentOfferRequest(
  body: BodyInit = agentForm(),
  options: RequestInit = {},
  query = MODEL_QUERY
) {
  return new Request(`https://omniroute.example/v1/realtime/calls${query}`, {
    ...options,
    method: "POST",
    headers: { Authorization: `Bearer ${BEARER}`, ...options.headers },
    body,
    duplex: "half",
  } as RequestInit);
}

function signalingHarness(
  overrides: Partial<Dependencies> = {},
  version: "gpt-live-1.1-codex" | "gpt-live-1.2-codex" = "gpt-live-1.1-codex"
) {
  const events: string[] = [];
  const hub = createCodexAgentHub();
  let agentHandle: string | undefined;
  let endSession: () => void = () => assert.fail("No sideband session");
  const deps: Dependencies = {
    async authorize(request) {
      assert.equal(request.bodyUsed, false);
      events.push("authorize");
      return {
        ok: true,
        account: ACCOUNT,
        model: version,
        controlGrant: GRANT,
        async checkBeforeDispatch() {
          assert.equal(request.bodyUsed, true);
          events.push("dispatch-check");
          return null;
        },
        releaseSignaling: () => events.push("release-signaling"),
        release: () => events.push("release"),
      };
    },
    registerAgentCall(bearer, model, grant) {
      assert.equal(bearer, BEARER);
      assert.equal(model, "codex/" + version);
      assert.equal(grant, GRANT);
      events.push("register-agent");
      const call = hub.create(bearer, model, grant);
      agentHandle = call?.handle;
      return call;
    },
    async createCall({ sdp, account, signal, model }) {
      assert.equal(model, version);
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
        appendContext: () => undefined,
        sendResult: () => undefined,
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
    hub,
    agentHandle: () => agentHandle,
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

test("a cx 1.2 agent call registers its canonical version and signals that same version", async () => {
  const harness = signalingHarness({}, "gpt-live-1.2-codex");
  try {
    const response = await harness.post(
      agentOfferRequest(agentForm(), {}, "?model=cx/gpt-live-1.2-codex")
    );
    assert.equal(response.status, 200);
    assert.ok(harness.agentHandle());
    assert.ok(harness.events.includes("create"));
  } finally {
    harness.hub.closeAll();
  }
});

test("the agent offer returns an authenticated opaque handle without waiting for sideband", async () => {
  const harness = signalingHarness({
    async createCall({ instructions, sdp, account, voice }) {
      assert.equal(instructions, INSTRUCTIONS);
      assert.equal(voice, undefined);
      assert.equal(sdp, OFFER);
      assert.equal(account, ACCOUNT);
      return { ok: true, sdp: ANSWER, ...CALL };
    },
  });
  try {
    const response = await harness.post(agentOfferRequest());
    const handle = harness.agentHandle();
    assert.ok(handle);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), ANSWER);
    assert.equal(response.headers.get("content-type"), "application/sdp");
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("access-control-expose-headers"), "Location");
    assert.equal(response.headers.get("location"), `/v1/realtime/calls/${handle}`);
    assert.doesNotMatch(JSON.stringify([...response.headers]), /private-call|upstream-secret/);
    assert.equal(harness.hub.authenticate(handle, "different-key"), null);
    assert.ok(harness.hub.authenticate(handle, BEARER));
    assert.deepEqual(harness.events, [
      "authorize",
      "dispatch-check",
      "register-agent",
      "activate",
      "dispatch-check",
      "release-signaling",
    ]);
  } finally {
    harness.hub.closeAll();
  }
});

test("passes supported agent voices to the provider call", async () => {
  for (const voice of ["cove", "ember", "spruce", "juniper"]) {
    const harness = signalingHarness({
      async createCall(options) {
        assert.equal(options.voice, voice);
        return { ok: true, sdp: ANSWER, ...CALL };
      },
    });
    try {
      const session = JSON.stringify({ mode: "agent", instructions: INSTRUCTIONS, voice });
      const response = await harness.post(agentOfferRequest(agentForm(OFFER, session)));
      assert.equal(response.status, 200);
      assert.equal(await response.text(), ANSWER);
    } finally {
      harness.hub.closeAll();
    }
  }
});

test("rejects unsupported voice names and types before registering an agent call", async () => {
  for (const voice of ["", "Cove", "invalid-voice", null, 123, { name: "cove" }]) {
    const harness = signalingHarness();
    const session = JSON.stringify({ mode: "agent", instructions: INSTRUCTIONS, voice });
    const response = await harness.post(agentOfferRequest(agentForm(OFFER, session)));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error.message, /supported voice/);
    assert.equal(response.headers.get("location"), null);
    assert.deepEqual(harness.events, ["authorize", "release-signaling", "release"]);
  }
});

const INITIAL_ITEMS = [
  {
    type: "message",
    role: "developer",
    content: [{ type: "input_text", text: "Answer in Portuguese." }],
  },
  {
    type: "message",
    role: "user",
    content: [{ type: "input_text", text: "The secret word is pineapple." }],
  },
  { type: "message", role: "assistant", content: [{ type: "output_text", text: "Got it." }] },
];

test("passes agent initial_items to the provider call", async () => {
  const harness = signalingHarness({
    async createCall(options) {
      assert.deepEqual(options.initialItems, INITIAL_ITEMS);
      return { ok: true, sdp: ANSWER, ...CALL };
    },
  });
  try {
    const session = JSON.stringify({
      mode: "agent",
      instructions: INSTRUCTIONS,
      initial_items: INITIAL_ITEMS,
    });
    const response = await harness.post(agentOfferRequest(agentForm(OFFER, session)));
    assert.equal(response.status, 200);
  } finally {
    harness.hub.closeAll();
  }
});

test("rejects malformed or oversized initial_items before registering an agent call", async () => {
  const message = (role: string, type: string, text = "x") => ({
    type: "message",
    role,
    content: [{ type, text }],
  });
  for (const initial_items of [
    [message("assistant", "input_text")],
    [message("user", "output_text")],
    [message("system", "input_text")],
    [message("user", "input_text", "")],
    [{ ...message("user", "input_text"), id: "item_1" }],
    Array.from({ length: 129 }, () => message("user", "input_text")),
    [message("user", "input_text", "a".repeat(32 * 1024 + 1))],
    "not-an-array",
  ]) {
    const harness = signalingHarness();
    const session = JSON.stringify({ mode: "agent", instructions: INSTRUCTIONS, initial_items });
    const response = await harness.post(agentOfferRequest(agentForm(OFFER, session)));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error.message, /initial_items/);
    assert.deepEqual(harness.events, ["authorize", "release-signaling", "release"]);
  }
});

test("the public handle preserves the configured Next.js base path for the API alias", async () => {
  const harness = signalingHarness();
  const request = new NextRequest(
    `https://omniroute.example/proxy/api/v1/realtime/calls${MODEL_QUERY}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${BEARER}` },
      body: agentForm(),
      nextConfig: { basePath: "/proxy" },
    }
  );
  try {
    const response = await harness.post(request);
    const handle = harness.agentHandle();
    assert.ok(handle);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("location"), `/proxy/v1/realtime/calls/${handle}`);
  } finally {
    harness.hub.closeAll();
  }
});

test("a terminal provider event during the final authorization check cannot return a dead handle", async () => {
  let endProvider: (() => void) | undefined;
  const harness = signalingHarness({
    async authorize() {
      return {
        ok: true,
        account: ACCOUNT,
        model: "gpt-live-1.1-codex",
        controlGrant: GRANT,
        async checkBeforeDispatch() {
          await Promise.resolve();
          endProvider?.();
          return null;
        },
        releaseSignaling: () => undefined,
        release: () => undefined,
      };
    },
    activateControl({ agent }) {
      assert.ok(agent);
      endProvider = () => agent.providerEnded("provider_failed");
      return {
        appendContext: () => undefined,
        sendResult: () => undefined,
        close: () => undefined,
      };
    },
  });
  const response = await harness.post(agentOfferRequest());
  const handle = harness.agentHandle();
  assert.ok(handle);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("location"), null);
  assert.equal(harness.hub.authenticate(handle, BEARER), null);
});

test("validates the agent fields, UTF-8 byte budget, and audio-only SDP before registration", async () => {
  const duplicate = agentForm();
  duplicate.append("sdp", OFFER);
  const extra = agentForm();
  extra.append("account", "other");
  const file = agentForm();
  file.set(
    "session",
    new Blob([JSON.stringify({ mode: "agent", instructions: "" })]),
    "session.json"
  );
  // Model bytes arriving over HTTP for early and streaming rejection. Node's in-memory
  // FormData request producer continues enqueueing after a consumer cancels mid-upload.
  const largeForm = agentOfferRequest(agentForm("x".repeat(80 * 1024)));
  const largeBody = new Uint8Array(await largeForm.arrayBuffer());
  const multipartType = largeForm.headers.get("content-type") ?? "";
  const cases: ReadonlyArray<[BodyInit, Record<string, string>, number]> = [
    [duplicate, {}, 400],
    [extra, {}, 400],
    [file, {}, 400],
    [agentForm(OFFER, "{invalid JSON}"), {}, 400],
    [agentForm(OFFER, JSON.stringify({ mode: "voice", instructions: "" })), {}, 400],
    [agentForm(OFFER, JSON.stringify({ mode: "agent", instructions: 5 })), {}, 400],
    [agentForm(OFFER, JSON.stringify({ mode: "agent", instructions: "", tools: [] })), {}, 400],
    [agentForm(OFFER, JSON.stringify({ mode: "agent", instructions: "ä".repeat(4097) })), {}, 400],
    [agentForm(`${OFFER}m=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n`), {}, 400],
    [agentForm(OFFER + "x".repeat(CODEX_LIVE_MAX_SDP_BYTES)), {}, 413],
    [largeBody, { "Content-Type": multipartType, "Content-Length": String(80 * 1024 + 1) }, 413],
    [largeBody, { "Content-Type": multipartType, "Content-Length": "10" }, 413],
    ["invalid body", { "Content-Type": "multipart/form-data" }, 400],
    [new Uint8Array([0xe2, 0x82]), { "Content-Type": "multipart/form-data; boundary=a" }, 400],
  ];
  for (const [body, headers, status] of cases) {
    const harness = signalingHarness();
    const response = await harness.post(agentOfferRequest(body, { headers }));
    assert.equal(response.status, status);
    assert.equal(response.headers.get("location"), null);
    assert.deepEqual(harness.events, ["authorize", "release-signaling", "release"]);
  }
});

test("revocation before the SDP handoff closes an attached agent call and hides its handle", async () => {
  let allowed = true;
  const harness = signalingHarness({
    async authorize() {
      return {
        ok: true,
        account: ACCOUNT,
        model: "gpt-live-1.1-codex",
        controlGrant: GRANT,
        async checkBeforeDispatch() {
          return allowed ? null : Response.json({ error: "revoked" }, { status: 403 });
        },
        releaseSignaling: () => undefined,
        release: () => undefined,
      };
    },
    async createCall() {
      allowed = false;
      return { ok: true, sdp: ANSWER, ...CALL };
    },
  });
  const response = await harness.post(agentOfferRequest());
  const handle = harness.agentHandle();
  assert.ok(handle);
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("location"), null);
  assert.equal(harness.hub.authenticate(handle, BEARER), null);
  assert.deepEqual(harness.events, ["register-agent", "activate", "close"]);
});

test("a failed or cancelled agent setup removes the handle and closes an allocated provider call", async () => {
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
    const response = await harness.post(agentOfferRequest(agentForm(), { signal: abort.signal }));
    assert.equal(response.status, disconnect ? 499 : 502);
    assert.equal(response.headers.get("location"), null);
    const handle = harness.agentHandle();
    assert.ok(handle);
    assert.equal(harness.hub.authenticate(handle, BEARER), null);
    assert.deepEqual(harness.events, [
      "authorize",
      "dispatch-check",
      "register-agent",
      "activate",
      "release-signaling",
      "close",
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

test("stalled or canceled raw and multipart uploads release their reservations", async () => {
  for (const [cancel, agent] of [
    [false, false],
    [false, true],
    [true, false],
    [true, true],
  ]) {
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
    const request = agent
      ? agentOfferRequest(body, {
          signal: abort.signal,
          headers: { "Content-Type": "multipart/form-data; boundary=example" },
        })
      : offerRequest(body, { signal: abort.signal });
    const response = await harness.post(request);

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
        model: "gpt-live-1.1-codex",
        controlGrant: GRANT,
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
        model: "gpt-live-1.1-codex",
        controlGrant: GRANT,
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
