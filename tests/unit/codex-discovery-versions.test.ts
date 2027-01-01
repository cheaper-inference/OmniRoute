import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyCodexDiscoveryModel,
  compareCodexDiscoveryVersions as compare,
} from "../../src/shared/services/codexDiscoveryPolicy.ts";

test("Codex version comparison pads omitted segments and compares numerically", () => {
  assert.equal(compare(" 1.10 ", "1.10.0.0"), 0);
  assert.equal(compare("1.10.0", "1.10"), 0);
  assert.ok((compare("1.10", "1.9.99") ?? 0) > 0);
  assert.ok((compare("1.10", "1.10.1") ?? 0) < 0);
});

test("Codex version comparison rejects malformed segments on either side", () => {
  for (const invalid of ["1.-1", "1.2.beta", "Infinity"]) {
    assert.equal(compare(invalid, "2"), null);
    assert.equal(compare("2", invalid), null);
  }
});

test("Codex version compatibility alone cannot activate a listed GitHub model in safe mode", () => {
  const options = { source: "github", mode: "safe", implementedClientVersion: "1.10" } as const;
  const model = { id: "example", visibility: "list", minimalClientVersion: "1.10.0" };
  assert.deepEqual(classifyCodexDiscoveryModel(model, options), {
    status: "candidate",
    reason: "missing-explicit-api-support",
  });
  assert.deepEqual(classifyCodexDiscoveryModel({ ...model, supportedInApi: true }, options), {
    status: "active",
  });
});
