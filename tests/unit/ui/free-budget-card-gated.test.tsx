// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

// The kit Table (KEA-7886) mounts a persistent horizontal scrollbar that measures the table
// with ResizeObserver, which jsdom does not implement.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const { default: FreeBudgetCard } =
  await import("../../../src/app/(dashboard)/dashboard/usage/components/FreeBudgetCard");

const summary = {
  steadyRecurringTokens: 1_503_225_000,
  steadyWithRecurringCreditsTokens: 1_504_225_000,
  firstMonthRealisticTokens: 2_129_725_000,
  usedThisMonth: 0,
  remaining: 1_503_225_000,
  modelCount: 453,
  poolCount: 35,
  perModel: [],
  boostMonthlyTokens: 24_000_000,
  uncappedProviders: ["gemini"],
  gatedRecurringTokens: 6_000_000,
  gatedProviders: ["modelscope"],
  catalogUpdatedAt: null,
  noCredentialProviders: [],
};

describe("FreeBudgetCard", () => {
  beforeAll(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("renders a generic gated callout and keeps gated models out of the open pool bar", async () => {
    const openModel = {
      provider: "test-open-provider",
      modelId: "open-model",
      displayName: "Open model",
      monthlyTokens: 1_503_225_000,
      creditTokens: 0,
      freeType: "recurring-monthly",
      poolKey: null,
      tos: "ok",
      gates: ["new-accounts-only"],
    };
    const gatedModel = {
      ...openModel,
      provider: "modelscope",
      modelId: "gated-model",
      displayName: "Gated model",
      monthlyTokens: 6_000_000,
      gates: ["other"],
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ ...summary, perModel: [openModel, gatedModel] }))
    );
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    await act(async () => {
      root.render(<FreeBudgetCard />);
    });
    await act(async () => {});
    expect(el.textContent).toContain("gatedQuota");
    const label = Array.from(el.querySelectorAll("span")).find(
      (span) => span.textContent === "gatedQuota"
    );
    expect(label?.parentElement?.textContent).toContain("modelscope");
    const segments = Array.from(el.querySelectorAll('[data-testid="bar-segment"]'));
    expect(segments).toHaveLength(1);
    expect(segments[0].getAttribute("title")).toContain("Open model");
    expect(el.querySelector('[data-testid="budget-table"]')?.textContent).toContain("Gated model");
  });

  it("hides the callout when the gated total is zero", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({ ...summary, gatedRecurringTokens: 0, gatedProviders: [] }),
            { status: 200 }
          )
      )
    );
    const el = document.createElement("div");
    document.body.appendChild(el);
    await act(async () => {
      createRoot(el).render(<FreeBudgetCard />);
    });
    await act(async () => {});
    expect(el.textContent).not.toContain("gated");
  });

  it.each(["HTTP", "network"] as const)(
    "replaces the loading status with a warning after a failure (%s)",
    async (failure) => {
      const request = Promise.withResolvers<Response>();
      vi.stubGlobal("fetch", vi.fn().mockReturnValue(request.promise));
      const el = document.createElement("div");
      const root = createRoot(el);

      try {
        await act(async () => {
          root.render(<FreeBudgetCard />);
        });
        expect(el.querySelector('[role="status"]')?.textContent).toBe("loading");

        await act(async () => {
          if (failure === "HTTP") request.resolve(new Response(null, { status: 503 }));
          else request.reject(new Error("Request failed"));
        });
        const warning = el.querySelector('[data-variant="warning"]');
        expect(warning?.textContent).toBe("loadFailed");
        expect(warning?.querySelector("button")).toBeNull();
      } finally {
        await act(async () => root.unmount());
      }
    }
  );
});
