import assert from "node:assert/strict";
import test from "node:test";

import { getVercelAiGatewayUsage } from "../../open-sse/services/usage/vercelAiGateway.ts";

for (const failure of [new Error("offline"), "offline"]) {
  test(`Vercel credits handle a rejected fetch with ${typeof failure}`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => {
      throw failure;
    });
    assert.deepEqual(await getVercelAiGatewayUsage("fixture"), {
      message: "Vercel AI Gateway error: offline",
    });
  });
}

test("Vercel distinguishes a missing pass from a pass with no readable balance", async (t) => {
  const bodies = [
    { balance: "0" },
    { balance: "0", token_pass: { remaining: null } },
    { balance: "0", token_pass: { resets_at: "2026-01-01" } },
  ];
  t.mock.method(globalThis, "fetch", async () => Response.json(bodies.shift()));
  const absent = await getVercelAiGatewayUsage("fixture");
  assert.ok("message" in absent && absent.message?.includes("unfunded account"));
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(await getVercelAiGatewayUsage("fixture"), {
      message: "Vercel AI Gateway token pass balance could not be read.",
    });
  }
});
