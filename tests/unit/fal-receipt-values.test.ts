import assert from "node:assert/strict";
import test from "node:test";

import { falFingerprint, parseFalEditor, readFalReceipts } from "../../src/shared/fal/submission";

const receipt = {
  key: "a",
  fingerprint: "abc",
  endpoint: "image",
  connection: "primary",
  transport: "queue",
  status: "pending",
};

test("receipt snapshots keep valid entries in order among malformed values", () => {
  const second = { ...receipt, key: "b", jobId: "job-1" };
  const invalid = Object.keys(receipt).map((field) => ({ ...receipt, [field]: 42 }));
  assert.deepEqual(
    readFalReceipts(JSON.stringify([null, receipt, [], false, "a", ...invalid, second])),
    [receipt, second]
  );
});
test("malformed and non-array snapshots return no receipts", () => {
  for (const snapshot of ["{", "null", JSON.stringify(receipt)])
    assert.deepEqual(readFalReceipts(snapshot), []);
});
test("editor accepts records with nested arrays and rejects non-record roots", () => {
  const value = { items: [null, { id: 1 }] };
  assert.deepEqual(parseFalEditor(JSON.stringify(value)), { valid: true, value });
  for (const text of ["[]", "null", "42", "{"])
    assert.deepEqual(parseFalEditor(text), { valid: false });
});
test("draft fingerprints ignore nested object key order and retain array order", async () => {
  const fingerprint = (items: unknown[]) =>
    falFingerprint({
      endpoint_id: "image",
      connection_id: "primary",
      transport: "queue",
      input: { items },
    });
  const first = await fingerprint([{ a: 1, b: 2 }, null]);
  assert.equal(first, await fingerprint([{ b: 2, a: 1 }, null]));
  assert.notEqual(first, await fingerprint([null, { a: 1, b: 2 }]));
});
