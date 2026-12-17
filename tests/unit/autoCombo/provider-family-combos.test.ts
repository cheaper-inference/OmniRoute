/**
 * #6453 — Provider-family auto combos (`auto/glm`, `auto/minimax`, `auto/zai`,
 * `auto/mimo`, `auto/gemma`, `auto/llama`, `auto/gemini`).
 *
 * See: `open-sse/services/autoCombo/modelFamily.ts` (pure family detection) and
 * `open-sse/services/autoCombo/builtinCatalog.ts` (recognition + materialization).
 *
 * NOTE: tests/unit/autoCombo/ is a vitest-only scope (see vitest.mcp.config.ts);
 * the node:test runner does not walk this dir.
 */
import { describe, it, beforeEach, afterAll, vi } from "vitest";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  detectModelFamily,
  buildFamilyCandidateFilter,
  isValidModelFamily,
  AUTO_FAMILY_IDS,
  MODEL_FAMILIES,
} from "../../../open-sse/services/autoCombo/modelFamily";
import { partitionCandidateByRung } from "../../../open-sse/services/autoCombo/subscriptionLadder";

// First-touch DB migrations run once per worker and can exceed vitest's 5s
// default in a cold thread. auto/glm then materializes a ~50-candidate cartesian
// pool across connected GLM backends plus always-on no-auth catalogs (auggie,
// cloudflare-playground, zcode); that step measured ~35s on
// a loaded runner and blew the previous 20s budget (base-red #15306).
vi.setConfig({ testTimeout: 90_000 });

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-family-combo-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");
const builtinCatalog = await import("../../../open-sse/services/autoCombo/builtinCatalog.ts");
const { registerNoAuthReadiness } =
  await import("../../../open-sse/services/autoCombo/noAuthReadiness.ts");

registerNoAuthReadiness("cloudflare-playground", () => true);

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

beforeEach(async () => {
  await resetStorage();
});

afterAll(async () => {
  await resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
});

describe("detectModelFamily (pure)", () => {
  it("recognizes glm model ids", () => {
    assert.equal(detectModelFamily("glm-5.2"), "glm");
    assert.equal(detectModelFamily("zai/glm-5.2"), "glm");
  });

  it("recognizes minimax, mimo, gemma, llama, gemini model ids", () => {
    assert.equal(detectModelFamily("minimax-m3"), "minimax");
    assert.equal(detectModelFamily("mimo-v2.5"), "mimo");
    assert.equal(detectModelFamily("gemma-3-27b"), "gemma");
    assert.equal(detectModelFamily("llama-3.3-70b"), "llama");
    assert.equal(detectModelFamily("gemini-3-pro"), "gemini");
  });

  it("returns null for unrelated model ids", () => {
    assert.equal(detectModelFamily("unrelated-model"), null);
    assert.equal(detectModelFamily(""), null);
    assert.equal(detectModelFamily(null), null);
  });

  it("never detects zai from a model id (provider-override family)", () => {
    // zai's own models are named glm-*, not zai-*; auto/zai is resolved by
    // provider id, not by a model-name prefix (see modelFamily.ts comment).
    assert.equal(detectModelFamily("zai-glm-5.2"), null);
  });

  it("isValidModelFamily accepts exactly the advertised families", () => {
    for (const family of [
      "glm",
      "minimax",
      "mimo",
      "zai",
      "gemma",
      "llama",
      "gemini",
      "kimi",
      "qwen",
      "deepseek",
      "gpt",
      "gpt-astra",
      "gpt-sol",
      "claude-opus",
      "claude-sonnet",
      "claude-haiku",
      "claude-fable",
    ]) {
      assert.equal(isValidModelFamily(family), true);
    }
    assert.equal(isValidModelFamily("unknown"), false);
    assert.equal(isValidModelFamily(undefined), false);
  });

  it("advertises exactly one auto/<family> catalog id per family", () => {
    assert.deepEqual([...AUTO_FAMILY_IDS].sort(), [
      "auto/claude-fable",
      "auto/claude-haiku",
      "auto/claude-opus",
      "auto/claude-sonnet",
      "auto/deepseek",
      "auto/gemini",
      "auto/gemini-carbon",
      "auto/gemini-hydrogen",
      "auto/gemini-neon",
      "auto/gemma",
      "auto/glm",
      "auto/gpt",
      "auto/gpt-astra",
      "auto/gpt-sol",
      "auto/kimi",
      "auto/llama",
      "auto/mimo",
      "auto/minimax",
      "auto/qwen",
      "auto/zai",
    ]);
  });
});

