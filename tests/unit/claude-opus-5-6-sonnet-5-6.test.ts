/**
 * Claude Opus 5.6 and Claude Sonnet 5.6. Sources, all on platform.claude.com/docs/en:
 * - limits and cloud ids: models/overview
 * - effort levels, default effort, `disabled` and `between_tools`: build-with-claude/effort
 * - forced tool choice, sampling parameters: models/opus-5-6/migration-guide and
 *   models/sonnet-5-6/migration-guide
 * - prices: about-claude/pricing
 * - fast mode: build-with-claude/fast-mode
 * - mid-conversation system messages: build-with-claude/mid-conversation-system-messages
 */
import test from "node:test";
import assert from "node:assert/strict";

import { modelHasNativeContext1m } from "../../open-sse/config/claudeCodeCompatibleIdentity.ts";
import { modelSupportsContext1mBeta } from "../../open-sse/config/context1m.ts";
import {
  getDefaultModel,
  getModelTargetFormat,
  getModelsByProviderId,
  supportsClaudeMaxEffort,
  supportsXHighEffort,
} from "../../open-sse/config/providerModels.ts";
import {
  getClaudeCodeDefaultModels,
  getUnsupportedParams,
} from "../../open-sse/config/providerRegistry.ts";
import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";
import { shouldUseMidConversationSystem } from "../../open-sse/executors/claudeIdentity.ts";
import { liftSystemRoleMessages } from "../../open-sse/handlers/chatCore/claudeSystemRole.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { getNextFamilyFallback } from "../../open-sse/services/modelFamilyFallback.ts";
import { getModelPricing } from "../../open-sse/services/providerCostData.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  CLAUDE_FAST_MODE_DEFAULT_MODELS,
  shouldRequestClaudeFastMode,
} from "../../src/lib/providers/claudeFastMode.ts";
import { getStaticModelsForProvider } from "../../src/lib/providers/staticModels.ts";
import { calculateCost } from "../../src/lib/usage/costCalculator.ts";
import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";
import { getCanonicalModelSpecId, getModelSpec } from "../../src/shared/constants/modelSpecs.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { planClaudeCodeModels } from "../../src/shared/services/claudeCliConfig.ts";

type Body = Record<string, unknown>;

const OPUS = "claude-opus-5-6";
const SONNET = "claude-sonnet-5-6";
const MODELS = [OPUS, SONNET];
const EFFORTS = ["low", "medium", "high", "xhigh", "max"];

test.after(resetDbInstance);

function modelIds(providerId: string): string[] {
  return getModelsByProviderId(providerId).map((entry) => entry.id);
}

for (const [model, dotted] of [
  [OPUS, "claude-opus-5.6"],
  [SONNET, "claude-sonnet-5.6"],
]) {
  test(`${model} resolves to its own spec under every spelling`, () => {
    for (const id of [
      model,
      dotted,
      `${model}-20261210`,
      `${model}@20261210`,
      `${model}-high`,
      `claude/${model}`,
      `anthropic/${dotted}`,
      `anthropic.${model}`,
      `us.anthropic.${model}`,
      `global.anthropic.${model}`,
    ]) {
      assert.equal(getCanonicalModelSpecId(id), model, id);
    }
  });

  test(`${model} spec: 1M context, 128K output, thinking always on, medium effort`, () => {
    const spec = getModelSpec(model);
    assert.equal(spec?.contextWindow, 1_000_000);
    assert.equal(spec?.maxOutputTokens, 128_000);
    assert.equal(spec?.supportsThinking, true);
    assert.equal(spec?.supportsTools, true);
    assert.equal(spec?.supportsVision, true);
    assert.equal(spec?.adaptiveThinkingOnly, true);
    assert.equal(spec?.rejectsThinkingDisabled, true);
    assert.equal(spec?.rejectsForcedToolChoice, true);
    assert.equal(spec?.maxEffortWhenThinkingDisabled, undefined);
    assert.equal(spec?.defaultReasoningEffort, "medium");
    assert.equal(supportsXHighEffort("claude", model), true);
    assert.equal(supportsClaudeMaxEffort(model), true);
  });

  test(`${model} has a native 1M context window and needs no context-1m beta`, () => {
    for (const id of [model, dotted, `claude/${model}`, `anthropic.${model}`]) {
      assert.equal(modelHasNativeContext1m(id), true, id);
    }
    assert.equal(modelSupportsContext1mBeta(model), false);
  });
}

