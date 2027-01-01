// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import {
  FREE_POOL_DISABLED_SOURCES_KEY,
  loadDisabledSources,
  saveDisabledSources,
} from "@/app/(dashboard)/dashboard/settings/components/proxy/SourceToggleBar";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("persists only distinct known source IDs after loading stale preferences", () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", {
    getItem: () => JSON.stringify(["iplocate", "retired", null, "iplocate", 42, "webshare"]),
    setItem,
  });
  const disabled = loadDisabledSources();
  expect(disabled).toEqual(new Set(["iplocate", "webshare"]));
  saveDisabledSources(disabled);
  expect(setItem).toHaveBeenCalledWith(FREE_POOL_DISABLED_SOURCES_KEY, '["iplocate","webshare"]');
});

it.each(["[", "null", '{"disabled":["webshare"]}'])(
  "defaults to all enabled for malformed settings %s",
  (raw) => {
    vi.stubGlobal("localStorage", { getItem: () => raw });
    expect(loadDisabledSources()).toEqual(new Set());
  }
);

it("keeps the selection usable when storage access fails", () => {
  const denied = () => {
    throw new DOMException("Storage unavailable", "SecurityError");
  };
  vi.stubGlobal("localStorage", { getItem: denied, setItem: denied });
  const disabled = loadDisabledSources();
  expect(disabled.size).toBe(0);
  disabled.add("proxifly");
  expect(() => saveDisabledSources(disabled)).not.toThrow();
  expect(loadDisabledSources().size).toBe(0);
  expect(disabled.has("proxifly")).toBe(true);
});

it("can load and save without a browser storage implementation", () => {
  vi.stubGlobal("localStorage", undefined);
  expect(loadDisabledSources()).toEqual(new Set());
  expect(() => saveDisabledSources(new Set(["webshare"]))).not.toThrow();
});
