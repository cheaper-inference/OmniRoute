import assert from "node:assert/strict";
import test from "node:test";

import {
  getRegisteredCredentialRefresher,
  registerCredentialRefresher,
} from "../../open-sse/utils/registeredCredentialRefresher.ts";

test("the registered refresher preserves caller-specific fields and refresh options", async (t) => {
  const previous = getRegisteredCredentialRefresher();
  t.after(() => registerCredentialRefresher(previous));

  registerCredentialRefresher(null);
  assert.equal(getRegisteredCredentialRefresher(), null);
  registerCredentialRefresher(async (provider, credentials, options) => {
    assert.equal(provider, "example");
    assert.equal(options?.force, true);
    return { ...credentials };
  });

  const refresh = getRegisteredCredentialRefresher();
  assert.ok(refresh);
  const input = { expiresAt: "previous", metadata: { id: 7 } };
  const result = await refresh("example", input, { force: true });
  assert.equal(result.metadata, input.metadata);
  assert.notEqual(result, input);
  assert.equal(result.expiresAt, "previous");
});
