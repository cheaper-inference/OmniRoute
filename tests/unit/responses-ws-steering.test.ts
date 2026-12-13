import http from "node:http";
import { once } from "node:events";
import { WebSocketServer, type WebSocket as Peer } from "ws";
import { createChatThread } from "../../src/lib/playground/chatThread.ts";
import { observeSteering } from "../../src/lib/playground/responseSteering.ts";
import { createResponsesWsProxy } from "../../scripts/dev/responses-ws-proxy.mjs";

import test from "node:test";
import assert from "node:assert/strict";
import { judgeBufferedTurn } from "../../open-sse/utils/emptyTurnRetry.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("a steered segment is never retried as an empty turn", () => {
  const text =
    'data: {"type":"response.incomplete","response":{"id":"r1","incomplete_details":{"reason":"steered"}}}\n\n';
  const result = judgeBufferedTurn(
    { kind: "idle", text },
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI,
    false
  );
  assert.equal(result.kind, "pass");
});

const scope = {
  ownerId: "owner",
  accountId: "account",
  connectionId: "chosen",
  provider: "codex",
  projectId: "workspace",
  profileId: "profile",
  context: "config",
};
const model = "cx/gpt-6.2";
const settings = {
  model,
  tools: [{ type: "function", name: "review" }],
  instructions: "Keep the original requirements.",
};
const correction = "نام پرونده\nKeep this correction once.";
const terminal = (id: string, total: number) => ({
  type: "response.completed",
  response: { id, usage: { total_tokens: total } },
});
const accepted = { type: "response.steer.accepted", steer: { id: "correction1" } };
const pending = { type: "response.steer.pending", steer: { id: "correction1" } };
const cut = {
  type: "response.incomplete",
  response: {
    id: "original",
    incomplete_details: { reason: "steered" },
    usage: { total_tokens: 3 },
  },
};
const tool = {
  type: "response.create",
  ...settings,
  previous_response_id: "original",
  input: [{ type: "function_call_output", call_id: "review1", output: "approved" }],
};

async function fixture(verified = true) {
  const gateway = http.createServer();
  const upstream = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  await once(upstream, "listening");
  const port = (upstream.address() as { port: number }).port;
  const sent: Record<string, unknown>[] = [];
  const peers: Peer[] = [];
  const logs: Array<{
    responseBody?: { id?: string; usage?: { total_tokens: number } };
    logicalTurnId: string;
    success: boolean;
  }> = [];
  upstream.on("connection", (peer) => {
    peers.push(peer);
    peer.on("message", (raw) => {
      const frame = JSON.parse(raw.toString());
      sent.push(frame);
      if (frame.type === "response.create" && !frame.previous_response_id)
        peer.send(JSON.stringify({ type: "response.created", response: { id: "original" } }));
    });
  });
  const options = {
    baseUrl: "http://127.0.0.1",
    bridgeSecret: crypto.randomUUID(),
    fetchImpl: async (_: unknown, opts?: RequestInit) => {
      const body = JSON.parse(String(opts?.body));
      if (body.action === "log") logs.push(body);
      if (body.action === "prepare")
        return Response.json({
          provider: "codex",
          capabilities: { steering: verified },
          connectionId: scope.connectionId,
          browser: "test",
          model,
          upstreamUrl: "ws://127.0.0.1:" + port,
          response: body.response,
        });
      return Response.json({ ok: true, authenticated: true });
    },
    wsFactory: async (url: string) => {
      const socket = new WebSocket(url);
      await once(socket, "open");
      return socket;
    },
  };
  const proxy = createResponsesWsProxy(options);
  gateway.on("upgrade", (req, socket, head) => void proxy.handleUpgrade(req, socket, head));
  gateway.listen(0, "127.0.0.1");
  await once(gateway, "listening");
  const clients: WebSocket[] = [];
  async function tab() {
    const client = new WebSocket(
      "ws://127.0.0.1:" + (gateway.address() as { port: number }).port + "/api/v1/responses"
    );
    const index = clients.push(client) - 1;
    await once(client, "open");
    const thread = createChatThread();
    const adapter = observeSteering(client, thread, {
      scope,
      model,
      transport: "responses-websocket",
      supported: verified,
    });
    const item = thread.enqueue(correction, scope);
    assert.equal(adapter.steer(item, scope), false);
    const created = once(client, "message");
    client.send(JSON.stringify({ type: "response.create", ...settings, input: "First turn" }));
    await created;
    const peer = peers[index];
    const deliver = async (frame: unknown) => {
      const read = once(client, "message");
      peer.send(JSON.stringify(frame));
      assert.deepEqual(JSON.parse((await read)[0].data), frame);
    };
    const steer = async () => {
      const received = once(peer, "message");
      assert.equal(adapter.steer(item, scope), true);
      assert.equal(adapter.steer(item, scope), false);
      assert.deepEqual(JSON.parse((await received)[0].toString()), {
        type: "response.steer",
        previous_response_id: "original",
        input: correction,
      });
    };
    return { thread, item, deliver, steer, client, peer, adapter };
  }
  return {
    sent,
    logs,
    tab,
    close: () => {
      for (const client of clients) client.close();
      for (const peer of peers) peer.terminate();
      upstream.close();
      gateway.close();
    },
  };
}

