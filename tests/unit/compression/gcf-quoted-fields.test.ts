import assert from "node:assert/strict";
import test from "node:test";

import { decodeGeneric } from "../../../open-sse/services/compression/engines/headroom/gcf/decode_generic.ts";

test("GCF reuses an attachment schema with an escaped quote and a closing brace in a key", () => {
  const key = 'a"}b';
  const wire = [
    "GCF profile=generic",
    "## [2]{id,items}",
    "@0 1|^",
    `.items [1]{${JSON.stringify(key)},x}`,
    "    1|2",
    "@1 2|^",
    ".items [1]",
    "    3|4",
  ].join("\n");
  assert.deepEqual(decodeGeneric(wire), [
    { id: 1, items: [{ [key]: 1, x: 2 }] },
    { id: 2, items: [{ [key]: 3, x: 4 }] },
  ]);
});

test("GCF rejects a field list with only a quoted closing brace", () => {
  assert.throws(
    () => decodeGeneric('GCF profile=generic\n## [1]{"a}b"\n1'),
    /invalid field declaration/
  );
});
