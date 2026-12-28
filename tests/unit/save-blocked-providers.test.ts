import assert from "node:assert/strict";
import test from "node:test";
import { saveBlockedProviders } from "../../src/app/(dashboard)/dashboard/providers/saveBlockedProviders.ts";

test("saves the proposed list and prefers the server list when supplied", async (t) => {
  const next = ["one"];
  const request = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ blockedProviders: ["two"] })
  );
  const fallback = t.mock.fn(() => "fallback");
  assert.deepEqual(await saveBlockedProviders(next, fallback), ["two"]);
  assert.deepEqual(request.mock.calls[0].arguments, [
    "/api/settings",
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blockedProviders: next }),
    },
  ]);
  request.mock.mockImplementation(async () => new Response(null, { status: 204 }));
  assert.equal(await saveBlockedProviders(next, fallback), next);
  assert.equal(fallback.mock.callCount(), 0);
});
for (const [body, message] of [
  [{ error: { message: "nested" } }, "nested"],
  [{ error: "plain" }, "plain"],
  [{}, "localized"],
] as const) {
  test(`uses the ${message} error on rejected updates`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => Response.json(body, { status: 400 }));
    await assert.rejects(
      saveBlockedProviders([], () => "localized"),
      { message }
    );
  });
}
