/**
 * tests/unit/combo-execution-candidate-lifecycle.test.ts
 *
 * The execution-candidate registry is only useful if its token travels the real path: allocated
 * in the auto strategy, carried through the target pipeline, and released once the attempt loop
 * finishes. A break anywhere in that chain leaks a bucket per request and no unit test notices,
 * so this drives a real auto combo through the chat pipeline and watches the registry.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-candidate-lifecycle");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, resetStorage, seedConnection } =
  harness;

const { __clearExecutionCandidatesForTests, __executionCandidateRefsForTests } =
  await import("../../open-sse/services/combo/autoStrategy.ts");

function body(model: string) {
  return {
    model,
    stream: false,
    messages: [{ role: "user", content: `synthetic ${crypto.randomUUID()}` }],
  };
}

test.beforeEach(async () => {
  __clearExecutionCandidatesForTests();
  await resetStorage();
});

test("an auto combo releases its candidate bucket when the request finishes", async () => {
  await seedConnection("openai", { apiKey: "sk-candidate-openai" });
  await seedConnection("claude", { apiKey: "sk-candidate-claude" });
  await combosDb.createCombo({
    name: "candidate-lifecycle",
    strategy: "auto",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4o-mini", "claude/claude-sonnet-4-6"],
  });
  globalThis.fetch = async () => buildOpenAIResponse("ok", "gpt-4o-mini");

  const response = await handleChat(buildRequest({ body: body("candidate-lifecycle") }));
  await response.text();
  assert.equal(response.status, 200);

  assert.equal(
    __executionCandidateRefsForTests(),
    0,
    "the finished execution must not leave its candidates registered"
  );
});

test("an auto combo that answers with an early response releases its bucket too", async () => {
  // No connections at all: the auto strategy answers 404/429 before any attempt runs.
  await combosDb.createCombo({
    name: "candidate-early",
    strategy: "auto",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4o-mini"],
  });

  const response = await handleChat(buildRequest({ body: body("candidate-early") }));
  await response.text();
  assert.notEqual(response.status, 200, "no eligible provider, so this is an early answer");

  assert.equal(
    __executionCandidateRefsForTests(),
    0,
    "an early response must not strand the execution's candidates"
  );
});

test("a resolution error after registration releases only the failed execution", async () => {
  await seedConnection("openai", { apiKey: "synthetic-resolution-a" });
  await seedConnection("claude", { apiKey: "synthetic-resolution-b" });
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const {
    nextExecutionCandidateToken,
    _registerExecutionCandidates,
    _unregisterExecutionCandidates,
  } = await import("../../open-sse/services/combo/autoStrategy.ts");
  const otherToken = nextExecutionCandidateToken(true);
  _registerExecutionCandidates([{ executionKey: "unrelated", stepId: "other" }], otherToken);
  const baseline = __executionCandidateRefsForTests();
  let entered = false;
  try {
    await assert.rejects(
      handleComboChat({
        body: body("candidate-resolution"),
        combo: {
          name: "candidate-resolution",
          strategy: "auto",
          config: { maxRetries: 0, retryDelayMs: 0 },
          models: ["openai/gpt-4o-mini", "claude/claude-sonnet-4-6"],
        },
        settings: null,
        allCombos: null,
        isModelAvailable: async () => true,
        log: {
          info: (_tag, message) => {
            if (message.startsWith("Auto selection:")) {
              assert.ok(__executionCandidateRefsForTests() > baseline);
              entered = true;
              throw new Error("synthetic resolution failure");
            }
          },
          warn: () => {},
          error: () => {},
          debug: () => {},
        },
        handleSingleModel: async () => assert.fail("resolution must fail before dispatch"),
      }),
      /synthetic resolution failure/
    );
    assert.equal(entered, true, "the injected failure must follow nonempty registration");
    assert.equal(__executionCandidateRefsForTests(), baseline);
  } finally {
    _unregisterExecutionCandidates([otherToken]);
  }
});