test("the previous models keep their own specs", () => {
  for (const id of ["claude-opus-5", "claude-sonnet-5", "claude-opus-5-5", "claude-sonnet-5-5"]) {
    assert.equal(getCanonicalModelSpecId(id), id);
  }
  assert.equal(getCanonicalModelSpecId("claude-opus-5-20260724"), "claude-opus-5");
  assert.equal(getCanonicalModelSpecId("claude-sonnet-5-20260630"), "claude-sonnet-5");
  assert.equal(getModelSpec("claude-opus-5")?.rejectsThinkingDisabled, undefined);
  assert.equal(getModelSpec("claude-sonnet-5")?.rejectsThinkingDisabled, undefined);
});

// ── What reaches the provider ─────────────────────────────────────────────────

/** An OpenAI Chat client: translated to the Claude format, then prepared for the provider. */
async function sentForChatClient(model: string, provider: string, client: Body): Promise<Body> {
  const body = { model, messages: [{ role: "user", content: "Hi" }], ...client };
  const translatedBody = translateRequest(
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    model,
    structuredClone(body),
    false,
    null,
    provider
  );
  return prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat: FORMATS.CLAUDE,
    rawBody: body,
    credentials: null,
  });
}

/** A Claude Messages client: the body goes through as it came. */
async function sentForMessagesClient(model: string, provider: string, client: Body): Promise<Body> {
  const body = {
    model,
    max_tokens: 1024,
    messages: [{ role: "user", content: "Hi" }],
    ...client,
  };
  return prepareUpstreamBody({
    translatedBody: structuredClone(body),
    modelToCall: model,
    provider,
    targetFormat: FORMATS.CLAUDE,
    rawBody: body,
    credentials: null,
  });
}

function sentEffort(body: Body): unknown {
  return (body.output_config as Body | undefined)?.effort;
}

for (const provider of ["anthropic", "claude", "vertex"]) {
  for (const model of [...MODELS, `${OPUS}-20261210`, `${SONNET}-20261210`]) {
    test(`${provider}/${model}: thinking disabled never reaches the provider`, async () => {
      const disabled = { thinking: { type: "disabled" } };
      for (const sent of [
        await sentForMessagesClient(model, provider, disabled),
        await sentForChatClient(model, provider, disabled),
        await sentForChatClient(model, provider, { reasoning_effort: "none" }),
      ]) {
        assert.notEqual((sent.thinking as Body | undefined)?.type, "disabled");
        // Asking for no thinking must not raise the effort above the lowest level.
        assert.ok([undefined, "low"].includes(sentEffort(sent) as string | undefined));
      }
    });

    test(`${provider}/${model}: max effort goes out as adaptive thinking at max`, async () => {
      const sent = await sentForChatClient(model, provider, { reasoning_effort: "max" });
      assert.deepEqual(sent.thinking, { type: "adaptive" });
      // translator/paramSupport.ts drops the effort of every Claude model on Vertex.
      if (provider !== "vertex") assert.equal(sentEffort(sent), "max");
    });

    test(`${provider}/${model}: a manual thinking budget goes out as adaptive`, async () => {
      const sent = await sentForMessagesClient(model, provider, {
        max_tokens: 64_000,
        thinking: { type: "enabled", budget_tokens: 32_000 },
      });
      assert.deepEqual(sent.thinking, { type: "adaptive" });
    });
  }
}

test("Bedrock gets the same thinking rules for the 5.6 models", () => {
  for (const model of MODELS) {
    for (const id of [`anthropic.${model}`, `us.anthropic.${model}`, `global.anthropic.${model}`]) {
      const converse = (extra: Body) =>
        openAIToBedrockConverse(id, {
          max_tokens: 1024,
          messages: [{ role: "user", content: "Hi" }],
          ...extra,
        });
      const off = [{ thinking: { type: "disabled" } }, { reasoning_effort: "none" }].map(converse);
      for (const sent of off) assert.equal(sent.additionalModelRequestFields, undefined, id);

      const max = converse({ reasoning_effort: "max" });
      assert.deepEqual(
        max.additionalModelRequestFields,
        {
          thinking: { type: "adaptive", display: "summarized" },
          output_config: { effort: "max" },
        },
        id
      );

      // A conversation that ends on the assistant's turn is a 400 on both models.
      const prefilled = converse({
        messages: [
          { role: "user", content: "Hi" },
          { role: "assistant", content: "Sure," },
        ],
      });
      assert.equal(prefilled.messages.at(-1)?.role, "user", id);
    }
  }
});

test("the 5.6 models lose the sampling parameters the API rejects", async () => {
  for (const model of MODELS) {
    const sent = await sentForMessagesClient(model, "anthropic", {
      temperature: 0.2,
      top_p: 0.9,
      top_k: 40,
    });
    for (const param of ["temperature", "top_p", "top_k"]) {
      assert.equal(param in sent, false, `${model} ${param}`);
    }
    for (const [provider, id] of [
      ["claude", model],
      ["bedrock", `anthropic.${model}`],
    ]) {
      assert.deepEqual(getUnsupportedParams(provider, id), ["temperature", "top_p", "top_k"]);
    }
  }
});

