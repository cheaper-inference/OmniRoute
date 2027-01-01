import assert from "node:assert/strict";
import test from "node:test";

import { collectConnectedProviderIds } from "../../src/app/(dashboard)/dashboard/cache/media/mediaProviderConnection.ts";

test("media provider rows ignore invalid entries and deduplicate valid names", () => {
  const rows = [
    null,
    false,
    1,
    [],
    { provider: 3 },
    { provider: "" },
    { provider: "openai" },
    { provider: "openai" },
  ];
  for (const payload of [rows, { connections: rows }, { connections: null, providers: rows }]) {
    assert.deepEqual(collectConnectedProviderIds(payload), new Set(["openai"]));
  }
});

test("connections take precedence over providers even for empty or malformed values", () => {
  const providers = [{ provider: "openai" }];
  assert.deepEqual(collectConnectedProviderIds({ connections: [], providers }), new Set());
  assert.equal(collectConnectedProviderIds({ connections: false, providers }), null);
  assert.equal(collectConnectedProviderIds({ connections: { 0: providers[0], length: 1 } }), null);
});
