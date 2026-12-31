// An upstream that caps how many messages a request holds answers 400 with
// "List should have at most N items after validation, not M". The cap belongs to that upstream,
// so three targets that share it must not stop the combo before a target that accepts the list.
import test from "node:test";
import assert from "node:assert/strict";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { buildContextBudgetResponse } =
  await import("../../open-sse/services/combo/budgetExhaustion.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const CAP = "List should have at most 500 items after validation, not 644";
const MESSAGE_CAP = `Invalid request parameter 'messages': ${CAP}`;
const DOWN = "Service unavailable";
const FOUR = ["gateway/a", "gateway/b", "gateway/c", "other/d"];

test.afterEach(() => {
  clearAllModelLockouts();
  resetAllCircuitBreakers();
});

test.after(() => {
  resetDbInstance();
});

async function runCombo(
  models: string[],
  failing: string[],
  error: string | string[] | Record<string, unknown>,
  config: Record<string, unknown> = {},
  strategy = "priority",
  fallbackOnlyOnQuotaExhaustion = false
) {
  const calls: string[] = [];
  const combo = {
    name: "message-count-cap",
    strategy,
    models: models.map((model) => ({ model, fallbackOnlyOnQuotaExhaustion })),
    config: { maxRetries: 0, retryDelayMs: 0, ...config },
  };
  const refusal = (call: number) => {
    const message = Array.isArray(error) ? error[call] : error;
    return typeof message === "string"
      ? { error: { message, type: "invalid_request_error" } }
      : message;
  };
  const response = await handleComboChat({
    body: { model: "test", messages: [{ role: "user", content: "hi" }] },
    combo,
    allCombos: [combo],
    settings: {},
    log: { info() {}, warn() {}, debug() {}, error() {} },
    isModelAvailable: async () => true,
    handleSingleModel: async (_body: unknown, model: string) => {
      calls.push(model);
      return failing.includes(model)
        ? Response.json(refusal(calls.length - 1), {
            status: Array.isArray(error) && error[calls.length - 1] === DOWN ? 503 : 400,
          })
        : Response.json({ model });
    },
  });
  return { calls, status: response.status, text: await response.text() };
}

const validationDetail = (field: string) => ({
  detail: [{ type: "too_long", loc: ["body", field], msg: CAP, input: [] }],
});

for (const [name, error] of [
  ["messages", MESSAGE_CAP],
  ["input", `body.input: ${CAP}`],
  ["a validation detail that names messages", validationDetail("messages")],
] as const) {
  test(`the combo reaches the fourth target after three share a cap on ${name}`, async () => {
    const { calls, status } = await runCombo(FOUR, FOUR.slice(0, 3), error);
    assert.deepEqual(calls, FOUR);
    assert.equal(status, 200);
  });
}

for (const error of [
  "Invalid request parameter 'tools': List should have at most 128 items after validation, not 150",
  "Invalid request parameter 'stop': List should have at most 4 items after validation, not 6",
  "body.messages.0.content: List should have at most 20 items after validation, not 24",
  "List should have at most 500 items after validation, not 644",
  "Invalid request parameter 'messages': List should have at least 1 item after validation, not 0",
  "Function call turn must come immediately after a user turn",
]) {
  test(`three identical answers still stop the combo and show the cause: ${error}`, async () => {
    const { calls, status, text } = await runCombo(FOUR, FOUR.slice(0, 3), error);
    assert.deepEqual(calls, FOUR.slice(0, 3));
    assert.equal(status, 400);
    assert.ok(text.includes(error), text);
  });
}

test("a target with a smaller context window is still tried after a message cap", async () => {
  const models = ["openai/gpt-4.1", "openai/gpt-4o"];
  const { calls, status } = await runCombo(models, models.slice(0, 1), MESSAGE_CAP);
  assert.deepEqual(calls, models);
  assert.equal(status, 200);
});

// The status decides whether the server still tries the global fallback model (only on 502/503),
// so the reason goes into the text and the status stays what it was.
const SIX = [...FOUR, "other/e", "other/f"];
const OTHER_CAP = MESSAGE_CAP.replace("500", "100");
const GENERIC = "Maximum combo retry limit reached";

const EQUAL = [MESSAGE_CAP, MESSAGE_CAP, MESSAGE_CAP, MESSAGE_CAP];
const HEDGING = { zeroLatencyOptimizationsEnabled: true, hedging: true, hedgeDelayMs: 5000 };

for (const [name, strategy, errors, config, expectedStatus] of [
  ["equal refusals", "priority", EQUAL, {}, 400],
  ["three equal refusals and another", "priority", [...EQUAL.slice(1), OTHER_CAP], {}, 400],
  ["different caps", "priority", [OTHER_CAP, MESSAGE_CAP, OTHER_CAP, MESSAGE_CAP], {}, 503],
  ["equal refusals with hedging on", "priority", EQUAL, HEDGING, 503],
  ["equal refusals", "round-robin", EQUAL, {}, 503],
] as const) {
  test(`${strategy}, ${name}: running out of attempts answers ${expectedStatus} with the cause`, async () => {
    const { calls, status, text } = await runCombo(
      SIX,
      SIX,
      [...errors],
      { maxGlobalAttempts: 4, ...config },
      strategy
    );
    assert.equal(calls.length, 4);
    assert.equal(status, expectedStatus);
    const { message } = JSON.parse(text).error;
    assert.match(
      message,
      /messages: List should have at most (?:100|500) items after validation, not 644/
    );
    assert.equal(message.startsWith(GENERIC), expectedStatus === 503, message);
  });
}

test("a message cap on the last target does not hide that an earlier one was down", async () => {
  const models = ["gateway/a", "other/b"];
  const { calls, status } = await runCombo(models, models, [DOWN, MESSAGE_CAP]);
  assert.deepEqual(calls, models);
  assert.equal(status, 502);
});

test("a target that falls back only on spent quota still ends the combo on a message cap", async () => {
  const { calls, status } = await runCombo(
    FOUR,
    FOUR.slice(0, 1),
    MESSAGE_CAP,
    {},
    "priority",
    true
  );
  assert.deepEqual(calls, FOUR.slice(0, 1));
  assert.equal(status, 400);
});

test("a mix of causes keeps the generic answer when the attempts run out", async () => {
  const response = buildContextBudgetResponse(
    MESSAGE_CAP,
    [
      { status: 429, error: "Rate limit reached" },
      { status: 400, error: MESSAGE_CAP },
    ],
    {
      poolSize: 2,
      attempted: 2,
      excluded: [],
      attemptOrder: [],
      terminalReason: "max_attempts_exceeded",
    }
  );
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error.message, GENERIC);
});