test("the 5.6 models take system messages in the middle of a conversation", () => {
  for (const model of MODELS) {
    const agent = { model, system: "Be careful.", tools: [{ name: "Read" }] };
    assert.equal(shouldUseMidConversationSystem(agent), true, model);

    const messages = [
      { role: "user", content: "Hi" },
      { role: "system", content: "Answer in French." },
    ];
    const body: Body = { model, messages: structuredClone(messages) };
    liftSystemRoleMessages(body, {
      model,
      provider: "anthropic",
      sourceFormat: FORMATS.CLAUDE,
    });
    assert.deepEqual(body.messages, messages, model);
  }
});

// ── Catalog and prices ────────────────────────────────────────────────────────

test("the 5.6 models are listed only where the maker documents the id", () => {
  for (const model of MODELS) {
    for (const [provider, id] of [
      ["anthropic", model],
      ["claude", model],
      ["bedrock", `anthropic.${model}`],
    ]) {
      const entry = getModelsByProviderId(provider).find((candidate) => candidate.id === id);
      assert.ok(entry, `${provider} must expose ${id}`);
      assert.equal(entry.contextLength, 1_000_000, provider);
      assert.equal(entry.maxOutputTokens, 128_000, provider);
      assert.equal(entry.supportsVision, true, provider);
      assert.deepEqual(entry.supportedThinkingEfforts, EFFORTS, provider);
    }
    for (const provider of ["vertex", "vertex-partner"]) {
      assert.ok(modelIds(provider).includes(model), `${provider} must expose ${model}`);
      assert.equal(getModelTargetFormat(provider, model), "claude", provider);
    }
    assert.ok(getStaticModelsForProvider("claude")?.some((entry) => entry.id === model));

    const dotted = model.replace(/-(\d)-(\d)$/, "-$1.$2");
    for (const provider of ["claude-web", "github", "ghe-copilot", "kiro", "cursor"]) {
      const ids = modelIds(provider);
      assert.equal(ids.includes(model) || ids.includes(dotted), false, `${provider} is unverified`);
    }
  }
});

test("the 5.6 models carry the published prices", () => {
  // [input, output, cache hits, 5-minute cache writes, thinking] per million tokens
  const published: Array<[string, number[]]> = [
    [OPUS, [4, 20, 0.2, 5, 20]],
    [SONNET, [2, 10, 0.1, 2.5, 10]],
  ];
  for (const [model, rates] of published) {
    for (const provider of ["anthropic", "cc"]) {
      const row = getPricingForModel(provider, model);
      assert.deepEqual(
        [row?.input, row?.output, row?.cached, row?.cache_creation, row?.reasoning],
        rates,
        `${provider}/${model}`
      );
      // One price over the whole 1M window.
      assert.equal(row?.long_context, undefined);
    }
    assert.deepEqual(getModelPricing("anthropic", model), {
      inputCostPer1M: rates[0],
      outputCostPer1M: rates[1],
      isFree: false,
      isEstimated: false,
    });
  }
});

test("a request to a 5.6 model is charged at its price under the dashed and the dotted id", async () => {
  // 1M fresh input tokens plus 1M cache hits
  const usage = { prompt_tokens: 2_000_000, cache_read_input_tokens: 1_000_000 };
  for (const [ids, expected] of [
    [[OPUS, "claude-opus-5.6"], 4.2],
    [[SONNET, "claude-sonnet-5.6"], 2.1],
  ] as const) {
    for (const provider of ["anthropic", "claude"]) {
      for (const id of ids) {
        const cost = await calculateCost(provider, id, usage);
        assert.ok(Math.abs(cost - expected) < 1e-9, `${provider}/${id} cost ${cost}`);
      }
    }
  }
});

test("the 5.6 models fall back to the previous model of their family", () => {
  for (const [model, previous] of [
    [OPUS, "claude-opus-5-5"],
    [SONNET, "claude-sonnet-5-5"],
  ]) {
    for (const provider of ["anthropic", "claude"]) {
      assert.equal(
        getNextFamilyFallback(`${provider}/${model}`, new Set([`${provider}/${model}`])),
        `${provider}/${previous}`
      );
    }
  }
});

// ── Defaults stay where they were ─────────────────────────────────────────────

