import assert from "node:assert/strict";
import { it } from "node:test";
import { aggregateRecords } from "../../../open-sse/services/compression/eval/aggregate.ts";
import type { RunStamps } from "../../../open-sse/services/compression/eval/types.ts";

const stamps: RunStamps = {
  answerModel: "m",
  judgeModel: "j",
  corpusHash: "abc",
  sampleSize: "all",
};

it("reports neutral savings and no gold comparison for an empty evaluation", () => {
  const report = aggregateRecords([], stamps, { partial: false, totalCostUsd: 0 });
  assert.deepEqual(report.overall, {
    casesScored: 0,
    casesErrored: 0,
    fidelityPreservedPct: 0,
    goldAccuracyDeltaPct: null,
    meanRatio: 1,
  });
  assert.deepEqual(report.perKind, []);
});

it("counts failed calls without crediting their token savings in a partial run", () => {
  const report = aggregateRecords(
    [
      {
        id: "failed",
        kind: "logs",
        fidelity: "unparseable",
        goldFull: null,
        goldCompressed: null,
        savings: { tokensBefore: 100, tokensAfter: 20, ratio: 0.2 },
        errored: true,
      },
    ],
    stamps,
    { partial: true, totalCostUsd: 0.25 }
  );
  assert.deepEqual(report.overall, {
    casesScored: 0,
    casesErrored: 1,
    fidelityPreservedPct: 0,
    goldAccuracyDeltaPct: null,
    meanRatio: 1,
  });
  assert.deepEqual(report.perKind, []);
  assert.equal(report.totalCostUsd, 0.25);
  assert.equal(report.partial, true);
});