for (const race of ["steered", "completed", "late_ack", "approval", "already_returned"]) {
  test("same-socket delivery preserves usage, order and one correction: " + race, async (t) => {
    const server = await fixture();
    t.after(server.close);
    const { thread, steer, client, peer, deliver } = await server.tab();
    await steer();
    await deliver({ type: "response.output_text.delta", delta: "partial" });
    if (race !== "late_ack") {
      await deliver(accepted);
      await deliver(accepted);
      assert.equal(thread.getSnapshot().queue[0].status, "acknowledged");
    }
    const end = race === "steered" ? cut : terminal("original", 3);
    await deliver(end);
    await deliver(end);
    if (race === "late_ack") await deliver(accepted);
    if (race === "approval" || race === "already_returned") {
      if (race === "approval") await deliver(pending);
      const next = once(peer, "message");
      client.send(JSON.stringify(tool));
      await next;
      if (race === "already_returned") await deliver(pending);
      assert.equal(thread.getSnapshot().queue[0].status, "waiting");
      assert.deepEqual(server.sent.at(-1), tool);
    }
    await deliver({
      type: "response.created",
      response: { id: "successor", previous_response_id: "original" },
    });
    await deliver(terminal("successor", 7));
    await deliver(terminal("successor", 7));
    assert.equal(thread.getSnapshot().queue.length, 0);
    assert.deepEqual(
      thread.getSnapshot().messages.map((m) => m.content),
      [correction]
    );
    assert.equal(server.sent.filter((frame) => frame.input === correction).length, 1);
    assert.deepEqual(
      server.logs.map((row) => row.responseBody?.usage?.total_tokens),
      [3, 7]
    );
    assert.equal(new Set(server.logs.map((row) => row.logicalTurnId)).size, 1);
  });
}
test("tabs with identical upstream ids remain independent across disconnect and rejection", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const left = await server.tab(),
    right = await server.tab();
  await left.steer();
  await right.steer();
  await left.deliver(accepted);
  const closed = once(left.client, "close");
  left.peer.close();
  await closed;
  await right.deliver({
    type: "response.steer.failed",
    steer: { id: "correction1" },
    error: { code: "permission_denied" },
  });
  assert.equal(left.thread.getSnapshot().queue[0].status, "unknown");
  assert.equal(right.thread.getSnapshot().queue[0].status, "denied");
  assert.equal(right.thread.getSnapshot().error, "permission_denied");
  assert.equal(left.adapter.steer(left.item, scope), false);
  assert.equal(server.sent.length, 4);
});
test("an unverified route never forwards steering text and keeps the socket usable", async (t) => {
  const server = await fixture(false);
  t.after(server.close);
  const { client, adapter, item, deliver } = await server.tab();
  assert.equal(adapter.steer(item, scope), false);
  const rejected = once(client, "message");
  client.send(
    JSON.stringify({ type: "response.steer", input: correction, previous_response_id: "original" })
  );
  assert.equal(JSON.parse((await rejected)[0].data).error.code, "steering_unavailable");
  await deliver(terminal("original", 4));
  assert.equal(server.sent.length, 1);
});
test("policy rejection is not retried and a definite non-policy failure remains editable", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver, item } = await server.tab();
  await steer();
  await deliver({
    type: "response.steer.failed",
    steer: { id: "s1" },
    error: { code: "invalid_input" },
  });
  assert.equal(thread.getSnapshot().queue[0].status, "failed");
  thread.edit(item.id, "new correction");
  assert.equal(thread.getSnapshot().queue[0].text, "new correction");
  assert.equal(server.sent.length, 2);
});
test("matching words in user output never suppress unrelated retries", () => {
  const text =
    'data: {"type":"response.output_text.delta","delta":"response.incomplete steered"}\n\n';
  const result = judgeBufferedTurn(
    { kind: "idle", text },
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI,
    false
  );
  assert.notEqual("why" in result ? result.why : "", "steering continuation owns the next segment");
});

