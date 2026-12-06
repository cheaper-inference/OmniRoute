import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("gemini-web-effort-route");
const { GeminiWebExecutor } = await import("../../open-sse/executors/gemini-web.ts");
const { getThinkingBudgetConfig, setThinkingBudgetConfig, ThinkingMode } =
  await import("../../open-sse/services/thinkingBudget.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { POST: postMessages } = await import("../../src/app/api/v1/messages/route.ts");
const { setModelCapabilityOverride, removeModelCapabilityOverride } =
  await import("../../src/lib/db/modelCapabilityOverrides.ts");
const originalExecute = GeminiWebExecutor.prototype.execute;
const originalThinkingConfig = getThinkingBudgetConfig();
const dispatched: Array<{ model: string; effort: unknown }> = [];
let outbound = 0;

const fullModel = "gemini-web/gemini-4-hydrogen";
const aliasModel = "gweb/gemini-4-hydrogen";

test.before(async () => {
  await harness.seedConnection("gemini-web", { apiKey: "fixture-only" });
  globalThis.fetch = async () => {
    outbound += 1;
    throw new Error("This local route test does not allow network access");
  };
  GeminiWebExecutor.prototype.execute = async (input) => {
    dispatched.push({ model: input.model, effort: input.body.reasoning_effort });
    return {
      response: harness.buildOpenAIResponse("Local fixture answer", input.model),
      url: "https://fixture.invalid",
      headers: {},
      transformedBody: input.body,
    };
  };
});

test.beforeEach(() => {
  dispatched.length = 0;
  setThinkingBudgetConfig({ mode: ThinkingMode.PASSTHROUGH });
});

test.after(async () => {
  GeminiWebExecutor.prototype.execute = originalExecute;
  setThinkingBudgetConfig(originalThinkingConfig);
  await harness.cleanup();
  assert.equal(outbound, 0);
});

function sendChat(model: string, effort?: string, authKey?: string): Promise<Response> {
  return POST(
    harness.buildRequest({
      authKey,
      body: {
        model,
        stream: false,
        messages: [{ role: "user", content: "Give a short answer to the fixture question." }],
        ...(effort === undefined ? {} : { reasoning_effort: effort }),
      },
    })
  );
}

async function assertEffortRejection(response: Response) {
  const payload = (await response.json()) as {
    error?: { code: string; type: string; message: string };
  };
  assert.equal(response.status, 400);
  assert.equal(payload.error?.type, "invalid_request_error");
  assert.equal(payload.error?.code, "unsupported_control_for_provider");
  assert.match(payload.error?.message ?? "", /Gemini Web/);
  assert.deepEqual(dispatched, [], "The rejected request reached the provider executor");
}

for (const model of [aliasModel, fullModel]) {
  for (const effort of ["xhigh", "max"]) {
    test(`rejects ${effort} before dispatch on ${model}`, async () => {
      await assertEffortRejection(await sendChat(model, effort));
    });
  }
}

test("rejects an unavailable effort on the selected Gemini Web combo target", async () => {
  await harness.combosDb.createCombo({
    name: "gemini-web-effort-fixture",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: [aliasModel],
  });
  await assertEffortRejection(await sendChat("gemini-web-effort-fixture", "xhigh"));
});

test("omitted effort and existing low/minimal requests still reach the selected model", async () => {
  for (const effort of [undefined, "low", "minimal"]) {
    const response = await sendChat(aliasModel, effort);
    assert.equal(response.status, 200);
    await response.text();
  }
  assert.equal(dispatched.length, 3);
  assert.ok(dispatched.every(({ model }) => model === "gemini-4-hydrogen"));
});

test("the operator's automatic strip mode still discards xhigh", async () => {
  setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
  const response = await sendChat(aliasModel, "xhigh");
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dispatched, [{ model: "gemini-4-hydrogen", effort: undefined }]);
});

async function createForcedEffortKey(targetEffort: "none" | "xhigh") {
  const key = await harness.seedApiKey();
  await harness.reasoningRulesDb.createReasoningRoutingRule({
    name: `Force ${targetEffort} for Gemini Web`,
    description: "Fixture rule",
    scope: "apiKey",
    apiKeyId: key.id,
    comboId: null,
    connectionId: null,
    modelPattern: "*gemini-4-hydrogen",
    sourceEffort: "any",
    requestTags: [],
    tagMatchMode: "any",
    effortMode: "force",
    targetEffort,
    targetKind: "keep",
    targetModel: null,
    targetComboId: null,
    budgetAction: targetEffort === "none" ? "remove" : "preserve",
    budgetTokens: null,
    priority: 0,
    enabled: true,
  });
  return key.key;
}

test("an API key's explicit force-none rule still wins over xhigh", async () => {
  const key = await createForcedEffortKey("none");
  const response = await sendChat(fullModel, "xhigh", key);
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dispatched, [{ model: "gemini-4-hydrogen", effort: "none" }]);
});

function sendMessages(effort: "max" | "low", directive?: "low" | "max"): Promise<Response> {
  return postMessages(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      body: {
        model: fullModel,
        stream: false,
        max_tokens: 32,
        messages: [
          ...(directive
            ? [{ role: "system", content: "", output_config: { effort: directive } }]
            : []),
          { role: "user", content: "Give a short answer to the fixture question." },
        ],
        output_config: { effort },
      },
    })
  );
}

function declareThinkingEfforts(t: TestContext): void {
  assert.equal(
    setModelCapabilityOverride(fullModel, "reasoning_efforts", ["low", "high", "xhigh"]),
    true
  );
  t.after(() => {
    removeModelCapabilityOverride(fullModel, "reasoning_efforts");
  });
}

test("rejects native Messages max effort before dispatch", async () => {
  await assertEffortRejection(await sendMessages("max"));
});

test("native Messages requests with low effort still dispatch", async () => {
  const response = await sendMessages("low");
  assert.equal(response.status, 200);
  await response.text();
  assert.equal(dispatched.length, 1);
});

test("a native Messages turn directive can replace top-level max with low", async () => {
  const response = await sendMessages("max", "low");
  assert.equal(response.status, 200);
  await response.text();
  assert.equal(dispatched.length, 1);
});

test("rejects xhigh produced by a custom budget, even with a supported client effort", async (t) => {
  declareThinkingEfforts(t);
  setThinkingBudgetConfig({ mode: ThinkingMode.CUSTOM, customBudget: 131072 });
  await assertEffortRejection(await sendChat(fullModel, "low"));
});

test("a custom budget that lowers max to low still dispatches", async (t) => {
  declareThinkingEfforts(t);
  setThinkingBudgetConfig({ mode: ThinkingMode.CUSTOM, customBudget: 1024 });
  const response = await sendChat(fullModel, "max");
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dispatched, [{ model: "gemini-4-hydrogen", effort: "low" }]);
});

test("rejects xhigh restored by a routing rule after automatic strip mode", async (t) => {
  declareThinkingEfforts(t);
  setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
  const key = await createForcedEffortKey("xhigh");
  await assertEffortRejection(await sendChat(fullModel, "low", key));
});
