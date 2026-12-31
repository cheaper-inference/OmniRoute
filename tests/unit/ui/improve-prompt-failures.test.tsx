import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useImprovePrompt } from "@/app/(dashboard)/dashboard/playground/hooks/useImprovePrompt";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([null, 42, "offline"])(
  "converts a non-Error rejection (%s) to text and clears loading",
  async (failure) => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(failure));
    const { result } = renderHook(() => useImprovePrompt());
    await act(async () => {
      expect(await result.current.improve({ model: "fixture", prompt: "draft" })).toBeNull();
    });
    expect(result.current.error).toBe(String(failure));
    expect(result.current.loading).toBe(false);
  }
);