const nextResponse = {
  type: "response.created",
  response: { id: "successor", previous_response_id: "original" },
};

for (const [type, status] of [
  ["response.failed", undefined],
  ["response.done", "failed"],
  ["response.incomplete", "incomplete"],
  ["response.completed", "cancelled"],
  ["response.done", "incomplete"],
] as const) {
  test(`steering releases a ${type} ${status ?? "successor"} without replay and counts its usage once`, async (t) => {
    const server = await fixture();
    t.after(server.close);
    const { thread, steer, deliver } = await server.tab();
    thread.update({ messages: [{ id: "r0", role: "assistant", content: "Original answer" }] });
    await steer();
    thread.enqueue("Later request", scope);
    await deliver(accepted);
    await deliver(cut);
    await deliver(nextResponse);
    const end = {
      type,
      response: { id: "successor", ...(status ? { status } : {}), usage: { total_tokens: 7 } },
    };
    await deliver(end);
    assert.equal(thread.getSnapshot().loading, false);
    await deliver(end);
    await deliver(terminal("successor", 8));
    await deliver(accepted);
    const snapshot = thread.getSnapshot();
    assert.equal(snapshot.loading, false);
    assert.equal(snapshot.suspended, true);
    assert.deepEqual(
      snapshot.queue.map((item) => [item.text, item.status]),
      [
        [correction, "unknown"],
        ["Later request", "unsent"],
      ]
    );
    assert.deepEqual(
      snapshot.messages.map((m) => m.content),
      ["Original answer"]
    );
    assert.equal(server.sent.filter((frame) => frame.input === correction).length, 1);
    assert.deepEqual(
      server.logs.map((row) => [row.responseBody?.usage?.total_tokens, row.success]),
      [
        [3, true],
        [7, false],
      ]
    );
  });
}

for (const mismatch of [
  { previous_response_id: "r999", steer: { id: "correction1" } },
  { steer: { id: "correction1", response_id: "r999" } },
  { steer: { id: "correction1", previous_response_id: "r999" } },
  { steer: { id: "correction1", continuation_response_id: "r999" } },
]) {
  test(
    "steering ignores unrelated explicit acknowledgement " + Object.keys(mismatch.steer).at(-1),
    async (t) => {
      const server = await fixture();
      t.after(server.close);
      const { thread, steer, deliver, adapter } = await server.tab();
      await steer();
      await deliver({ ...accepted, ...mismatch });
      await deliver(cut);
      await deliver(nextResponse);
      await deliver(terminal("successor", 7));
      adapter.stop();
      assert.equal(thread.getSnapshot().loading, false);
      assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
      assert.deepEqual(thread.getSnapshot().messages, []);
    }
  );
}

test("a pending tool does not prove acceptance, and a late matching acknowledgement applies once", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver, client, peer } = await server.tab();
  await steer();
  await deliver(terminal("original", 3));
  await deliver(pending);
  const read = once(peer, "message");
  client.send(JSON.stringify(tool));
  await read;
  await deliver(nextResponse);
  await deliver(terminal("successor", 7));
  assert.equal(thread.getSnapshot().queue[0]?.status, "waiting");
  await deliver({ ...accepted, steer: { id: "foreign" } });
  assert.equal(thread.getSnapshot().messages.length, 0);
  await deliver(accepted);
  await deliver(accepted);
  assert.equal(thread.getSnapshot().loading, false);
  assert.deepEqual(
    thread.getSnapshot().messages.map((m) => m.content),
    [correction]
  );
});

test("an explicit successor mismatch cannot consume the accepted steer", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver, adapter } = await server.tab();
  await steer();
  await deliver(accepted);
  await deliver(cut);
  await deliver(nextResponse);
  await deliver({
    type: "response.done",
    response: {
      id: "successor",
      previous_response_id: "foreign",
      status: "completed",
      steer_id: "wrong",
    },
  });
  adapter.stop();
  assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
  assert.equal(thread.getSnapshot().messages.length, 0);
});

