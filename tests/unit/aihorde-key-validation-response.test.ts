import assert from "node:assert/strict";
import test from "node:test";

import { validateAiHordeProvider } from "../../src/lib/providers/validation/aihorde.ts";

for (const body of [{}, [], { username: 42 }, { username: "   " }]) {
  test(`Horde rejects an unusable username in ${JSON.stringify(body)}`, async () => {
    const result = await validateAiHordeProvider({
      apiKey: "test",
      fetchImpl: async () => Response.json(body),
    });
    assert.deepEqual(result, { valid: false, error: "Invalid API key" });
  });
}

test("Horde reports an unexpected body for a null response", async () => {
  const result = await validateAiHordeProvider({
    apiKey: "test",
    fetchImpl: async () => Response.json(null),
  });
  assert.deepEqual(result, { valid: false, error: "Horde validation returned an unexpected body" });
});

test("Horde reports transport failures even when the rejection is not an Error", async () => {
  const result = await validateAiHordeProvider({
    apiKey: "test",
    fetchImpl: async () => Promise.reject("offline"),
  });
  assert.equal(result.valid, false);
  assert.equal(result.error, "offline");
});
