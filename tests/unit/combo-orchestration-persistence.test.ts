import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createComboSchema } from "../../src/shared/validation/schemas/combo.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-roles-"));
const priorDir = process.env.DATA_DIR;
const priorInitialPassword = process.env.INITIAL_PASSWORD;
process.env.DATA_DIR = dataDir;
delete process.env.INITIAL_PASSWORD;

const db = await import("../../src/lib/db/core.ts");
const combos = await import("../../src/lib/db/combos.ts");
const history = await import("../../src/lib/db/contextHandoffs.ts");
const createRoute = await import("../../src/app/api/combos/route.ts");
const comboRoute = await import("../../src/app/api/combos/[id]/route.ts");

test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (priorDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = priorDir;
  if (priorInitialPassword !== undefined) process.env.INITIAL_PASSWORD = priorInitialPassword;
});

const models = [
  { id: "p", kind: "model", model: "openai/gpt-5.4" },
  { id: "e", kind: "model", model: "openai/gpt-5.4-mini" },
];
const config = {
  maxRetries: 1,
  agenticOrchestration: {
    version: 2,
    enabled: true,
    roles: {
      planner: { targetStepIds: ["p"] },
      executor: { targetStepIds: ["e"] },
    },
  },
};

function request(method: "POST" | "PUT", value: unknown, id = "") {
  const suffix = id ? `/${id}` : "";
  return new Request(`http://localhost/api/combos${suffix}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(value),
  });
}

test("POST uses an explicit Chat plan and partial PUT validates and synchronizes it", async () => {
  const name = "canonical-roles";
  const created = await createRoute.POST(
    request("POST", {
      name,
      models: [{ id: "unused", model: "openai/gpt-4o" }],
      strategy: "priority",
      routes: { chat: { models, strategy: "pipeline", config } },
    })
  );
  assert.equal(created.status, 201);
  const row: { id: string } = await created.json();
  const id = row.id;
  const context = { params: Promise.resolve({ id }) };
  const getStored = async () => createComboSchema.parse(await combos.getComboById(id));
  const original = await getStored();
  assert.equal(original.strategy, "pipeline");
  assert.deepEqual(original.routes?.chat?.models, original.models);
  assert.deepEqual(original.routes?.chat?.config, original.config);

  const invalidStrategy = await comboRoute.PUT(
    request("PUT", { strategy: "priority" }, id),
    context
  );
  assert.equal(invalidStrategy.status, 400);
  const invalidModels = await comboRoute.PUT(request("PUT", { models: [models[0]] }, id), context);
  assert.equal(invalidModels.status, 400);
  assert.deepEqual(await getStored(), original);

  history.recordSessionModelUsage("role-test-session", name, models[0].model, "openai");
  const changed = {
    agenticOrchestration: {
      ...config.agenticOrchestration,
      roles: { planner: { targetStepIds: ["e"] }, executor: { targetStepIds: ["p"] } },
    },
  };
  const updated = await comboRoute.PUT(request("PUT", { config: changed }, id), context);
  assert.equal(updated.status, 200);
  assert.equal(history.getLastSessionModel("role-test-session", name), null);
  const saved = await getStored();
  assert.deepEqual(saved.config, changed);
  assert.deepEqual(saved.routes?.chat?.config, changed);

  const description = await comboRoute.PUT(
    request("PUT", { description: "same roles" }, id),
    context
  );
  assert.equal(description.status, 200);
  assert.deepEqual((await getStored()).config, changed);

  const patchedModels = await comboRoute.PUT(
    request("PUT", { models: [...models].reverse() }, id),
    context
  );
  assert.equal(patchedModels.status, 200);
  const reordered = await getStored();
  assert.deepEqual(reordered.routes?.chat?.models, reordered.models);
  assert.deepEqual(reordered.config, changed);
});

test("direct persistence rejects a partial role update with a dangling target", async () => {
  const created = await combos.createCombo({
    name: "direct-roles",
    models,
    strategy: "pipeline",
    config,
  });
  const id = String(created.id);
  await assert.rejects(combos.updateCombo(id, { models: [models[1]] }), /missing step/);
  const stored = createComboSchema.parse(await combos.getComboById(id));
  assert.deepEqual(stored.config, config);
  assert.equal(stored.models.length, 2);
});