describe("auto/<family> materialization (#6453)", () => {
  it("resolves auto/glm to a virtual combo spanning every connected GLM backend", async () => {
    await providersDb.createProviderConnection({
      provider: "glm",
      authType: "apikey",
      name: "GLM direct",
      apiKey: "sk-test-glm",
      defaultModel: "glm-5.2",
    });
    await providersDb.createProviderConnection({
      provider: "zai",
      authType: "apikey",
      name: "z.ai",
      apiKey: "sk-test-zai",
      defaultModel: "glm-5.2",
    });
    await providersDb.createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "OpenAI",
      apiKey: "sk-test-openai",
      defaultModel: "gpt-4o-mini",
    });

    const combo = await builtinCatalog.createBuiltinAutoCombo("auto/glm", "glm");

    assert.equal(combo.id, "auto/glm");
    assert.equal(combo.strategy, "auto");
    // Dedupe to the provider SET: since #7928 the candidate pool is a
    // connections × models Cartesian product, so a provider that serves several
    // glm-5.2-bearing models now contributes one candidate per model rather than
    // exactly one row. The #6453 invariant is which providers span the family,
    // not the per-provider candidate count.
    const providerIds = [...new Set(combo.models.map((m) => m.providerId))].sort();
    // Includes the always-on `auggie` no-auth candidate: its registry (v0.32.0 CLI
    // model ids) advertises a literal "glm-5.2" model, and — same as the
    // "degrades gracefully" test below documents for opencode/minimax — a
    // no-auth backend that genuinely serves a family model IS a legitimate
    // member of the family pool, not just credentialed provider_connections rows.
    // `devin-cli-agentic` also advertises the glm-5-2* line (#8914), but it is a
    // local CLI behind the #15446 readiness gate. No probe is registered here, so it
    // fails closed and stays out of the family pool too (#18417).
    // `zcode` joined for the same documented reason too — #10184 added the local
    // ZCode app-server backend whose registry (registry/zcode) advertises the
    // full GLM_SHARED_MODELS line-up, so it genuinely serves the family.
    // `cloudflare-playground` joins after its simulated runtime becomes ready. Its registry
    // (open-sse/config/providers/registry/cloudflare-playground/index.ts) advertises
    // zai-org/glm-5.2 and zai-org/glm-4.7-flash, so it genuinely serves the family.
    assert.deepEqual(providerIds, ["auggie", "cloudflare-playground", "glm", "zai", "zcode"]);
    // Every candidate must be a glm-family model (the Cartesian pool now surfaces
    // each backend's full glm line-up, not only the glm-5.2 default), and the
    // connected openai/gpt-4o-mini backend must be excluded — same family
    // invariant the "degrades gracefully" case asserts for auto/minimax.
    assert.ok(
      combo.models.every((m) => detectModelFamily(m.model) === "glm"),
      "every auto/glm candidate must be a glm-family model, never the connected openai one"
    );
  });

  it("resolves auto/zai to ONLY the zai-provider connection (provider-override family)", async () => {
    await providersDb.createProviderConnection({
      provider: "glm",
      authType: "apikey",
      name: "GLM direct",
      apiKey: "sk-test-glm",
      defaultModel: "glm-5.2",
    });
    await providersDb.createProviderConnection({
      provider: "zai",
      authType: "apikey",
      name: "z.ai",
      apiKey: "sk-test-zai",
      defaultModel: "glm-5.2",
    });

    const combo = await builtinCatalog.createBuiltinAutoCombo("auto/zai", "zai");

    assert.equal(combo.id, "auto/zai");
    const providerIds = combo.models.map((m) => m.providerId);
    // The provider-override invariant: auto/zai must include ONLY the zai
    // provider and exclude the connected-but-unrelated glm connection. Since
    // #7928's Cartesian pool, zai contributes one candidate per zai model, so
    // assert the set is exactly {zai} rather than a single row.
    assert.ok(providerIds.length > 0, "auto/zai must materialize at least one zai candidate");
    assert.ok(
      providerIds.every((p) => p === "zai"),
      "auto/zai must include ONLY zai-provider models, never the connected glm connection"
    );
  });

  it("degrades gracefully to the family subset, excluding connected-but-unrelated providers", async () => {
    // Free/noAuth backends may still expose a family model (e.g. opencode serves
    // minimax under its own catalog) — the family combo is expected to include
    // those, but MUST exclude a connected provider whose model is a different
    // family entirely. This is the "subset available" degrade path (#6453).
    await providersDb.createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: "OpenAI",
      apiKey: "sk-test-openai",
      defaultModel: "gpt-4o-mini",
    });

    const combo = await builtinCatalog.createBuiltinAutoCombo("auto/minimax", "minimax");

    assert.equal(combo.id, "auto/minimax");
    assert.ok(
      combo.models.every((m) => m.providerId !== "openai"),
      "auto/minimax must not include the connected openai/gpt-4o-mini candidate"
    );
    assert.ok(
      combo.models.every((m) => detectModelFamily(m.model) === "minimax"),
      "every candidate in auto/minimax must actually be a minimax model"
    );
  });

  it("rejects auto/<unknownfamily> with the same clean error as any unknown combo", async () => {
    await assert.rejects(
      () => builtinCatalog.createBuiltinAutoCombo("auto/unknownfam", "unknownfam"),
      /Unknown built-in auto combo/
    );
  });

  it("isRecognizedBuiltinAuto recognizes every auto/<family> id", () => {
    for (const family of MODEL_FAMILIES) {
      assert.equal(builtinCatalog.isRecognizedBuiltinAuto(`auto/${family}`, family), true);
    }
    assert.equal(builtinCatalog.isRecognizedBuiltinAuto("auto/unknownfam", "unknownfam"), false);
  });
});

