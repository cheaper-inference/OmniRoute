import test from "node:test";
import assert from "node:assert/strict";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { baseInput } from "./_helpers/nonStreamingProviderLegFixtures.ts";

const throwing = (error: unknown) =>
  baseInput({
    executeProviderRequest: async () => {
      throw error;
    },
  });
const withStatus = (message: string, status: unknown) =>
  Object.assign(new Error(message), { status });

async function statusOf(error: unknown): Promise<number> {
  const outcome = await runNonStreamingProviderLeg(throwing(error));
  assert.equal(outcome.kind, "error");
  if (outcome.kind !== "error") throw new Error("unreachable");
  return outcome.result.status as number;
}

test("a thrown executor error keeps its own HTTP status (401 revoked login)", async () => {
  assert.equal(await statusOf(withStatus("token revoked", 401)), 401);
});

test("a thrown executor error keeps 402 and 429 too", async () => {
  assert.equal(await statusOf(withStatus("no credits", 402)), 402);
  assert.equal(await statusOf(withStatus("slow down", 429)), 429);
});

test("a thrown error without a usable status is still a 502", async () => {
  assert.equal(await statusOf(new TypeError("fetch failed")), 502);
  assert.equal(await statusOf(withStatus("odd", 200)), 502);
  assert.equal(await statusOf(withStatus("odd", "401")), 502);
  assert.equal(await statusOf(withStatus("odd", 0)), 502);
});

test("a TimeoutError is still a 504 even when it carries a status", async () => {
  const timeout = Object.assign(new Error("timed out"), { name: "TimeoutError", status: 401 });
  assert.equal(await statusOf(timeout), 504);
});
