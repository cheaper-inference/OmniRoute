/**
 * Regression #8769: Usage → Model Breakdown column-header sort must reorder rows.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  nextModelBreakdownSort,
  sortModelBreakdownRows,
  withModelBreakdownShare,
} from "../../src/shared/components/analytics/modelBreakdownSort.ts";

const ROWS = [
  {
    model: "alpha",
    requests: 10,
    promptTokens: 100,
    completionTokens: 50,
    totalTokens: 150,
    cost: 0.5,
  },
  {
    model: "bravo",
    requests: 30,
    promptTokens: 10,
    completionTokens: 90,
    totalTokens: 100,
    cost: 2.0,
  },
  {
    model: "charlie",
    requests: 5,
    promptTokens: 200,
    completionTokens: 10,
    totalTokens: 210,
    cost: 0.1,
  },
];

test("#8769: sort by requests desc puts bravo first", () => {
  const sorted = sortModelBreakdownRows(ROWS, "requests", "desc");
  assert.deepEqual(
    sorted.map((r) => r.model),
    ["bravo", "alpha", "charlie"]
  );
});

test("#8769: sort by totalTokens asc puts bravo first", () => {
  const sorted = sortModelBreakdownRows(ROWS, "totalTokens", "asc");
  assert.deepEqual(
    sorted.map((r) => r.model),
    ["bravo", "alpha", "charlie"]
  );
});

test("#8769: sort by model asc is alphabetical", () => {
  const sorted = sortModelBreakdownRows(ROWS, "model", "asc");
  assert.deepEqual(
    sorted.map((r) => r.model),
    ["alpha", "bravo", "charlie"]
  );
});

test("#8769: sort by cost desc puts bravo first", () => {
  const sorted = sortModelBreakdownRows(ROWS, "cost", "desc");
  assert.equal(sorted[0].model, "bravo");
  assert.equal(sorted[2].model, "charlie");
});

test("#8769: nextModelBreakdownSort toggles order on same field", () => {
  assert.deepEqual(nextModelBreakdownSort("requests", "desc", "requests"), {
    sortBy: "requests",
    sortOrder: "asc",
  });
  assert.deepEqual(nextModelBreakdownSort("requests", "asc", "cost"), {
    sortBy: "cost",
    sortOrder: "desc",
  });
});

test("#8769: withModelBreakdownShare fills missing pct from summary total", () => {
  const withPct = withModelBreakdownShare(ROWS, 460);
  assert.equal(withPct[0].pct, ((150 / 460) * 100).toFixed(1));
  assert.equal(withPct[1].pct, ((100 / 460) * 100).toFixed(1));
});

test("#8769: sort is stable for empty/null input", () => {
  assert.deepEqual(sortModelBreakdownRows(null, "requests", "desc"), []);
  assert.deepEqual(sortModelBreakdownRows(undefined, "model", "asc"), []);
});

test("descending model order compares numeric suffixes and keeps unnamed rows stable", () => {
  const rows = [{ model: null }, { model: "model2" }, {}, { model: "model10" }];
  assert.deepEqual(sortModelBreakdownRows(rows, "model", "desc"), [
    rows[3],
    rows[1],
    rows[0],
    rows[2],
  ]);
  assert.deepEqual(nextModelBreakdownSort("model", "asc", "model"), {
    sortBy: "model",
    sortOrder: "desc",
  });
});

test("missing and nonfinite counts sort alongside zero in their original order", () => {
  const rows = [
    { model: "missing" },
    { model: "measured", requests: 5 },
    { model: "bad", requests: NaN },
    { model: "zero", requests: 0 },
    { model: "overflow", requests: Infinity },
    { model: "empty", requests: null },
  ];
  assert.deepEqual(
    sortModelBreakdownRows(rows, "requests", "desc").map((row) => row.model),
    ["measured", "missing", "bad", "zero", "overflow", "empty"]
  );
  assert.equal(rows[0].model, "missing");
});

test("shares preserve reported zero and only fill empty or absent percentages", () => {
  const rows = [
    { pct: 0, totalTokens: 10 },
    { pct: "12.34", totalTokens: 10 },
    { pct: "", totalTokens: 1 },
    { pct: null, totalTokens: null },
  ];
  assert.deepEqual(
    withModelBreakdownShare(rows, 3).map((row) => row.pct),
    [0, "12.34", "33.3", "0.0"]
  );
  assert.deepEqual(
    rows.map((row) => row.pct),
    [0, "12.34", "", null]
  );
  assert.deepEqual(withModelBreakdownShare([{ totalTokens: 5 }], null), [
    { totalTokens: 5, pct: "0" },
  ]);
  assert.deepEqual(withModelBreakdownShare(undefined, 20), []);
});
