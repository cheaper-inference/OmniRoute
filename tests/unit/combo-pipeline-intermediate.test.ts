import assert from "node:assert/strict";
import test from "node:test";

import { handlePipelineChat } from "../../open-sse/services/pipeline.ts";

for (const [body, reason] of [
  ["unexpected upstream body", "an unparseable body"],
  [JSON.stringify({ choices: [{ message: { content: "  " } }] }), "empty output"],
]) {
  test("pipeline stops when an intermediate model returns " + reason, async () => {
    const calls: string[] = [];
    const response = await handlePipelineChat({
      body: { messages: [{ role: "user", content: "hello" }] },
      steps: [{ model: "provider/first" }, { model: "provider/last" }],
      handleSingleModel: async (_, model) => {
        calls.push(model);
        return new Response(body);
      },
      log: { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} },
    });
    assert.deepEqual(calls, ["provider/first"]);
    assert.equal(response.status, 502);
    const error = await response.text();
    assert.ok(error.includes("Pipeline step 1 (provider/first) returned " + reason));
    assert.ok(!error.includes("unexpected upstream body"));
  });
}
