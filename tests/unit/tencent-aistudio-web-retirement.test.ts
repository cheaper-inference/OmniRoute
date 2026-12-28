import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// #23599 retired Tencent AI Studio Web (`tencent-aistudio-web`, alias `tasw`) and kept
// both ids as runtime tombstones (docs/reference/REMOVED_PROVIDERS.md). These cases
// guard what the tombstone is for: a stale pin fails with 410 instead of falling
// through to the DefaultExecutor or to a combo that shares the model's name.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tencent-retirement-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const { getCombo, getModelInfo } = await import("../../src/sse/services/model.ts");

const RETIRED_IDS = [
  "tencent-aistudio-web",
  "tasw",
  " TASW ",
  "\tTencent-AIStudio-Web\n",
  "\u00a0tasw\uFEFF",
];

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

test("retired Tencent AI Studio Web ids fail closed with 410", async () => {
  for (const providerId of RETIRED_IDS) {
    const label = JSON.stringify(providerId);
    assert.equal(isRuntimeRetiredProviderId(providerId), true, label);
    await assert.rejects(
      () => getExecutor(providerId),
      isRetirementError,
      `${label} must never receive the DefaultExecutor fallback`
    );
    assert.throws(() => assertRuntimeProviderAvailable(providerId), isRetirementError, label);
  }

  for (const providerId of ["tencent-aistudio-web-other", "tasw-other"]) {
    assert.equal(isRuntimeRetiredProviderId(providerId), false, providerId);
  }
});

test("a stale tasw pin never reaches a combo that shares the model's name", async () => {
  const comboName = "hunyuan-t1";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: ["glm/glm-5.2"] });
  try {
    // Control: an unknown client namespace still reaches the combo by its bare name.
    assert.equal((await getCombo(`my-client/${comboName}`))?.name, comboName);

    for (const prefix of ["tasw", "tencent-aistudio-web"]) {
      const pin = `${prefix}/${comboName}`;
      assert.equal(await getCombo(pin), null, `${pin} must not resolve to the ${comboName} combo`);
      await assert.rejects(() => getModelInfo(pin), isRetirementError, pin);
    }
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});
