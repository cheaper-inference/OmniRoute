import assert from "node:assert/strict";
import { test } from "node:test";
import { getRealtimeAdapter } from "@omniroute/open-sse/services/realtime/adapter.ts";
import { GET } from "../../src/app/api/v1/realtime/route.ts";
import type { RealtimeSessionPolicy } from "../../src/server/realtime/policy.ts";
import { prepareRealtimeRelay } from "../../src/server/realtime/prepareSession.ts";

const adapter = getRealtimeAdapter("openai");
assert.ok(adapter);

function testRelay(allowAutomaticResponses: boolean) {
  const calls = { admission: 0, explicit: 0, created: 0, usage: 0, missing: 0, close: 0 };
  let allowed = true;
  const policy: RealtimeSessionPolicy = {
    provider: "openai",
    model: "gpt-realtime",
    apiKey: "fake-api-key",
    proxy: null,
    allowAutomaticResponses,
    async checkResponseAdmission() {
      calls.admission++;
      return allowed ? null : new Response(null, { status: 403 });
    },
    async authorizeResponse() {
      calls.explicit++;
      return null;
    },
    async authorizeAutomaticResponse() {
      calls.created++;
      return null;
    },
    async recordUsage() {
      calls.usage++;
    },
    async recordMissingUsage() {
      calls.missing++;
    },
    close() {
      calls.close++;
    },
  };
  const relay = prepareRealtimeRelay(policy, adapter);
  const message = (event: unknown) => Buffer.from(JSON.stringify(event));
  return {
    calls,
    async client(event: unknown, dispatch = true) {
      const decision = await relay.inspectClientMessage(message(event), false);
      if (typeof decision !== "function") return decision;
      if (dispatch) decision();
      return true;
    },
    async upstream(event: unknown) {
      const data = message(event);
      relay.observeUpstreamMessage(data, false);
      return relay.inspectUpstreamMessage?.(data, false);
    },
    close: relay.close,
    revoke() {
      allowed = false;
    },
  };
}

const AUTO_VAD = { type: "server_vad", create_response: true, interrupt_response: true };
const AUDIO = { type: "input_audio_buffer.append", audio: "AAABAA==" };
const SESSION_CREATED = {
  type: "session.created",
  session: { audio: { input: { turn_detection: AUTO_VAD } } },
};

test("unrestricted Realtime sessions retain native VAD and count observed responses once", async () => {
  const relay = testRelay(true);
  assert.equal(await relay.upstream(SESSION_CREATED), true);
  assert.equal(await relay.client(AUDIO), true);
  assert.equal(
    await relay.client({
      type: "session.update",
      session: { audio: { input: { turn_detection: AUTO_VAD } } },
    }),
    true
  );
  assert.equal(await relay.client({ type: "response.create" }), true);
  assert.equal(
    await relay.upstream({ type: "response.created", response: { id: "resp_explicit" } }),
    true
  );
  assert.equal(
    await relay.upstream({ type: "response.created", response: { id: "resp_vad" } }),
    true
  );
  assert.equal(
    await relay.upstream({
      type: "response.done",
      response: {
        id: "resp_vad",
        status: "completed",
        usage: { input_tokens: 4, output_tokens: 3, total_tokens: 7 },
      },
    }),
    true
  );
  relay.close();
  assert.deepEqual(relay.calls, {
    admission: 2,
    explicit: 0,
    created: 2,
    usage: 1,
    missing: 0,
    close: 1,
  });
});

test("unrestricted Realtime audio is checked again after API key revocation", async () => {
  const relay = testRelay(true);
  assert.equal(await relay.client(AUDIO), true);
  relay.revoke();
  assert.match(String(await relay.client(AUDIO)), /blocked by API key policy/);
});

test("limited keys require provider acknowledgement of manual response creation before audio", async () => {
  const relay = testRelay(false);
  await relay.upstream(SESSION_CREATED);
  assert.match(String(await relay.client(AUDIO)), /create_response/);
  assert.equal(
    await relay.client({
      type: "session.update",
      session: { audio: { input: { turn_detection: { ...AUTO_VAD, create_response: false } } } },
    }),
    true
  );
  assert.match(String(await relay.client(AUDIO)), /session\.updated/);
  await relay.upstream({
    type: "session.updated",
    session: { audio: { input: { turn_detection: { ...AUTO_VAD, create_response: false } } } },
  });
  assert.equal(await relay.client(AUDIO), true);
  assert.equal(await relay.client({ type: "response.create" }), true);
  assert.match(String(await relay.client({ type: "response.create" })), /Wait for response\.done/);
  await relay.upstream({
    type: "response.done",
    response: {
      id: "resp_limited",
      status: "completed",
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    },
  });
  assert.equal(await relay.client({ type: "response.create" }), true);
  assert.equal(
    await relay.client({ type: "response.create", response: { model: "another-model" } }),
    false
  );
  assert.equal(relay.calls.explicit, 2);
  relay.close();
  assert.equal(relay.calls.usage, 1);
  assert.equal(relay.calls.missing, 1);
});

test("manual generation with no terminal usage is accounted for only once and only after dispatch", async () => {
  const failed = testRelay(false);
  assert.equal(await failed.client({ type: "response.create" }), true);
  await failed.upstream({
    type: "response.done",
    response: { id: "resp_missing", status: "failed" },
  });
  failed.close();
  assert.equal(failed.calls.missing, 1);

  const aborted = testRelay(false);
  assert.equal(await aborted.client({ type: "response.create" }, false), true);
  aborted.close();
  assert.equal(aborted.calls.missing, 0);
});

test("Realtime HTTP route advertises the required upgrade", async () => {
  const response = GET();
  assert.equal(response.status, 426);
  assert.equal(response.headers.get("upgrade"), "websocket");
  assert.equal((await response.json()).error.code, "upgrade_required");
});
