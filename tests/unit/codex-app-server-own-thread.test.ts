// One connection serves one thread. Frames that carry another threadId do not belong to the reply.
import assert from "node:assert/strict";
import test from "node:test";

import { CodexAppServerExecutor } from "../../open-sse/executors/codex-app-server.ts";
import { fakeTransport, makeExecuteInput, makeFakeSocket } from "./_helpers/codexAppServerFakes.ts";

type Frame = Record<string, unknown>;

const OWN = "thr_own";
const OTHER = "thr_other";

const notify = (method: string, params: Frame): Frame => ({ jsonrpc: "2.0", method, params });
const delta = (threadId: string, text: string) =>
  notify("item/agentMessage/delta", { threadId, delta: text });
const completed = (threadId: string) => notify("turn/completed", { threadId, turn: {} });
const request = (id: number, method: string, params: Frame): Frame => ({
  jsonrpc: "2.0",
  id,
  method,
  params,
});

/** Run one non-streaming turn. `early` arrives before the thread id, `turn` after turn/start. */
async function runTurn(turn: Frame[], { early = [] as Frame[], body = {}, psd = {} } = {}) {
  const ctrl = makeFakeSocket();
  const executor = new CodexAppServerExecutor({ websocketFn: fakeTransport(ctrl).fn });
  const send = ctrl.socket.send;
  ctrl.socket.send = (data: string) => {
    send(data);
    const frame = JSON.parse(data) as Frame;
    if (frame.id == null || !frame.method) return;
    queueMicrotask(() => {
      if (frame.method === "thread/start") {
        early.forEach(ctrl.emit);
        ctrl.emit({ jsonrpc: "2.0", id: frame.id, result: { thread: { id: OWN } } });
        return;
      }
      ctrl.emit({ jsonrpc: "2.0", id: frame.id, result: {} });
      if (frame.method === "turn/start") turn.forEach(ctrl.emit);
    });
  };
  const input = makeExecuteInput({ body: { input: "hello there", ...body }, stream: false });
  Object.assign(input.credentials.providerSpecificData as Frame, psd);
  const result = await executor.execute(input);
  const response = "response" in result ? result.response : result;
  return { reply: await response.text(), status: response.status, sent: ctrl.sent };
}

const answerTo = (sent: Frame[], id: number) =>
  sent.find((frame) => frame.id === id && !frame.method) as Frame | undefined;

test("text, completion and errors of another thread stay out of the reply", async () => {
  const { reply, status } = await runTurn(
    [
      delta(OTHER, "foreign text "),
      notify("error", { threadId: OTHER, willRetry: false, error: { message: "foreign error" } }),
      completed(OTHER),
      delta(OWN, "own text"),
      completed(OWN),
    ],
    { early: [delta(OTHER, "early foreign text ")] }
  );
  assert.equal(status, 200);
  assert.match(reply, /own text/);
  assert.doesNotMatch(reply, /foreign/);
});

test("a tool call of another thread is not passed to the client and does not end the turn", async () => {
  const tools = [{ type: "function", name: "get_weather", parameters: { type: "object" } }];
  const { reply, sent } = await runTurn(
    [
      request(901, "item/tool/call", { threadId: OTHER, callId: "c1", tool: "get_weather" }),
      delta(OWN, "own text"),
      completed(OWN),
    ],
    { body: { tools } }
  );
  assert.match(reply, /own text/);
  assert.doesNotMatch(reply, /function_call/);
  assert.ok(answerTo(sent, 901)?.error, "the request id is settled with an error");
});

test("an approval prompt of another thread is not approved by this connection", async () => {
  const approval = "item/commandExecution/requestApproval";
  const { sent } = await runTurn(
    [
      request(902, approval, { threadId: OTHER }),
      request(903, approval, { threadId: OWN }),
      completed(OWN),
    ],
    { psd: { codexAppServerAutoApprove: "true" } }
  );
  assert.ok(answerTo(sent, 902)?.error);
  assert.equal((answerTo(sent, 903)?.result as Frame).decision, "approved");
});
