import assert from "node:assert/strict";
import { test } from "node:test";

import {
  CODEX_AGENT_HANDLE_PATTERN,
  createCodexAgentHub,
  getCodexAgentHub,
  type CodexAgentServerEvent,
} from "../../src/server/realtime/codexAgentHub.ts";

const OWNER = "sample-omniroute-key";
const MODEL = "codex/gpt-live-1.1-codex";
const grant = { authorize: async () => null };
const delegation = { request_id: "request-1", task: "Find the private test value." };
const result = {
  type: "delegation.result",
  request_id: delegation.request_id,
  text: "Test value.",
};

function fakeController() {
  const events: CodexAgentServerEvent[] = [];
  const closes: number[] = [];
  return {
    events,
    closes,
    send(event: (typeof events)[number]) {
      events.push(event);
    },
    close(code: number) {
      closes.push(code);
    },
  };
}

function fakeProvider() {
  const results: Array<{ request_id: string; text: string }> = [];
  const context: string[] = [];
  const channels: Array<string | undefined> = [];
  let closed = 0;
  return {
    results,
    context,
    channels,
    get closed() {
      return closed;
    },
    sendResult(value: (typeof results)[number]): void | Promise<void> {
      results.push(value);
    },
    appendContext(value: string, channel?: string) {
      context.push(value);
      channels.push(channel);
    },
    close() {
      closed++;
    },
  };
}

function newCall() {
  const hub = createCodexAgentHub();
  const call = hub.create(OWNER, MODEL, grant);
  assert.ok(call);
  return { hub, call };
}

test("creates separate opaque handles scoped to the exact API key and call", () => {
  const { hub, call } = newCall();
  const second = hub.create(OWNER, MODEL, grant);
  assert.ok(second);
  assert.match(call.handle, CODEX_AGENT_HANDLE_PATTERN);
  assert.notEqual(call.handle, second.handle);
  assert.equal(hub.authenticate(call.handle, OWNER), call);
  assert.equal(hub.authenticate(second.handle, OWNER), second);
  assert.equal(hub.authenticate(call.handle, OWNER.toUpperCase()), null);
  assert.equal(hub.authenticate(call.handle, "another-key"), null);
  assert.equal(hub.authenticate(call.handle + "=", OWNER), null);
  assert.equal(hub.authenticate(call.handle, ""), null);
  assert.equal(createCodexAgentHub().authenticate(call.handle, OWNER), null);
  assert.equal(call.model, MODEL);
  assert.equal(call.grant, grant);
  assert.equal(getCodexAgentHub(), getCodexAgentHub());
  hub.closeAll();
  assert.equal(hub.authenticate(call.handle, OWNER), null);
  assert.equal(hub.authenticate(second.handle, OWNER), null);
});

test("enforces call capacity, frees space on closure, and rejects a stale attach", () => {
  const { hub, call } = newCall();
  for (let index = 1; index < 64; index++) assert.ok(hub.create(OWNER, MODEL, grant));
  assert.equal(hub.create(OWNER, MODEL, grant), null);
  call.end("call_closed");
  assert.equal(call.attachController(fakeController()), null);
  assert.ok(hub.create(OWNER, MODEL, grant));
  hub.closeAll();
});

test("reports independent readiness and buffers one delegation before controller attach", async () => {
  const { hub, call } = newCall();
  const provider = fakeProvider();
  assert.equal(call.attachProvider(provider), true);
  call.requestDelegation(delegation);
  call.requestDelegation(delegation);
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);
  assert.equal(call.attachController(fakeController()), null);
  assert.deepEqual(controller.events, [{ type: "controller.registered" }]);

  await session.submit({ type: "session.context.append", text: "Too early" });
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_unavailable" });
  assert.deepEqual(provider.context, []);
  call.markProviderReady();
  call.markProviderReady();
  assert.deepEqual(controller.events.slice(2), [
    { type: "provider.ready" },
    { type: "agent.ready" },
    { type: "delegation.created", ...delegation },
  ]);
  await session.submit({ type: "session.context.append", text: "Agent instruction äß" });
  assert.deepEqual(provider.context, ["Agent instruction äß"]);
  await session.submit({ type: "session.close" });
  assert.equal(provider.closed, 1);
  assert.deepEqual(controller.closes, [1000]);
  assert.equal(hub.authenticate(call.handle, OWNER), null);
});

