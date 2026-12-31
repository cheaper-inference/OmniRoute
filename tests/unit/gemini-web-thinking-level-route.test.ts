import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// #22415: the level a client asks for, from the public endpoints to the Gemini Web executor.
const OPTION = "OMNIROUTE_GEMINI_WEB_THINKING_LEVELS_ENABLED";

const harness = await createChatPipelineHarness("gemini-web-thinking-level-route");
const { GeminiWebExecutor } = await import("../../open-sse/executors/gemini-web.ts");
const { resolveGeminiWebThinkingRequest } =
  await import("../../open-sse/executors/gemini-web/capabilities.ts");
const { getThinkingBudgetConfig, setThinkingBudgetConfig, ThinkingMode } =
  await import("../../open-sse/services/thinkingBudget.ts");
const { clearPayloadRulesConfigOverride, setPayloadRulesConfig } =
  await import("../../open-sse/services/payloadRules.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { POST: postMessages } = await import("../../src/app/api/v1/messages/route.ts");

const originalExecute = GeminiWebExecutor.prototype.execute;
const originalThinkingConfig = getThinkingBudgetConfig();
const originalOption = process.env[OPTION];
const received: Array<{ model: string; body: Record<string, unknown> }> = [];
const ALIASES = ["gweb/gemini-4-hydrogen", "gemini-web/gemini-4-hydrogen"];

test.before(async () => {
  await harness.seedConnection("gemini-web", { apiKey: "fixture-only" });
  globalThis.fetch = async () => {
    throw new Error("This local route test does not allow network access");
  };
  GeminiWebExecutor.prototype.execute = async (input) => {
    received.push({ model: input.model, body: input.body as Record<string, unknown> });
    return {
      response: harness.buildOpenAIResponse("Local fixture answer", input.model),
      url: "https://fixture.invalid",
      headers: {},
      transformedBody: input.body,
    };
  };
});

test.beforeEach(() => {
  received.length = 0;
  process.env[OPTION] = "1";
  setThinkingBudgetConfig({ mode: ThinkingMode.PASSTHROUGH });
});

test.after(async () => {
  GeminiWebExecutor.prototype.execute = originalExecute;
  setThinkingBudgetConfig(originalThinkingConfig);
  if (originalOption === undefined) delete process.env[OPTION];
  else process.env[OPTION] = originalOption;
  await harness.cleanup();
});

async function chat(model: string, extra: Record<string, unknown>) {
  const response = await POST(
    harness.buildRequest({
      body: {
        model,
        stream: false,
        messages: [{ role: "user", content: "Give a short answer to the fixture question." }],
        ...extra,
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  await response.text();
}

async function messages(extra: Record<string, unknown>) {
  const response = await postMessages(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      body: {
        model: ALIASES[1],
        stream: false,
        max_tokens: 64000,
        messages: [{ role: "user", content: "Give a short answer to the fixture question." }],
        ...extra,
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  await response.text();
}

function lastLevel() {
  const { body, model } = received.at(-1)!;
  const request = resolveGeminiWebThinkingRequest(body, model);
  return request.kind === "level" ? request.level : request.kind;
}

test("with the option off, a prefixed model keeps answering at the site's own level", async () => {
  delete process.env[OPTION];
  for (const model of ALIASES) {
    for (const extra of [
      { reasoning_effort: "low" },
      { reasoning_effort: "high" },
      { thinkingLevel: "high" },
      { thinking: { type: "enabled", budget_tokens: 24576 } },
    ]) {
      await chat(model, extra);
      assert.equal(lastLevel(), "none", JSON.stringify({ model, extra }));
    }
  }
});

test("with the option on, each effort reaches the executor as its level", async () => {
  for (const model of ALIASES) {
    for (const [effort, level] of [
      ["low", "low"],
      ["medium", "medium"],
      ["high", "high"],
      ["xhigh", "high"],
      ["max", "high"],
      ["none", "none"],
    ]) {
      await chat(model, { reasoning_effort: effort });
      assert.equal(lastLevel(), level, JSON.stringify({ model, effort }));
      assert.equal(received.at(-1)!.model, "gemini-4-hydrogen");
    }
  }
});

test("a request with no effort still reaches the executor without a level", async () => {
  await chat(ALIASES[0], {});
  assert.equal(lastLevel(), "none");
});

test("native Messages efforts and budgets reach the executor as levels", async () => {
  for (const [extra, level] of [
    [{ output_config: { effort: "medium" } }, "medium"],
    [{ output_config: { effort: "max" } }, "high"],
    [{ thinking: { type: "enabled", budget_tokens: 1024 } }, "low"],
    [{ thinking: { type: "enabled", budget_tokens: 32000 } }, "high"],
    [{ thinking: { type: "enabled", budget_tokens: 200000 } }, "high"],
    // Adaptive thinking takes the level the router infers from the size of the request.
    [{ thinking: { type: "adaptive" } }, "low"],
  ] as const) {
    await messages(extra);
    assert.equal(lastLevel(), level, JSON.stringify({ extra, sent: received.at(-1)!.body }));
  }
});

test("a custom budget above every level selects high", async () => {
  setThinkingBudgetConfig({ mode: ThinkingMode.CUSTOM, customBudget: 131072 });
  for (const extra of [{ reasoning_effort: "low" }, { thinkingLevel: "low" }]) {
    await chat(ALIASES[0], extra);
    assert.equal(lastLevel(), "high", JSON.stringify(extra));
  }
});

test("the operator's automatic mode still drops the level", async () => {
  setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
  for (const extra of [{ reasoning_effort: "high" }, { thinkingLevel: "max" }]) {
    await chat(ALIASES[0], extra);
    assert.equal(lastLevel(), "none", JSON.stringify(extra));
  }
});

test("a payload rule that sets the effort wins over every spelling the client sent", async (t: TestContext) => {
  setPayloadRulesConfig({
    override: [
      {
        models: [{ name: "gemini-4-hydrogen", protocol: "openai" }],
        params: { reasoning_effort: "low" },
      },
    ],
  });
  t.after(clearPayloadRulesConfigOverride);
  for (const extra of [
    { reasoning_effort: "xhigh" },
    { thinkingLevel: "high" },
    { thinking: { type: "enabled", budget_tokens: 24576 } },
  ]) {
    await chat(ALIASES[0], extra);
    assert.equal(lastLevel(), "low", JSON.stringify(extra));
  }
});

test("a payload rule that removes the effort leaves the site's own level", async (t: TestContext) => {
  setPayloadRulesConfig({
    filter: [
      {
        models: [{ name: "gemini-4-hydrogen", protocol: "openai" }],
        params: ["reasoning_effort"],
      },
    ],
  });
  t.after(clearPayloadRulesConfigOverride);
  for (const effort of ["low", "xhigh"]) {
    await chat(ALIASES[0], { reasoning_effort: effort });
    assert.equal(lastLevel(), "none", effort);
  }
});

test("a stored answer is never reused for another level", async () => {
  await harness.settingsDb.updateSettings({ semanticCacheEnabled: true });
  for (const effort of ["low", "high"]) {
    await chat(ALIASES[0], { reasoning_effort: effort, temperature: 0 });
  }
  assert.equal(received.length, 2);
  assert.equal(lastLevel(), "high");
});
