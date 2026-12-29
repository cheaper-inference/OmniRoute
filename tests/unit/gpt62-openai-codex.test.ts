import assert from "node:assert/strict";
import test from "node:test";

import {
  getDefaultModel,
  getModelTargetFormat,
  getProviderModels,
} from "../../open-sse/config/providerModels.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { resolveEffectiveServiceTier } from "../../open-sse/handlers/chatCore/serviceTier.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";
import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { getModelSpec } from "../../src/shared/constants/modelSpecs.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const SOL = "gpt-6.2-sol";
const ASTRA = "gpt-6.2-astra";
const codexExecutor = new CodexExecutor();

test.after(() => resetDbInstance());

for (const provider of ["openai", "cx", "codex"]) {
  test(`${provider} lists Sol first as its default, followed by Astra`, () => {
    assert.deepEqual(
      getProviderModels(provider)
        .slice(0, 2)
        .map(({ id }) => id),
      [SOL, ASTRA]
    );
    assert.equal(getDefaultModel(provider === "codex" ? "cx" : provider), SOL);
  });
}

for (const [model, codexWindow] of [
  [SOL, 500_000],
  [ASTRA, 272_000],
] as const) {
  test(`${model} reports provider-specific limits and capabilities for selector variants`, () => {
    assert.equal(getModelSpec(`openai/${model}`)?.contextWindow, 1_050_000);
    for (const [provider, window] of [
      ["openai", 1_050_000],
      ["cx", codexWindow],
      ["codex", codexWindow],
    ] as const) {
      for (const id of [model, `${model}-high`, `${model}(high)`]) {
        const capabilities = getResolvedModelCapabilities({ provider, model: id });
        assert.equal(capabilities.contextWindow, window, `${provider}/${id}`);
        assert.equal(capabilities.maxOutputTokens, 128_000);
        assert.equal(capabilities.toolCalling, true);
        assert.equal(capabilities.reasoning, true);
        assert.equal(capabilities.supportsVision, true);
      }
    }
  });
}

test("explicit prefixes select separate API-key and OAuth dispatch with the original model ID", async () => {
  for (const model of [SOL, ASTRA]) {
    for (const prefix of ["openai", "codex", "cx"]) {
      const info = await getModelInfo(`${prefix}/${model}(high)`);
      const isApi = prefix === "openai";
      assert.equal(info.provider, isApi ? "openai" : "codex");
      assert.equal(info.model, model);
      assert.equal(info.resolvedThinkingEffort, "high");
      assert.equal(getModelTargetFormat(info.provider, info.model), "openai-responses");
      const executor = isApi ? new DefaultExecutor("openai") : codexExecutor;
      assert.equal(
        executor.buildUrl(info.model, true),
        isApi
          ? "https://api.openai.com/v1/responses"
          : "https://chatgpt.com/backend-api/codex/responses"
      );
    }
  }
});

test("bare IDs prefer an active Codex connection and fall back to the OpenAI-only configuration", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "api-fixture",
    apiKey: "fixture",
    isActive: true,
  });
  for (const model of [SOL, ASTRA]) {
    assert.equal((await getModelInfo(model)).provider, "openai");
  }
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-fixture",
    accessToken: "fixture",
    isActive: true,
  });
  for (const model of [SOL, ASTRA]) {
    assert.equal((await getModelInfo(model)).provider, "codex");
    const variant = await getModelInfo(`${model}(high)`);
    assert.equal(variant.provider, "codex");
    assert.equal(variant.model, model);
    assert.equal(variant.resolvedThinkingEffort, "high");
  }
});

test("the OpenAI Responses dispatch applies selector effort and preserves explicit effort", async () => {
  const info = await getModelInfo(`openai/${SOL}(high)`);
  const options = {
    modelToCall: info.model,
    originModel: info.model,
    provider: info.provider,
    targetFormat: getModelTargetFormat(info.provider, info.model),
    resolvedThinkingEffort: info.resolvedThinkingEffort,
    credentials: null,
  };
  const body = { input: "hello", reasoning: { summary: "auto" } };
  const upstream = await prepareUpstreamBody({ ...options, translatedBody: body });
  assert.equal(upstream.model, SOL);
  assert.deepEqual(upstream.reasoning, { summary: "auto", effort: "high" });
  const explicit = { reasoning: { effort: "low" }, input: body.input };
  const overridden = await prepareUpstreamBody({ ...options, translatedBody: explicit });
  assert.deepEqual(overridden.reasoning, { effort: "low" });
  assert.deepEqual(body.reasoning, { summary: "auto" });
});

