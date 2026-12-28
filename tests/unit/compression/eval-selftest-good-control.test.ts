import assert from "node:assert/strict";
import { test } from "node:test";

import { CONTROL_PAIR, runSelfTest } from "../../../open-sse/services/compression/eval/judge.ts";
import type { ModelClient } from "../../../open-sse/services/compression/eval/types.ts";

for (const [reply, verdict] of [
  ["VERDICT: MATERIALLY_DIFFERS", "materially-differs"],
  ["Unable to decide", "unparseable"],
] as const) {
  test(`self-test rejects a ${verdict} verdict on the good control even when degradation is detected`, async () => {
    const client: ModelClient = {
      async complete(_model, messages) {
        const prompt = messages.find((message) => message.role === "user")?.content ?? "";
        if (prompt.includes(CONTROL_PAIR.degraded)) return { text: "VERDICT: MATERIALLY_DIFFERS" };
        assert.ok(prompt.includes(CONTROL_PAIR.good));
        return { text: reply };
      },
    };

    const result = await runSelfTest(client, "fixture-judge");
    assert.equal(result.passed, false);
    assert.match(result.detail, /known-good/);
    assert.ok(result.detail.includes(verdict), result.detail);
  });
}
