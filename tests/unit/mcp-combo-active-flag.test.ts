// The combo on/off switch is stored as `isActive`; a combo saved without it is active.
// The MCP tools read a top-level `enabled` that no combo update writes, so a combo switched off
// by omniroute_switch_combo was still listed as enabled and still picked by the other tools.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mcp-combo-active-"));
process.env.DATA_DIR = dataDir;
const { handleListCombos, handleSwitchCombo } =
  await import("../../open-sse/mcp-server/tools/opsTools.ts");
const { handleBestComboForTask, handleSimulateRoute } =
  await import("../../open-sse/mcp-server/tools/advancedTools.ts");
const { handlePickFastestModel } =
  await import("../../open-sse/mcp-server/tools/pickFastestModel.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const comboRoute = await import("../../src/app/api/combos/[id]/route.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  closeAuditDb();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Neither combo is saved with `isActive`, like a new combo from the dashboard.
const first = await createCombo({
  name: "first",
  models: [{ providerId: "openai", model: "openai/gpt-4o-mini" }],
});
await createCombo({
  name: "second",
  models: [{ providerId: "anthropic", model: "anthropic/claude-sonnet-4-6" }],
});

// Serves the tools' internal calls with the real combo routes; other endpoints have no data.
function serveComboRoutes(t: TestContext) {
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(String(input), init);
    const { pathname } = new URL(request.url);
    if (pathname === "/api/combos") return combosRoute.GET(request);
    if (pathname === `/api/combos/${first.id}`) {
      return comboRoute.PUT(request, { params: Promise.resolve({ id: String(first.id) }) });
    }
    return Response.json({});
  });
}

function parse(response: { content: { text: string }[]; isError?: boolean }) {
  assert.notEqual(response.isError, true, response.content[0].text);
  return JSON.parse(response.content[0].text);
}

async function switchFirst(active: boolean) {
  parse(await handleSwitchCombo({ comboId: String(first.id), active }));
}

async function listEnabled() {
  const { combos } = parse(await handleListCombos({}));
  return Object.fromEntries(
    combos.map((combo: { name: string; enabled: boolean }) => [combo.name, combo.enabled])
  );
}

test("omniroute_list_combos follows omniroute_switch_combo", async (t) => {
  serveComboRoutes(t);
  assert.deepEqual(await listEnabled(), { first: true, second: true });
  await switchFirst(false);
  assert.deepEqual(await listEnabled(), { first: false, second: true });
  await switchFirst(true);
  assert.deepEqual(await listEnabled(), { first: true, second: true });
});

test("omniroute_simulate_route does not default to a combo that is switched off", async (t) => {
  serveComboRoutes(t);
  await switchFirst(false);
  const result = parse(await handleSimulateRoute({ model: "auto", promptTokenEstimate: 100 }));
  assert.equal(result.fallbackTree.primary, "anthropic");
});

test("omniroute_best_combo_for_task does not offer a combo that is switched off", async (t) => {
  serveComboRoutes(t);
  await switchFirst(false);
  const result = parse(await handleBestComboForTask({ taskType: "coding" }));
  assert.equal(result.recommendedCombo.name, "second");
  assert.deepEqual(result.alternatives, []);
});

test("omniroute_pick_fastest_model does not rank a combo that is switched off", async (t) => {
  serveComboRoutes(t);
  await switchFirst(false);
  const result = parse(await handlePickFastestModel({}));
  assert.deepEqual(
    result.ranked.map((entry: { provider: string }) => entry.provider),
    ["anthropic"]
  );
});
