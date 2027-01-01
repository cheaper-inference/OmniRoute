import assert from "node:assert/strict";
import test from "node:test";

import { APIKEY_PROVIDERS_COVERAGE_C4 } from "@/shared/constants/providers/apikey/coverage-c4";
import { APIKEY_PROVIDERS_COVERAGE_C5 } from "@/shared/constants/providers/apikey/coverage-c5";
import { APIKEY_PROVIDERS_COVERAGE_C6 } from "@/shared/constants/providers/apikey/coverage-c6";

test("registry-only catalog entries own independent service lists and preserve discovery metadata", () => {
  const serviceLists = new Set<string[]>();
  for (const group of [
    APIKEY_PROVIDERS_COVERAGE_C4,
    APIKEY_PROVIDERS_COVERAGE_C5,
    APIKEY_PROVIDERS_COVERAGE_C6,
  ]) {
    for (const [id, provider] of Object.entries(group)) {
      assert.equal(provider.id, id);
      assert.equal(provider.alias, id);
      assert.equal(provider.passthroughModels, true);
      assert.equal(provider.hasFree, false);
      assert.deepEqual(provider.serviceKinds, ["llm"]);
      assert.equal(serviceLists.has(provider.serviceKinds), false, id);
      serviceLists.add(provider.serviceKinds);
      assert.ok(provider.apiHint.trim(), id);
      assert.ok(provider.freeNote.trim(), id);
    }
  }
});