test("forwards an optional session context channel and rejects unknown channels", async () => {
  const { call } = newCall();
  const provider = fakeProvider();
  call.attachProvider(provider);
  call.markProviderReady();
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);
  await session.submit({
    type: "session.context.append",
    text: "Quiet fact",
    channel: "commentary",
  });
  await session.submit({ type: "session.context.append", text: "Spoken fact" });
  await session.submit({ type: "session.context.append", text: "Bad", channel: "loud" });
  assert.deepEqual(provider.context, ["Quiet fact", "Spoken fact"]);
  assert.deepEqual(provider.channels, ["commentary", undefined]);
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "invalid_message" });
});

test("replays unresolved delegation after controller reconnect and forwards a result once", async () => {
  const { call } = newCall();
  const provider = fakeProvider();
  call.attachProvider(provider);
  call.markProviderReady();

  const first = fakeController();
  const original = call.attachController(first);
  assert.ok(original);
  call.requestDelegation(delegation);
  original.disconnect();
  original.disconnect();

  const second = fakeController();
  const replacement = call.attachController(second);
  assert.ok(replacement);
  assert.deepEqual(second.events, first.events);
  await original.submit(result);
  assert.deepEqual(provider.results, []);

  await replacement.submit({ ...result, request_id: "unexpected" });
  assert.deepEqual(second.events.at(-1), { type: "error", code: "unknown_delegation" });
  await replacement.submit(result);
  assert.deepEqual(provider.results, [{ request_id: result.request_id, text: result.text }]);
  assert.deepEqual(second.events.at(-1), { type: "delegation.ack", request_id: result.request_id });

  replacement.disconnect();
  const third = fakeController();
  const recovered = call.attachController(third);
  assert.ok(recovered);
  call.requestDelegation(delegation);
  assert.deepEqual(third.events, [
    { type: "controller.registered" },
    { type: "provider.ready" },
    { type: "agent.ready" },
  ]);
  await recovered.submit(result);
  assert.equal(provider.results.length, 1);
  assert.deepEqual(third.events.at(-1), { type: "delegation.ack", request_id: result.request_id });
  await recovered.submit({ ...result, text: "Different answer" });
  assert.equal(provider.results.length, 1);
  assert.deepEqual(third.events.at(-1), { type: "error", code: "delegation_result_conflict" });
  call.end("call_closed");
});

test("replays unavailable state, then resumes delivery after sideband recovers", async () => {
  const { call } = newCall();
  const provider = fakeProvider();
  call.attachProvider(provider);
  call.markProviderReady();
  call.markProviderUnavailable();
  call.requestDelegation(delegation);
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);
  assert.deepEqual(controller.events, [
    { type: "controller.registered" },
    { type: "provider.unavailable" },
  ]);
  await session.submit(result);
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_unavailable" });

  call.markProviderReady();
  assert.deepEqual(controller.events.slice(3), [
    { type: "provider.ready" },
    { type: "agent.ready" },
    { type: "delegation.created", ...delegation },
  ]);
  assert.deepEqual(provider.results, []);
  await session.submit(result);
  assert.equal(provider.results.length, 1);
  call.end("call_closed");
});

test("does not lose an unresolved delegation when controller delivery fails", () => {
  const { call } = newCall();
  call.attachProvider(fakeProvider());
  call.markProviderReady();
  const first = fakeController();
  const send = first.send;
  first.send = (event) => {
    if (event.type === "delegation.created") throw new Error("transport closed");
    send(event);
  };
  assert.ok(call.attachController(first));
  call.requestDelegation(delegation);
  assert.deepEqual(first.closes, [1011]);

  const second = fakeController();
  assert.ok(call.attachController(second));
  assert.deepEqual(second.events.at(-1), { type: "delegation.created", ...delegation });
  call.end("call_closed");
});

test("handles sideband termination and write failure without exposing provider details", async () => {
  const { hub, call } = newCall();
  const controller = fakeController();
  assert.ok(call.attachController(controller));
  const provider = fakeProvider();
  call.attachProvider(provider);
  call.markProviderReady();
  call.providerEnded("provider_failed");
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_failed" });
  assert.deepEqual(controller.closes, [1011]);
  assert.equal(provider.closed, 0, "sideband adapter owns upstream cleanup");
  assert.equal(hub.authenticate(call.handle, OWNER), null);

  const other = newCall();
  const controller2 = fakeController();
  const session = other.call.attachController(controller2);
  assert.ok(session);
  const provider2 = fakeProvider();
  provider2.sendResult = () => {
    throw new Error("private provider details");
  };
  other.call.attachProvider(provider2);
  other.call.markProviderReady();
  other.call.requestDelegation(delegation);
  await session.submit(result);
  assert.deepEqual(controller2.events.at(-1), { type: "error", code: "provider_failed" });
  assert.equal(provider2.closed, 1);
  assert.equal(other.hub.authenticate(other.call.handle, OWNER), null);
});

