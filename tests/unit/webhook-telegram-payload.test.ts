import assert from "node:assert/strict";
import { test } from "node:test";
import { buildTelegramPayload } from "../../src/lib/webhooks/integrations/telegram.ts";

function details(data: Record<string, unknown>) {
  return buildTelegramPayload("request.failed", data, "group").text.split("\n").slice(1, -1);
}

test("preserves field order, escaped account spacing and zero-valued metrics", () => {
  assert.deepEqual(
    details({
      model: "m",
      provider: "p",
      account: " a_b ",
      accountId: "ignored",
      combo: "c",
      latencyMs: 0,
      fallbackCount: 0,
      error: "[x]",
    }),
    [
      "Model: `m`",
      "Provider: `p`",
      "Account: ` a\\_b `",
      "Combo: `c`",
      "Latency: `0ms`",
      "Fallbacks: `0`",
      "Error: `\\[x\\]`",
    ]
  );
});
test("trims fallback IDs before shortening and escaping and omits invalid metrics", () => {
  assert.deepEqual(
    details({ account: "  ", accountId: "  a_b123456  ", latencyMs: Infinity, fallbackCount: NaN }),
    ["Account: `Account #a\\_b123`"]
  );
  assert.deepEqual(details({ accountId: " ", latencyMs: "0", fallbackCount: null }), []);
});
