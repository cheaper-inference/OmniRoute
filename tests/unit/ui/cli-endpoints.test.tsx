import { afterEach, expect, it, vi } from "vitest";
import {
  ensureV1,
  getTunnelUrl,
  readPresets,
} from "@/app/(dashboard)/dashboard/cli-code/components/cliEndpoints";

afterEach(() => vi.unstubAllGlobals());

it("normalizes the trailing API version without changing the base path", () => {
  expect(ensureV1(" https://example.com/team/v1/v1/// ")).toBe("https://example.com/team/v1");
  expect(ensureV1("  ")).toBe("");
});

it("prefers API over public and tunnel URLs, ignoring missing values", () => {
  const urls = {
    apiUrl: "https://api.example",
    publicUrl: "https://public.example",
    tunnelUrl: "https://tunnel.example",
  };
  expect(getTunnelUrl(urls)).toBe("https://api.example/v1");
  expect(getTunnelUrl({ ...urls, apiUrl: null })).toBe("https://public.example/v1");
  expect(getTunnelUrl({ tunnelUrl: urls.tunnelUrl })).toBe("https://tunnel.example/v1");
  expect(getTunnelUrl(null)).toBe("");
});

it("reads only the requested preset list and skips malformed entries", () => {
  const valid = { name: "Local", baseUrl: "http://localhost" };
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => (key === "first" ? JSON.stringify([null, valid, { name: 4 }]) : "{"),
  });
  expect(readPresets("first")).toEqual([valid]);
  expect(readPresets("second")).toEqual([]);
});
