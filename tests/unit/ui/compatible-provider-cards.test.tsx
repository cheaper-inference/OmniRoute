import { expect, it, vi } from "vitest";

import {
  systemOneProviderCards,
  toCompatibleProviderEntry,
} from "@/app/(dashboard)/dashboard/providers/components/compatibleProviderEntries";

it("keeps only System One cards in node order and preserves optional icons", () => {
  const first = { id: "z", name: "Zulu", type: "systemone-compatible", iconUrl: "/z.svg" };
  const last = { id: "a", name: "Alpha", type: "systemone-compatible", iconUrl: null };
  const others = [
    { id: "legacy", name: "Legacy" },
    { id: "systemone-compatible-other", name: "Other", type: "openai-compatible" },
  ];
  expect(systemOneProviderCards(others)).toEqual([]);
  const cards = systemOneProviderCards(Object.freeze([first, ...others, last]));
  expect(cards).toStrictEqual([
    { id: "z", name: "Zulu", textIcon: "SO", color: "#2563EB", iconUrl: "/z.svg" },
    { id: "a", name: "Alpha", textIcon: "SO", color: "#2563EB", iconUrl: null },
  ]);
});

it("uses the provider ID for stats and keeps compatible display separate from API key toggles", () => {
  const provider = { id: "systemone-compatible-local", name: "Local Decisions" };
  const stats = { active: 2, total: 3 };
  const getStats = vi.fn(() => stats);
  const entry = toCompatibleProviderEntry(provider, getStats);
  expect(getStats).toHaveBeenCalledExactlyOnceWith(provider.id, "apikey");
  expect(entry.providerId).toBe(provider.id);
  expect(entry.provider).toBe(provider);
  expect(entry.stats).toBe(stats);
  expect(entry.displayAuthType).toBe("compatible");
  expect(entry.toggleAuthType).toBe("apikey");
});
