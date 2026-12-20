import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripRuleEffortFieldsForChat } from "../../open-sse/translator/helpers/reasoningRuleFields.ts";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-rule-chat-fields-"));
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");

test.after(async () => {
  core.resetDbInstance();
  await cleanupTempDataDir(dataDir);
});

const directive = {
  id: "rule-fields",
  effortMode: "force",
  targetEffort: "high",
  budgetAction: "preserve",
};

function translate(
  target: string,
  body: Record<string, unknown>,
  model = "gpt-5.5",
  provider = "openai"
) {
  return translateRequest("openai", target, model, body, false, null, provider) as Record<
    string,
    unknown
  >;
}

function input() {
  return {
    messages: [{ role: "user", content: "Reply ok" }],
    _omnirouteReasoningRule: { ...directive },
  };
}

test("Chat cleanup removes effort-only fields without mutating input", () => {
  const source = {
    reasoning_effort: "max",
    reasoning: { effort: "max" },
    output_config: { effort: "max" },
  };
  const before = structuredClone(source);
  assert.deepEqual(stripRuleEffortFieldsForChat(source), { reasoning_effort: "max" });
  assert.deepEqual(source, before);
});

test("Chat cleanup preserves structured output, budgets, and existing reasoning options", () => {
  const format = { type: "json_schema", schema: { type: "object" } };
  const source = {
    reasoning_effort: "high",
    reasoning: { effort: "high", summary: "auto", budget_tokens: 2048 },
    output_config: { effort: "high", format, task_budget: { type: "tokens", total: 2048 } },
  };
  const before = structuredClone(source);
  const result = stripRuleEffortFieldsForChat(source);
  assert.deepEqual(result.output_config, { format, task_budget: { type: "tokens", total: 2048 } });
  assert.deepEqual(result.reasoning, source.reasoning);
  assert.deepEqual(source, before);
});

test("cleanup leaves non-object options unchanged", () => {
  for (const value of [null, false, "provider-option", []]) {
    const source = { output_config: value, reasoning: value };
    assert.deepEqual(stripRuleEffortFieldsForChat(source), source);
  }
});

for (const model of ["gpt-5.5", "gpt-6.1-sol"]) {
  test(`effort rules preserve pre-existing Chat to Responses summary policy for ${model}`, () => {
    const result = translate("openai-responses", input(), model);
    assert.deepEqual(result.reasoning, { effort: "high" });
    assert.equal(result.include, undefined);
    assert.equal(result._omnirouteSkipReasoningSummaryDefault, undefined);
    assert.equal(result.output_config, undefined);
  });
}

test("effort rule still permits Codex executor summary defaults", () => {
  const model = "gpt-6.1-sol";
  const translated = translate("openai-responses", input(), model, "codex");
  const wire = new CodexExecutor().transformRequest(model, translated, false, {
    requestEndpointPath: "/responses",
    providerSpecificData: {},
  }) as Record<string, unknown>;
  assert.equal((wire.reasoning as Record<string, unknown>).summary, "auto");
  assert.deepEqual(wire.include, ["reasoning.encrypted_content"]);
  assert.equal(wire._omnirouteSkipReasoningSummaryDefault, undefined);
});

test("explicit Responses summary and include survive a forced rule", () => {
  const result = translate("openai-responses", {
    ...input(),
    reasoning: { effort: "low", summary: "concise" },
    include: ["reasoning.encrypted_content"],
  });
  assert.deepEqual(result.reasoning, { effort: "high", summary: "concise" });
  assert.deepEqual(result.include, ["reasoning.encrypted_content"]);
});

test("requests without an effort rule retain existing Chat extensions", () => {
  const source = {
    messages: [{ role: "user", content: "Reply ok" }],
    reasoning_effort: "high",
    reasoning: { effort: "high" },
    output_config: { effort: "high" },
  };
  const result = translate("openai", source);
  assert.deepEqual(result.reasoning, source.reasoning);
  assert.deepEqual(result.output_config, source.output_config);
});

test("forced Chat cleanup preserves caller structured output and nested summary", () => {
  const format = { type: "json_schema", schema: { type: "object" } };
  const source = {
    ...input(),
    reasoning: { effort: "low", summary: "auto" },
    output_config: { format },
  };
  const before = structuredClone(source);
  const result = translate("openai", source);
  assert.equal(result.reasoning_effort, "high");
  assert.deepEqual(result.reasoning, { effort: "high", summary: "auto" });
  assert.deepEqual(result.output_config, { format });
  assert.deepEqual(source, before);
});

for (const effortMode of ["inherit", "default"]) {
  test(`${effortMode} without an effective effort leaves Chat extension fields intact`, () => {
    const source = {
      ...input(),
      reasoning_effort: "high",
      reasoning: { effort: "high" },
      output_config: { effort: "high" },
      _omnirouteReasoningRule: {
        ...directive,
        effortMode,
        targetEffort: effortMode === "inherit" ? "high" : null,
      },
    };
    const result = translate("openai", source);
    assert.deepEqual(result.reasoning, source.reasoning);
    assert.deepEqual(result.output_config, source.output_config);
  });
}
