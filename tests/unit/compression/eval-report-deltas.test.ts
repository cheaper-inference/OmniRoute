import assert from "node:assert/strict";
import { it } from "node:test";
import { formatReport } from "../../../open-sse/services/compression/eval/report.ts";

it("distinguishes gains, unchanged accuracy and missing comparisons in the report", () => {
  const summary = { casesScored: 2, fidelityPreservedPct: 100, meanRatio: 0.5 };
  const markdown = formatReport({
    stamps: { answerModel: "answer", judgeModel: "judge", corpusHash: "abc", sampleSize: 6 },
    partial: false,
    totalCostUsd: 0,
    overall: { ...summary, casesScored: 6, casesErrored: 0, goldAccuracyDeltaPct: 25 },
    perKind: [
      { ...summary, kind: "prose", goldAccuracyDeltaPct: 50 },
      { ...summary, kind: "code", goldAccuracyDeltaPct: 0 },
      { ...summary, kind: "logs", goldAccuracyDeltaPct: null },
    ],
  });
  const lines = markdown.split("\n");
  assert.ok(lines.includes("- gold-accuracy delta (compressed − full): +25%"));
  assert.deepEqual(
    lines.filter((line) => /^\| (prose|code|logs) \|/.test(line)),
    [
      "| prose | 2 | 100% | +50% | 0.5 |",
      "| code | 2 | 100% | 0% | 0.5 |",
      "| logs | 2 | 100% | n/a | 0.5 |",
    ]
  );
});
