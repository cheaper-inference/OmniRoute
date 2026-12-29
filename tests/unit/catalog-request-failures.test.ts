import assert from "node:assert/strict";
import { test } from "node:test";

import {
  requestComboTest,
  requestModelBatchTest,
  requestSingleModelTest,
} from "../../src/app/(dashboard)/dashboard/models/catalogTestRequests.ts";

test("a rejected combo request keeps the error message and combo name", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("offline");
  });
  const result = await requestComboTest("quick", new AbortController().signal);
  assert.equal(result.status, "error");
  assert.equal(result.comboName, "quick");
  assert.equal(result.error, "offline");
});

test("a single model request keeps a string rejection", async (t) => {
  t.mock.method(globalThis, "fetch", () => Promise.reject("unavailable"));
  const result = await requestSingleModelTest("provider", "one", new AbortController().signal);
  assert.equal(result.status, "error");
  assert.equal(result.modelId, "one");
  assert.equal(result.error, "unavailable");
});

test("a batch rejection with an arbitrary object yields one error per model", async (t) => {
  t.mock.method(globalThis, "fetch", () => Promise.reject({ message: "opaque" }));
  const batch = { providerId: "provider", modelIds: ["one", "two"] };
  const results = await requestModelBatchTest(batch, new AbortController().signal);
  assert.deepEqual(
    results.map((result) => result.modelId),
    batch.modelIds
  );
  for (const result of results) {
    assert.equal(result.providerId, batch.providerId);
    assert.equal(result.status, "error");
    assert.equal(result.error, undefined);
    assert.equal(result.testedAt, results[0].testedAt);
  }
});
