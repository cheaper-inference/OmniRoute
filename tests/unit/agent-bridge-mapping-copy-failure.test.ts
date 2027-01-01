/**
 * A model mapping saved on the Agent Bridge screen is stored twice: in agent_bridge_mappings and
 * in the `mitmAlias` copy the MITM proxy falls back to. When only the copy failed, the screen said
 * the mapping was saved, the two disagreed, and the unhandled rejection stopped the server.
 *
 * The failure is a real SQLite error: a trigger refuses the write of the copy.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.OMNIROUTE_SKIP_DNS_WRITE = "1";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "agent-bridge-mapping-copy-"));
process.env.DATA_DIR = DATA_DIR;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getMappingsForAgent } = await import("../../src/lib/db/agentBridgeMappings.ts");
const { getMitmAlias } = await import("../../src/lib/db/models/mitmAlias.ts");
const { getAllAgentBridgeStates, upsertAgentBridgeState } =
  await import("../../src/lib/db/agentBridgeState.ts");
const mappingsRoute =
  await import("../../src/app/api/tools/agent-bridge/agents/[id]/mappings/route.ts");
const resetRoute = await import("../../src/app/api/tools/agent-bridge/agents/[id]/reset/route.ts");
const configRoute = await import("../../src/app/api/tools/agent-bridge/config/route.ts");

const AGENT = "antigravity";
const params = { params: Promise.resolve({ id: AGENT }) };
const request = (method: string, body: object) =>
  new Request("http://localhost/", { method, body: JSON.stringify(body) });

const save = (target: string) =>
  mappingsRoute.PUT(request("PUT", { mappings: [{ source: "model", target }] }), params);

function refuseTheCopy() {
  getDbInstance().exec(
    `CREATE TRIGGER refuse_copy BEFORE INSERT ON key_value WHEN NEW.namespace = 'mitmAlias'
     BEGIN SELECT RAISE(ABORT, 'copy refused'); END`
  );
}

async function stored() {
  const rows = getMappingsForAgent(AGENT).map((row) => [row.source_model, row.target_model]);
  return { table: Object.fromEntries(rows), copy: await getMitmAlias(AGENT) };
}

const both = (mappings: Record<string, string>) => ({ table: mappings, copy: mappings });

async function assertRefused(res: Response) {
  assert.equal(res.status, 500);
  assert.match((await res.json()).error.message, /copy refused/);
  assert.deepEqual(await stored(), both({ model: "openai/old" }), "nothing was stored");
}

test.beforeEach(async () => {
  resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  assert.equal((await save("openai/old")).status, 200);
  assert.deepEqual(await stored(), both({ model: "openai/old" }));
  refuseTheCopy();
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("saving a mapping reports the failure and keeps both copies, then works again", async () => {
  await assertRefused(await save("openai/new"));

  getDbInstance().exec("DROP TRIGGER refuse_copy");
  assert.equal((await save("openai/new")).status, 200);
  assert.deepEqual(await stored(), both({ model: "openai/new" }));
});

test("restoring an agent reports the failure and does not mark it as restored", async () => {
  upsertAgentBridgeState({ agent_id: AGENT, dns_enabled: true, setup_completed: true });

  await assertRefused(await resetRoute.POST(request("POST", { sudoPassword: "test" }), params));

  const state = getAllAgentBridgeStates().find((row) => row.agent_id === AGENT);
  assert.ok(state?.setup_completed);
});

test("importing a configuration reports the failure and keeps both copies", async () => {
  const agentMappings = { [AGENT]: [{ source: "model", target: "openai/new" }] };
  const config = { version: 1, bypassPatterns: [], customHosts: [], agentMappings };

  await assertRefused(await configRoute.POST(request("POST", config)));
});
