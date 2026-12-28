import assert from "node:assert/strict";
import test from "node:test";

import { decodeGeneric } from "../../../open-sse/services/compression/engines/headroom/gcf/decode_generic.ts";
import { encodeGeneric } from "../../../open-sse/services/compression/engines/headroom/gcf/generic.ts";

test("GCF omits the second attachment schema only for matching fields", () => {
  const cases = [
    {
      arrays: [[{ x: 1, y: "a" }], [{ x: 2, y: "b" }]],
      headers: [".items [1]{x,y}", ".items [1]"],
    },
    { arrays: [[{ x: 1 }], [{ y: 2 }]], headers: [".items [1]{x}", ".items [1]{y}"] },
    { arrays: [[], ["a,b", 3]], headers: [".items [0]", '.items [2]: "a,b",3'] },
  ];
  for (const { arrays, headers } of cases) {
    const rows = arrays.map((items, i) => ({ id: i + 1, items }));
    const wire = encodeGeneric(rows);
    assert.deepEqual(
      wire.split("\n").filter((line) => line.startsWith(".items ")),
      headers
    );
    assert.deepEqual(decodeGeneric(wire), rows);
  }
});

test("GCF distinguishes absent and null fields between rows sharing an attachment schema", () => {
  const rows = [
    { id: 1, items: [{ x: 1 }], meta: { k: 2 } },
    { id: 2, items: null, meta: null },
    { id: 3 },
    { id: 4, items: [{ x: 3 }], meta: { k: 4 } },
  ];
  const wire = encodeGeneric(rows);
  assert.match(wire, /2\|-\|-\n3\|~\|~/);
  assert.deepEqual(decodeGeneric(wire), rows);
});
