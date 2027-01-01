import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  FREE_MODEL_BUDGETS,
  computeFreeModelTotals,
} from "../../open-sse/config/freeModelCatalog.ts";
import {
  isCatalogFreeModel,
  isFreeForProvider,
  isFreeModel,
  isModelFreeBadge,
  isPaidModelTarget,
  providerHasFreeModels,
  selectModelsForImport,
} from "../../src/shared/utils/freeModels.ts";
import { hasPayloadPaidEvidence } from "../../src/shared/utils/payloadFreeEvidence.ts";

const formerlyMisclassifiedIds = [
  "deepseek-ai/DeepSeek-V3.2",
  "deepseek-ai/DeepSeek-V3.1",
  "deepseek-ai/DeepSeek-R1",
  "Qwen/Qwen3-235B-A22B-Instruct-2507",
  "Qwen/Qwen3-Coder-480B-A35B-Instruct",
  "Qwen/Qwen3-32B",
  "moonshotai/Kimi-K2.5",
  "zai-org/GLM-4.7",
  "openai/gpt-oss-120b",
  "baidu/ERNIE-4.5-300B-A47B",
];

describe("#17028 SiliconFlow pay-as-you-go model protection", () => {
  it("retains honest release catalog counts and never counts SiliconFlow as statically uncapped", () => {
    const totals = computeFreeModelTotals();
    // The 484 inherited identities include 13 onomeo rows added by #16325.
    // Measured 2026-10-28 inventory subtracts five
    // priced Ollama grants, three retired offers, two AINative grants and ten OpenCode-only offers.
    // Includes the release base NVIDIA Nemotron 3.5 identity rename.
    // 464 → 465 on the v3.8.54 base: #16315/#18579 add two sourced Token Harbor :free routes,
    // and #18418 drops NVIDIA's retired openai/gpt-oss-120b endpoint.
    // 465 → 466: #18604 adds nvidia gpt-oss-20b (nvidia/openai/gpt-oss-20b, the sole delta).
    // 466 → 465: #19334 drops ollama-cloud/qwen3.5:397b when Ollama's free tier ended.
    // 465 → 466: November re-audit adds the current OpenRouter free id
    // (openrouter/google/gemma-4-31b-it:free); retired rows stay as discontinued. Live recurring
    // pools 34 → 26: the retired pools (mistral, nara, navy, llm7, bluesminds, arcee-free,
    // huggingface, huggingchat) no longer count.
    // 466 → 507: E1a adds sourced recurring quotas for seven existing providers.
    // Added identities: Zylo 10 + Requesty 5 + Routeway 7 + Twigpine 1 + Onomeo 4 + DGrid 1 + Naga 13.
    // Seven new recurring pools: 25 → 32.
    // 507 → 542: E1b adds eight MegaNova, ten Free.ai, two Aion and fifteen Kenari identities.
    // Ungated recurring pools: 32 → 35. Aion's token quota requires a verified card.
    // 542 → 530: E2 adds three Doubao IDs, renames one DeepSeek ID, and removes 15 stale IDs.
    // Recurring pools: 35 → 35. E2 changes signup credits and unmetered access only.
    // 530 → 573: E1c adds 14 BytePlus, nine OpenRouter and 20 xKiro identities.
    // Ungated recurring pools: 35 → 35. Nara's restored pool requires Telegram.
    // 573 → 578: W03c adds one Cloudflare and four Navy identities; api-airforce has no free models.
    // 578 → 636: W04 adds 47 Septor, six Gizmo, three Kiosapi and two Plugsky identities.
    // Ungated recurring pools: 35 → 38. Gizmo adds no independent numeric quota.
    // 636 → 638: W05 adds three AI Horde worker IDs and removes one stale identity.
    // Ungated recurring pools: 37 → 31 after the W05 retirements.
    // W05b: 638 → 638 identities. Spark Lite takes the place of Liquid's invalid ID
    // in the count; NLP Cloud replaces its invalid ID with ChatDolphin.
    // Hash c0e720012c63 → 2eb482505a0b. Ungated recurring pools: 31 → 27.
    // W06 adds six Meldport and eight Lucidity identities: 638 → 652.
    // Ungated recurring pools: 27 → 29. Synth is rate-limited without a daily cap.
    // W07 adds eight identities for four existing providers: 652 → 660. Pools stay at 29.
    // W08 adds nine uncapped and signup identities: 660 → 669.
    // W08z adds three Z.AI Flash identities: 669 → 672. Recurring pools stay at 29.
    // W10 adds Inferbase's identity and numeric pool: 678 → 679 and 32 → 33. The four Gemini 4
    // Hydrogen tiers of the Antigravity Free & Plus plans add four more identities: 679 → 683.
    // W11 adds the JamAI Base model and monthly pool: 683 → 684.
    // Radar v2 plan 09 W01 adds five rows and two ungated recurring pools: 684 → 689.
    // W12 adds 17 gated identities: 689 → 706. Retirements keep their catalog identities.
    // W16 adds three GonkaRouter signup identities: 706 → 709.
    // W18 adds one Hanzo identity and one recurring pool: 709 → 710. https://docs.hanzo.ai/docs/agents/ (2026-12-07).
    // 2026-12-10: AI Horde swaps koboldcpp/Llama-3.2-3B-Instruct-Q4_K_M for koboldcpp/Llama-3.2-3B-Instruct
    // (7 workers against 2 at https://aihorde.net/api/v2/status/models?type=text): 710 → 710.
    // W15 adds the Nabh Cloud identity and recurring pool: 710 → 711 identities.
    // W23 adds seven Merkium and three Gonka Broker identities: 711 → 721.
    // #23022 adds twelve Kilo Code and six NVIDIA identities: 721 → 739.
    // #23197 removes the four Logfare identities: 739 → 735.
    // #19940 adds three documented Gemini model IDs: 735 → 738.
    // Moondream adds one identity and no steady token pool: 738 → 739.
    // MonsterAPI is retired and its one identity leaves: 739 → 738.
    // Pin identities as well as the total so unrelated replacement is visible.
    const identities = FREE_MODEL_BUDGETS.map((row) => `${row.provider}/${row.modelId}`).sort();
    assert.equal(new Set(identities).size, 738);
    assert.equal(
      createHash("sha256").update(identities.join("\n")).digest("hex"),
      "ee0789902a9b2ccbf8a2aee389e89186b6e26270bff65e7e8e7b695c35d4e7d2"
    );
    assert.equal(totals.modelCount, 738);
    // Ungated recurring pools: 33 → 32. The agy rows are rate-limited without a token cap
    // now, so the agy pool no longer counts as a steady monthly pool. W11 and W01 add three pools.
    // 2026-12-10: every ovhcloud-anon row is discontinued, so that pool leaves: 36 → 35.
    // W15 adds the Nabh Cloud pool with zero monthly tokens: 35 → 36.
    assert.equal(totals.poolCount, 36);
    assert.equal(totals.uncappedProviders.includes("siliconflow"), false);
  });

  it("vetoes any contradictory paid flag, including nested pricing and is_free badges", () => {
    const id = formerlyMisclassifiedIds[0];
    const contradictions = [
      { id, isFree: true, free: false },
      { id, isFree: true, is_free: false },
      { id, is_free: true, pricing: { isFree: false } },
      { id, free: true, pricing: { free: false } },
    ];
    for (const model of contradictions) {
      assert.equal(hasPayloadPaidEvidence(model), true);
      assert.equal(isFreeModel("siliconflow", model), false);
      assert.equal(isModelFreeBadge("siliconflow", model), false);
    }
    assert.equal(isModelFreeBadge("siliconflow", { id, is_free: true }), true);
    assert.equal(isModelFreeBadge("siliconflow", { id, is_free: false }), false);
  });

  it("removes the ten paid flagship ids from unconditional free-tier catalog decisions", () => {
    const listed = new Set(
      FREE_MODEL_BUDGETS.filter((row) => row.provider === "siliconflow").map((row) => row.modelId)
    );
    for (const id of formerlyMisclassifiedIds) {
      assert.equal(listed.has(id), false, id);
      assert.equal(isCatalogFreeModel("siliconflow", id), false, id);
      assert.equal(isFreeModel("siliconflow", { id }), false, id);
      assert.equal(isFreeForProvider("siliconflow", { id }), false, id);
      assert.equal(isPaidModelTarget(`siliconflow/${id}`), "paid", id);
    }
  });

  it("rejects explicit and price-based paid evidence even with an optimistic free hint", () => {
    const id = formerlyMisclassifiedIds[2];
    const priced = { id, pricing: { prompt: "4", completion: "16" }, isFree: true };
    assert.equal(hasPayloadPaidEvidence(priced), true);
    assert.equal(isFreeModel("siliconflow", priced), false);
    assert.equal(
      isFreeModel("siliconflow", { id, free: true, pricing: { input: 0, output: 16 } }),
      false
    );
    assert.equal(
      isFreeModel("siliconflow", { id, free: false, pricing: { prompt: 0, completion: 0 } }),
      false
    );
    assert.equal(isModelFreeBadge("siliconflow", { ...priced, name: "DeepSeek R1 Free" }), false);
    assert.equal(
      isModelFreeBadge("siliconflow", { ...priced, name: "DeepSeek R1 Free" }, { strict: true }),
      false
    );
    assert.equal(isModelFreeBadge("siliconflow", { id, name: "DeepSeek R1 Free" }), false);
  });

  it("allows only genuinely free-labelled live model rows, without static assumptions", () => {
    const verifiedLiveFree = { id: "Qwen/Qwen2-7B-Instruct", isFree: true };
    const zeroPrice = { id: "provider-free-model", pricing: { prompt: "0", completion: "0" } };
    const unknown = { id: formerlyMisclassifiedIds[1] };
    const priced = { id: formerlyMisclassifiedIds[0], pricing: { input: "4", output: "6" } };
    assert.equal(providerHasFreeModels("siliconflow"), true);
    assert.equal(isFreeModel("siliconflow", verifiedLiveFree), true);
    assert.equal(isFreeModel("siliconflow", zeroPrice), true);
    const imported = selectModelsForImport(
      "siliconflow",
      [verifiedLiveFree, zeroPrice, unknown, priced],
      true
    );
    assert.deepEqual(imported.models, [verifiedLiveFree, zeroPrice]);
    assert.equal(imported.freeFilterEmpty, false);
    assert.deepEqual(selectModelsForImport("siliconflow", [unknown, priced], true), {
      models: [],
      freeFilterEmpty: true,
    });
    assert.equal(isModelFreeBadge("siliconflow", { ...verifiedLiveFree, name: "Qwen 2 7B" }), true);
    assert.equal(isModelFreeBadge("siliconflow", { id: unknown.id, free: "true" }), false);
  });

  it("keeps other providers' static free lists intact", () => {
    const staticFree = FREE_MODEL_BUDGETS.find(
      (row) => row.provider !== "siliconflow" && row.freeType === "recurring-daily"
    );
    assert.ok(staticFree);
    assert.equal(isFreeModel(staticFree.provider, { id: staticFree.modelId }), true);
  });
});
