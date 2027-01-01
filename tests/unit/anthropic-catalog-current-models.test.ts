/**
 * The anthropic (API key) provider lists the Claude models OmniRoute supports, under the
 * API's model ids, with the values Anthropic publishes:
 * - limits: https://platform.claude.com/docs/en/about-claude/models/overview
 * - effort levels: https://platform.claude.com/docs/en/build-with-claude/effort
 * - prices: https://platform.claude.com/docs/en/about-claude/pricing
 */
import test from "node:test";
import assert from "node:assert/strict";

import { getModelsByProviderId } from "../../open-sse/config/providerModels.ts";
import { getUnsupportedParams } from "../../open-sse/config/providerRegistry.ts";

const SUPPORTED = [
  "claude-fable-5-2",
  "claude-fable-5-1",
  "claude-fable-5",
  "claude-opus-5-5",
  "claude-opus-5-6",
  "claude-opus-5",
  "claude-opus-4-8",
  "claude-opus-4-7",
  "claude-opus-4-6",
  "claude-sonnet-5-5",
  "claude-sonnet-5-6",
  "claude-sonnet-5",
  "claude-sonnet-4-6",
  "claude-haiku-5-5",
  "claude-haiku-4-5-20251001",
];

const model = (id: string) => getModelsByProviderId("anthropic").find((entry) => entry.id === id);

test("anthropic lists exactly the supported models, in order", () => {
  assert.deepEqual(
    getModelsByProviderId("anthropic").map((entry) => entry.id),
    SUPPORTED
  );
});

test("anthropic model limits follow the models overview", () => {
  const limits = (id: string) => [model(id)?.contextLength, model(id)?.maxOutputTokens];
  for (const id of SUPPORTED.filter((id) => id !== "claude-haiku-4-5-20251001")) {
    assert.deepEqual(limits(id), [1_000_000, 128_000], id);
  }
  assert.deepEqual(limits("claude-haiku-4-5-20251001"), [200_000, 64_000]);
});

test("anthropic effort levels follow the effort docs", () => {
  const five = ["low", "medium", "high", "xhigh", "max"];
  const withoutXhigh = ["low", "medium", "high", "max"];
  for (const id of SUPPORTED.filter((id) => !/4-6$|haiku-4-5/.test(id))) {
    assert.deepEqual(model(id)?.supportedThinkingEfforts, five, id);
    assert.equal(model(id)?.supportsXHighEffort, true, id);
  }
  // Opus 4.6 and Sonnet 4.6 support max but not xhigh; Haiku 4.5 has no effort control.
  for (const id of ["claude-opus-4-6", "claude-sonnet-4-6"]) {
    assert.deepEqual(model(id)?.supportedThinkingEfforts, withoutXhigh, id);
    assert.equal(model(id)?.supportsXHighEffort, false, id);
  }
  assert.equal(model("claude-haiku-4-5-20251001")?.supportedThinkingEfforts, undefined);
});

test("anthropic strips sampling params only where the API rejects them", () => {
  for (const id of ["claude-fable-5-2", "claude-haiku-5-5", "claude-sonnet-5", "claude-opus-4-7"]) {
    assert.deepEqual(getUnsupportedParams("anthropic", id), ["temperature", "top_p", "top_k"], id);
  }
  for (const id of ["claude-opus-4-6", "claude-sonnet-4-6", "claude-haiku-4-5-20251001"]) {
    assert.deepEqual(getUnsupportedParams("anthropic", id), [], id);
  }
});

