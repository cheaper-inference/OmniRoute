import test from "node:test";
import assert from "node:assert/strict";
import { resetDbInstance } from "../../../src/lib/db/core";
import { evaluateBadges, seedBuiltinBadges } from "../../../src/lib/gamification/badges";

test.after(() => resetDbInstance());

test("latency is strictly below its limit while uptime includes its threshold", async () => {
  await seedBuiltinBadges();
  const key = "badge-threshold-boundaries";
  const invalid = await evaluateBadges(key, "request", { avg_latency: "499", uptime: "100" });
  assert.ok(!invalid.includes("speedster"));
  assert.ok(!invalid.includes("resilient"));
  const atLimit = await evaluateBadges(key, "request", { avg_latency: 500, uptime: 100 });
  assert.ok(!atLimit.includes("speedster"));
  assert.ok(atLimit.includes("resilient"));
  const faster = await evaluateBadges(key, "request", { avg_latency: 499, uptime: 100 });
  assert.ok(faster.includes("speedster"));
  assert.ok(!faster.includes("resilient"));
});
