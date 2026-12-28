import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// MegaBrain (`megabrain`, alias `mb`) was removed at its operator's request: the operator
// closed the model API. Both ids stay as runtime tombstones, so a stale pin fails with 410
// instead of falling through to the DefaultExecutor or to a combo that shares the model's
// name.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-megabrain-retirement-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const { getCombo, getModelInfo } = await import("../../src/sse/services/model.ts");

function isRetirementError(error: unknown) {
  const typed = error as Error & { status?: number };
  assert.equal(typed.status, 410);
  assert.match(typed.message, /retired/i);
  return true;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("retired MegaBrain ids fail closed with 410", async () => {
  for (const providerId of ["megabrain", "mb", " MB ", "\tMegaBrain\n"]) {
    const label = JSON.stringify(providerId);
    assert.equal(isRuntimeRetiredProviderId(providerId), true, label);
    await assert.rejects(() => getExecutor(providerId), isRetirementError, label);
    assert.throws(() => assertRuntimeProviderAvailable(providerId), isRetirementError, label);
  }
  for (const providerId of ["megabrain-other", "mb-other"]) {
    assert.equal(isRuntimeRetiredProviderId(providerId), false, providerId);
  }
});

test("a stale mb pin never reaches a combo that shares the model's name", async () => {
  const comboName = "gpt-5.6-luna";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: ["glm/glm-5.2"] });
  try {
    for (const prefix of ["mb", "megabrain"]) {
      const pin = `${prefix}/${comboName}`;
      assert.equal(await getCombo(pin), null, `${pin} must not resolve to the ${comboName} combo`);
      await assert.rejects(() => getModelInfo(pin), isRetirementError, pin);
    }
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});
