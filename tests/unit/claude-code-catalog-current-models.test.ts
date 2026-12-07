import test from "node:test";
import assert from "node:assert/strict";

import {
  getModelsByProviderId,
  supportsXHighEffort,
} from "../../open-sse/config/providerModels.ts";
import { getDefaultPricing } from "../../src/shared/constants/pricing.ts";

const capabilities = (m: Record<string, unknown>) => ({
  contextLength: m.contextLength,
  maxOutputTokens: m.maxOutputTokens,
  supportsReasoning: m.supportsReasoning ?? false,
  supportedThinkingEfforts: m.supportedThinkingEfforts ?? null,
  supportsXHighEffort: m.supportsXHighEffort ?? false,
  supportsVision: m.supportsVision ?? false,
  unsupportedParams: m.unsupportedParams ?? null,
});

test("Claude Code lists the anthropic models with the same limits and effort levels", () => {
  const anthropic = new Map(getModelsByProviderId("anthropic").map((m) => [m.id, m]));
  const claude = getModelsByProviderId("claude");

  assert.deepEqual(claude.map((m) => m.id).sort(), [...anthropic.keys()].sort());
  for (const model of claude) {
    assert.deepEqual(capabilities(model), capabilities(anthropic.get(model.id)!), model.id);
  }
});

test("Claude Code prices every listed model at the anthropic rates", () => {
  const { cc, anthropic } = getDefaultPricing();
  const rates = (p: Record<string, number>) => [p.input, p.output, p.cached, p.cache_creation];

  for (const { id } of getModelsByProviderId("claude")) {
    assert.deepEqual(rates(cc[id]), rates(anthropic[id]), id);
  }
});

test("a Claude id outside the claude catalog gets xhigh only from Opus 4.7, Sonnet 5 and Haiku 5.5", () => {
  for (const [provider, model] of [
    ["vertex", "claude-opus-4-5"],
    ["ghe-copilot", "claude-sonnet-4.5"],
    ["vertex", "claude-sonnet-4-5-v2"],
    ["t3chat", "claude-sonnet-4"],
    ["devin-desktop", "claude-sonnet-4-6-1m"],
  ]) {
    assert.equal(supportsXHighEffort(provider, model), false, `${provider}/${model}`);
  }
  for (const model of ["claude-opus-4-9", "claude-sonnet-5-1", "claude-haiku-5-6"]) {
    assert.equal(supportsXHighEffort("vertex", model), true, model);
  }
});

test("a Claude id outside the claude catalog keeps max only from Opus 4.6 and Sonnet 4.6", async () => {
  const { sanitizeReasoningEffortForProvider } = await import("../../open-sse/executors/base.ts");
  for (const [provider, model, max] of [
    ["devin-desktop", "claude-sonnet-4-6-1m", "max"],
    ["ghe-copilot", "claude-sonnet-4.5", "high"],
    ["vertex", "claude-opus-4-5", "high"],
    ["vertex", "claude-sonnet-4-5-v2", "high"],
  ]) {
    const sent = (effort: string) =>
      (
        sanitizeReasoningEffortForProvider(
          { model, reasoning_effort: effort, messages: [] },
          provider,
          model,
          null
        ) as { reasoning_effort?: string }
      ).reasoning_effort;
    assert.equal(sent("max"), max, `${provider}/${model} max`);
    assert.notEqual(sent("xhigh"), "xhigh", `${provider}/${model} xhigh`);
  }
});
