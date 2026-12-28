import assert from "node:assert/strict";
import test from "node:test";

import { validateRtkEngineConfig } from "../../../open-sse/services/compression/engines/rtk/configSchema.ts";

test("RTK allows zero compression limits and requires retention limits of at least one", () => {
  assert.deepEqual(
    validateRtkEngineConfig({
      maxLinesPerResult: 0,
      maxCharsPerResult: 0,
      deduplicateThreshold: 0,
      rawOutputMaxFiles: 1,
      rawOutputMaxAgeDays: 1,
    }),
    { valid: true, errors: [] }
  );
});

test("RTK reports numeric errors in their original positions among other validation failures", () => {
  const result = validateRtkEngineConfig({
    rawOutputMaxAgeDays: 0.5,
    disabledFilters: null,
    enabledFilters: "all",
    rawOutputMaxFiles: 0,
    maxCharsPerResult: "100",
    maxLinesPerResult: -1,
    enabled: "yes",
  });
  assert.deepEqual(result, {
    valid: false,
    errors: [
      "enabled must be a boolean",
      "maxLinesPerResult must be a non-negative number",
      "maxCharsPerResult must be a non-negative number",
      "enabledFilters must be an array",
      "disabledFilters must be an array",
      "rawOutputMaxFiles must be a positive number",
      "rawOutputMaxAgeDays must be a positive number",
    ],
  });
});
