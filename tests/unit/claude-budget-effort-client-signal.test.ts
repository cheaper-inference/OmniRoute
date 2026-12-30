// A manual budget on an adaptive-only Claude model becomes output_config.effort (#24791).
// That is right only when the number is the client's own level signal. These cases run the steps
// chatCore runs (effort suffix, translation, attempt body), because each of them rewrites a part
// of the request that the attempt body alone cannot show.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-claude-budget-effort-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { applyClaudeEffortVariant } =
  await import("../../open-sse/handlers/chatCore/claudeEffortVariant.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { setThinkingBudgetConfig, DEFAULT_THINKING_CONFIG } =
  await import("../../open-sse/services/thinkingBudget.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** The effort that reaches Anthropic for a client request, or undefined for the model default. */
async function effortSent(
  sourceFormat: string,
  model: string,
  clientFields: Record<string, unknown>,
  resolvedThinkingEffort?: string,
  provider = "anthropic"
): Promise<unknown> {
  const body: Record<string, unknown> = {
    model,
    max_tokens: 64000,
    messages: [{ role: "user", content: "hi" }],
    ...clientFields,
  };
  const { effectiveModel } = applyClaudeEffortVariant({
    provider,
    effectiveModel: model,
    body,
    sourceFormat,
  });
  const sent = await prepareUpstreamBody({
    translatedBody: translateRequest(
      sourceFormat,
      FORMATS.CLAUDE,
      effectiveModel,
      body,
      true,
      null,
      provider
    ),
    modelToCall: effectiveModel,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    resolvedThinkingEffort,
    rawBody: body,
  });
  assert.deepEqual(sent.thinking, { type: "adaptive" });
  return (sent.output_config as Record<string, unknown> | undefined)?.effort;
}

const budget = (tokens: number) => ({ thinking: { type: "enabled", budget_tokens: tokens } });

test("a budget the client sent alone still becomes the effort", async () => {
  assert.equal(await effortSent(FORMATS.OPENAI, "claude-opus-5", budget(2048)), "medium");
  assert.equal(await effortSent(FORMATS.CLAUDE, "claude-opus-5-6", budget(32000)), "high");
});

test("thinking turned on without a number keeps the model default", async () => {
  // The translator fills in 32000 for Opus 5.6 and 1024 for Haiku 5.5.
  for (const model of ["claude-opus-5-6", "claude-haiku-5-5"]) {
    const effort = await effortSent(FORMATS.OPENAI, model, { thinking: { type: "enabled" } });
    assert.equal(effort, undefined, model);
  }
});

test("a budget does not replace the effort named in the same request", async () => {
  for (const [model, named, tokens] of [
    ["claude-opus-5", { reasoning_effort: "high" }, 2048],
    ["claude-opus-5-6", { reasoning_effort: "low" }, 32000],
    ["claude-opus-5", { thinkingLevel: "high" }, 2048],
  ] as const) {
    const effort = await effortSent(FORMATS.OPENAI, model, { ...budget(tokens), ...named });
    assert.equal(effort, undefined, JSON.stringify(named));
  }
});

test("a budget does not replace the effort named in the model id", async () => {
  assert.equal(await effortSent(FORMATS.CLAUDE, "claude-opus-5-high", budget(2048)), undefined);
  assert.equal(await effortSent(FORMATS.CLAUDE, "claude-opus-5-6-low", budget(32000)), undefined);
  // The catalog can split the suffix earlier and pass the level on separately.
  assert.equal(await effortSent(FORMATS.CLAUDE, "claude-opus-5", budget(2048), "high"), undefined);
});

test("a budget shrunk to fit under max_tokens keeps the level the client asked for", async () => {
  // 128000 is the output cap: 120000 for the answer leaves 8000 of the 32000 asked for.
  const fields = { ...budget(32000), max_tokens: 120000 };
  const effort = await effortSent(FORMATS.OPENAI, "claude-opus-5", fields, undefined, "claude");
  assert.equal(effort, "high");
});

test("a budget the operator set wins over the number the client sent", async () => {
  setThinkingBudgetConfig({ ...DEFAULT_THINKING_CONFIG, mode: "custom", customBudget: 2048 });
  try {
    assert.equal(await effortSent(FORMATS.OPENAI, "claude-opus-5", budget(32000)), "medium");
  } finally {
    setThinkingBudgetConfig(DEFAULT_THINKING_CONFIG);
  }
});