test("the default models did not change", () => {
  assert.deepEqual(getClaudeCodeDefaultModels(), {
    fable: "claude-fable-5-2",
    opus: "claude-opus-5",
    sonnet: "claude-sonnet-5",
    haiku: "claude-haiku-4-5-20251001",
  });
  assert.deepEqual(
    Object.fromEntries(
      (CLI_TOOLS.claude.defaultModels ?? []).map((role) => [role.id, role.defaultValue])
    ),
    {
      model: "cc/claude-sonnet-5",
      fable: "cc/claude-fable-5-2",
      opus: "cc/claude-opus-5",
      sonnet: "cc/claude-sonnet-5",
      haiku: "cc/claude-haiku-4-5-20251001",
    }
  );

  // [provider default, first Opus, first Sonnet] of every list that gained the new models
  const firsts = (provider: string, alias: string) => [
    getDefaultModel(alias),
    modelIds(provider).find((id) => id.includes("opus")),
    modelIds(provider).find((id) => id.includes("sonnet")),
  ];
  assert.deepEqual(firsts("anthropic", "anthropic"), [
    "claude-fable-5-2",
    "claude-opus-5-5",
    "claude-sonnet-5-5",
  ]);
  assert.deepEqual(firsts("claude", "cc"), [
    "claude-fable-5-2",
    "claude-opus-5",
    "claude-sonnet-5",
  ]);
  assert.deepEqual(firsts("bedrock", "bedrock"), [
    "anthropic.claude-fable-5-2",
    "anthropic.claude-opus-5-5",
    "anthropic.claude-sonnet-4-6",
  ]);
  for (const provider of ["vertex", "vertex-partner"]) {
    assert.deepEqual(firsts(provider, provider).slice(1), ["claude-opus-5-5", "claude-sonnet-5"]);
  }
  const staticIds = (getStaticModelsForProvider("claude") ?? []).map((entry) => entry.id);
  assert.equal(staticIds[0], "claude-fable-5-2");
  assert.equal(
    staticIds.find((id) => id.includes("opus")),
    "claude-opus-5-5"
  );
  assert.equal(
    staticIds.find((id) => id.includes("sonnet")),
    "claude-sonnet-5"
  );
});

test("the quota page keeps the Claude Code roles it gave before the 5.6 models", () => {
  const quotaId = (id: string) => `qtSd/team/claude/${id}`;
  const plan = planClaudeCodeModels("claude", modelIds("claude").map(quotaId));
  assert.equal(plan.main, quotaId("claude-sonnet-5-5"));
  assert.deepEqual(plan.tiers, {
    opus: quotaId("claude-opus-5-5"),
    sonnet: quotaId("claude-sonnet-5-5"),
    haiku: quotaId("claude-haiku-5-5"),
    fable: quotaId("claude-fable-5-2"),
  });
  for (const model of MODELS) assert.ok(plan.models.includes(quotaId(model)), model);

  // Bedrock ids start with `anthropic.`, not with `claude-`.
  const bedrockId = (id: string) => `qtSd/team/bedrock/anthropic.${id}`;
  const bedrock = planClaudeCodeModels(
    "bedrock",
    modelIds("bedrock").map((id) => `qtSd/team/bedrock/${id}`)
  );
  assert.equal(bedrock.main, bedrockId("claude-sonnet-4-6"));
  assert.equal(bedrock.tiers.sonnet, bedrockId("claude-sonnet-4-6"));
  assert.equal(bedrock.tiers.opus, bedrockId("claude-opus-5-5"));
  for (const model of MODELS) assert.ok(bedrock.models.includes(bedrockId(model)), model);
});

test("a key that may call only a 5.6 model still gets it as the Claude Code role", () => {
  const opus = `qtSd/team/claude/${OPUS}`;
  const sonnet = `qtSd/team/claude/${SONNET}`;
  const plan = planClaudeCodeModels("claude", [opus, sonnet]);
  assert.equal(plan.main, sonnet);
  assert.equal(plan.tiers.opus, opus);
  assert.equal(plan.tiers.sonnet, sonnet);
});

test("Fast Mode is not requested for the 5.6 models unless the operator lists them", () => {
  // The Claude API has no fast mode for them and answers `speed: "fast"` with an error.
  const on = { claudeFastMode: { enabled: true } };
  for (const model of [...MODELS, `${OPUS}-20261210`]) {
    assert.equal(shouldRequestClaudeFastMode(on, model), false, model);
  }
  const listed = { claudeFastMode: { enabled: true, supportedModels: [OPUS] } };
  assert.equal(shouldRequestClaudeFastMode(listed, OPUS), true);
  assert.equal(shouldRequestClaudeFastMode(listed, `${OPUS}-20261210`), true);

  // Unchanged for the models that already had it, dated ids included.
  for (const model of [...CLAUDE_FAST_MODE_DEFAULT_MODELS, "claude-opus-5-20260724"]) {
    assert.equal(shouldRequestClaudeFastMode(on, model), true, model);
  }
});
