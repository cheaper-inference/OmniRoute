import assert from "node:assert/strict";
import test from "node:test";

import { isDiscoveryImportedCustomSource } from "@/lib/providers/modelListingCapability";

test("discovery sources tolerate mixed case and surrounding whitespace", () => {
  for (const source of [" Imported ", "\tAPI-Sync", "AUTO-SYNC\n"]) {
    assert.equal(isDiscoveryImportedCustomSource(source), true, source);
  }
});

test("operator rows and partial matches are not classified as discovery imports", () => {
  for (const source of ["manual", "user-imported", "api-sync-backup", "auto sync", " "]) {
    assert.equal(isDiscoveryImportedCustomSource(source), false, source);
  }
});

test("missing and non-string source values are never coerced into discovery markers", () => {
  for (const source of [undefined, null, 0, ["imported"], { toString: () => "api-sync" }]) {
    assert.equal(isDiscoveryImportedCustomSource(source), false);
  }
});
