// A managed-lease fence rejection thrown while the leg sends is chatCore's to map (409 with its
// LEASE_* code). The leg must rethrow it: turned into a plain 409 it loses the code, and only an
// account-fallback retry hid that (unmatched 4xx no longer falls back).
import test from "node:test";
import assert from "node:assert/strict";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { baseInput } from "./_helpers/nonStreamingProviderLegFixtures.ts";

for (const code of ["LEASE_REQUIRED", "LEASE_FENCE_STALE", "LEASE_AUTHORIZATION_MISMATCH"]) {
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