test("an acknowledged steer without a successor times out once and stays suspended", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver } = await server.tab();
  t.mock.timers.enable({ apis: ["setTimeout"] });
  await steer();
  await deliver(accepted);
  await deliver(terminal("original", 3));
  t.mock.timers.tick(5 * 60_000);
  t.mock.timers.reset();
  assert.equal(thread.getSnapshot().loading, false);
  assert.equal(thread.getSnapshot().suspended, true);
  assert.equal(thread.getSnapshot().queue[0].status, "unknown");
  await deliver(nextResponse);
  await deliver(terminal("successor", 7));
  assert.equal(thread.getSnapshot().messages.length, 0);
});

test("stopping an active steer detaches its late frames and preserves the pending text", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver } = await server.tab();
  await steer();
  await deliver(accepted);
  thread.stop();
  await deliver(cut);
  await deliver(nextResponse);
  await deliver(terminal("successor", 7));
  assert.equal(thread.getSnapshot().loading, false);
  assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
  assert.equal(thread.getSnapshot().messages.length, 0);
});

test("a matching continuation id correlates a successor without a redundant parent field", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver } = await server.tab();
  await steer();
  await deliver({
    ...accepted,
    steer: {
      id: "correction1",
      previous_response_id: "original",
      continuation_response_id: "successor",
    },
  });
  await deliver(cut);
  await deliver({ type: "response.created", response: { id: "successor" } });
  await deliver(terminal("successor", 7));
  assert.equal(thread.getSnapshot().loading, false);
  assert.deepEqual(
    thread.getSnapshot().messages.map((m) => m.content),
    [correction]
  );
});

test("a failed original stops the wait without inventing a successor", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver } = await server.tab();
  await steer();
  await deliver(accepted);
  await deliver({ type: "response.failed", response: { id: "original" } });
  assert.equal(thread.getSnapshot().loading, false);
  assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
});

test("only the verified owner can steer an active socket", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { client, steer, deliver } = await server.tab();
  const second = createChatThread();
  const other = observeSteering(client, second, {
    scope,
    model,
    supported: true,
    transport: "responses-websocket",
  });
  const retry = second.enqueue("Other tab", scope);
  await deliver({ type: "response.created", response: { id: "original" } });
  assert.equal(other.steer(retry, scope), false);
  await steer();
  await deliver(accepted);
  await deliver(cut);
  await deliver(nextResponse);
  await deliver(terminal("successor", 7));
  assert.equal(server.sent.length, 2);
  assert.equal(second.getSnapshot().queue[0].status, "unsent");
});

test("an acknowledgement carrying a different continuation cannot cover an unrelated child", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver, adapter } = await server.tab();
  await steer();
  await deliver({
    ...accepted,
    steer: { id: "correction1", continuation_response_id: "successor" },
  });
  await deliver(cut);
  await deliver({
    type: "response.created",
    response: { id: "successor", previous_response_id: "other" },
  });
  await deliver(terminal("successor", 7));
  adapter.stop();
  assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
});

test("a socket cannot apply a late correction after the thread changed owners", async (t) => {
  const server = await fixture();
  t.after(server.close);
  const { thread, steer, deliver } = await server.tab();
  thread.update({ selection: scope });
  await steer();
  await deliver(accepted);
  thread.update({ selection: { ...scope, ownerId: "changed" } });
  await deliver(cut);
  await deliver(nextResponse);
  await deliver(terminal("successor", 7));
  assert.equal(thread.getSnapshot().loading, false);
  assert.equal(thread.getSnapshot().queue[0]?.status, "unknown");
  assert.deepEqual(thread.getSnapshot().messages, []);
});

for (const ending of ["failed original", "linked continuation"]) {
  test("a verified socket remains usable after a " + ending, async (t) => {
    const server = await fixture();
    t.after(server.close);
    const { client, steer, deliver } = await server.tab();
    await steer();
    if (ending === "failed original") {
      await deliver(accepted);
      await deliver({ type: "response.failed", response: { id: "original" } });
    } else {
      await deliver({
        ...accepted,
        steer: { id: "correction1", continuation_response_id: "next" },
      });
      await deliver(cut);
      await deliver({ type: "response.created", response: { id: "next" } });
      await deliver(terminal("next", 7));
    }
    const reply = once(client, "message");
    client.send(JSON.stringify({ type: "response.create", ...settings, input: "Fresh turn" }));
    assert.equal(JSON.parse((await reply)[0].data).type, "response.created");
    assert.equal(server.sent.length, 3);
  });
}