test("Standard estimates count Responses reasoning once and API prices include the long-context tier", async () => {
  const tokens = {
    input_tokens: 100_000,
    output_tokens: 10_000,
    output_tokens_details: { reasoning_tokens: 8_000 },
  };
  for (const [model, input, cached, output, cacheCreation, cost] of [
    [SOL, 2, 0.1, 10, 2.5, 0.3],
    [ASTRA, 8, 0.4, 40, 10, 1.2],
  ] as const) {
    const api = getPricingForModel("openai", model);
    assert.ok(api);
    assert.deepEqual(api.long_context, {
      threshold: 272_000,
      input: input * 2,
      cached: cached * 2,
      output: output * 1.5,
      reasoning: output * 1.5,
      cache_creation: cacheCreation * 2,
    });
    assert.deepEqual(getPricingForModel("cx", model), {
      input,
      cached,
      output,
      reasoning: output,
      cache_creation: cacheCreation,
    });
    for (const [provider, id] of [
      ["openai", model],
      ["codex", `${model}(high)`],
      ["cx", model],
    ]) {
      const result = await calculateCostDetailed(provider, id, tokens);
      assert.equal(result.priced, true, `${provider}/${id}`);
      assert.ok(Math.abs(result.costUsd - cost) < 1e-12, `${provider}/${id}: ${result.costUsd}`);
    }
  }
});

test("the configured Codex Ultrafast tier applies to Sol and yields to the explicit tier", () => {
  const providerSpecificData = { requestDefaults: { serviceTier: "ultrafast" } };
  const transform = (model: string, service_tier?: string) =>
    codexExecutor.transformRequest(model, { model, input: "hello", service_tier }, true, {
      providerSpecificData,
    });
  assert.equal(transform(SOL).service_tier, "ultrafast");
  const annotated = transform(`${SOL}(high)`);
  assert.equal(annotated.model, SOL);
  assert.equal(annotated.service_tier, "ultrafast");
  assert.equal(
    resolveEffectiveServiceTier("codex", providerSpecificData, { model: SOL }),
    "ultrafast"
  );
  assert.equal(transform(ASTRA).service_tier, undefined);
  assert.equal(transform(SOL, "default").service_tier, "default");
});

test.describe("Codex GPT-6.3 Astra", () => {
  const model = "gpt-6.3-astra";
  test("registers only the exact OAuth model and preserves existing defaults", () => {
    assert.ok(getProviderModels("cx").some((entry) => entry.id === model));
    assert.equal(getDefaultModel("cx"), SOL);
    // The OpenAI API registry lists its own gpt-6.3-astra entry since #22705.
    for (const provider of ["bedrock", "vertex", "codex-app-server"]) {
      assert.ok(!getProviderModels(provider).some((entry) => entry.id === model));
    }
    assert.ok(!getProviderModels("cx").some((entry) => entry.id === "gpt-6.3-sol"));
    const api = getModelSpec(`openai/${model}`);
    assert.equal(api?.contextWindow, 1_050_000);
    assert.equal(api?.maxInputTokens, 922_000);
    for (const name of [model, "openai/" + model]) {
      const capabilities = getResolvedModelCapabilities({ provider: "openai", model: name });
      assert.equal(capabilities.contextWindow, 1_050_000);
      assert.equal(capabilities.maxInputTokens, 922_000);
      assert.equal(capabilities.maxOutputTokens, 128_000);
    }
    assert.equal(api?.maxOutputTokens, 128_000);
  });

  test("keeps bare and explicit selectors distinct without borrowing public context", async () => {
    for (const suffix of ["", "-max", "(max)", " (max)"]) {
      const info = await getModelInfo(`cx/${model}${suffix}`);
      assert.equal(info.provider, "codex");
      assert.equal(info.model, model);
      assert.equal(info.resolvedThinkingEffort, suffix ? "max" : undefined);
      assert.equal(
        getResolvedModelCapabilities({ provider: "cx", model: model + suffix }).contextWindow,
        272_000
      );
    }
    // A bare ID still goes to the OpenAI API, as before this model was registered on Codex.
    for (const bare of [model, `${model}-max`]) {
      assert.equal((await getModelInfo(bare)).provider, "openai", bare);
    }
  });
});
