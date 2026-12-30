import { act, cleanup, renderHook } from "@testing-library/react";
import { ReadonlyURLSearchParams } from "next/navigation";
import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";

import { useProviderUrlFilters } from "@/app/(dashboard)/dashboard/providers/hooks/useProviderUrlFilters";
import {
  PROVIDER_DISPLAY_MODE_STORAGE_KEY,
  type ProviderDisplayMode,
} from "@/app/(dashboard)/dashboard/providers/providerPageStorage";
import type { ProviderConnectionStatusFilter } from "@/app/(dashboard)/dashboard/providers/providerPageUtils";

vi.unmock("next/navigation");

afterEach(() => {
  cleanup();
  localStorage.removeItem(PROVIDER_DISPLAY_MODE_STORAGE_KEY);
  history.replaceState(null, "", "/");
});

function useFilters(searchParams: ReadonlyURLSearchParams) {
  const [providerDisplayMode, setProviderDisplayMode] = useState<ProviderDisplayMode>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [modelSearchQuery, setModelSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [activeServiceKind, setActiveServiceKind] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ProviderConnectionStatusFilter>("all");
  const filters = {
    searchParams,
    providerDisplayMode,
    setProviderDisplayMode,
    searchQuery,
    setSearchQuery,
    modelSearchQuery,
    setModelSearchQuery,
    activeCategory,
    setActiveCategory,
    showFreeOnly,
    setShowFreeOnly,
    activeServiceKind,
    setActiveServiceKind,
    connectionStatus,
    setConnectionStatus,
  };
  return { ...filters, ...useProviderUrlFilters(filters) };
}

it("restores shared filters before writing edits and clears them on navigation", () => {
  localStorage.setItem(PROVIDER_DISPLAY_MODE_STORAGE_KEY, "configured");
  const query =
    "search=Studio&model=group%2Fvoice&mode=compact&cat=free&media=tts&status=active&tab=links";
  history.replaceState(null, "", "/dashboard/providers?" + query);
  const { result, rerender } = renderHook(useFilters, {
    initialProps: new ReadonlyURLSearchParams(query),
  });
  expect(result.current).toMatchObject({
    displayModePreferenceReady: true,
    providerDisplayMode: "compact",
    searchQuery: "Studio",
    modelSearchQuery: "group/voice",
    showFreeOnly: true,
    activeCategory: null,
    activeServiceKind: "tts",
    connectionStatus: "active",
  });
  expect(location.search).toBe("?" + query);
  act(() => result.current.setModelSearchQuery("  next/model  "));
  const edited = new URLSearchParams(location.search);
  expect(edited.get("model")).toBe("next/model");
  expect(edited.get("tab")).toBe("links");

  history.replaceState(null, "", "/dashboard/providers");
  rerender(new ReadonlyURLSearchParams());
  expect(result.current).toMatchObject({
    providerDisplayMode: "configured",
    searchQuery: "",
    modelSearchQuery: "",
    showFreeOnly: false,
    activeCategory: null,
    activeServiceKind: null,
    connectionStatus: "all",
  });
  expect(location.search).toBe("?mode=configured");
});
