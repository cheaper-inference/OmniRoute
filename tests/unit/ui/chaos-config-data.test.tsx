// @vitest-environment jsdom
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DEFAULT_CHAOS_PAGE_CONFIG } from "@/app/(dashboard)/dashboard/chaos/chaosPageTypes";
import { useChaosConfigData } from "@/app/(dashboard)/dashboard/chaos/useChaosConfigData";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const config = { ...DEFAULT_CHAOS_PAGE_CONFIG, maxTokens: 512 };
async function load(payload: unknown) {
  vi.stubGlobal("fetch", async (path: string) =>
    Response.json(path === "/api/chaos/config" ? { config } : payload)
  );
  const { result } = renderHook(useChaosConfigData);
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.config).toEqual(config);
  return result.current.availableProviders;
}

it("prefers connections over data and keeps the first provider regardless of case", async () => {
  const first = { id: "a", provider: "Example", name: "First", defaultModel: "model-1" };
  expect(
    await load({
      connections: [first, { id: "b", provider: "example" }],
      data: [{ id: "ignored" }],
    })
  ).toEqual([first]);
});
it("uses names and IDs when the data envelope lacks provider keys", async () => {
  expect(await load({ data: [{ id: "a", name: "Named" }, { id: "b" }, { id: "" }] })).toEqual([
    { id: "a", provider: "Named", name: "Named", defaultModel: null },
    { id: "b", provider: "b", name: "b", defaultModel: null },
  ]);
});
it("accepts a bare list and uses the provider as the display name", async () => {
  expect(await load([{ id: "a", provider: "Example" }])).toEqual([
    { id: "a", name: "Example", provider: "Example", defaultModel: null },
  ]);
});
it("keeps the loaded config when the provider payload is null", async () => {
  expect(await load(null)).toEqual([]);
});