test("rejects unexpected fields and counts bytes across the call", async () => {
  const { call } = newCall();
  const provider = fakeProvider();
  call.attachProvider(provider);
  call.markProviderReady();
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);

  await session.submit({ type: "session.context.append", text: "x", extra: "/private/path" });
  await session.submit({ type: "session.context.append", text: "ä".repeat(8193) });
  assert.deepEqual(controller.events.slice(-2), [
    { type: "error", code: "invalid_message" },
    { type: "error", code: "invalid_message" },
  ]);
  assert.deepEqual(provider.context, []);
  const maxText = "ä".repeat(8192);
  for (let i = 0; i < 16; i++)
    await session.submit({ type: "session.context.append", text: maxText });
  assert.equal(provider.context.length, 16);
  await session.submit({ type: "session.context.append", text: "x" });
  assert.equal(provider.context.length, 16);
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "call_limit" });
  assert.deepEqual(controller.closes, [1008]);
});

test("caps the number of controller messages across reattachments", async () => {
  const { call } = newCall();
  const first = fakeController();
  const original = call.attachController(first);
  assert.ok(original);
  for (let index = 0; index < 256; index++) await original.submit({ type: "invalid" });
  assert.deepEqual(first.closes, []);
  original.disconnect();
  const second = fakeController();
  const replacement = call.attachController(second);
  assert.ok(replacement);
  await replacement.submit({ type: "invalid" });
  assert.deepEqual(second.events.at(-1), { type: "error", code: "call_limit" });
  assert.deepEqual(second.closes, [1008]);
});

test("closes if a second distinct delegation arrives before a result or the history fills", async () => {
  const first = newCall().call;
  const controller = fakeController();
  assert.ok(first.attachController(controller));
  first.requestDelegation(delegation);
  first.requestDelegation({ ...delegation, request_id: "distinct" });
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "delegation_limit" });

  const other = newCall();
  const client = fakeController();
  const provider = fakeProvider();
  const session = other.call.attachController(client);
  assert.ok(session);
  other.call.attachProvider(provider);
  other.call.markProviderReady();
  for (let index = 0; index < 32; index++) {
    const request_id = "request_" + index;
    other.call.requestDelegation({ ...delegation, request_id });
    await session.submit({ ...result, request_id });
  }
  other.call.requestDelegation({ ...delegation, request_id: "request_0" });
  await session.submit({ ...result, request_id: "request_0" });
  assert.deepEqual(client.events.at(-1), { type: "delegation.ack", request_id: "request_0" });
  assert.equal(provider.results.length, 32);
  other.call.requestDelegation({ ...delegation, request_id: "request_33" });
  assert.deepEqual(client.events.at(-1), { type: "error", code: "delegation_limit" });
  assert.equal(other.hub.authenticate(other.call.handle, OWNER), null);
});

test("reused upstream request IDs with different tasks fail closed", () => {
  const { call } = newCall();
  const controller = fakeController();
  assert.ok(call.attachController(controller));
  call.requestDelegation(delegation);
  call.requestDelegation({ ...delegation, task: "Conflicting task" });
  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_protocol_error" });
});

