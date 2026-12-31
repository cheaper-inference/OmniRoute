// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi, beforeAll } from "vitest";

// The kit Table (KEA-7886) mounts a persistent horizontal scrollbar that measures the table
// with ResizeObserver, which jsdom does not implement.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});
import { createRoot, type Root } from "react-dom/client";
import { act } from "react";

let container: HTMLElement;
let root: Root;

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")!.set!;
  setter.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: { body: string }) => {
      if (url.includes("/compression/preview")) {
        const body: { engineId: string } = JSON.parse(init.body);
        return {
          ok: true,
          json: async () => ({
            original: "user: x",
            compressed: `c-${body.engineId}`,
            originalTokens: 10,
            compressedTokens: 5,
            savingsPct: 50,
            mode: "stacked",
            durationMs: 1,
            engineBreakdown: [],
            diff: [],
            preservedBlocks: [],
            ruleRemovals: [],
          }),
        };
      }
      if (url.includes("/compression/compare/verify")) {
        const body: { items: { id: string }[] } = JSON.parse(init.body);
        return {
          ok: true,
          json: async () => ({
            results: body.items.map((it) => ({
              id: it.id,
              verdict: "same",
              usdCost: 0.001,
              skippedCapped: false,
            })),
            totalUsd: 0.001 * body.items.length,
            capped: false,
          }),
        };
      }
      // /compression/compare
      return {
        ok: true,
        json: async () => ({
          rows: [
            {
              engine: "rtk",
              meanSavingsPercent: 43,
              meanRetention: 0.98,
              totalCompressedTokens: 700,
            },
            {
              engine: "lite",
              meanSavingsPercent: 1,
              meanRetention: 1.0,
              totalCompressedTokens: 1230,
            },
          ],
        }),
      };
    })
  );
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("CompareView", () => {
  it("renders best-first ranked rows after load", async () => {
    const { CompareView } =
      await import("@/app/(dashboard)/dashboard/compression/studio/CompareView");
    await act(async () => {
      root.render(<CompareView text="$ npm install\n..." />);
    });
    await act(async () => {
      (container.querySelector('[data-testid="compare-load"]') as HTMLButtonElement).dispatchEvent(
        new MouseEvent("click", { bubbles: true })
      );
    });
    const rows = container.querySelectorAll('[data-testid="compare-row"]');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain("rtk");
  });

  it("verify button is disabled until a judge model is entered, then renders verdicts on demand", async () => {
    const { CompareView } =
      await import("@/app/(dashboard)/dashboard/compression/studio/CompareView");
    await act(async () => {
      root.render(<CompareView text="$ npm install" />);
    });
    await act(async () => {
      (container.querySelector('[data-testid="compare-load"]') as HTMLButtonElement).dispatchEvent(
        new MouseEvent("click", { bubbles: true })
      );
    });
    const verifyBtn = container.querySelector('[data-testid="verify-all"]') as HTMLButtonElement;
    // No judge model yet: blocked (GuardedAction, decision 4) — inactive, with the reason
    // exposed, and a click does not verify.
    expect(verifyBtn.getAttribute("aria-disabled")).toBe("true");
    expect(verifyBtn.getAttribute("data-blocked")).toBe("true");
    expect(
      document.getElementById(verifyBtn.getAttribute("aria-describedby") ?? "")
    ).not.toBeNull();
    await act(async () => {
      verifyBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    // The verdict cells stay empty and no verify request goes out.
    expect(
      Array.from(container.querySelectorAll('[data-testid="verify-verdict"]')).map(
        (c) => c.textContent
      )
    ).toEqual(["", ""]);
    expect(
      (globalThis.fetch as unknown as ReturnType<typeof vi.fn>).mock.calls.some(([url]) =>
        String(url).includes("/compression/compare/verify")
      )
    ).toBe(false);
    const modelInput = container.querySelector('[data-testid="verify-model"]') as HTMLInputElement;
    await act(async () => {
      setInputValue(modelInput, "claude-haiku");
    });
    const readyBtn = container.querySelector('[data-testid="verify-all"]') as HTMLButtonElement;
    expect(readyBtn.disabled).toBe(false);
    expect(readyBtn.getAttribute("aria-disabled")).toBeNull();
    await act(async () => {
      (container.querySelector('[data-testid="verify-all"]') as HTMLButtonElement).dispatchEvent(
        new MouseEvent("click", { bubbles: true })
      );
    });
    const verdicts = Array.from(container.querySelectorAll('[data-testid="verify-verdict"]')).map(
      (c) => c.textContent
    );
    expect(verdicts.filter((t) => t === "same").length).toBe(2);
  });
});
