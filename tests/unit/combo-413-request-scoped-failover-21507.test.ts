/**
 * Tests for #21507: an upstream HTTP 413 is a request-scoped failure, so a combo
 * fails over to the next target instead of stopping on the first one.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { isComboRequestScopedFailure } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");

test("#21507: isComboRequestScopedFailure classifies HTTP 413 as request-scoped", () => {
  const res413 = new Response(JSON.stringify({ error: { message: "Request too large" } }), {
    status: 413,
    headers: { "Content-Type": "application/json" },
  });
  assert.equal(isComboRequestScopedFailure(res413, "Request too large"), true);
});

test("#21507: 413 response in combo cleanly falls over to next candidate target", async () => {
  const combo = {
    id: "combo-413-failover",
    name: "combo-413-failover",
    models: ["mock-provider/model-small", "mock-provider/model-large"],
    strategy: "priority",
  };

  let firstAttemptDone = false;
  let secondAttemptDone = false;

  const mockHandleSingleModel = async (
    _body: unknown,
    modelStr: string,
    _target: unknown
  ): Promise<Response> => {
    if (modelStr.includes("model-small")) {
      firstAttemptDone = true;
      return new Response(
        JSON.stringify({
          error: {
            message:
              "Request too large for model in service tier on_demand on input tokens per minute (ITPM): Limit 7000, Requested 10240",
            type: "invalid_request_error",
          },
        }),
        { status: 413, headers: { "Content-Type": "application/json" } }
      );
    }
    secondAttemptDone = true;
    return new Response(
      JSON.stringify({
        choices: [{ message: { role: "assistant", content: "Success from larger model" } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  const result = await handleComboChat({
    combo,
    body: { messages: [{ role: "user", content: "test" }] },
    handleSingleModel: mockHandleSingleModel,
    allCombosData: [combo],
    log: { info: () => {}, warn: () => {}, debug: () => {}, error: () => {} },
  });

  assert.equal(firstAttemptDone, true, "First target should have been attempted");
  assert.equal(secondAttemptDone, true, "Second target should have succeeded via failover");
  assert.equal(result.status, 200);
  const data = await result.json();
  assert.equal(data.choices[0].message.content, "Success from larger model");
});