test("expires incomplete setup, controller reconnect and uncompleted delegation", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const first = newCall();
  const firstController = fakeController();
  assert.ok(first.call.attachController(firstController));
  t.mock.timers.tick(30_000);
  assert.deepEqual(firstController.events.at(-1), { type: "error", code: "provider_timeout" });
  assert.equal(first.hub.authenticate(first.call.handle, OWNER), null);

  const second = newCall();
  const secondProvider = fakeProvider();
  const session = second.call.attachController(fakeController());
  assert.ok(session);
  second.call.attachProvider(secondProvider);
  second.call.markProviderReady();
  session.disconnect();
  t.mock.timers.tick(29_999);
  assert.equal(second.hub.authenticate(second.call.handle, OWNER), second.call);
  t.mock.timers.tick(1);
  assert.equal(second.hub.authenticate(second.call.handle, OWNER), null);
  assert.equal(secondProvider.closed, 1);

  const third = newCall();
  const thirdController = fakeController();
  const thirdProvider = fakeProvider();
  assert.ok(third.call.attachController(thirdController));
  third.call.attachProvider(thirdProvider);
  third.call.markProviderReady();
  third.call.requestDelegation(delegation);
  t.mock.timers.tick(119_999);
  assert.equal(third.hub.authenticate(third.call.handle, OWNER), third.call);
  t.mock.timers.tick(1);
  assert.deepEqual(thirdController.events.at(-1), { type: "error", code: "delegation_timeout" });
  assert.equal(third.hub.authenticate(third.call.handle, OWNER), null);
  assert.equal(thirdProvider.closed, 1);
});

test("waits for the socket write before acknowledging across controller reconnect", async () => {
  const { call } = newCall();
  const provider = fakeProvider();
  const settled = Promise.withResolvers<void>();
  const writes: unknown[] = [];
  provider.sendResult = (value) => {
    writes.push(value);
    return settled.promise;
  };
  call.attachProvider(provider);
  call.markProviderReady();

  const first = fakeController();
  const original = call.attachController(first);
  assert.ok(original);
  call.requestDelegation(delegation);
  const ownWrite = original.submit(result);
  await Promise.resolve();
  assert.equal(writes.length, 1);
  assert.equal(
    first.events.some((event) => event.type === "delegation.ack"),
    false
  );
  original.disconnect();

  const second = fakeController();
  const replacement = call.attachController(second);
  assert.ok(replacement);
  assert.equal(second.events.at(-1)?.type, "agent.ready");
  const duplicate = replacement.submit(result);
  await replacement.submit({ ...result, text: "Conflicting answer." });
  assert.equal(writes.length, 1);
  assert.deepEqual(second.events.at(-1), { type: "error", code: "delegation_result_conflict" });

  const next = { ...delegation, request_id: "request-2" };
  call.requestDelegation(next);
  assert.equal(
    second.events.some((event) => event.type === "delegation.created"),
    false
  );
  settled.resolve();
  await Promise.all([ownWrite, duplicate]);
  assert.deepEqual(second.events.slice(-2), [
    { type: "delegation.ack", request_id: delegation.request_id },
    { type: "delegation.created", ...next },
  ]);
  assert.equal(writes.length, 1);
  assert.equal(
    first.events.some((event) => event.type === "delegation.ack"),
    false
  );
  call.end("call_closed");
});

test("ends the call without an acknowledgment if an in-flight write fails", async () => {
  const { hub, call } = newCall();
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);
  const provider = fakeProvider();
  const write = Promise.withResolvers<void>();
  provider.sendResult = () => write.promise;
  call.attachProvider(provider);
  call.markProviderReady();
  call.requestDelegation(delegation);

  const submission = session.submit(result);
  await Promise.resolve();
  assert.equal(
    controller.events.some((event) => event.type === "delegation.ack"),
    false
  );
  write.reject(new Error("connection closed before all native frames were written"));
  await submission;

  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_failed" });
  assert.equal(
    controller.events.some((event) => event.type === "delegation.ack"),
    false
  );
  assert.equal(hub.authenticate(call.handle, OWNER), null);
  assert.equal(provider.closed, 1);
});

test("does not recover a handshake after provider disconnect during a pending native write", async () => {
  const { hub, call } = newCall();
  const controller = fakeController();
  const session = call.attachController(controller);
  assert.ok(session);
  const provider = fakeProvider();
  const write = Promise.withResolvers<void>();
  provider.sendResult = () => write.promise;
  call.attachProvider(provider);
  call.markProviderReady();
  call.requestDelegation(delegation);

  const submission = session.submit(result);
  await Promise.resolve();
  call.markProviderUnavailable();
  call.markProviderReady();
  // A stale success callback from the previous socket must not resurrect the call.
  write.resolve();
  await submission;

  assert.deepEqual(controller.events.at(-1), { type: "error", code: "provider_failed" });
  assert.equal(
    controller.events.some((event) => event.type === "delegation.ack"),
    false
  );
  assert.equal(hub.authenticate(call.handle, OWNER), null);
  assert.equal(provider.closed, 1);
});
