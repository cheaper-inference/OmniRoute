/**
 * Regression: a reply without any text must fail its eval case.
 *
 * `readEvalCaseReply()` puts "[No content returned]" where the output goes. That text
 * was graded like an answer, so it passed every case whose pattern matches it, among
 * them two built-in ones: "[Nn]o" finds "No", and a pattern for JSON finds the "[".
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { getSuite, runSuite } from "../../src/lib/evals/evalRunner.ts";
import { readEvalCaseReply } from "../../src/lib/evals/runtime.ts";

const chatReply = (content: unknown) =>
  Response.json({ choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] });

/** Grade a built-in suite whose cases all get the same reply. */
async function gradeSuite(suiteId: string, reply: () => Response) {
  const outputs: Record<string, string> = {};
  const metrics: Record<string, { durationMs: number; error?: string }> = {};
  for (const { id } of getSuite(suiteId)!.cases) {
    const { output, ...rest } = await readEvalCaseReply(reply(), 5);
    outputs[id] = output;
    metrics[id] = rest;
  }
  return runSuite(suiteId, outputs, metrics);
}

for (const suiteId of ["reasoning-logic", "instruction-following"]) {
  test(`${suiteId}: a model that returns no text passes no case`, async () => {
    const run = await gradeSuite(suiteId, () => chatReply(""));

    assert.equal(run.summary.passRate, 0);
    assert.equal(run.summary.failed, 5);
    for (const result of run.results) assert.equal(result.error, "No content returned");
  });
}

test("every shape of a reply without text is an error, and the output says so", async () => {
  const replies = [
    chatReply(null),
    chatReply(" \n"),
    chatReply([{ type: "text", text: "" }]),
    Response.json({ choices: [] }),
    Response.json({ output: [{ type: "reasoning", summary: [] }] }),
    new Response("not json"),
  ];
  for (const reply of replies) {
    assert.deepEqual(await readEvalCaseReply(reply, 5), {
      output: "[No content returned]",
      durationMs: 5,
      error: "No content returned",
    });
  }
});

test("a real answer is still graded by its text", async () => {
  const answer = "No, that does not follow from the two statements.";
  const run = await gradeSuite("reasoning-logic", () => chatReply(answer));
  const syllogism = run.results.find((result) => result.caseId === "reason-01");
  assert.equal(syllogism?.passed, true);
  assert.equal(syllogism?.error, undefined);

  const json = await gradeSuite("instruction-following", () => chatReply('[{"name": "Ada"}]'));
  assert.equal(json.results.find((result) => result.caseId === "instr-01")?.passed, true);
});

test("a failed call keeps its own error", async () => {
  const response = Response.json({ error: { message: "Rate limited" } }, { status: 429 });
  assert.deepEqual(await readEvalCaseReply(response, 5), {
    output: "[ERROR] Rate limited",
    durationMs: 5,
    error: "Rate limited",
  });
});
