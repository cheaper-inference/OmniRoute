import assert from "node:assert/strict";
import test from "node:test";
import {
  getCredentialProtectionState,
  protectInitialCredentialBody,
  runWithCredentialPolicy,
} from "../../src/lib/guardrails/credentialProtectionScope.ts";

const policy = { enabled: true, source: "environment" } as const;

test("cancelled initial protection records an incomplete audit outcome", async () => {
  const controller = new AbortController();
  const reason = new DOMException("Cancelled by unit fixture", "AbortError");
  controller.abort(reason);
  await runWithCredentialPolicy(policy, async () => {
    await assert.rejects(
      protectInitialCredentialBody({ input: "ordinary text" }, controller.signal),
      (error) => error === reason
    );
    assert.equal(getCredentialProtectionState().outcome, "failed");
  });
});

test("completed initial protection with unchanged input records unchanged", async () => {
  await runWithCredentialPolicy(policy, async () => {
    const body = { input: "ordinary text" };
    assert.deepEqual(await protectInitialCredentialBody(body, null), body);
    assert.equal(getCredentialProtectionState().outcome, "unchanged");
  });
});

test("disabled protection keeps the original request path", async () => {
  const controller = new AbortController();
  controller.abort();
  const body = { input: "ordinary text" };
  await runWithCredentialPolicy({ enabled: false, source: "default" }, async () => {
    assert.equal(await protectInitialCredentialBody(body, controller.signal), body);
    assert.equal(getCredentialProtectionState().outcome, "unchanged");
  });
});
