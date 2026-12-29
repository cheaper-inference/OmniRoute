import assert from "node:assert/strict";
import test from "node:test";

import { inspectTargetResilience } from "../../src/lib/usage/resilienceExplain.ts";

const now = Date.now();
const metadata = { codexScopeRateLimitedUntil: { spark: new Date(now + 60000).toISOString() } };

async function inspect(providerSpecificData: unknown) {
  const result = await inspectTargetResilience({
    provider: "codex",
    model: "gpt-5.3-codex-spark",
    now,
    providerConnections: [
      { id: "parent", provider: "codex", testStatus: "active", providerSpecificData },
    ],
  });
  assert.equal(result.accounts.length, 1);
  return result.skipReasons.map((reason) => reason.code);
}

test("serialized and direct provider metadata report the same Spark cooldown", async () => {
  const direct = await inspect(metadata);
  assert.ok(direct.includes("codex_scope_cooldown"));
  assert.deepEqual(await inspect(JSON.stringify(metadata)), direct);
});

test("malformed and non-object metadata behave like empty provider data", async () => {
  const empty = await inspect({});
  assert.ok(!empty.includes("codex_scope_cooldown"));
  for (const data of [
    null,
    "{",
    "null",
    [metadata],
    JSON.stringify([metadata]),
    JSON.stringify(JSON.stringify(metadata)),
  ]) {
    assert.deepEqual(await inspect(data), empty);
  }
});
