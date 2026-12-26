/**
 * Next.js 16 passes `params` to dynamic route handlers as a Promise. These routes read it
 * without `await`, so `id` was always `undefined` (same defect as #7271, in the DNS route):
 *
 *   - GET         /api/batches/[id]
 *   - GET, PATCH  /api/tools/agent-bridge/agents/[id]
 *   - GET         /api/tools/agent-bridge/agents/[id]/detect
 *
 * Each test calls the real handler with the shape Next.js uses: a Promise.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-route-params-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "route-params-await-test-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createFile } = await import("../../src/lib/db/files.ts");
const { createBatch } = await import("../../src/lib/db/batches.ts");
const { getAllAgentBridgeStates, getAgentBridgeState } =
  await import("../../src/lib/db/agentBridgeState.ts");
const { ALL_TARGETS } = await import("../../src/mitm/targets/index.ts");
const batchRoute = await import("../../src/app/api/batches/[id]/route.ts");
const agentRoute = await import("../../src/app/api/tools/agent-bridge/agents/[id]/route.ts");
const detectRoute =
  await import("../../src/app/api/tools/agent-bridge/agents/[id]/detect/route.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("GET /api/batches/[id] returns the caller's own batch", async () => {
  const owner = await createApiKey("route-params-owner", "machine-route-params", []);
  const input = createFile({
    bytes: 2,
    filename: "input.jsonl",
    purpose: "batch",
    content: Buffer.from("{}"),
    mimeType: "application/jsonl",
    apiKeyId: owner.id,
  });
  const batch = createBatch({
    endpoint: "/v1/chat/completions",
    completionWindow: "24h",
    inputFileId: input.id,
    apiKeyId: owner.id,
  });

  const res = await batchRoute.GET(
    new Request(`http://localhost/api/batches/${batch.id}`, {
      headers: { Authorization: `Bearer ${owner.key}` },
    }),
    { params: Promise.resolve({ id: batch.id }) }
  );

  assert.equal(res.status, 200);
  const body = (await res.json()) as { batch: { id: string } };
  assert.equal(body.batch.id, batch.id);
});

test("GET /api/tools/agent-bridge/agents/[id] looks up the id from the URL", async () => {
  const res = await agentRoute.GET(new Request("http://localhost/"), {
    params: Promise.resolve({ id: "not-a-real-agent" }),
  });

  // Before the fix the message read "Agent not found: undefined", for every id.
  assert.equal(res.status, 404);
  const body = (await res.json()) as { error: { message: string } };
  assert.equal(body.error.message, "Agent not found: not-a-real-agent");
});

test("GET /api/tools/agent-bridge/agents/[id] returns every registered agent", async () => {
  // The handler used to look the id up as a hostname, so every agent id answered 404.
  assert.ok(ALL_TARGETS.length > 0);
  for (const { id } of ALL_TARGETS) {
    const res = await agentRoute.GET(new Request("http://localhost/"), {
      params: Promise.resolve({ id }),
    });
    assert.equal(res.status, 200, id);
    const body = (await res.json()) as { agent: { id: string } };
    assert.equal(body.agent.id, id);
  }
});

test("PATCH /api/tools/agent-bridge/agents/[id] saves the flag on that agent", async () => {
  const res = await agentRoute.PATCH(
    new Request("http://localhost/", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ setup_completed: true }),
    }),
    { params: Promise.resolve({ id: "antigravity" }) }
  );

  assert.equal(res.status, 200);
  // Before the fix this answered ok and stored the flag in a row with no agent id.
  assert.equal(getAgentBridgeState("antigravity")?.setup_completed, true);
  assert.deepEqual(
    getAllAgentBridgeStates().map((state) => state.agent_id),
    ["antigravity"]
  );
});

test("PATCH /api/tools/agent-bridge/agents/[id] refuses an agent that does not exist", async () => {
  const before = getAllAgentBridgeStates();
  const res = await agentRoute.PATCH(
    new Request("http://localhost/", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ setup_completed: true }),
    }),
    { params: Promise.resolve({ id: "not-a-real-agent" }) }
  );

  assert.equal(res.status, 404);
  const body = (await res.json()) as { error: { message: string } };
  assert.equal(body.error.message, "Agent not found: not-a-real-agent");
  assert.deepEqual(getAllAgentBridgeStates(), before);
});

test("GET /api/tools/agent-bridge/agents/[id]/detect probes the requested agent", async () => {
  // "trae" has no filesystem probe, so the answer is the same on every machine.
  const res = await detectRoute.GET(new Request("http://localhost/"), {
    params: Promise.resolve({ id: "trae" }),
  });

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { agentId: "trae", installed: false });
});
