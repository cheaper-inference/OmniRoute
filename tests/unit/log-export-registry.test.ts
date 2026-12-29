import assert from "node:assert/strict";
import test from "node:test";

import {
  describeLogExportDestinationTypes,
  getLogExportDestinationType,
} from "../../src/lib/logExport/registry.ts";

test("the registry resolves every advertised destination and rejects unknown IDs", () => {
  const descriptors = describeLogExportDestinationTypes();
  assert.ok(descriptors.length > 0);
  for (const { id, label } of descriptors) {
    assert.equal(getLogExportDestinationType(id)?.labelFallback, label);
  }
  assert.equal(getLogExportDestinationType("unregistered-destination"), undefined);
});
