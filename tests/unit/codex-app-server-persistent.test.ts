import test from "node:test";
import assert from "node:assert/strict";
import { CodexAppServerExecutor } from "../../open-sse/executors/codex-app-server.ts";
import type {
  CodexAppServerWebsocketFn,
  CodexWreqWebSocket,
} from "../../open-sse/executors/codex/appServerClient.ts";
import {
  clearCodexAppServerCapabilityCache,
  persistentTurnRegistry,
  probeCodexAppServerPersistentCapability,
  runWithAppServerPersistentContext,
} from "../../open-sse/executors/codex/appServerPersistent.ts";
import type { ProviderCredentials } from "../../open-sse/executors/base.ts";

interface SentRpc {
  id?: number;
  method: string;
  params?: Record<string, unknown>;
}

function createFakeWsFactory(options: {
  cliVersion: string;
  authenticated: boolean;
  models: Array<{
    model: string;
    supportedReasoningEfforts: Array<{ reasoningEffort: string }>;
  }>;
  completeImmediately?: boolean;
  incompleteOnComplete?: boolean;
  onRpc?: (msg: SentRpc, emit: (payload: Record<string, unknown>) => void) => boolean | void;
}): {
  wsFn: CodexAppServerWebsocketFn;
  sentMessages: SentRpc[];
  closedCount: () => number;
} {
  const sentMessages: SentRpc[] = [];
  let closes = 0;

  const wsFn: CodexAppServerWebsocketFn = async () => {
    const ws: CodexWreqWebSocket = {
      onmessage: null,
      onerror: null,
      onclose: null,
      send(raw: string) {
        const msg = JSON.parse(raw) as SentRpc;
        sentMessages.push(msg);
        const emit = (payload: Record<string, unknown>) => {
          queueMicrotask(() => ws.onmessage?.({ data: JSON.stringify(payload) }));
        };

        if (options.onRpc?.(msg, emit) === true) return;

        if (msg.method === "initialize" && msg.id !== undefined) {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: { userAgent: `codex_cli_rs/${options.cliVersion}` },
          });
        } else if (msg.method === "account/read" && msg.id !== undefined) {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: options.authenticated
              ? { account: { type: "chatgpt", email: "user@example.com", planType: "pro" } }
              : { account: null },
          });
        } else if (msg.method === "model/list" && msg.id !== undefined) {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: { data: options.models },
          });
        } else if (msg.method === "thread/start" && msg.id !== undefined) {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: { thread: { id: "thr_persistent_1" } },
          });
        } else if (msg.method === "turn/start" && msg.id !== undefined) {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: { turn: { id: "turn_persistent_1", status: "inProgress" } },
          });
          if (options.completeImmediately) {
            emit({
              jsonrpc: "2.0",
              method: "item/agentMessage/delta",
              params: { threadId: "thr_persistent_1", turnId: "turn_persistent_1", delta: "Done." },
            });
            emit({
              jsonrpc: "2.0",
              method: "turn/completed",
              params: {
                threadId: "thr_persistent_1",
                turn: {
                  id: "turn_persistent_1",
                  status: options.incompleteOnComplete ? "incomplete" : "completed",
                  ...(options.incompleteOnComplete
                    ? { incomplete_details: { reason: "reasoning_deadline_exceeded" } }
                    : {}),
                  usage: { input_tokens: 10, output_tokens: 5, total_tokens: 15 },
                },
              },
            });
          }
        } else if (msg.method === "turn/steer" && msg.id !== undefined) {
          emit({ jsonrpc: "2.0", id: msg.id, result: { turnId: "turn_persistent_1" } });
        }
      },
      close() {
        closes++;
        ws.onclose?.();
      },
    };
    return ws;
  };

  return { wsFn, sentMessages, closedCount: () => closes };
}

test.afterEach(() => {
  clearCodexAppServerCapabilityCache();
  persistentTurnRegistry.clear();
});

const APP_SERVER_CREDS: ProviderCredentials = {
  connectionId: "conn-app-server-1",
  providerSpecificData: {
    codexTransport: "app-server",
    codexAppServerUrl: "ws://127.0.0.1:4321",
    codexAppServerToken: "tok-app-server",
  },
};

test("probeCodexAppServerPersistentCapability discovers CLI version, auth state, and model/list efforts with cache", async () => {
  const { wsFn, sentMessages } = createFakeWsFactory({
    cliVersion: "0.178.0",
    authenticated: true,
    models: [
      {
        model: "gpt-6.3-astra",
        supportedReasoningEfforts: [{ reasoningEffort: "high" }, { reasoningEffort: "persistent" }],
      },
    ],
  });
  let now = 5000;
  const first = await probeCodexAppServerPersistentCapability(
    { url: "ws://127.0.0.1:4321", token: "tok", cwd: "/tmp" },
    { websocketFn: wsFn, nowFn: () => now }
  );
  assert.equal(first.authState, "authenticated");
  assert.equal(first.cliVersion, "0.178.0");
  assert.deepEqual(first.models.get("gpt-6.3-astra")?.supportedEfforts, ["high", "persistent"]);

  const countBeforeCacheHit = sentMessages.length;
  now += 10_000;
  const cached = await probeCodexAppServerPersistentCapability(
    { url: "ws://127.0.0.1:4321", token: "tok", cwd: "/tmp" },
    { websocketFn: wsFn, nowFn: () => now }
  );
  assert.equal(cached.discoveredAtMs, 5000);
  assert.equal(sentMessages.length, countBeforeCacheHit);
});

