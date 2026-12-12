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
