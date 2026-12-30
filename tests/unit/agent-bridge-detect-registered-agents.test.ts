/**
 * The `detect` and `detected-models` routes kept their own lists of agent ids. Both lists missed
 * "ghe-copilot", so its setup wizard got a 404 and never offered the detected models. The routes
 * accept exactly the agents registered in ALL_TARGETS.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { ALL_TARGETS } = await import("../../src/mitm/targets/index.ts");
const { globalTrafficBuffer } = await import("../../src/mitm/inspector/buffer.ts");
const detectRoute =
  await import("../../src/app/api/tools/agent-bridge/agents/[id]/detect/route.ts");
const detectedModelsRoute =
  await import("../../src/app/api/tools/agent-bridge/agents/[id]/detected-models/route.ts");

const ROUTES = { detect: detectRoute, "detected-models": detectedModelsRoute };

test.after(() => globalTrafficBuffer.clear());

for (const [name, route] of Object.entries(ROUTES)) {
  const get = (id: string) =>
    route.GET(new Request("http://localhost/"), { params: Promise.resolve({ id }) });

  test(`GET /${name} accepts ghe-copilot`, async () => {
    const res = await get("ghe-copilot");
    assert.equal(res.status, 200);
    assert.equal(((await res.json()) as { agentId: string }).agentId, "ghe-copilot");
  });

  test(`GET /${name} accepts every registered agent`, async () => {
    assert.ok(ALL_TARGETS.length > 0);
    const refused: string[] = [];
    for (const { id } of ALL_TARGETS) {
      if ((await get(id)).status !== 200) refused.push(id);
    }
    assert.deepEqual(refused, []);
  });

  test(`GET /${name} refuses an agent that is not registered`, async () => {
    for (const id of ["windsurf", "jules", "not-a-real-agent"]) {
      assert.equal((await get(id)).status, 404, id);
    }
  });
}

test("GET /detected-models lists the models seen in ghe-copilot traffic", async () => {
  globalTrafficBuffer.push({
    id: "ghe-1",
    source: "agent-bridge",
    agent: "ghe-copilot",
    timestamp: new Date().toISOString(),
    method: "POST",
    host: "copilot-api.example.ghe.com",
    path: "/chat/completions",
    requestHeaders: {},
    requestBody: null,
    requestSize: 0,
    responseHeaders: {},
    responseBody: null,
    responseSize: 0,
    status: 200,
    sourceModel: "gpt-4o",
  });
  const res = await detectedModelsRoute.GET(new Request("http://localhost/"), {
    params: Promise.resolve({ id: "ghe-copilot" }),
  });
  assert.deepEqual(await res.json(), {
    agentId: "ghe-copilot",
    detectedModels: ["gpt-4o"],
    requestCount: 1,
  });
});
