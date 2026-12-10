import assert from "node:assert/strict";
import test from "node:test";
import {
  filterConfiguredProviderEntries,
  readProviderFiltersFromUrl,
  type ProviderConnectionStatusFilter,
  type ProviderEntry,
} from "../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts";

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

test("filters connection status alongside provider search", () => {
  const entries: ProviderEntry[] = [
    { providerId: "active", provider: { name: "Test Active" }, stats: { total: 2 } },
    {
      providerId: "inactive",
      provider: { name: "Test Inactive" },
      stats: { total: 1, allDisabled: true },
    },
    { providerId: "new", provider: { name: "Test New" }, stats: { total: 0 } },
    { providerId: "other", provider: { name: "Other" }, stats: { total: 1 } },
  ].map<ProviderEntry>((entry) => ({
    ...entry,
    displayAuthType: "apikey",
    toggleAuthType: "apikey",
  }));
  const cases: [ProviderConnectionStatusFilter, string[]][] = [
    ["all", ["active", "inactive", "new"]],
    ["active", ["active"]],
    ["inactive", ["inactive"]],
    ["no-connection", ["new"]],
  ];

  for (const [status, providerIds] of cases) {
    const filtered = filterConfiguredProviderEntries(
      entries,
      false,
      "Test",
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      status
    );
    assert.deepEqual(filtered.map((entry) => entry.providerId), providerIds);
  }
});
