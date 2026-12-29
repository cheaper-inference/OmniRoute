import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("seen-models-limit-");
test.after(cleanup);
const { acknowledgeSeenModels, countUnseenModels, listUnseenModels, reconcileSeenModels } =
  await import("../../src/lib/db/seenModels.ts");

test("invalid inbox limits use the default page and acknowledging a model exposes the next entry", () => {
  const provider = "catalog";
  reconcileSeenModels(provider, [{ modelId: "baseline" }]);
  // One sync gives all entries the same timestamp. Insert in reverse order to exercise the tie-break.
  const models = Array.from({ length: 501 }, (_, i) => ({
    modelId: String(500 - i).padStart(3, "0"),
  }));
  reconcileSeenModels(provider, models);

  const firstPage = listUnseenModels();
  assert.equal(countUnseenModels(), 501);
  assert.equal(firstPage.length, 500);
  assert.equal(firstPage[0].modelId, "000");
  assert.equal(firstPage.at(-1)?.modelId, "499");
  assert.deepEqual(listUnseenModels(2), firstPage.slice(0, 2));
  for (const limit of [0, -1, 1.5, Number.NaN]) {
    assert.deepEqual(listUnseenModels(limit), firstPage);
  }

  const first = { provider, modelId: "000" };
  assert.equal(acknowledgeSeenModels([first, first]), 1);
  assert.equal(countUnseenModels(), 500);
  const nextPage = listUnseenModels();
  assert.deepEqual(nextPage.slice(0, 499), firstPage.slice(1));
  assert.equal(nextPage.at(-1)?.modelId, "500");
});
