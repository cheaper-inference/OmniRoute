// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";

// The copied-state reset timer used to outlive the component: after an unmount (or the
// test file's jsdom teardown) it still called setCopied(null), and React threw
// "window is not defined" as an unhandled error that failed the Vitest job.

type CopyApi = ReturnType<typeof useCopyToClipboard>;

function mountHook(resetDelay?: number) {
  const api: { current: CopyApi | null } = { current: null };
  function Probe() {
    api.current = useCopyToClipboard(resetDelay);
    return <span data-copied={api.current.copied ?? ""} />;
  }
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => root.render(<Probe />));
  return {
    api,
    el,
    unmount: () => {
      act(() => root.unmount());
      el.remove();
    },
  };
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    configurable: true,
  });
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe("useCopyToClipboard reset timer", () => {
  it("still resets the copied state after the delay while mounted", async () => {
    const { api, el, unmount } = mountHook(2000);
    await act(async () => {
      await api.current!.copy("value", "row-1");
    });
    expect(el.querySelector("span")!.getAttribute("data-copied")).toBe("row-1");
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(el.querySelector("span")!.getAttribute("data-copied")).toBe("");
    unmount();
  });

  it("leaves no pending reset timer after unmount", async () => {
    const { api, unmount } = mountHook(2000);
    await act(async () => {
      await api.current!.copy("value", "row-1");
    });
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
