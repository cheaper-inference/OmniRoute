// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const cleanupCallbacks: Array<() => void> = [];

function makeContainer(): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  cleanupCallbacks.push(() => container.remove());
  return container;
}

describe("dashboard error boundaries", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    while (cleanupCallbacks.length > 0) cleanupCallbacks.pop()?.();
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("renders a recoverable fallback instead of throwing", async () => {
    const { default: CombosError } =
      await import("../../../src/app/(dashboard)/dashboard/combos/error");
    const container = makeContainer();
    const root = createRoot(container);
    const reset = vi.fn();
    const error = Object.assign(new Error("boom"), { digest: "abc123" });

    await act(async () => {
      root.render(<CombosError error={error} reset={reset} />);
    });

    expect(container.querySelector("[role='alert']")).toBeTruthy();
    expect(container.textContent).toContain("Failed to load combos");
  });

  it("calls reset() exactly once when Try Again is clicked", async () => {
    const { default: CombosError } =
      await import("../../../src/app/(dashboard)/dashboard/combos/error");
    const container = makeContainer();
    const root = createRoot(container);
    const reset = vi.fn();
    const error = Object.assign(new Error("boom"), { digest: undefined });

    await act(async () => {
      root.render(<CombosError error={error} reset={reset} />);
    });

    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent === "Try Again"
    ) as HTMLButtonElement | undefined;
    expect(button).toBeTruthy();

    await act(async () => {
      button?.click();
    });

    expect(reset).toHaveBeenCalledTimes(1);
  });

  it.each(["combos", "settings"])(
    "keeps the digest and retry action for %s without exposing the message",
    async (page) => {
      const { default: Boundary } =
        page === "combos"
          ? await import("../../../src/app/(dashboard)/dashboard/combos/error")
          : await import("../../../src/app/(dashboard)/dashboard/settings/error");
      const container = document.createElement("div");
      const root = createRoot(container);
      const reset = vi.fn();
      const error = Object.assign(new Error("internal details"), { digest: "abc123" });
      try {
        await act(async () => root.render(<Boundary error={error} reset={reset} />));
        const alert = container.querySelector('[role="alert"]');
        expect(alert?.getAttribute("aria-live")).toBe("assertive");
        expect(alert?.textContent).toContain(`Failed to load ${page}`);
        expect(alert?.textContent).toContain("Error ID: abc123");
        expect(alert?.textContent).not.toContain(error.message);
        await act(async () => alert?.querySelector("button")?.click());
        expect(reset).toHaveBeenCalledTimes(1);
      } finally {
        act(() => root.unmount());
      }
    }
  );
});
