// A managed-lease fence rejection thrown while the leg sends is chatCore's to map (409 with its
// LEASE_* code). The leg must rethrow it: turned into a plain 409 it loses the code, and only an
// account-fallback retry hid that (unmatched 4xx no longer falls back).
import test from "node:test";
import assert from "node:assert/strict";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { baseInput } from "./_helpers/nonStreamingProviderLegFixtures.ts";

// The four codes managedLeaseFence.ts throws.
for (const code of [
  "LEASE_REQUIRED",
  "LEASE_FENCE_STALE",
  "LEASE_AUTHORIZATION_MISMATCH",
  "LEASE_CONNECTION_MISMATCH",
]) {
  test(`the leg rethrows a ${code} fence rejection instead of returning a code-less 409`, async () => {
    const fence = Object.assign(new Error("Managed lease request fence rejected the dispatch"), {
      code,
      status: 409,
    });
    await assert.rejects(
      runNonStreamingProviderLeg(
        baseInput({
          executeProviderRequest: async () => {
            throw fence;
          },
        })
      ),
      (error: unknown) => error === fence
    );
  });
}

test("a plain upstream 409 without a lease code still becomes a 409 error result", async () => {
  const outcome = await runNonStreamingProviderLeg(
    baseInput({
      executeProviderRequest: async () => {
        throw Object.assign(new Error("conflict"), { status: 409 });
      },
    })
  );
  assert.equal(outcome.kind, "error");
  if (outcome.kind === "error") assert.equal(outcome.result.status, 409);
});

test("QUEUED_ACCOUNT_UNAVAILABLE is still rethrown", async () => {
  const queued = Object.assign(new Error("account no longer available"), {
    code: "QUEUED_ACCOUNT_UNAVAILABLE",
    status: 409,
  });
  await assert.rejects(
    runNonStreamingProviderLeg(
      baseInput({
        executeProviderRequest: async () => {
          throw queued;
        },
      })
    ),
    (error: unknown) => error === queued
  );
});

// Only the four fence codes are chatCore's to map. Any other code that merely starts with
// `LEASE_` is not a fence rejection and keeps the leg's normal error result.
for (const code of ["LEASE_EXPIRED", "LEASE_UNKNOWN_CODE"]) {
  test(`a ${code} error is not a fence rejection and still becomes an error result`, async () => {
    const outcome = await runNonStreamingProviderLeg(
      baseInput({
        executeProviderRequest: async () => {
          throw Object.assign(new Error("lease problem"), { code, status: 409 });
        },
      })
    );
    assert.equal(outcome.kind, "error");
    if (outcome.kind === "error") assert.equal(outcome.result.status, 409);
  });
}
