// The dynamic skill_<name> tools are registered once per server, but tools/list is answered per
// caller: a skill owned by one key is listed (name and description) only to that key. Global
// skills are listed to everyone. The caller is resolved the way the tool call path resolves it.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dynamic-skill-list-full-"));
const TEST_DATA_DIR = path.join(TEST_ROOT, "data");
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_OMNIROUTE_API_KEY = process.env.OMNIROUTE_API_KEY;
const ORIGINAL_ROUTER_API_KEY = process.env.ROUTER_API_KEY;
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
process.env.DATA_DIR = TEST_DATA_DIR;
// A key left in the shell would make every no-auth caller the env-key principal.
delete process.env.OMNIROUTE_API_KEY;
delete process.env.ROUTER_API_KEY;

const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { InMemoryTransport } = await import("@modelcontextprotocol/sdk/inMemory.js");
const { createMcpServer } = await import("../../open-sse/mcp-server/server.ts");
const { skillRegistry, GLOBAL_SKILL_OWNER_ID } = await import("../../src/lib/skills/registry.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const coreDb = await import("../../src/lib/db/core.ts");

type Entry = { name: string; description: string; enabled: boolean; apiKeyId: string };
const skills: Entry[] = [
  {
    name: "shared_probe",
    description: "global skill",
    enabled: true,
    apiKeyId: GLOBAL_SKILL_OWNER_ID,
  },
  { name: "market_probe", description: "marketplace skill", enabled: true, apiKeyId: "skillsmp" },
  { name: "a_probe", description: "key A owned skill", enabled: true, apiKeyId: "tenant-a" },
  { name: "b_probe", description: "key B owned skill", enabled: true, apiKeyId: "tenant-b" },
];

const mutableRegistry = skillRegistry as unknown as { list: () => Entry[] };
const originalList = mutableRegistry.list;
mutableRegistry.list = () => skills;

test.after(() => {
  mutableRegistry.list = originalList;
  closeAuditDb();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_OMNIROUTE_API_KEY !== undefined)
    process.env.OMNIROUTE_API_KEY = ORIGINAL_OMNIROUTE_API_KEY;
  if (ORIGINAL_ROUTER_API_KEY !== undefined) process.env.ROUTER_API_KEY = ORIGINAL_ROUTER_API_KEY;
});

/** tools/list as the SDK client sees it, from a caller the transport authenticated as `clientId`. */
async function listTools(clientId: string | null) {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  if (clientId) {
    const send = clientTransport.send.bind(clientTransport);
    clientTransport.send = (message, options) =>
      send(message, { ...options, authInfo: { token: "t", clientId, scopes: [] } });
  }
  await createMcpServer().connect(serverTransport);
  const client = new Client({ name: "test-client", version: "1.0.0" });
  await client.connect(clientTransport);
  try {
    return (await client.listTools()).tools;
  } finally {
    await client.close();
  }
}

const skillTools = (tools: Array<{ name: string }>) =>
  tools.map((tool) => tool.name).filter((name) => name.startsWith("skill_"));

test("key A sees its own skill and the global ones, not key B's", async () => {
  const names = skillTools(await listTools("tenant-a"));
  assert.deepEqual(names.sort(), ["skill_a_probe", "skill_market_probe", "skill_shared_probe"]);
});

test("key B sees its own skill and the global ones, not key A's", async () => {
  const names = skillTools(await listTools("tenant-b"));
  assert.deepEqual(names.sort(), ["skill_b_probe", "skill_market_probe", "skill_shared_probe"]);
});

test("another key's skill description does not appear anywhere in tools/list", async () => {
  const tools = await listTools("tenant-a");
  assert.ok(!JSON.stringify(tools).includes("key B owned skill"));
});

test("a caller with no key sees only the global skills", async () => {
  const names = skillTools(await listTools(null));
  assert.deepEqual(names.sort(), ["skill_market_probe", "skill_shared_probe"]);
});

test("control: the non-skill tools are listed to every caller", async () => {
  const a = (await listTools("tenant-a")).filter((tool) => !tool.name.startsWith("skill_"));
  const none = (await listTools(null)).filter((tool) => !tool.name.startsWith("skill_"));
  assert.ok(a.length > 5);
  assert.deepEqual(
    a.map((tool) => tool.name),
    none.map((tool) => tool.name)
  );
});

test("the SDK still exposes the tools/list handler this filter wraps", () => {
  // The filter reaches the SDK's internal handler table. If an SDK upgrade moves it, this fails
  // here instead of silently serving every owner's skill tools again.
  const server = createMcpServer() as unknown as {
    server: { _requestHandlers: Map<string, unknown> };
  };
  assert.equal(typeof server.server._requestHandlers.get("tools/list"), "function");
});

test("control: tool search (a static catalog) never describes a dynamic skill tool", async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const send = clientTransport.send.bind(clientTransport);
  clientTransport.send = (message, options) =>
    send(message, {
      ...options,
      authInfo: { token: "t", clientId: "tenant-a", scopes: ["read:tools"] },
    });
  await createMcpServer().connect(serverTransport);
  const client = new Client({ name: "test-client", version: "1.0.0" });
  await client.connect(clientTransport);
  try {
    const res = await client.callTool({
      name: "omniroute_tool_search",
      // The result echoes the query, so the query must not contain the text asserted on below.
      arguments: { query: "b_probe", limit: 25 },
    });
    assert.notEqual(res.isError, true, "the search must run, or the check below proves nothing");
    assert.ok(!JSON.stringify(res).includes("key B owned skill"));
  } finally {
    await client.close();
  }
});
