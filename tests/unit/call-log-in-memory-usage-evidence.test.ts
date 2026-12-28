import assert from "node:assert/strict";
import test from "node:test";

import {
  liveUsageEvidence,
  serializeUsageEvidence,
  storedUsageEvidence,
} from "../../src/lib/usage/storedUsageEvidence.ts";

test("mixed usage evidence survives storage without unrelated counters", () => {
  const evidence = {
    input: { source: "reported" },
    output: { source: "estimated", method: "characters" },
    cacheRead: { source: "unknown" },
    cacheCreation: { source: "reported" },
  };
  const serialized = serializeUsageEvidence({ usageEvidence: evidence, input: 17 });
  assert.ok(serialized);
  assert.deepEqual(JSON.parse(serialized), evidence);
  assert.deepEqual(storedUsageEvidence({ usage_evidence: serialized }), {
    usageEvidence: evidence,
    usageProvenance: null,
    estimated: true,
    costEstimated: true,
  });
});

test("incomplete evidence and historical zero counts do not imply a measurement", () => {
  assert.equal(serializeUsageEvidence({ input: { source: "reported" } }), null);
  assert.deepEqual(liveUsageEvidence({ input: 0, output: 0 }), {
    usageEvidence: null,
    usageProvenance: null,
    estimated: false,
    costEstimated: false,
  });
});

test("an explicit estimate survives missing live token details", () => {
  assert.deepEqual(liveUsageEvidence(null, true), {
    usageEvidence: null,
    usageProvenance: "estimated",
    estimated: true,
    costEstimated: true,
  });
});
