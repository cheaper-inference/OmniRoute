import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import type { ChildProcess } from "node:child_process";
import { getEventListeners, once } from "node:events";
import { AcpManager } from "../../src/lib/acp/manager.ts";
import {
  AcpConversationError,
  type AcpConversationPromptRequest,
  type AcpConversationPoolOptions,
} from "../../src/lib/acp/conversationPool.ts";
import { setCustomAgents } from "../../src/lib/acp/registry.ts";

const fixture = fileURLToPath(
  new URL("../fixtures/cli/acp-conversation-agent.mjs", import.meta.url)
);
const managers: AcpManager[] = [];
const scope = {
  principalId: "principal-a",
  connectionId: "connection-a",
  conversationId: "conversation-a",
  configurationRevision: "configuration-a",
};

function definitions() {
  return [
    ...["conversation-probe", "conversation-peer"].map((id) => ({
      id,
      name: "Conversation probe",
      binary: process.execPath,
      versionCommand: "--version",
      providerAlias: "fixture",
      spawnArgs: [fixture],
      protocol: "stdio" as const,
      backendMode: "acp" as const,
    })),
    {
      id: "legacy-probe",
      name: "Legacy probe",
      binary: process.execPath,
      versionCommand: "--version",
      providerAlias: "fixture",
      spawnArgs: [fixture],
      protocol: "stdio" as const,
      backendMode: "stdio-adapter" as const,
    },
  ];
}

function setup(options: AcpConversationPoolOptions = {}) {
  setCustomAgents(definitions());
  const manager = new AcpManager(options);
  managers.push(manager);
  return manager;
}

function request(extra: Partial<AcpConversationPromptRequest> = {}): AcpConversationPromptRequest {
  return {
    agentId: "conversation-probe",
    scope: { ...scope },
    turnId: "turn-1",
    previousTurnId: null,
    prompt: "First turn",
    timeoutMs: 5000,
    ...extra,
  };
}

function errorCode(code: string) {
  return (error: unknown) => error instanceof AcpConversationError && error.code === code;
}

