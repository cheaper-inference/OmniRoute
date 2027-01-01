import assert from "node:assert/strict";
import test from "node:test";
import { applyMaxTokensRecovery } from "../../open-sse/executors/base/maxTokensRecovery.ts";
import { applyReasoningEffortRecovery } from "../../open-sse/executors/base/reasoningEffortRecovery.ts";

for (const recover of [applyMaxTokensRecovery, applyReasoningEffortRecovery]) {
  test(
    recover.name + " reads only eligible validation errors and preserves the original response",
    async () => {
      for (const [status, body, expectedReads] of [
        [400, {}, 1],
        [422, {}, 1],
        [400, null, 0],
        [422, "raw", 0],
        [200, {}, 0],
        [429, {}, 0],
        [500, {}, 0],
      ] as const) {
        const response = new Response("unrelated", { status });
        const clone = response.clone.bind(response);
        let reads = 0;
        response.clone = () => {
          reads++;
          return clone();
        };
        const result = await recover({
          response,
          body,
          provider: "fixture",
          model: "fixture",
          url: "https://example.invalid",
          fetchOptions: {},
          fetchFn: async () => assert.fail("Unexpected retry"),
        });
        assert.equal(reads, expectedReads);
        assert.equal(result.response, response);
        assert.equal(result.body, body);
        assert.equal(result.retried, false);
        assert.equal(result.attempted, false);
        assert.equal(await response.text(), "unrelated");
      }
    }
  );
}
