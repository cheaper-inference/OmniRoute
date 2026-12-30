// The bulk response may omit `warnings` (older payloads, or a run that produced
// none). Dropping the schema default would make safeParse reject the whole body,
// and the dialog would report a failed bulk add *after* creating every key.
import assert from "node:assert/strict";
import test from "node:test";

const { saveBulkKeys } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/saveBulkKeys.ts");

const entries = [{ name: "Vibe chat", apiKey: "mstrl-key", lineNumber: 1 }];

function stubFetch(
  t: { mock: { method: (o: object, k: string, i: unknown) => unknown } },
  body: unknown
) {
  return t.mock.method(globalThis, "fetch", async () => Response.json(body));
}

test("a bulk response without warnings still parses", async (t) => {
  stubFetch(t, { success: 1, failed: 0, total: 1, errors: [], created: [] });

  const result = await saveBulkKeys("mistral", entries as never, 1, undefined, false, "failed");

  assert.deepEqual(result.warnings, []);
});

test("per-entry warnings survive the round trip", async (t) => {
  stubFetch(t, {
    success: 1,
    failed: 0,
    total: 1,
    errors: [],
    warnings: [{ index: 0, name: "Vibe chat", message: "This key is a Mistral Vibe plan key." }],
    created: [],
  });

  const result = await saveBulkKeys("mistral", entries as never, 1, undefined, false, "failed");

  assert.equal(result.warnings.length, 1);
  assert.equal(result.warnings[0].message, "This key is a Mistral Vibe plan key.");
});
