import assert from "node:assert/strict";
import test from "node:test";

import { ionize } from "../../../open-sse/services/compression/engines/ionizer/sample.ts";

test("schema coverage keeps the first row for every key even beyond the sampling target", () => {
  const rows = [
    {},
    { id: 1 },
    { id: 2, city: "Paris", country: "FR" },
    { id: 3, country: "DE" },
    { id: 4, city: "Rome", population: 10 },
    { id: 5, population: 20 },
  ];

  assert.deepEqual(ionize(rows, { targetRows: 1, firstK: 0, lastK: 0, seed: 7 }), {
    kept: [rows[1], rows[2], rows[4]],
    keptCount: 3,
    totalCount: rows.length,
  });
});
