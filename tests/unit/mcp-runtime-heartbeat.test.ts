import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import {
  readMcpHeartbeat,
  resolveMcpHeartbeatPath,
  startMcpHeartbeat,
} from "../../open-sse/mcp-server/runtimeHeartbeat.ts";

test("heartbeat reads validate fields and retain only string scopes", async (t) => {
  const prior = process.env.DATA_DIR;
  const dir = await mkdtemp(join(tmpdir(), "mcp-heartbeat-"));
  t.after(async () => {
    if (prior === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = prior;
    await rm(dir, { recursive: true, force: true });
  });
  process.env.DATA_DIR = dir;
  const path = resolveMcpHeartbeatPath();
  await mkdir(dirname(path));
  const snapshot = {
    pid: 123,
    startedAt: "2026-01-01T00:00:00Z",
    lastHeartbeatAt: "2026-01-01T00:00:05Z",
    version: "fixture",
    transport: "stdio",
    scopesEnforced: true,
    allowedScopes: ["read", null, 2, "write"],
    toolCount: 2,
  };
  await writeFile(path, JSON.stringify(snapshot));
  assert.deepEqual(await readMcpHeartbeat(), { ...snapshot, allowedScopes: ["read", "write"] });
  for (const invalid of [
    null,
    42,
    [],
    { ...snapshot, allowedScopes: "read" },
    { ...snapshot, pid: "123" },
  ]) {
    await writeFile(path, JSON.stringify(invalid));
    assert.equal(await readMcpHeartbeat(), null);
  }
});

test("a failed heartbeat tick logs the error message and still returns a stop function", (t) => {
  const log = t.mock.method(console, "error", () => {});
  const stop = startMcpHeartbeat({
    version: "fixture",
    allowedScopes: [],
    toolCount: 0,
    scopesEnforced: () => {
      throw new Error("settings unavailable");
    },
  });
  stop();
  assert.equal(log.mock.callCount(), 1);
  assert.deepEqual(log.mock.calls[0].arguments, [
    "[MCP Heartbeat] Failed to write heartbeat:",
    "settings unavailable",
  ]);
});
