import assert from "node:assert/strict";
import test from "node:test";

import { getCloudflareAiUsage } from "../../open-sse/services/usage/cloudflareAi.ts";
import { getGroqUsage } from "../../open-sse/services/usage/groq.ts";
import { getStepfunUsage } from "../../open-sse/services/usage/stepfun.ts";

const cases = [
  {
    provider: "Cloudflare AI",
    read: () => getCloudflareAiUsage("fixture", { accountId: "example" }),
    message: "Cloudflare usage error: offline",
  },
  { provider: "Groq", read: () => getGroqUsage("fixture"), message: "Groq error: offline" },
  {
    provider: "StepFun",
    read: () => getStepfunUsage("fixture"),
    message: "StepFun connected. Unable to fetch usage: offline",
  },
];
for (const { provider, read, message } of cases) {
  for (const failure of [new Error("offline"), "offline"]) {
    test(`${provider} preserves its usage message for a rejected fetch (${typeof failure})`, async (t) => {
      const fetchMock = t.mock.method(globalThis, "fetch", async () => {
        throw failure;
      });
      assert.deepEqual(await read(), { message });
      assert.equal(fetchMock.mock.callCount(), 1);
    });
  }
}

test("Cloudflare uses the fallback for a malformed first GraphQL error", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ errors: [null, { message: "later" }] })
  );
  assert.deepEqual(await getCloudflareAiUsage("fixture", { accountId: "example" }), {
    message: "Cloudflare analytics query error: unknown error",
  });
});
