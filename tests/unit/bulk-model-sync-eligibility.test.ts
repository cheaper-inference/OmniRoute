import assert from "node:assert/strict";
import test from "node:test";

import { canBulkSyncProvider } from "@/lib/providerModels/bulkModelSync";

test("bulk sync skips curated catalogs even when the provider ID needs normalization", () => {
  for (const id of ["kimi-web", "zai-web", " ChatGPT-Web "]) {
    assert.equal(canBulkSyncProvider(id), false, id);
  }
});

test("bulk sync skips registered search tools and legacy search IDs outside the registry", () => {
  assert.equal(canBulkSyncProvider("firecrawl"), false);
  assert.equal(canBulkSyncProvider("brave-search"), false);
  assert.equal(canBulkSyncProvider("fixture-legacy-search"), false);
});

test("bulk sync admits providers that discover models beyond their bundled catalogs", () => {
  for (const id of ["openai", "codebuddy-intl", "codebuddy-cn", "volcengine-coding-plan"]) {
    assert.equal(canBulkSyncProvider(id), true, id);
  }
});
