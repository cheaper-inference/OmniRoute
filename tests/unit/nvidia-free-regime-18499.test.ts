import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateCatalogEvidence } from "../../scripts/check/freeCatalogEvidence.mjs";
import {
  FREE_MODEL_BUDGETS,
  computeFreeModelTotals,
  FREE_REGIME_TRAITS,
} from "../../open-sse/config/freeModelCatalog.ts";

test("W05b keeps NVIDIA Nemotron prototyping access and retires delisted endpoints", () => {
  // https://integrate.api.nvidia.com/v1/models (2026-12-04, refreshed 2026-12-15):
  // Gemma and GPT OSS 20B are absent; the live registry models and Nemotron model card
  // apply the API Trial Terms and the zero-priced hosted-tier rows in inference-hosts.ts.
  const allRows = FREE_MODEL_BUDGETS.filter((row) => row.provider === "nvidia");
  const historicalIds = [
    "google/gemma-4-31b-it",
    "nvidia/nemotron-3.5-super-vl-120b-a12b",
    "openai/gpt-oss-20b",
  ];
  const rows = allRows.filter((row) => historicalIds.includes(row.modelId));
  assert.equal(rows.length, 3);
  for (const row of rows) {
    assert.equal(
      row.freeType,
      row.modelId === "nvidia/nemotron-3.5-super-vl-120b-a12b"
        ? "recurring-uncapped"
        : "discontinued",
      row.modelId
    );
    assert.equal(row.creditTokens, 0);
    assert.equal(row.monthlyTokens, 0);
    assert.equal(row.tos, "caution");
    assert.equal(FREE_REGIME_TRAITS[row.freeType].allowsNoAuthShortcut, false);
    assert.notEqual(row.hardStopGuaranteed, true);
  }
  for (const row of allRows) {
    assert.equal(
      row.freeType,
      historicalIds.includes(row.modelId) &&
        row.modelId !== "nvidia/nemotron-3.5-super-vl-120b-a12b"
        ? "discontinued"
        : "recurring-uncapped",
      row.modelId
    );
  }
  assert.equal(
    allRows.filter((row) => row.freeType === "recurring-uncapped").length,
    7,
    "nvidia exposes the 6 additional live zero-priced registry models plus Nemotron 3.5 Super VL"
  );
  assert.equal(computeFreeModelTotals().uncappedProviders.includes("nvidia"), true);
  const policy = JSON.parse(
    readFileSync(
      new URL("../../config/quality/free-catalog-evidence.json", import.meta.url),
      "utf8"
    )
  );
  assert.deepEqual(
    validateCatalogEvidence(
      allRows,
      {
        schemaVersion: 1,
        debt: [],
        evidence: policy.evidence.filter(
          (entry: { provider: string }) => entry.provider === "nvidia"
        ),
      },
      { seed: [], previousDebt: [], today: new Date().toISOString().slice(0, 10) }
    ),
    []
  );
});
