import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { AcpManager } from "../../src/lib/acp/manager.ts";
import { NativeAcpClient } from "../../src/lib/acp/nativeClient.ts";
import { setCustomAgents } from "../../src/lib/acp/registry.ts";

const fixture = fileURLToPath(new URL("../fixtures/cli/acp-usage-agent.mjs", import.meta.url));

function setup(context: TestContext, onUsageUpdate?: (update: unknown) => void) {
  setCustomAgents([
    {
      id: "native-usage-fixture",
      name: "Native usage fixture",
      binary: process.execPath,
      versionCommand: "--version",
      providerAlias: "fixture",
      spawnArgs: [fixture],
      protocol: "stdio",
      backendMode: "acp",
    },
  ]);
  const manager = new AcpManager();
  const session = manager.spawn("native-usage-fixture", {}, { onUsageUpdate });
  context.after(() => {
    manager.killAll();
    setCustomAgents([]);
  });
  return { manager, session };
}

test("ACP manager retains reported cache reads without inferring accounting semantics", async (context) => {
  const updates: unknown[] = [];
  const { manager, session } = setup(context, (value) => updates.push(value));
  const result = await manager.sendPromptResult(session.id, "positive", 5000);
  assert.ok(result.backendMode === "acp");
  assert.deepEqual(result.usage, {
    source: "acp.prompt_response",
    scope: "unknown",
    inputTokensIncludeCache: null,
    totalTokens: 1100,
    inputTokens: 1000,
    outputTokens: 100,
    thoughtTokens: 20,
    cachedReadTokens: 700,
    cachedWriteTokens: 100,
  });
  assert.equal(result.text, "usage fixture answer");
  assert.deepEqual(updates, [
    {
      source: "acp.usage_update",
      used: 123,
      size: 200000,
      cost: { amount: 0.02, currency: "USD" },
      costScope: "session_cumulative",
    },
  ]);
});

test("ACP cache reads distinguish explicit zero from an unreported counter", async (context) => {
  const { manager, session } = setup(context);
  const zero = await manager.sendPromptResult(session.id, "zero", 5000);
  assert.ok(zero.backendMode === "acp");
  assert.equal(zero.usage?.cachedReadTokens, 0);
  assert.equal(zero.usage?.cachedWriteTokens, 0);
  const partial = await manager.sendPromptResult(session.id, "partial", 5000);
  assert.ok(partial.backendMode === "acp");
  assert.equal(partial.usage?.inputTokens, 1000);
  assert.equal(partial.usage?.cachedReadTokens, null);
  assert.equal(partial.usage?.cachedWriteTokens, null);
  assert.equal(partial.usage?.thoughtTokens, null);
});

test("ACP missing usage stays absent and does not inherit the previous turn", async (context) => {
  const { manager, session } = setup(context);
  const first = await manager.sendPromptResult(session.id, "positive", 5000);
  assert.ok(first.backendMode === "acp");
  assert.equal(first.usage?.cachedReadTokens, 700);
  assert.deepEqual(await manager.sendPromptResult(session.id, "missing", 5000), {
    backendMode: "acp",
    text: "usage fixture answer",
    stopReason: "end_turn",
  });
  assert.equal(await manager.sendPrompt(session.id, "missing", 5000), "usage fixture answer");
});

test("ACP invalid counter values remain unknown instead of becoming billable tokens", async (context) => {
  const { manager, session } = setup(context);
  const result = await manager.sendPromptResult(session.id, "invalid", 5000);
  assert.ok(result.backendMode === "acp");
  assert.deepEqual(result.usage, {
    source: "acp.prompt_response",
    scope: "unknown",
    inputTokensIncludeCache: null,
    totalTokens: null,
    inputTokens: null,
    outputTokens: null,
    thoughtTokens: null,
    cachedReadTokens: null,
    cachedWriteTokens: null,
  });
});

test("ACP context updates remain separate from cache counters and ignore unrelated sessions", async (context) => {
  const child = spawn(process.execPath, [fixture], { stdio: ["pipe", "pipe", "pipe"] });
  child.stderr.resume();
  const observations: unknown[] = [];
  const client = new NativeAcpClient(
    child,
    () => {},
    undefined,
    (value) => observations.push(value)
  );
  context.after(() => {
    client.close();
    child.kill();
  });
  await client.initialize(process.cwd());
  assert.equal(await client.prompt("positive"), "end_turn");
  assert.deepEqual(observations, [
    {
      source: "acp.usage_update",
      used: 123,
      size: 200000,
      cost: { amount: 0.02, currency: "USD" },
      costScope: "session_cumulative",
    },
  ]);
});
