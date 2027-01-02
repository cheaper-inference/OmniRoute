import assert from "node:assert/strict";
import test from "node:test";
import { parseMonthUsage } from "../../open-sse/services/usage/xiaomi-mimo.ts";

function parseItems(items: unknown) {
  return parseMonthUsage({ data: { monthUsage: { items } } });
}

const name = "month_total_token";

test("monthly credits skip malformed and unrelated usage entries", () => {
  assert.deepEqual(
    parseItems([
      null,
      "bad",
      [],
      { name: "daily", used: 1, limit: 10 },
      { name, used: "7", limit: "40" },
    ]),
    { used: 7, total: 40 }
  );
});

test("monthly credits clamp negative usage to zero", () => {
  assert.deepEqual(parseItems([{ name, used: -4, limit: 10 }]), { used: 0, total: 10 });
});

test("monthly credits require an array and a positive limit on the first match", () => {
  assert.equal(parseItems({ name, used: 1, limit: 10 }), null);
  assert.equal(parseItems([{ name, used: 1 }]), null);
  assert.equal(
    parseItems([
      { name, used: 1, limit: 0 },
      { name, used: 2, limit: 5 },
    ]),
    null
  );
});