test("CodexAppServerExecutor rejects old CLI version or unoffered model before sending turn/start", async () => {
  const { wsFn, sentMessages } = createFakeWsFactory({
    cliVersion: "0.177.0",
    authenticated: true,
    models: [
      { model: "gpt-6.3-astra", supportedReasoningEfforts: [{ reasoningEffort: "persistent" }] },
    ],
  });

  const executor = new CodexAppServerExecutor({ websocketFn: wsFn }, "codex-app-server");
  const res = await executor.execute({
    model: "gpt-6.3-astra",
    body: { model: "gpt-6.3-astra", persistent_mode: true, input: "go" },
    stream: false,
    credentials: APP_SERVER_CREDS,
  });

  assert.equal(res.response.status, 400);
  const err = (await res.response.json()) as { error?: { code?: string } };
  assert.equal(err.error?.code, "persistent_version_mismatch");
  assert.equal(sentMessages.some((m) => m.method === "turn/start"), false);
});

test("CodexAppServerExecutor runs background Persistent turn, allows turn/steer and turn/interrupt cancel, and enforces owner + noLog", async () => {
  let activeEmit: ((payload: Record<string, unknown>) => void) | null = null;
  const { wsFn, sentMessages, closedCount } = createFakeWsFactory({
    cliVersion: "0.178.0",
    authenticated: true,
    models: [
      { model: "gpt-6.3-astra", supportedReasoningEfforts: [{ reasoningEffort: "persistent" }] },
    ],
    onRpc(msg, emit) {
      if (msg.method === "turn/start") {
        activeEmit = emit;
      }
      return false;
    },
  });

  const executor = new CodexAppServerExecutor({ websocketFn: wsFn }, "codex-app-server");
  const execRes = await runWithAppServerPersistentContext(
    { ownerKeyId: "owner-key-1", noLog: false },
    () =>
      executor.execute({
        model: "gpt-6.3-astra",
        body: {
          model: "gpt-6.3-astra",
          persistent_mode: true,
          background: true,
          input: "Long refactor",
        },
        stream: false,
        credentials: APP_SERVER_CREDS,
      })
  );

  assert.equal(execRes.response.status, 200);
  const created = (await execRes.response.json()) as {
    id: string;
    status: string;
    metadata: { turn_id: string; thread_id: string; persistent_mode: boolean };
  };
  assert.equal(created.status, "in_progress");
  assert.equal(created.metadata.persistent_mode, true);
  assert.equal(created.metadata.turn_id, "turn_persistent_1");

  const turnStartRpc = sentMessages.find((m) => m.method === "turn/start");
  assert.equal(turnStartRpc?.params?.effort, "persistent");

  // Other owner cannot inspect or steer
  assert.equal(persistentTurnRegistry.getSnapshot(created.id, "owner-key-2"), null);
  const deniedSteer = await persistentTurnRegistry.steerTurn(created.id, "owner-key-2", "hijack");
  assert.equal(deniedSteer.ok, false);
  if (!deniedSteer.ok) assert.equal(deniedSteer.status, 404);

  // Authorized owner steers live turn using expectedTurnId
  const steerRes = await persistentTurnRegistry.steerTurn(created.id, "owner-key-1", "focus tests");
  assert.equal(steerRes.ok, true);
  const steerRpc = sentMessages.find((m) => m.method === "turn/steer");
  assert.equal(steerRpc?.params?.expectedTurnId, "turn_persistent_1");

  // Stream incremental text update
  activeEmit?.({
    jsonrpc: "2.0",
    method: "item/agentMessage/delta",
    params: { threadId: "thr_persistent_1", turnId: "turn_persistent_1", delta: "Working..." },
  });
  await new Promise((r) => setTimeout(r, 20));
  const midSnap = persistentTurnRegistry.getSnapshot(created.id, "owner-key-1");
  assert.equal(midSnap?.output[0]?.content[0]?.text, "Working...");

  // Authorized owner cancels turn via turn/interrupt with real turnId
  const cancelRes = await persistentTurnRegistry.cancelTurn(created.id, "owner-key-1");
  assert.equal(cancelRes.ok, true);
  if (cancelRes.ok) assert.equal(cancelRes.response.status, "cancelled");
  const interruptRpc = sentMessages.find((m) => m.method === "turn/interrupt");
  assert.equal(interruptRpc?.params?.turnId, "turn_persistent_1");
  assert.ok(closedCount() >= 2);
});

test("noLog persistent turn omits output text once completed and incomplete status preserves deadline reason", async () => {
  const { wsFn } = createFakeWsFactory({
    cliVersion: "0.178.0",
    authenticated: true,
    completeImmediately: true,
    incompleteOnComplete: true,
    models: [
      { model: "gpt-6.3-astra", supportedReasoningEfforts: [{ reasoningEffort: "persistent" }] },
    ],
  });

  const executor = new CodexAppServerExecutor({ websocketFn: wsFn }, "codex-app-server");
  const execRes = await runWithAppServerPersistentContext(
    { ownerKeyId: "owner-nolog", noLog: true },
    () =>
      executor.execute({
        model: "gpt-6.3-astra",
        body: { model: "gpt-6.3-astra", persistent_mode: true, background: true, input: "secret" },
        stream: false,
        credentials: APP_SERVER_CREDS,
      })
  );
  const created = (await execRes.response.json()) as { id: string };
  await new Promise((r) => setTimeout(r, 40));

  const finalSnap = persistentTurnRegistry.getSnapshot(created.id, "owner-nolog");
  assert.equal(finalSnap?.status, "incomplete");
  assert.equal(finalSnap?.incomplete_details?.reason, "reasoning_deadline_exceeded");
  assert.deepEqual(finalSnap?.output, []);
});
