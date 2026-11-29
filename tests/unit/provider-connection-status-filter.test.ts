import assert from "node:assert/strict";
import test from "node:test";
import { readProviderFiltersFromUrl } from "../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts";

test("reads catalog connection status alongside category and search", () => {
  for (const connectionStatus of ["active", "inactive", "no-connection"]) {
    const params = new URLSearchParams({ status: connectionStatus, cat: "oauth", search: "kimi" });
    assert.deepEqual(readProviderFiltersFromUrl(params), {
      connectionStatus,
      category: "oauth",
      showFreeOnly: false,
      searchQuery: "kimi",
    });
  }
  assert.deepEqual(readProviderFiltersFromUrl(new URLSearchParams("status=unknown")), {});
});
