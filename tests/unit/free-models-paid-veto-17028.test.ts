import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isFreeModel,
  isModelFreeBadge,
  selectModelsForImport,
} from "../../src/shared/utils/freeModels.ts";

// Synthetic evidence on a catalogued identity; these are not assertions of live prices.
// Plan 05 W03 (2026-11-27) retired Baidu's ernie-4.0-8k free row (https://cloud.baidu.com/product/qianfan.html
// bills 按量后付费), so the fixture now rides a live catalogued row: Zylo's Basic nemotron-3-ultra.
const catalogProvider = "zylo-api";
const catalogId = "nemotron-3-ultra";
const paid = { id: catalogId, pricing: { prompt: "4", completion: "16" } };

test("#17028 positive payload price vetoes a catalogued free model", () => {
  assert.equal(isFreeModel(catalogProvider, paid), false);
});
test("#17028 free-only import excludes the catalogued paid payload", () => {
  assert.deepEqual(selectModelsForImport(catalogProvider, [paid], true), {
    models: [],
    freeFilterEmpty: true,
  });
});
test("#17028 normal and strict Free badges respect the paid payload", () => {
  assert.equal(isModelFreeBadge(catalogProvider, paid), false);
  assert.equal(isModelFreeBadge(catalogProvider, paid, { strict: true }), false);
});

for (const evidence of [
  { pricing: { prompt: 1, completion: 0 } },
  { pricing: { input: 0, output: "1" } },
  { pricing: { prompt: 0, completion: 0, request: "0.01" } },
  { pricing: { prompt: 0, completion: 0, audio: { input: "0.1" } } },
  { isFree: true, free: false },
  { isFree: true, is_free: false },
  { isFree: true, pricing: { free: false } },
]) {
  test(`#17028 paid evidence overrides catalog/labels: ${JSON.stringify(evidence)}`, () => {
    const model = { id: catalogId, name: "Free promotional model", ...evidence };
    assert.equal(isFreeModel(catalogProvider, model), false);
    assert.equal(isModelFreeBadge(catalogProvider, model), false);
    assert.equal(isModelFreeBadge(catalogProvider, model, { strict: true }), false);
    assert.deepEqual(selectModelsForImport(catalogProvider, [model], true).models, []);
  });
}

test("#17028 a paid suffix or explicit optimistic flag cannot regain a Free badge", () => {
  for (const provider of ["openrouter", "ollamacloud", "openai-compatible-fixture"]) {
    const model = { id: "fixture:free", free: true, pricing: { prompt: 1, completion: 0 } };
    assert.equal(isFreeModel(provider, model), false);
    assert.equal(isModelFreeBadge(provider, model), false);
    assert.equal(isModelFreeBadge(provider, model, { strict: true }), false);
  }
});

test("#17028 zero and unknown evidence preserve their existing provider gates", () => {
  assert.equal(isFreeModel(catalogProvider, { id: catalogId }), true);
  assert.equal(isFreeModel(catalogProvider, { id: catalogId, pricing: {} }), true);
  const zero = { id: "fixture", pricing: { input: 0, output: "0", discount: 2 } };
  assert.equal(isFreeModel("openrouter", zero), true);
  // GLM China left the free catalog in plan 05 W03 (https://docs.bigmodel.cn/cn/coding-plan/overview.md,
  // 2026-11-27); Requesty keeps free rows (W01), so it carries the same zero-evidence check.
  assert.equal(isFreeModel("requesty", zero), true);
  assert.equal(isFreeModel("ollamacloud", zero), false);
  assert.equal(isFreeModel("anthropic", zero), false);
  assert.equal(isFreeModel("openrouter", { id: "unknown-fixture" }), false);
  assert.equal(isFreeModel("siliconflow", { id: catalogId }), false);
});

test("#17028 disabling free-only still imports the untouched fetched list", () => {
  const list = [paid];
  assert.equal(selectModelsForImport(catalogProvider, list, false).models, list);
});