test("anthropic prices follow the pricing page", async () => {
  const { getPricingForModel } = await import("../../src/shared/constants/pricing.ts");
  // [input, output, cache hits, 5-minute cache writes] per MTok
  const rates = (id: string) => {
    const pricing = getPricingForModel("anthropic", id);
    return [pricing?.input, pricing?.output, pricing?.cached, pricing?.cache_creation];
  };
  const published: Array<[string[], number[]]> = [
    [["claude-fable-5-2"], [8, 40, 0.2, 10]],
    [["claude-fable-5-1"], [10, 50, 0.25, 12.5]],
    [["claude-fable-5"], [10, 50, 1, 12.5]],
    [
      ["claude-opus-5-5", "claude-opus-5-6"],
      [4, 20, 0.2, 5],
    ],
    [
      [
        "claude-opus-5",
        "claude-opus-4-8",
        "claude-opus-4-7",
        "claude-opus-4-6",
        // Dotted and dated ids are priced by their own keys, not by the dashed id.
        "claude-opus-4.6",
        "claude-opus-4-6-20251031",
      ],
      [5, 25, 0.5, 6.25],
    ],
    [
      ["claude-sonnet-5-5", "claude-sonnet-5-6"],
      [2, 10, 0.1, 2.5],
    ],
    [["claude-sonnet-5"], [2, 10, 0.2, 2.5]],
    [
      ["claude-sonnet-4-6", "claude-sonnet-4.6", "claude-sonnet-4-6-20251031"],
      [3, 15, 0.3, 3.75],
    ],
    [
      ["claude-haiku-4-5-20251001", "claude-haiku-4.5"],
      [1, 5, 0.1, 1.25],
    ],
  ];
  for (const [ids, expected] of published) {
    for (const id of ids) assert.deepEqual(rates(id), expected, id);
  }
  assert.equal(getPricingForModel("anthropic", "claude-haiku-4.5")?.reasoning, 5);
  // Thinking tokens are billed as output tokens.
  for (const { id } of getModelsByProviderId("anthropic")) {
    const pricing = getPricingForModel("anthropic", id);
    assert.equal(pricing?.reasoning, pricing?.output, id);
  }
});

test("anthropic sends max effort upstream to every model that lists it", async () => {
  const { sanitizeReasoningEffortForProvider } = await import("../../open-sse/executors/base.ts");
  for (const { id, supportedThinkingEfforts } of getModelsByProviderId("anthropic")) {
    if (!supportedThinkingEfforts?.includes("max")) continue;
    const body = { model: id, reasoning_effort: "max", messages: [] };
    const sent = sanitizeReasoningEffortForProvider(body, "anthropic", id, null) as {
      reasoning_effort?: string;
    };
    assert.equal(sent.reasoning_effort, "max", id);
  }
});

test("retired Claude models keep historical pricing outside the selectable catalog", async () => {
  const { getDefaultPricing } = await import("../../src/shared/constants/pricing.ts");
  const anthropic = (
    getDefaultPricing() as Record<string, Record<string, { input?: number; output?: number }>>
  ).anthropic;
  const rates = (id: string) => [anthropic[id]?.input, anthropic[id]?.output];
  // Retired models are no longer selectable, but archived usage_history rows may
  // have no stored cost snapshot and still need their original rates.
  const historical: Array<[string[], number[]]> = [
    [
      ["claude-sonnet-4-5-20250929", "claude-sonnet-4-20250514", "claude-sonnet-4"],
      [3, 15],
    ],
    [
      ["claude-opus-4-20250514", "claude-opus-4"],
      [15, 75],
    ],
    // Opus 4.5 was always 5/25 on https://platform.claude.com/docs/en/about-claude/pricing
    [["claude-opus-4-5-20251101"], [5, 25]],
    [["claude-3-5-sonnet-20241022"], [3, 15]],
  ];
  for (const [ids, expected] of historical) {
    for (const id of ids) assert.deepEqual(rates(id), expected, id);
  }
  for (const id of [
    "claude-sonnet-4-5-20250929",
    "claude-sonnet-4-20250514",
    "claude-sonnet-4",
    "claude-opus-4-20250514",
    "claude-opus-4",
    "claude-3-5-sonnet-20241022",
    "claude-opus-4-5-20251101",
  ]) {
    assert.equal(model(id), undefined, `${id} must stay out of the selectable catalog`);
  }
});