describe("additional auto-routing families (#13214)", () => {
  it("materializes Qwen, DeepSeek and GPT without crossing family boundaries", async () => {
    for (const [provider, defaultModel] of [
      ["qwen", "qwen3-14b"],
      ["deepseek", "deepseek-chat"],
      ["openai", "gpt-4o"],
    ]) {
      await providersDb.createProviderConnection({
        provider,
        defaultModel,
        authType: "apikey",
        name: provider,
        apiKey: "test",
      });
    }
    for (const [family, provider] of [
      ["qwen", "qwen"],
      ["deepseek", "deepseek"],
      ["gpt", "openai"],
    ]) {
      const combo = await builtinCatalog.createBuiltinAutoCombo(`auto/${family}`, family);
      assert.equal(combo.id, `auto/${family}`);
      assert.equal(combo.strategy, "auto");
      assert.ok(
        combo.models.some((model) => model.providerId === provider),
        family
      );
      assert.ok(
        combo.models.every((model) => detectModelFamily(model.model) === family),
        family
      );
    }
  });

  it("materializes Kimi across coding, web and Moonshot without unrelated models", async () => {
    const connectionIds = new Map<string, string>();
    for (const [provider, defaultModel] of [
      ["kimi-coding", "k3"],
      ["kimi-coding-apikey", "k3"],
      ["kimi-web", "k3"],
      ["moonshot", "kimi-k2.5"],
      ["openai", "gpt-4o"],
    ]) {
      const connection = await providersDb.createProviderConnection({
        provider,
        defaultModel,
        authType: "apikey",
        name: provider,
        apiKey: "test",
      });
      connectionIds.set(provider, connection.id);
    }
    assert.equal(
      core
        .getDbInstance()
        .prepare("SELECT provider FROM provider_connections WHERE id=?")
        .get(connectionIds.get("moonshot"))?.provider,
      "moonshot"
    );
    const combo = await builtinCatalog.createBuiltinAutoCombo("auto/kimi", "kimi");
    assert.equal(combo.id, "auto/kimi");
    assert.equal(combo.strategy, "auto");
    for (const provider of ["kimi-coding", "kimi-coding-apikey", "kimi-web", "kimi"]) {
      assert.ok(
        combo.models.some((model) => model.providerId === provider),
        provider
      );
    }
    for (const [providerId, expectedModel] of [
      ["kimi", "kimi/kimi-k3.1-pro"],
      ["kimi", "kimi/kimi-k3.1-pro-highspeed"],
      ["kimi-coding", "kimi-coding/k3.1-pro"],
      ["kimi-coding", "kimi-coding/k3.1-pro-highspeed"],
      ["kimi-coding-apikey", "kimi-coding-apikey/k3.1-pro"],
      ["kimi-coding-apikey", "kimi-coding-apikey/k3.1-pro-highspeed"],
    ]) {
      assert.ok(
        combo.models.some(
          (candidate) => candidate.providerId === providerId && candidate.model === expectedModel
        ),
        `${providerId}: ${expectedModel}`
      );
    }
    for (const candidate of combo.models.filter((model) => model.providerId === "kimi")) {
      assert.deepEqual(candidate.allowedConnectionIds, [connectionIds.get("moonshot")]);
    }
    assert.ok(combo.models.every((model) => model.providerId !== "openai"));
  });

  it("detects new families across provider-prefixed and bare model ids", () => {
    for (const [model, family] of [
      ["moonshot/kimi-k3", "kimi"],
      ["QWEN3-14B", "qwen"],
      ["qwen2.5-coder-32b-instruct", "qwen"],
      ["qwen3.5-plus", "qwen"],
      ["deepseek/deepseek-chat", "deepseek"],
      ["openai/gpt-4o", "gpt"],
    ]) {
      assert.equal(detectModelFamily(model), family);
    }
    assert.equal(detectModelFamily("k3"), null);
    assert.equal(detectModelFamily("not-qwen3"), null);
  });

  it("includes Kimi k3 only on known Kimi backends, alongside prefix matches", () => {
    const filter = buildFamilyCandidateFilter("kimi");
    for (const provider of ["kimi-coding", "kimi-web", "kimi-coding-apikey"]) {
      for (const model of ["k3", "k3.1-pro", "k3.1-pro-highspeed"]) {
        assert.equal(filter({ provider, model }), true);
        assert.equal(filter({ provider, model: `${provider}/${model}` }), true);
      }
      assert.equal(filter({ provider, model: "gpt-4o" }), false);
    }
    assert.equal(filter({ provider: "moonshot", model: "kimi-k3" }), true);
    assert.equal(filter({ provider: "custom", model: "kimi-k2.5" }), true);
    assert.equal(filter({ provider: "custom", model: "k3" }), false);
    assert.equal(filter({ provider: "custom", model: "k3.1-pro" }), false);
    assert.equal(buildFamilyCandidateFilter("gpt")({ provider: "kimi-web", model: "k3" }), false);
    assert.equal(buildFamilyCandidateFilter("zai")({ provider: "glm", model: "glm-5.2" }), false);
  });

  it("resolves auto/claude-* as Claude model-family ids, not weight-pack variants (#15675)", () => {
    for (const suffix of ["claude-haiku", "claude-opus", "claude-sonnet"]) {
      assert.equal(builtinCatalog.AUTO_TEMPLATE_VARIANTS[`auto/${suffix}`], undefined);
      assert.equal(builtinCatalog.isRecognizedBuiltinAuto(`auto/${suffix}`, suffix), true);
      assert.deepEqual(builtinCatalog.resolveBuiltinAutoSpec(`auto/${suffix}`, suffix), {
        family: suffix,
      });
    }
  });

  it("detects Claude tier names across real-world model id shapes", () => {
    for (const [model, family] of [
      ["claude-opus-4.8", "claude-opus"],
      ["claude-opus-5", "claude-opus"],
      ["anthropic/claude-3-opus-20240229", "claude-opus"],
      ["us.anthropic.claude-opus-4-1", "claude-opus"],
      ["claude-sonnet-4-5", "claude-sonnet"],
      ["anthropic/claude-3-5-sonnet-20241022", "claude-sonnet"],
      ["claude-haiku-4-5-20251001", "claude-haiku"],
      ["anthropic.claude-haiku-4-5", "claude-haiku"],
    ]) {
      assert.equal(detectModelFamily(model), family, model);
    }
    // Non-tier Claude ids and unrelated models must not match any Claude family.
    assert.equal(detectModelFamily("claude-fable-5"), "claude-fable");
    assert.equal(detectModelFamily("aion-3.0"), null);
    // The \b boundary keeps substring lookalikes out.
    assert.equal(detectModelFamily("octopus-v2"), null);
  });

  it("auto/claude-opus pool contains only *opus* models (#15675 repro)", async () => {
    // Reproduces the issue: a connected cheaperinference serving aion-3.0 must
    // NOT be routable through auto/claude-opus, while its real claude-opus-*
    // catalog models legitimately are.
    await providersDb.createProviderConnection({
      provider: "cheaperinference",
      authType: "apikey",
      name: "CheaperInference",
      apiKey: "sk-test-cinf",
      defaultModel: "aion-3.0",
    });
    await providersDb.createProviderConnection({
      provider: "claude",
      authType: "apikey",
      name: "Claude",
      apiKey: "sk-test-claude",
      defaultModel: "claude-opus-5",
    });

    const combo = await builtinCatalog.createBuiltinAutoCombo("auto/claude-opus", "claude-opus");

    assert.equal(combo.id, "auto/claude-opus");
    assert.equal(combo.strategy, "auto");
    assert.ok(combo.models.length > 0, "auto/claude-opus must materialize candidates");
    assert.ok(
      combo.models.every((m) => detectModelFamily(m.model) === "claude-opus"),
      "every auto/claude-opus candidate must be an *opus* model"
    );
    assert.ok(
      combo.models.every((m) => !m.model.toLowerCase().includes("aion")),
      "the issue's aion-3.0 target must never enter the opus pool"
    );
    assert.ok(
      combo.models.some((m) => m.providerId === "claude"),
      "the connected Claude provider must contribute opus candidates"
    );
  });
});

