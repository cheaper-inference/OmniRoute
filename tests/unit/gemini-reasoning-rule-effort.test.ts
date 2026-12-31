import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// #24924: once a Gemini or Antigravity client's thinking level is passed on, the operator's
// reasoning rule must still have the last word when it forces an effort.
const dataDir = mkdtempSync(join(tmpdir(), "omni-gemini-reasoning-rule-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const rulesDb = await import("../../src/lib/db/reasoningRoutingRules.ts");
const policy = await import("../../src/lib/reasoningRouting/policy.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Rule = { effortMode: "force" | "default"; targetEffort: "none" | "low" };
type Body = Record<string, unknown>;
const HIGH_LEVEL = { thinkingLevel: "HIGH" };
const HIGH_BUDGET = { thinkingBudget: 20000 };

/** The effort an OpenAI provider receives, through the same steps as a live request. */
async function effortSent(format: string, rule: Rule | null, thinkingConfig?: Body, extra?: Body) {
  const request = {
    contents: [{ role: "user", parts: [{ text: "hi" }] }],
    generationConfig: { temperature: 0.4, ...(thinkingConfig ? { thinkingConfig } : {}) },
  };
  const isEnvelope = format === FORMATS.ANTIGRAVITY;
  let body: Body = isEnvelope ? { userAgent: "antigravity", request, ...extra } : request;
  const created = rule
    ? await rulesDb.createReasoningRoutingRule({
        name: "rule",
        description: "",
        scope: "global",
        apiKeyId: null,
        comboId: null,
        connectionId: null,
        modelPattern: null,
        sourceEffort: "any",
        requestTags: [],
        tagMatchMode: "any",
        targetKind: "keep",
        targetModel: null,
        targetComboId: null,
        budgetAction: "preserve",
        budgetTokens: null,
        priority: 0,
        enabled: true,
        ...rule,
      })
    : null;
  try {
    const intent = policy.extractReasoningIntent("openai/gpt-5", body);
    const decision = await policy.resolveReasoningRoutingRule({
      sourceModel: intent.model,
      sourceEffort: intent.sourceEffort,
      hasReasoningSignal: intent.hasReasoningSignal,
      hasThinkingBudget: intent.hasThinkingBudget,
    });
    assert.equal(Boolean(decision), Boolean(rule));
    if (decision) {
      // chatCore applies the rule once for the cache key and keeps it for the translation.
      const { _omnirouteReasoningRouteTrace: _trace, ...routed } =
        policy.attachReasoningRuleDirective(body, decision);
      body = {
        ...(policy.applyReasoningRuleDirective(routed) as Body),
        _omnirouteReasoningRule: routed._omnirouteReasoningRule,
      };
    }
    const sent = translateRequest(format, FORMATS.OPENAI, "gpt-5", body, false, null, "openai");
    assert.equal("_omnirouteReasoningRule" in sent, false);
    return sent.reasoning_effort;
  } finally {
    if (created) await rulesDb.deleteReasoningRoutingRule(created.id);
  }
}

for (const format of [FORMATS.GEMINI, FORMATS.ANTIGRAVITY]) {
  test(`${format}: a forced effort replaces the client's level and budget`, async () => {
    for (const targetEffort of ["low", "none"] as const) {
      const rule: Rule = { effortMode: "force", targetEffort };
      for (const config of [HIGH_LEVEL, HIGH_BUDGET, undefined]) {
        assert.equal(await effortSent(format, rule, config), targetEffort, JSON.stringify(config));
      }
    }
  });

  test(`${format}: a default effort only fills in for a client that asked for none`, async () => {
    const rule: Rule = { effortMode: "default", targetEffort: "low" };
    assert.equal(await effortSent(format, rule, HIGH_LEVEL), "high");
    assert.equal(await effortSent(format, rule, HIGH_BUDGET), "high");
    assert.equal(await effortSent(format, rule, { thinkingBudget: 0 }), undefined);
    assert.equal(await effortSent(format, rule), "low");
  });

  test(`${format}: without a rule the client's own effort is sent`, async () => {
    assert.equal(await effortSent(format, null, HIGH_LEVEL), "high");
    assert.equal(await effortSent(format, null, HIGH_BUDGET), "high");
    assert.equal(await effortSent(format, null), undefined);
  });
}

test("antigravity: a rule and the alias effort override", async () => {
  const off = { reasoningEffortOverride: "none" };
  const high = { reasoningEffortOverride: "high" };
  const byDefault: Rule = { effortMode: "default", targetEffort: "low" };
  const forced: Rule = { effortMode: "force", targetEffort: "low" };
  assert.equal(await effortSent(FORMATS.ANTIGRAVITY, byDefault, HIGH_LEVEL, off), undefined);
  assert.equal(await effortSent(FORMATS.ANTIGRAVITY, byDefault, undefined, high), "high");
  assert.equal(await effortSent(FORMATS.ANTIGRAVITY, forced, undefined, high), "low");
});
