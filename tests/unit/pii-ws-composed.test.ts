import assert from "node:assert/strict";
import test from "node:test";
import { fork, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import http from "node:http";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createResponsesWsProxy } from "../../scripts/dev/responses-ws-proxy.mjs";

type RecordValue = Record<string, unknown>;
const email = (label: string) => [label, "example.invalid"].join("@");
function record(value: unknown): RecordValue {
  assert.ok(value && typeof value === "object" && !Array.isArray(value));
  return value as RecordValue;
}
function childReply(child: ChildProcess, field: string): Promise<RecordValue> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(new Error("API child did not acknowledge")), 15000);
    function finish(error?: Error, value?: RecordValue) {
      clearTimeout(timer);
      child.off("message", onMessage);
      child.off("exit", onExit);
      if (error) reject(error);
      else resolve(value!);
    }
    function onMessage(value: unknown) {
      if (record(value)[field]) finish(undefined, record(value));
    }
    function onExit() {
      finish(new Error("API child exited before acknowledgement"));
    }
    child.on("message", onMessage);
    child.on("exit", onExit);
  });
}

async function fixture(t: test.TestContext) {
  const child = fork(new URL("./helpers/pii-ws-api-child.mjs", import.meta.url), [], {
    execArgv: ["--import", "tsx/esm", "--import", "./open-sse/utils/setupPolyfill.ts"],
    env: {
      ...process.env,
      DATA_DIR: await mkdtemp(path.join(os.tmpdir(), "pii-ws-api-")),
      OMNIROUTE_WS_BRIDGE_SECRET: "isolated-ws-fixture",
      OMNIROUTE_CODEX_WS_ENABLED: "true",
      REQUIRE_API_KEY: "false",
      PII_REDACTION_ENABLED: "true",
      PII_REVERSIBLE_VAULT_ENABLED: "true",
    },
    stdio: ["ignore", "pipe", "pipe", "ipc"],
  });
  let diagnostics = "";
  child.stdout?.on("data", (chunk) => {
    diagnostics = (diagnostics + chunk).slice(-4000);
  });
  child.stderr?.on("data", (chunk) => {
    diagnostics = (diagnostics + chunk).slice(-4000);
  });
  const ready = await childReply(child, "ready").catch((error) => {
    child.kill("SIGKILL");
    throw new Error(`${error.message}: ${diagnostics}`);
  });
  const baseUrl = `http://127.0.0.1:${ready.port}`;
  const sent: RecordValue[] = [];
  const internal: RecordValue[] = [];
  const events: RecordValue[] = [];
  let connectionCalls = 0;
  let server!: http.Server;
  let socket!: WebSocket;
  // Registered before the listener and the socket exist: a failure in listen or
  // in the handshake must still tear the forked child down.
  t.after(async () => {
    try {
      if (
        socket &&
        (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CLOSING)
      ) {
        const closed = once(socket, "close", { signal: AbortSignal.timeout(5000) });
        socket.close();
        // A wedged proxy must not stop the child teardown below.
        await closed.catch(() => {});
      }
      server?.closeAllConnections?.();
      if (server) await new Promise<void>((resolve) => server.close(() => resolve()));
    } finally {
      const stopped = childReply(child, "stopped");
      try {
        child.send({ action: "stop" });
      } catch {
        // Consume the pending reply before throwing, or its rejection surfaces
        // as an unhandled rejection and hides this failure.
        await stopped.catch(() => {});
        child.kill("SIGKILL");
        throw new Error("api child could not be asked to stop");
      }
      try {
        assert.equal((await stopped).liveVaults, 0);
      } catch (error) {
        child.kill("SIGKILL");
        throw error;
      }
      let exitCode: number | null = null;
      try {
        exitCode = (await once(child, "exit", { signal: AbortSignal.timeout(10000) }))[0] as number;
      } catch {
        child.kill("SIGKILL");
        throw new Error("api child did not stop within 10s");
      }
      assert.equal(exitCode, 0);
    }
  });
  const upstream = {
    onmessage: null as null | ((event: { data: string }) => void),
    onclose: null as null | ((event: { code: number; reason: string }) => void),
    onerror: null,
    send(raw: string) {
      sent.push(record(JSON.parse(raw)));
    },
    close() {
      queueMicrotask(() => upstream.onclose?.({ code: 1000, reason: "closed" }));
    },
  };
  const proxy = createResponsesWsProxy({
    baseUrl,
    bridgeSecret: "isolated-ws-fixture",
    wsFactory: async () => {
      connectionCalls++;
      return upstream;
    },
    fetchImpl: async (url: string, init: RequestInit) => {
      const body = record(JSON.parse(String(init.body)));
      const response = await fetch(url, init);
      internal.push({ request: body, response: await response.clone().json() });
      return response;
    },
  });
  server = http.createServer();
  server.on("upgrade", (req, sock, head) => {
    void proxy.handleUpgrade(req, sock, head);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening", { signal: AbortSignal.timeout(10000) });
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  socket = new WebSocket(`ws://127.0.0.1:${address.port}/v1/responses`);
  socket.addEventListener("message", (event) =>
    events.push(record(JSON.parse(String(event.data))))
  );
  await once(socket, "open", { signal: AbortSignal.timeout(10000) });
  async function waitFor(predicate: () => boolean) {
    const deadline = performance.now() + 10000;
    while (!predicate()) {
      assert.ok(performance.now() < deadline, "bounded observation did not complete");
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
  }
  return {
    sent,
    internal,
    events,
    socket,
    upstream,
    waitFor,
    connections: () => connectionCalls,
    emit(event: RecordValue) {
      upstream.onmessage?.({ data: JSON.stringify(event) });
    },
    async create(frame: RecordValue) {
      const before = sent.length;
      socket.send(JSON.stringify(frame));
      await waitFor(() => sent.length > before || events.some((e) => e.type === "response.failed"));
      assert.equal(sent.length, before + 1, "create must reach provider without failure");
      return sent.at(-1)!;
    },
  };
}

for (const carriers of [
  ["flat"],
  ["response"],
  ["body"],
  ["payload"],
  ["response", "body", "payload", "flat"],
  ["body", "payload", "flat"],
  ["payload", "flat"],
]) {
  test(`native WS protects all carriers: ${carriers.join("+")}`, async (t) => {
    const f = await fixture(t);
    const frame: RecordValue = { type: "response.create" };
    const values: string[] = [];
    for (const carrier of carriers) {
      const value = email(`ws.${carrier}`);
      values.push(value);
      const body = {
        model: "codex/gpt-5.5",
        instructions: `Contact ${value}`,
        input: [{ role: "user", content: value }],
        metadata: { opaque_id: `id-${carrier}` },
      };
      if (carrier === "flat") Object.assign(frame, body);
      else frame[carrier] = body;
    }
    const sent = await f.create(frame);
    for (const value of values) {
      assert.equal(
        JSON.stringify(sent).includes(value),
        false,
        "complete provider frame must exclude originals"
      );
    }
    const selected = carriers[0] === "flat" ? sent : record(sent[carriers[0]]);
    assert.match(String(selected.instructions), /<<PII_EMAIL_[A-Z]{8}_\d+>>/);
    const token = String(selected.instructions).split(" ").at(-1)!;
    f.emit({ type: "response.created", response: { id: "resp_owned", status: "in_progress" } });
    f.emit({
      type: "response.completed",
      response: {
        id: "resp_owned",
        status: "completed",
        output: [{ type: "message", content: [{ type: "output_text", text: token }] }],
      },
    });
    await f.waitFor(() => f.events.some((event) => event.type === "response.completed"));
    assert.ok(JSON.stringify(f.events.at(-1)).includes(values[0]), "owned output restores");
    await f.waitFor(() => f.internal.some((entry) => record(entry.request).action === "log"));
    const history = f.internal.filter((entry) => record(entry.request).action === "log");
    assert.equal(
      JSON.stringify(history).includes(values[0]),
      false,
      "pre-sink history stays masked"
    );
    assert.ok(JSON.stringify(history).includes(token), "history contains the token projection");
  });
}

test("overlong identifier in an alternate carrier fails before prepare and closes in order", async (t) => {
  const f = await fixture(t);
  const order: string[] = [];
  f.socket.addEventListener("message", () => order.push("event"));
  f.socket.addEventListener("close", () => order.push("close"));
  const closed = once(f.socket, "close", { signal: AbortSignal.timeout(5000) });
  f.socket.send(
    JSON.stringify({
      type: "response.create",
      response: { input: "hello" },
      payload: { previous_response_id: String.fromCodePoint(0x1f680).repeat(256) + "x" },
    })
  );
  const [end] = await closed;
  assert.deepEqual(order, ["event", "close"]);
  assert.equal(end.code, 1008);
  assert.equal(end.reason, "pii_ws_capacity");
  assert.equal(f.sent.length, 0);
  assert.equal(f.connections(), 0);
  assert.equal(
    f.internal.some((entry) => record(entry.request).action === "prepare"),
    false
  );
  assert.deepEqual(record(f.events[0].response).error, {
    code: "pii_ws_capacity",
    message: "PII ownership capacity reached; reconnect required",
  });
});

test("native WS continuation at concurrency one keeps the same lease", async (t) => {
  const f = await fixture(t);
  const first = await f.create({
    type: "response.create",
    model: "codex/gpt-5.5",
    input: email("ws.first"),
  });
  const token = JSON.stringify(first).match(/<<PII_EMAIL_[A-Z]{8}_\d+>>/)?.[0];
  f.emit({ type: "response.created", response: { id: "resp_first", status: "in_progress" } });
  f.emit({
    type: "response.completed",
    response: { id: "resp_first", status: "completed", output: [] },
  });
  await f.waitFor(() => f.events.some((event) => event.type === "response.completed"));
  await f.create({
    type: "response.create",
    model: "codex/gpt-5.5",
    previous_response_id: "resp_first",
    input: "continue",
  });
  const prepares = f.internal.filter((entry) => record(entry.request).action === "prepare");
  assert.equal(prepares.length, 2);
  assert.equal(record(prepares[0].response).leaseId, record(prepares[1].response).leaseId);
  assert.equal(f.connections(), 1);
  assert.ok(token);
  f.emit({ type: "response.created", response: { id: "resp_second", status: "in_progress" } });
  f.emit({
    type: "response.completed",
    response: {
      id: "resp_second",
      status: "completed",
      output: [{ type: "message", content: [{ type: "output_text", text: token }] }],
    },
  });
  await f.waitFor(
    () => f.events.filter((event) => event.type === "response.completed").length === 2
  );
  assert.ok(JSON.stringify(f.events.at(-1)).includes(email("ws.first")));
});
