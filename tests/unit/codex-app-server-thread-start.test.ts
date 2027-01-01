// thread/start selects no execution environment and an ephemeral thread, unless the operator
// set a sandbox.
import assert from "node:assert/strict";
import test from "node:test";

import { CodexAppServerExecutor } from "../../open-sse/executors/codex-app-server.ts";
import { fakeTransport, makeExecuteInput, makeFakeSocket } from "./_helpers/codexAppServerFakes.ts";

type Frame = Record<string, unknown>;

delete process.env.OMNIROUTE_CODEX_APPSERVER_SANDBOX;

async function startFrames(psd: Frame = {}, body: Frame = {}) {
  const ctrl = makeFakeSocket();
  const executor = new CodexAppServerExecutor({ websocketFn: fakeTransport(ctrl).fn });
  const send = ctrl.socket.send;
  ctrl.socket.send = (data: string) => {
    send(data);
    const frame = JSON.parse(data) as Frame;
    if (frame.id == null || !frame.method) return;
    queueMicrotask(() => {
      const result = frame.method === "thread/start" ? { thread: { id: "thr_1" } } : {};
      ctrl.emit({ jsonrpc: "2.0", id: frame.id, result });
      if (frame.method === "turn/start") {
        ctrl.emit({
          jsonrpc: "2.0",
          method: "turn/completed",
          params: { threadId: "thr_1", turn: {} },
        });
      }
    });
  };
  const input = makeExecuteInput({ body: { input: "hello there", ...body }, stream: false });
  Object.assign(input.credentials.providerSpecificData as Frame, psd);
  await executor.execute(input);
  const params = (method: string) =>
    ctrl.sent.find((frame) => frame.method === method)?.params as Frame;
  return { init: params("initialize"), thread: params("thread/start") };
}

const tools = [{ type: "function", name: "get_weather", parameters: { type: "object" } }];

for (const [label, body] of [
  ["without client tools", {}],
  ["with client tools", { tools }],
] as const) {
  test(`${label}: thread/start selects no environment and an ephemeral thread`, async () => {
    const { init, thread } = await startFrames({}, body);
    assert.deepEqual(thread.environments, []);
    assert.equal(thread.ephemeral, true);
    // The field is experimental: the app-server refuses it without this capability.
    assert.equal((init.capabilities as Frame).experimentalApi, true);
    assert.equal(thread.sandbox, "workspace-write");
  });
}

test("a sandbox set on the connection keeps the default environment", async () => {
  const { thread } = await startFrames({ codexAppServerSandbox: "workspace-write" });
  assert.equal("environments" in thread, false);
  assert.equal(thread.ephemeral, true);
  assert.equal(thread.sandbox, "workspace-write");
});

test("a sandbox set in the environment keeps the default environment", async (t) => {
  process.env.OMNIROUTE_CODEX_APPSERVER_SANDBOX = "read-only";
  t.after(() => delete process.env.OMNIROUTE_CODEX_APPSERVER_SANDBOX);
  const { thread } = await startFrames();
  assert.equal("environments" in thread, false);
  assert.equal(thread.sandbox, "read-only");
});
