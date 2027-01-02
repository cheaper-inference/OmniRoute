import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("combo-prune-skips-");
test.after(cleanup);

const { pruneStaleComboModelRefs } = await import("../../src/lib/combos/staleModelPrune.ts");
const { routingConfigRepositories } =
  await import("../../src/lib/db/repositories/routingConfigRepositories.ts");
const repository = routingConfigRepositories.combos;

function ref(comboId: string, model = "provider/old") {
  return { comboId, comboName: comboId, stepId: null, model };
}

test("deleted combos and replaced models cause no writes or removal reports", async (t) => {
  t.mock.method(repository, "findById", async (id: string) =>
    id === "deleted" ? null : { id, models: ["provider/new"] }
  );
  const update = t.mock.method(repository, "update", async () => null);

  assert.deepEqual(await pruneStaleComboModelRefs([ref("deleted"), ref("edited")]), []);
  assert.equal(update.mock.callCount(), 0);
});

test("a failed write leaves its refs flagged and later combos still prune grouped refs", async (t) => {
  const nested = { kind: "combo", name: "nested" };
  t.mock.method(repository, "findById", async (id: string) => ({
    id,
    name: id,
    models: ["provider/old", nested, "provider/other", "provider/new"],
  }));
  const writes: unknown[] = [];
  t.mock.method(repository, "update", async (id: string, data: Record<string, unknown>) => {
    writes.push([id, data.models]);
    if (id === "failed") throw new Error("write failed");
    return {
      combo: { id, ...data },
      previousName: id,
      currentName: id,
      modelsFieldProvided: false,
    };
  });

  const removed = [ref("later"), ref("later", "provider/other")];
  assert.deepEqual(await pruneStaleComboModelRefs([ref("failed"), ...removed]), removed);
  assert.deepEqual(writes, [
    ["failed", [nested, "provider/other", "provider/new"]],
    ["later", [nested, "provider/new"]],
  ]);
});