describe("tier-scoped families and family:tier composition", () => {
  it("auto/gpt still matches every GPT model while auto/gpt-sol narrows to Sol", () => {
    const allGpt = buildFamilyCandidateFilter("gpt");
    const sol = buildFamilyCandidateFilter("gpt-sol");
    const astra = buildFamilyCandidateFilter("gpt-astra");

    for (const model of ["gpt-6.2-sol", "gpt-6-astra", "gpt-6-terra", "gpt-4o"]) {
      assert.equal(allGpt({ provider: "openai", model }), true, model);
    }
    assert.equal(sol({ provider: "openai", model: "gpt-6.2-sol" }), true);
    assert.equal(sol({ provider: "openai", model: "gpt-6-sol" }), true);
    assert.equal(sol({ provider: "openai", model: "gpt-6-astra" }), false);
    assert.equal(sol({ provider: "openai", model: "gpt-6-terra" }), false);
    assert.equal(astra({ provider: "openai", model: "gpt-6.2-astra" }), true);
    assert.equal(astra({ provider: "openai", model: "gpt-6.2-sol" }), false);
  });

  it("auto/claude-fable selects only Fable models and is excluded from the other Claude tiers", () => {
    const fable = buildFamilyCandidateFilter("claude-fable");
    assert.equal(fable({ provider: "claude", model: "claude-fable-5-2" }), true);
    assert.equal(fable({ provider: "claude", model: "claude-opus-5-5" }), false);
    for (const family of ["claude-opus", "claude-sonnet", "claude-haiku"] as const) {
      assert.equal(
        buildFamilyCandidateFilter(family)({ provider: "claude", model: "claude-fable-5-2" }),
        false,
        family
      );
    }
  });

  it("recognizes auto/<family>:<tier> and rejects unknown families or tiers", () => {
    for (const id of [
      "auto/gpt-sol:subscription",
      "auto/gpt-sol:thrifty",
      "auto/claude-opus:subscription",
      "auto/glm:thrifty",
    ]) {
      const suffix = id.slice("auto/".length);
      assert.equal(builtinCatalog.isRecognizedBuiltinAuto(id, suffix), true, id);
    }
    for (const id of ["auto/unknownfam:subscription", "auto/gpt-sol:badtier"]) {
      const suffix = id.slice("auto/".length);
      assert.equal(builtinCatalog.isRecognizedBuiltinAuto(id, suffix), false, id);
      assert.equal(builtinCatalog.resolveBuiltinAutoMaterialization(id, suffix), null, id);
    }
  });

  it("resolves auto/<family>:<tier> to a family spec carrying the tier", () => {
    assert.deepEqual(
      builtinCatalog.resolveBuiltinAutoSpec("auto/gpt-sol:subscription", "gpt-sol:subscription"),
      { family: "gpt-sol", tier: "subscription" }
    );
    assert.deepEqual(
      builtinCatalog.resolveBuiltinAutoMaterialization("auto/gpt-sol:thrifty", "gpt-sol:thrifty"),
      { variant: undefined, spec: { family: "gpt-sol", tier: "thrifty" } }
    );
    // Category-before-family precedence is unchanged: a category suffix still wins.
    assert.deepEqual(builtinCatalog.resolveBuiltinAutoSpec("auto/coding:fast", "coding:fast"), {
      category: "coding",
      tier: "fast",
    });
  });

  it("auto/gemini-carbon, auto/gemini-neon and auto/gemini-hydrogen isolate tiers while auto/gemini keeps all Gemini models", () => {
    const allGemini = buildFamilyCandidateFilter("gemini");
    const carbon = buildFamilyCandidateFilter("gemini-carbon");
    const neon = buildFamilyCandidateFilter("gemini-neon");
    const hydrogen = buildFamilyCandidateFilter("gemini-hydrogen");

    for (const model of [
      "gemini-4-carbon",
      "gemini-4-neon",
      "gemini-4-hydrogen",
      "gemini-3.8-flash",
    ]) {
      assert.equal(allGemini({ provider: "gemini", model }), true, model);
    }
    assert.equal(carbon({ provider: "gemini", model: "gemini-4-carbon" }), true);
    assert.equal(carbon({ provider: "gemini", model: "gemini-4-neon" }), false);
    assert.equal(neon({ provider: "gemini", model: "gemini-4-neon" }), true);
    assert.equal(neon({ provider: "gemini", model: "gemini-4-carbon" }), false);
    assert.equal(hydrogen({ provider: "gemini", model: "gemini-4-hydrogen" }), true);
    assert.equal(hydrogen({ provider: "gemini", model: "gemini-4-neon" }), false);
  });

  it("partitions a mixed subscription + metered thrifty candidate by rung so metered connections never land on the subscription rung", () => {
    const partitioned = partitionCandidateByRung(
      {
        provider: "claude",
        model: "claude-opus-5-5",
        connectionId: null,
        allowedConnectionIds: ["conn-apikey", "conn-oauth"],
      },
      {
        enabled: true,
        admitUnknownQuota: true,
        maxStateAgeMs: 60_000,
        resolveAuthType: (id) => (id === "conn-oauth" ? "oauth" : "apikey"),
        resolveEconomicTier: () => "premium",
        resolveFreeAccessState: () => ({
          status: "AVAILABLE",
          remainingFreeAllowance: 50,
          checkedAt: new Date().toISOString(),
        }),
      }
    );
    assert.deepEqual(
      partitioned.map((entry) => ({
        rung: entry.rung,
        allowedConnectionIds: entry.candidate.allowedConnectionIds,
      })),
      [
        { rung: "subscription", allowedConnectionIds: ["conn-oauth"] },
        { rung: "premium", allowedConnectionIds: ["conn-apikey"] },
      ]
    );
  });
});