async function waitUntil(check: () => boolean) {
  for (let attempt = 0; attempt < 200; attempt++) {
    if (check()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.ok(check(), "condition did not settle");
}

afterEach(() => {
  for (const manager of managers.splice(0)) manager.killAll();
  setCustomAgents([]);
});

test("conversation prompts retain the official ACP session and send only the incremental turn", async () => {
  const manager = setup();
  const first = await manager.sendConversationPrompt({
    agentId: "conversation-probe",
    scope,
    turnId: "turn-1",
    previousTurnId: null,
    prompt: "First turn",
    timeoutMs: 5000,
  });
  const second = await manager.sendConversationPrompt({
    agentId: "conversation-probe",
    scope,
    turnId: "turn-2",
    previousTurnId: "turn-1",
    prompt: "Second turn",
    timeoutMs: 5000,
  });
  const a = JSON.parse(first.text);
  const b = JSON.parse(second.text);
  assert.match(a.sessionId, /^official-/);
  assert.equal(a.sessionId, b.sessionId);
  assert.equal(a.pid, b.pid);
  assert.deepEqual(b.history, ["First turn", "Second turn"]);
  assert.equal(first.reused, false);
  assert.equal(second.reused, true);
  assert.equal(second.replayed, false);
  assert.equal(second.turnId, "turn-2");
  assert.equal(second.sessionId, first.sessionId);
  assert.equal(manager.getActiveSessions().length, 1);
});

test("direct prompt methods cannot bypass a pooled conversation's recorded parent", async () => {
  const manager = setup();
  const first = await manager.sendConversationPrompt(request());
  await assert.rejects(
    manager.sendPrompt(first.sessionId, "Unrecorded turn", 5000),
    errorCode("ACP_CONVERSATION_MANAGED_SESSION")
  );
  await assert.rejects(
    manager.sendPromptResult(first.sessionId, "Another unrecorded turn", 5000),
    errorCode("ACP_CONVERSATION_MANAGED_SESSION")
  );
  const next = await manager.sendConversationPrompt(
    request({
      turnId: "turn-2",
      previousTurnId: "turn-1",
      prompt: "Recorded turn",
    })
  );
  assert.deepEqual(JSON.parse(next.text).history, ["First turn", "Recorded turn"]);
});

test("concurrent independent conversations retain separate official workers", async () => {
  const manager = setup();
  const a = manager.sendConversationPrompt(request({ prompt: "fixture:delay" }));
  const b = manager.sendConversationPrompt(
    request({
      scope: { ...scope, conversationId: "conversation-b" },
      prompt: "fixture:delay",
    })
  );
  assert.equal(manager.getActiveSessions().length, 2);
  const [first, second] = await Promise.all([a, b]);
  assert.notEqual(first.sessionId, second.sessionId);
  assert.notEqual(JSON.parse(first.text).sessionId, JSON.parse(second.text).sessionId);
  assert.deepEqual(JSON.parse(first.text).history, ["fixture:delay"]);
  assert.deepEqual(JSON.parse(second.text).history, ["fixture:delay"]);
});

test("principal, connection, conversation and registered agent identities cannot share workers", async () => {
  const manager = setup();
  const requests = [
    request(),
    request({ scope: { ...scope, principalId: "principal-b" } }),
    request({ scope: { ...scope, connectionId: "connection-b" } }),
    request({ scope: { ...scope, conversationId: "conversation-b" } }),
    request({ agentId: "conversation-peer" }),
  ];
  const results = await Promise.all(requests.map((value) => manager.sendConversationPrompt(value)));
  assert.equal(new Set(results.map((value) => value.sessionId)).size, requests.length);
  for (const result of results) assert.deepEqual(JSON.parse(result.text).history, ["First turn"]);
});

test("an active conversation rejects another prompt and reset without interleaving", async () => {
  const manager = setup();
  const pending = assert.rejects(
    manager.sendConversationPrompt(request({ prompt: "fixture:hang" })),
    errorCode("ACP_CONVERSATION_FAILED")
  );
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_BUSY")
  );
  assert.throws(
    () => manager.resetConversation({ agentId: "conversation-probe", scope }),
    errorCode("ACP_CONVERSATION_BUSY")
  );
  assert.equal(manager.getActiveSessions().length, 1);
  manager.killAll();
  await pending;
  assert.equal(manager.getActiveSessions().length, 0);
});

test("missing or malformed trusted identities reject before process creation", async () => {
  const manager = setup();
  for (const invalid of ["", "contains space", "line\nbreak", "x".repeat(257)]) {
    await assert.rejects(
      manager.sendConversationPrompt(
        request({
          scope: { ...scope, conversationId: invalid },
        })
      ),
      errorCode("ACP_CONVERSATION_INVALID_REQUEST")
    );
  }
  await assert.rejects(
    Reflect.apply(manager.sendConversationPrompt, manager, [
      { ...request(), scope: { principalId: "untrusted" } },
    ]),
    errorCode("ACP_CONVERSATION_INVALID_REQUEST")
  );
  await assert.rejects(
    Reflect.apply(manager.sendConversationPrompt, manager, [
      { ...request(), spawnOptions: { binary: process.execPath } },
    ]),
    errorCode("ACP_CONVERSATION_INVALID_REQUEST")
  );
  for (const spawnOptions of [null, false, 0]) {
    await assert.rejects(
      Reflect.apply(manager.sendConversationPrompt, manager, [{ ...request(), spawnOptions }]),
      errorCode("ACP_CONVERSATION_INVALID_REQUEST")
    );
  }
  await assert.rejects(
    manager.sendConversationPrompt(
      request({
        nativeOptions: {
          httpMcpServers: [
            {
              name: "fixture",
              url: "http://127.0.0.1:12345/mcp",
              headers: [
                {
                  name: "X-Fixture",
                  value: "synthetic",
                  _meta: { invalid: () => undefined },
                },
              ],
            },
          ],
        },
      })
    ),
    errorCode("ACP_CONVERSATION_INVALID_REQUEST")
  );
  assert.equal(manager.getActiveSessions().length, 0);
});

test("wrong parents require reset and an explicit reset starts fresh official history", async () => {
  const manager = setup();
  const first = await manager.sendConversationPrompt(request());
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "wrong-parent" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  assert.equal(manager.resetConversation({ agentId: "conversation-probe", scope }), true);
  assert.equal(manager.getSession(first.sessionId), undefined);
  const reset = await manager.sendConversationPrompt(request({ prompt: "Restarted" }));
  assert.notEqual(reset.sessionId, first.sessionId);
  assert.deepEqual(JSON.parse(reset.text).history, ["Restarted"]);
});

test("only an identical latest turn is replayed, cloned, and never executed or observed twice", async () => {
  const manager = setup();
  const tools: string[] = [];
  const initial = request({
    nativeOptions: { onToolUpdate: (event) => tools.push(event.toolCallId) },
  });
  const first = await manager.sendConversationPrompt(initial);
  const originalText = first.text;
  first.text = "Caller mutation";
  const replay = await manager.sendConversationPrompt({ ...initial, timeoutMs: 10_000 });
  assert.equal(replay.text, originalText);
  assert.equal(replay.replayed, true);
  assert.equal(replay.reused, true);
  assert.deepEqual(tools, ["turn-1"]);
  replay.text = "Another caller mutation";
  assert.equal((await manager.sendConversationPrompt(initial)).text, originalText);
  for (const extra of [{ prompt: "Changed" }, { previousTurnId: "different" }]) {
    await assert.rejects(
      manager.sendConversationPrompt({ ...initial, ...extra }),
      errorCode("ACP_CONVERSATION_REPLAY_CONFLICT")
    );
  }
  const next = await manager.sendConversationPrompt(
    request({ turnId: "turn-2", previousTurnId: "turn-1", prompt: "Next" })
  );
  assert.deepEqual(JSON.parse(next.text).history, ["First turn", "Next"]);
  await assert.rejects(
    manager.sendConversationPrompt(initial),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
});

test("configuration revision, working directory, environment and grants require explicit reset", async () => {
  const manager = setup();
  const first = await manager.sendConversationPrompt(request());
  const changed: Partial<AcpConversationPromptRequest>[] = [
    { scope: { ...scope, configurationRevision: "changed-model-or-tools" } },
    { spawnOptions: { cwd: tmpdir() } },
    { spawnOptions: { env: { ACP_ASSIGNED_VALUE: "explicit" } } },
    {
      nativeOptions: {
        httpMcpServers: [{ name: "fixture", url: "http://127.0.0.1:12345/mcp", headers: [] }],
      },
    },
  ];
  for (const extra of changed) {
    await assert.rejects(
      manager.sendConversationPrompt(
        request({ turnId: "turn-2", previousTurnId: "turn-1", ...extra })
      ),
      errorCode("ACP_CONVERSATION_RESET_REQUIRED")
    );
    assert.ok(
      manager.getSession(first.sessionId)?.alive,
      "configuration changes need an explicit reset"
    );
  }
  const next = await manager.sendConversationPrompt(
    request({ turnId: "turn-2", previousTurnId: "turn-1" })
  );
  assert.equal(next.sessionId, first.sessionId);
});

test("configuration snapshots ignore object key ordering but detect changed launch contracts and grants", async () => {
  const manager = setup();
  const grant = {
    name: "fixture",
    url: "http://127.0.0.1:12345/mcp",
    headers: [{ name: "X-Fixture", value: "synthetic-a" }],
  };
  const firstRequest = request({
    spawnOptions: { env: { ACP_A: "a", ACP_B: "b" } },
    nativeOptions: { httpMcpServers: [grant] },
  });
  const pending = manager.sendConversationPrompt(firstRequest);
  grant.headers[0].value = "mutated-after-submission";
  const first = await pending;
  const nextRequest = request({
    turnId: "turn-2",
    previousTurnId: "turn-1",
    spawnOptions: { env: { ACP_B: "b", ACP_A: "a" } },
    nativeOptions: {
      httpMcpServers: [{ ...grant, headers: [{ name: "X-Fixture", value: "synthetic-a" }] }],
    },
  });
  assert.equal((await manager.sendConversationPrompt(nextRequest)).sessionId, first.sessionId);
  await assert.rejects(
    manager.sendConversationPrompt({
      ...nextRequest,
      turnId: "turn-3",
      previousTurnId: "turn-2",
      nativeOptions: { httpMcpServers: [grant] },
    }),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  const changed = definitions();
  changed[0].spawnArgs = [fixture, "changed-contract"];
  setCustomAgents(changed);
  await assert.rejects(
    manager.sendConversationPrompt({ ...nextRequest, turnId: "turn-3", previousTurnId: "turn-2" }),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
});

test("nested HTTP MCP header metadata is captured before initialization and cannot mutate the grant", async () => {
  const manager = setup();
  const original = {
    name: "fixture",
    url: "http://127.0.0.1:12345/mcp",
    headers: [
      {
        name: "X-Fixture",
        value: "synthetic",
        _meta: { fixture: { marker: "original-marker" } },
      },
    ],
  };
  const submitted = structuredClone(original);
  const pending = manager.sendConversationPrompt(
    request({ nativeOptions: { httpMcpServers: [submitted] } })
  );
  submitted.headers[0]._meta.fixture.marker = "changed-marker";
  const first = await pending;
  assert.equal(JSON.parse(first.text).grantMarker, "original-marker");
  const second = await manager.sendConversationPrompt(
    request({
      turnId: "turn-2",
      previousTurnId: "turn-1",
      nativeOptions: { httpMcpServers: [original] },
    })
  );
  assert.equal(second.sessionId, first.sessionId);
  await assert.rejects(
    manager.sendConversationPrompt(
      request({
        turnId: "turn-3",
        previousTurnId: "turn-2",
        nativeOptions: { httpMcpServers: [submitted] },
      })
    ),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
});

test("equivalent MCP server metadata reuses the worker and changes require explicit reset", async () => {
  const manager = setup();
  const descriptor = {
    name: "fixture",
    url: "http://127.0.0.1:12345/mcp",
    headers: [],
    _meta: { fixture: { marker: "original", flags: [true, null] } },
  };
  const submitted = structuredClone(descriptor);
  const firstTurn = manager.sendConversationPrompt(
    request({ nativeOptions: { httpMcpServers: [submitted] } })
  );
  submitted._meta.fixture.marker = "changed";
  const first = await firstTurn;
  assert.deepEqual(JSON.parse(first.text).serverMetadata, {
    fixture: { marker: "original", flags: [true, null] },
  });
  const equivalent = {
    ...descriptor,
    _meta: { fixture: { flags: [true, null], marker: "original" } },
  };
  const second = await manager.sendConversationPrompt(
    request({
      turnId: "turn-2",
      previousTurnId: "turn-1",
      nativeOptions: { httpMcpServers: [equivalent] },
      prompt: "Second turn",
    })
  );
  assert.equal(second.sessionId, first.sessionId);
  assert.deepEqual(JSON.parse(second.text).history, ["First turn", "Second turn"]);
  const changedOptions = { httpMcpServers: [submitted] };
  await assert.rejects(
    manager.sendConversationPrompt(
      request({ turnId: "turn-3", previousTurnId: "turn-2", nativeOptions: changedOptions })
    ),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );

  assert.equal(manager.resetConversation({ agentId: "conversation-probe", scope }), true);
  assert.equal(manager.getSession(first.sessionId), undefined);
  const replacement = await manager.sendConversationPrompt(
    request({ nativeOptions: changedOptions })
  );
  assert.notEqual(replacement.sessionId, first.sessionId);
  assert.equal(replacement.reused, false);
  assert.deepEqual(JSON.parse(replacement.text).serverMetadata, {
    fixture: { marker: "changed", flags: [true, null] },
  });
});

test("unregistered and legacy agents are rejected without spawning", async () => {
  const manager = setup();
  for (const agentId of ["missing-agent", "legacy-probe"]) {
    await assert.rejects(
      manager.sendConversationPrompt(request({ agentId })),
      errorCode("ACP_CONVERSATION_UNSUPPORTED_AGENT")
    );
  }
  assert.equal(manager.getActiveSessions().length, 0);
});

test("full capacity never evicts an active conversation", async () => {
  const manager = setup({ maxSessions: 1 });
  const pending = assert.rejects(
    manager.sendConversationPrompt(request({ prompt: "fixture:hang" })),
    errorCode("ACP_CONVERSATION_FAILED")
  );
  await assert.rejects(
    manager.sendConversationPrompt(
      request({ scope: { ...scope, conversationId: "conversation-b" } })
    ),
    errorCode("ACP_CONVERSATION_CAPACITY")
  );
  assert.equal(manager.getActiveSessions().length, 1);
  manager.killAll();
  await pending;
});

test("capacity evicts only the oldest idle worker and cannot cold-start its continuation", async () => {
  const manager = setup({ maxSessions: 2 });
  const first = await manager.sendConversationPrompt(request());
  const b = { ...scope, conversationId: "conversation-b" };
  const second = await manager.sendConversationPrompt(request({ scope: b }));
  const third = await manager.sendConversationPrompt(
    request({ scope: { ...scope, conversationId: "conversation-c" } })
  );
  assert.equal(manager.getSession(first.sessionId), undefined);
  assert.ok(manager.getSession(second.sessionId));
  assert.ok(manager.getSession(third.sessionId));
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  assert.equal(manager.getActiveSessions().length, 2);
});

test("retiring workers bound real child processes and capacity recovers only after exit", async (t) => {
  const manager = setup({ maxSessions: 1 });
  const workers: {
    worker: ChildProcess;
    release: () => void;
    signals: NodeJS.Signals[];
  }[] = [];
  const holdWorker = (worker: ChildProcess) => {
    const sendSignal = worker.kill.bind(worker);
    const signals: NodeJS.Signals[] = [];
    // Windows terminates on SIGTERM as well as SIGKILL. Only the test releases the child.
    t.mock.method(worker, "kill", (signal?: NodeJS.Signals | number) => {
      if (signal !== "SIGTERM" && signal !== "SIGKILL") return sendSignal(signal);
      signals.push(signal);
      return true;
    });
    workers.push({ worker, release: () => sendSignal("SIGKILL"), signals });
  };
  const releaseWorkers = () =>
    Promise.all(
      workers.map(async ({ worker, release }) => {
        if (worker.exitCode !== null || worker.signalCode !== null) return;
        const exited = once(worker, "exit", { signal: AbortSignal.timeout(5000) });
        release();
        await exited;
      })
    );
  t.after(releaseWorkers);

  const spawnOptions = { env: { ACP_FIXTURE_HOLD_SHUTDOWN: "true" } };
  const first = await manager.sendConversationPrompt(request({ spawnOptions }));
  const firstSession = manager.getSession(first.sessionId);
  assert.ok(firstSession);
  holdWorker(firstSession.process);
  const second = await manager.sendConversationPrompt(
    request({
      scope: { ...scope, conversationId: "conversation-b" },
      spawnOptions,
    })
  );
  const secondSession = manager.getSession(second.sessionId);
  assert.ok(secondSession);
  holdWorker(secondSession.process);
  assert.ok(firstSession.alive, "the retired first worker still exists");
  assert.ok(secondSession.alive);
  const thirdRequest = request({ scope: { ...scope, conversationId: "conversation-c" } });
  await assert.rejects(
    manager.sendConversationPrompt(thirdRequest),
    errorCode("ACP_CONVERSATION_CAPACITY")
  );
  assert.deepEqual(
    manager.getActiveSessions().map((session) => session.id),
    [second.sessionId]
  );
  manager.kill(second.sessionId);
  // Mandatory cancellation can consume the retained side of the bound, but never opens another slot.
  await assert.rejects(
    manager.sendConversationPrompt(thirdRequest),
    errorCode("ACP_CONVERSATION_CAPACITY")
  );
  for (const { worker, signals } of workers) {
    assert.ok(signals.includes("SIGTERM"));
    assert.equal(worker.exitCode, null);
    assert.equal(worker.signalCode, null);
  }
  await releaseWorkers();
  assert.equal(firstSession.alive, false);
  assert.equal(secondSession.alive, false);
  const third = await manager.sendConversationPrompt(thirdRequest);
  assert.deepEqual(JSON.parse(third.text).history, ["First turn"]);
  assert.equal(manager.getActiveSessions().length, 1);
});

test("idle TTL starts after the active prompt and expires without another request", async () => {
  const manager = setup({ idleTtlMs: 40 });
  const result = await manager.sendConversationPrompt(request({ prompt: "fixture:delay" }));
  const session = manager.getSession(result.sessionId);
  assert.ok(session?.alive, "a prompt longer than the idle TTL still completes");
  await waitUntil(() => !session.alive);
  assert.equal(manager.getSession(result.sessionId), undefined);
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
});

for (const prompt of ["fixture:fail", "fixture:exit", "fixture:hang"]) {
  test(`transport cleanup invalidates retained history after ${prompt}`, async () => {
    const manager = setup();
    await assert.rejects(
      manager.sendConversationPrompt(request({ prompt, timeoutMs: 500 })),
      errorCode("ACP_CONVERSATION_FAILED")
    );
    assert.equal(manager.getActiveSessions().length, 0);
    await assert.rejects(
      manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
      errorCode("ACP_CONVERSATION_RESET_REQUIRED")
    );
    const restarted = await manager.sendConversationPrompt(request());
    assert.deepEqual(JSON.parse(restarted.text).history, ["First turn"]);
  });
}

test("manager kill and killAll forget the corresponding conversation before returning", async () => {
  const manager = setup();
  const first = await manager.sendConversationPrompt(request());
  manager.kill(first.sessionId);
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  await manager.sendConversationPrompt(request());
  manager.killAll();
  assert.equal(manager.getActiveSessions().length, 0);
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
});

test("reused workers deliver tool and usage observations only to the current turn callbacks", async () => {
  const manager = setup();
  const firstTools: string[] = [],
    secondTools: string[] = [];
  const firstUsage: (number | null)[] = [],
    secondUsage: (number | null)[] = [];
  await manager.sendConversationPrompt(
    request({
      nativeOptions: {
        onToolUpdate: (value) => firstTools.push(value.toolCallId),
        onUsageUpdate: (value) => firstUsage.push(value.used),
      },
    })
  );
  await manager.sendConversationPrompt(
    request({
      turnId: "turn-2",
      previousTurnId: "turn-1",
      nativeOptions: {
        onToolUpdate: (value) => secondTools.push(value.toolCallId),
        onUsageUpdate: (value) => secondUsage.push(value.used),
      },
    })
  );
  await manager.sendConversationPrompt(request({ turnId: "turn-3", previousTurnId: "turn-2" }));
  assert.deepEqual(firstTools, ["turn-1"]);
  assert.deepEqual(secondTools, ["turn-2"]);
  assert.deepEqual(firstUsage, [10]);
  assert.deepEqual(secondUsage, [20]);
});

test("rejected tool and usage observers do not stop the next turn", async () => {
  const manager = setup();
  const observed: string[] = [];
  const first = await manager.sendConversationPrompt(
    request({
      nativeOptions: {
        onToolUpdate: async (value) => {
          observed.push(value.toolCallId);
          throw new Error("fixture tool observer rejection");
        },
        onUsageUpdate: async (value) => {
          observed.push(String(value.used));
          throw new Error("fixture usage observer rejection");
        },
      },
    })
  );
  const second = await manager.sendConversationPrompt(
    request({
      turnId: "turn-2",
      previousTurnId: "turn-1",
      prompt: "Second turn",
      nativeOptions: {
        onToolUpdate: (value) => observed.push(value.toolCallId),
        onUsageUpdate: (value) => observed.push(String(value.used)),
      },
    })
  );
  assert.equal(second.sessionId, first.sessionId);
  assert.deepEqual(JSON.parse(second.text).history, ["First turn", "Second turn"]);
  assert.deepEqual(observed, ["turn-1", "10", "turn-2", "20"]);
});

test("cancelled results retire the worker while max_tokens remains a completed transcript boundary", async () => {
  const manager = setup();
  const cancelled = await manager.sendConversationPrompt(request({ prompt: "fixture:cancelled" }));
  assert.equal(cancelled.stopReason, "cancelled");
  assert.equal(manager.getSession(cancelled.sessionId), undefined);
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  const limited = await manager.sendConversationPrompt(request({ prompt: "fixture:max-tokens" }));
  assert.equal(limited.stopReason, "max_tokens");
  const continued = await manager.sendConversationPrompt(
    request({ turnId: "turn-2", previousTurnId: "turn-1" })
  );
  assert.equal(continued.sessionId, limited.sessionId);
});

test("pool limits are finite bounded integers", () => {
  for (const options of [
    { maxSessions: 0 },
    { maxSessions: 129 },
    { maxSessions: 1.5 },
    { idleTtlMs: 0 },
    { idleTtlMs: 86_400_001 },
    { idleTtlMs: Number.POSITIVE_INFINITY },
  ])
    assert.throws(() => new AcpManager(options), /pool limits are invalid/);
});

test("an already aborted initial turn never spawns a worker", async () => {
  const manager = setup();
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    manager.sendConversationPrompt(request({ signal: controller.signal })),
    errorCode("ACP_CONVERSATION_CANCELLED")
  );
  assert.equal(manager.getActiveSessions().length, 0);
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
});

test("aborting an initial in-flight turn retires only that conversation and removes the listener", async () => {
  const manager = setup();
  const otherScope = { ...scope, conversationId: "unaffected-conversation" };
  const other = await manager.sendConversationPrompt(request({ scope: otherScope }));
  const controller = new AbortController();
  const pending = assert.rejects(
    manager.sendConversationPrompt(request({ prompt: "fixture:hang", signal: controller.signal })),
    errorCode("ACP_CONVERSATION_CANCELLED")
  );
  await waitUntil(() =>
    manager
      .getActiveSessions()
      .some(
        (session) =>
          session.id !== other.sessionId && session.stderrBuffer.includes("Prompt received")
      )
  );
  controller.abort();
  await pending;
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
  assert.deepEqual(
    manager.getActiveSessions().map((session) => session.id),
    [other.sessionId]
  );
  await assert.rejects(
    manager.sendConversationPrompt(request({ turnId: "turn-2", previousTurnId: "turn-1" })),
    errorCode("ACP_CONVERSATION_RESET_REQUIRED")
  );
  const next = await manager.sendConversationPrompt(
    request({ scope: otherScope, turnId: "turn-2", previousTurnId: "turn-1" })
  );
  assert.equal(next.sessionId, other.sessionId);
});

test("aborting a completed request cannot cancel its later retained conversation", async () => {
  const manager = setup();
  const controller = new AbortController();
  const first = await manager.sendConversationPrompt(request({ signal: controller.signal }));
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
  controller.abort();
  assert.ok(manager.getSession(first.sessionId)?.alive);
  const next = await manager.sendConversationPrompt(
    request({ turnId: "turn-2", previousTurnId: "turn-1" })
  );
  assert.equal(next.sessionId, first.sessionId);
});
