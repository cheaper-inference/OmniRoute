// @vitest-environment jsdom
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useAvailableModels } from "@/app/(dashboard)/dashboard/translator/hooks/useAvailableModels";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("sorts catalog IDs and applies format priorities before falling back to the first model", async () => {
  const capabilities = { supportsThinking: true, effort_tiers: ["low", "high"], vision: true };
  vi.stubGlobal("fetch", async () =>
    Response.json({
      data: [{ id: "o1-mini" }, { id: "gpt-4o", capabilities }, { id: "claude-sonnet" }],
    })
  );
  const { result } = renderHook(() => useAvailableModels());
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.availableModels).toEqual(["claude-sonnet", "gpt-4o", "o1-mini"]);
  expect(result.current.modelCapabilities["gpt-4o"]).toEqual(capabilities);
  expect(result.current.pickModelForFormat("openai-responses")).toBe("gpt-4o");
  expect(result.current.pickModelForFormat("other")).toBe("claude-sonnet");
});

it("keeps the full capability map when filtering the visible provider", async () => {
  const capabilities = {
    supportsThinking: null,
    supportsPersistent: true,
    persistentTransport: "openai-responses",
  };
  vi.stubGlobal("fetch", async () =>
    Response.json({ data: [{ id: "aa/chat" }, { id: "bb/chat", capabilities }] })
  );
  const { result } = renderHook(() => useAvailableModels("aa"));
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.availableModels).toEqual(["aa/chat"]);
  expect(result.current.modelCapabilities["bb/chat"]).toEqual(capabilities);
});

it("clears the catalog when a null entry interrupts the model list", async () => {
  vi.stubGlobal("fetch", async () =>
    Response.json({ data: [{ id: "gpt-4o", capabilities: { supportsThinking: true } }, null] })
  );
  const { result } = renderHook(() => useAvailableModels());
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.availableModels).toEqual([]);
  expect(result.current.modelCapabilities).toEqual({});
  expect(result.current.pickModelForFormat("openai")).toBe("");
});

it("finishes loading with an empty list when the catalog envelope is missing", async () => {
  vi.stubGlobal("fetch", async () => Response.json({ error: "unavailable" }));
  const { result } = renderHook(() => useAvailableModels());
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.availableModels).toEqual([]);
  expect(result.current.modelCapabilities).toEqual({});
});
