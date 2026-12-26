import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { updateWildcardAliases } from "../../src/app/(dashboard)/dashboard/settings/components/updateWildcardAliases.ts";

const local = { pattern: "old-*", target: "old" };
const remote = { pattern: "new-*", target: "new" };

function mockSettings(t: TestContext, settings: object, status = 200) {
  const writes: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "/api/settings");
    if (init.method === "PATCH") {
      writes.push(JSON.parse(String(init.body)));
      return new Response(null, { status });
    }
    assert.deepEqual(init, { cache: "no-store" });
    return Response.json(settings);
  });
  return writes;
}

test("appends to the latest wildcard list using its revision", async (t) => {
  const writes = mockSettings(t, { wildcardAliases: [remote], settingsRevision: 7 });
  const result = await updateWildcardAliases(
    [local],
    (current) => [...current, local],
    "save failed"
  );
  assert.deepEqual(result, [remote, local]);
  assert.deepEqual(writes, [{ wildcardAliases: result, expectedRevision: 7 }]);
});

test("uses local aliases and revision zero when settings omit them", async (t) => {
  const writes = mockSettings(t, {});
  const result = await updateWildcardAliases(
    [local, remote],
    (current) => current.slice(1),
    "remove failed"
  );
  assert.deepEqual(result, [remote]);
  assert.deepEqual(writes, [{ wildcardAliases: result, expectedRevision: 0 }]);
});

for (const status of [409, 500]) {
  test(`reports wildcard PATCH failure ${status} without retrying`, async (t) => {
    const writes = mockSettings(t, {}, status);
    await assert.rejects(
      updateWildcardAliases([], (current) => current, "remove failed"),
      { message: status === 409 ? "Settings conflict — refresh and retry" : "remove failed" }
    );
    assert.equal(writes.length, 1);
  });
}
