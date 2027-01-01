import assert from "node:assert/strict";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { AcpManager } from "../../../src/lib/acp/manager.ts";
import { setCustomAgents } from "../../../src/lib/acp/registry.ts";

const [url, caption] = process.argv.slice(2);
assert.ok(url && caption);
const worker = fileURLToPath(new URL("acp-mcp-agent.mjs", import.meta.url));
setCustomAgents([
  {
    id: "observer-fixture",
    name: "Observer fixture",
    binary: process.execPath,
    versionCommand: "--version",
    spawnArgs: [worker],
    providerAlias: "fixture",
    protocol: "stdio",
    backendMode: "acp",
  },
]);

const manager = new AcpManager();
const unresolved = Promise.withResolvers<void>();
const updates: Array<[string, string | null | undefined]> = [];
const session = manager.spawn(
  "observer-fixture",
  {},
  {
    httpMcpServers: [
      {
        name: "project-fixture",
        url,
        headers: [{ name: "X-ACP-Fixture", value: "allowed" }],
      },
    ],
    onToolUpdate(update) {
      const count = updates.push([update.toolCallId, update.status]);
      if (count === 1) throw new Error("Fixture observer threw");
      if (count === 2) return Promise.reject(new Error("Fixture observer rejected"));
      if (count === 3) return unresolved.promise;
    },
  }
);
const closed = once(session.process, "close");

try {
  const expected = { tools: ["read_fixture"], receipts: [caption, "Fixture caption not found"] };
  assert.deepEqual(
    JSON.parse(await manager.sendPrompt(session.id, "First prompt", 30_000)),
    expected
  );
  assert.deepEqual(
    JSON.parse(await manager.sendPrompt(session.id, "Next prompt", 30_000)),
    expected
  );
  const turn = [
    ["project-read-caption", "in_progress"],
    ["project-read-caption", "completed"],
    ["project-read-missing", "in_progress"],
    ["project-read-missing", "failed"],
  ];
  assert.deepEqual(updates, [...turn, ...turn]);
} finally {
  unresolved.resolve();
  manager.killAll();
  await closed;
}
