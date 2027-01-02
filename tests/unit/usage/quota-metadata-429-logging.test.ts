import assert from "node:assert/strict";
import test from "node:test";

import { captureQuotaFailureForCallLog } from "../../../open-sse/handlers/chatCore/quotaFailureLogging.ts";
import {
  readQuotaMetadata,
  runWithResilienceActionsContext,
} from "../../../open-sse/utils/resilienceActionsContext.ts";

const details = [
  {
    "@type": "type.googleapis.com/google.rpc.QuotaFailure",
    violations: [{ quotaId: "GenerateRequestsPerMinutePerProject" }],
  },
];

test("non-429 responses skip quota inspection even if their body contains a quota error", async () => {
  let reads = 0;
  const body = {
    get error() {
      reads++;
      return { details };
    },
  };
  await runWithResilienceActionsContext(async () => {
    await captureQuotaFailureForCallLog("gemini", 503, body);
    assert.equal(reads, 0);
    assert.equal(readQuotaMetadata(), null);
    await captureQuotaFailureForCallLog("gemini", 429, body);
    assert.deepEqual(readQuotaMetadata(), {
      quotaId: "GenerateRequestsPerMinutePerProject",
      quotaWindow: "per_minute",
    });
  });
});

test("unreadable quota details do not reject the logging call or erase prior metadata", async () => {
  let inspected = false;
  const body = {
    get error(): never {
      inspected = true;
      throw new Error("metadata unavailable");
    },
  };
  await runWithResilienceActionsContext(async () => {
    await captureQuotaFailureForCallLog("gemini", 429, { details });
    const before = readQuotaMetadata();
    assert.ok(before);
    await assert.doesNotReject(captureQuotaFailureForCallLog("gemini", 429, body));
    assert.equal(inspected, true);
    assert.deepEqual(readQuotaMetadata(), before);
  });
});
