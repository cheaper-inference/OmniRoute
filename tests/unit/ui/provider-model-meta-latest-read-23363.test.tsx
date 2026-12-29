// @vitest-environment jsdom
//
// #23363: the catalog "Vision capable" checkbox reads modelMeta, so a metadata
// read started before a save must not land after the post-save refresh and
// bring the old rows back. Only the latest fetchProviderModelMeta read applies.

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next-intl", () => {
  const t = (key: string) => key;
  return { useTranslations: () => t };
});
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({ success: vi.fn(), error: vi.fn() }),
}));

const { useProviderModels } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderModels");

type HookResult = ReturnType<typeof useProviderModels>;
const MODEL_ID = "deepseek/deepseek-v4.1-flash-1214-free";
const mounted: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

/**
 * A JSON response for the fetch stub.
 *
 * @param body - Response body.
 * @returns The response.
 */
function json(body: unknown): Response {
  return new Response(JSON.stringify(body), { status: 200 });
}

/**
 * Mounts useProviderModels and exposes its latest result.
 *
 * @returns Accessor for the latest hook result.
 */
async function renderHook(): Promise<() => HookResult> {
  let latest: HookResult | undefined;
  function Probe() {
    latest = useProviderModels("tokenrouter", false);
    return null;
  }
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(<Probe />);
  });
  mounted.push({ root, el });
  return () => latest as HookResult;
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

afterEach(() => {
  for (const { root, el } of mounted.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
});

it("ignores a metadata read that resolves after a newer one", async () => {
  let releaseStale: (() => void) | undefined;
  let metaReads = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (!String(url).startsWith("/api/provider-models")) return json({ models: [] });
      metaReads += 1;
      if (metaReads === 1) {
        // Started before the save: still holds the old override.
        await new Promise<void>((resolve) => {
          releaseStale = resolve;
        });
        return json({ models: [{ id: MODEL_ID, supportsVision: true }] });
      }
      // The post-save refresh: the override is gone.
      return json({ models: [{ id: MODEL_ID }] });
    })
  );
  const result = await renderHook();

  let stale: Promise<void> | undefined;
  await act(async () => {
    stale = result().fetchProviderModelMeta();
  });
  await act(async () => {
    await result().fetchProviderModelMeta();
  });
  expect(result().modelMeta.customModels).toEqual([{ id: MODEL_ID }]);

  await act(async () => {
    releaseStale?.();
    await stale;
  });
  expect(result().modelMeta.customModels).toEqual([{ id: MODEL_ID }]);
});
