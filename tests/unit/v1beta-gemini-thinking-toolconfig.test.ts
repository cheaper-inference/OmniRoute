// /v1beta/models/{m}:generateContent dropped `generationConfig.thinkingConfig` and `toolConfig`,
// so a Gemini-native client could neither set its reasoning level nor forbid or force tool calls:
// the translator rebuilds both from `reasoning_effort` / `tool_choice`, which the converter never set.
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

const MODEL = "gemini/gemini-2.5-flash";
const contents = [{ role: "user", parts: [{ text: "go" }] }];
const tools = [{ functionDeclarations: [{ name: "lookup", description: "d" }] }];

function convert(body: Record<string, unknown>) {
  return convertGeminiToInternal({ contents, ...body } as never, MODEL, false) as Record<
    string,
    unknown
  >;
}
const thinking = (thinkingConfig: unknown) => convert({ generationConfig: { thinkingConfig } });
const mode = (functionCallingConfig: unknown, withTools = true) =>
  convert({ ...(withTools ? { tools } : {}), toolConfig: { functionCallingConfig } });

for (const level of ["low", "medium", "high"]) {
  test(`thinkingLevel ${level} becomes reasoning_effort ${level}`, () => {
    assert.equal(thinking({ thinkingLevel: level }).reasoning_effort, level);
  });
}

test("thinkingLevel is read case-insensitively and wins over thinkingBudget", () => {
  assert.equal(thinking({ thinkingLevel: "HIGH", thinkingBudget: 0 }).reasoning_effort, "high");
});

test("thinkingBudget maps to an effort tier", () => {
  const effort = (thinkingBudget: number) => thinking({ thinkingBudget }).reasoning_effort;
  assert.equal(effort(1024), "low");
  assert.equal(effort(8192), "medium");
  assert.equal(effort(24576), "high");
});

test("an unusable thinkingConfig sets no reasoning_effort", () => {
  for (const value of [undefined, null, {}, { thinkingLevel: 3 }]) {
    assert.equal("reasoning_effort" in thinking(value), false, JSON.stringify(value));
  }
  // -1 is Gemini's dynamic budget: keep the model default.
  assert.equal("reasoning_effort" in thinking({ thinkingBudget: -1 }), false);
  assert.equal("reasoning_effort" in convert({}), false);
});

test("the carried reasoning_effort reaches a Gemini upstream as a thinking budget", () => {
  const upstream = openaiToGeminiRequest(
    "gemini-2.5-flash",
    thinking({ thinkingLevel: "none" }),
    false
  );
  assert.equal(
    (upstream as { generationConfig: { thinkingConfig?: { thinkingBudget?: number } } })
      .generationConfig.thinkingConfig?.thinkingBudget,
    0
  );
});

// One Gemini thinking rule serves /v1beta: the shared helper from #22518 (applyThinkingConfig).
// A budget up to 2,048 is low, up to 16,384 medium, above that high; minimal becomes low;
// a zero budget sets no effort.
test("/v1beta maps thinkingConfig with the shared Gemini thinking rule", () => {
  const effort = (thinkingConfig: unknown) => thinking(thinkingConfig).reasoning_effort;
  assert.deepEqual(
    {
      budget2048: effort({ thinkingBudget: 2048 }),
      budget2049: effort({ thinkingBudget: 2049 }),
      budget16384: effort({ thinkingBudget: 16384 }),
      budget16385: effort({ thinkingBudget: 16385 }),
      minimal: effort({ thinkingLevel: "minimal" }),
      zeroBudgetSetsEffort: "reasoning_effort" in thinking({ thinkingBudget: 0 }),
    },
    {
      budget2048: "low",
      budget2049: "medium",
      budget16384: "medium",
      budget16385: "high",
      minimal: "low",
      zeroBudgetSetsEffort: false,
    }
  );
});

test("toolConfig mode NONE becomes tool_choice none", () => {
  assert.equal(mode({ mode: "NONE" }).tool_choice, "none");
});

test("toolConfig mode ANY becomes tool_choice required, or the one allowed function", () => {
  assert.equal(mode({ mode: "ANY" }).tool_choice, "required");
  assert.deepEqual(mode({ mode: "ANY", allowedFunctionNames: ["lookup"] }).tool_choice, {
    type: "function",
    function: { name: "lookup" },
  });
});

test("toolConfig mode AUTO becomes tool_choice auto; VALIDATED or a bad value sets none", () => {
  assert.equal(mode({ mode: "AUTO" }).tool_choice, "auto");
  for (const value of [{ mode: "VALIDATED" }, { mode: 1 }, {}, null]) {
    assert.equal("tool_choice" in mode(value), false, JSON.stringify(value));
  }
  assert.equal("tool_choice" in convert({ tools }), false);
});

test("tool_choice is not set when the request declares no function tool", () => {
  assert.equal("tool_choice" in mode({ mode: "NONE" }, false), false);
});

test("the carried tool_choice reaches a Gemini upstream as a toolConfig mode", () => {
  const upstream = openaiToGeminiRequest("gemini-2.5-flash", mode({ mode: "NONE" }), false);
  assert.equal(
    (upstream as { toolConfig?: { functionCallingConfig?: { mode?: string } } }).toolConfig
      ?.functionCallingConfig?.mode,
    "NONE"
  );
});
