// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import Client from "../../../src/app/(dashboard)/dashboard/resilience/connections/components/ResilienceConnectionsClient";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/hooks/useLocalOnlyAccess", () => ({ useLocalOnlyBlocked: () => false }));

it("ignores a superseded poll but shows a transient error when its replacement times out", async () => {
  vi.useFakeTimers();
  const el = document.createElement("div");
  const root = createRoot(el);
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const poll = vi.spyOn(globalThis, "fetch").mockImplementation(
    (_url, init) =>
      new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener("abort", () =>
          reject(new DOMException("Cancelled", "AbortError"))
        );
      })
  );
  try {
    await act(async () => {
      root.render(<Client />);
    });
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(poll).toHaveBeenCalledTimes(2);
    expect(poll.mock.calls[0][1]?.signal?.aborted).toBe(true);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(24999);
    });
    expect(el.textContent).not.toContain("pollErrorTransient");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1);
    });
    expect(el.textContent).toContain("pollErrorTransient");
    expect(warn).not.toHaveBeenCalledWith(
      "[ResilienceConnectionsClient] fetch error:",
      expect.anything()
    );
  } finally {
    act(() => root.unmount());
    poll.mockRestore();
    warn.mockRestore();
    vi.useRealTimers();
  }
});
