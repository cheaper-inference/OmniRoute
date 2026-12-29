// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import UsageAnalytics from "@/shared/components/UsageAnalytics";
import enMessages from "@/i18n/messages/en.json";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const analyticsMessages = enMessages.analytics as Record<string, unknown>;
const translate = (key: string) => {
  const value = analyticsMessages[key];
  return typeof value === "string" ? value : key;
};
translate.has = (key: string) => typeof analyticsMessages[key] === "string";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => translate,
}));

vi.mock("@omniroute/ui-kit/reporting-charts", () => ({
  StackedBarChart: () => <figure data-testid="kit-stacked-bar" />,
  StackedAreaChart: () => <figure data-testid="kit-stacked-area" />,
}));

function buildPayload(totalCost: number, billingType: "all" | "api" | "subscription") {
  return {
    summary: {
      totalTokens: 1_000_000,
      promptTokens: 800_000,
      completionTokens: 200_000,
      totalCost,
      totalRequests: 10,
      uniqueAccounts: 2,
      uniqueApiKeys: 1,
      uniqueModels: 2,
      fastRequests: 0,
      fallbackRatePct: 0,
    },
    billingType,
    byProvider: [],
    byApiKey: [],
    byModel: [],
    dailyTrend: [],
    dailyByModel: [],
    modelNames: [],
  };
}

describe("UsageAnalytics billing-type filter toggle", () => {
  let container: HTMLElement;
  let root: Root | undefined;
  let requestedUrls: string[];

  beforeEach(() => {
    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    localStorage.clear();
    requestedUrls = [];

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        requestedUrls.push(url);
        const parsed = new URL(url, "http://localhost");
        const billingType = parsed.searchParams.get("billingType") || "all";
        const payload =
          billingType === "api"
            ? buildPayload(42.5, "api")
            : billingType === "subscription"
              ? buildPayload(195.0, "subscription")
              : buildPayload(237.5, "all");
        return { ok: true, json: () => Promise.resolve(payload) };
      })
    );
  });

  afterEach(() => {
    if (root) {
      act(() => root!.unmount());
      root = undefined;
    }
    container.remove();
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  async function mountAndFlush() {
    root = createRoot(container);
    await act(async () => {
      root!.render(<UsageAnalytics />);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });
  }

  it("defaults to All Billing and switches to API Billing and Subscriptions with matching API requests", async () => {
    await mountAndFlush();

    expect(requestedUrls.some((url) => url.includes("/api/usage/analytics?"))).toBe(true);
    expect(requestedUrls[0]).not.toContain("billingType=");
    expect(container.textContent).toContain("$237.50");
    expect(container.textContent).not.toContain("subscriptions excluded");
    expect(container.textContent).not.toContain("API-equivalent value");

    const apiRadio = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[role="radio"]')
    ).find((btn) => btn.textContent?.trim() === "API Billing");
    expect(apiRadio).toBeTruthy();

    await act(async () => {
      apiRadio!.click();
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(requestedUrls.some((url) => url.includes("billingType=api"))).toBe(true);
    // This report has no shared daily rows, so the table by provider and date asks for its own.
    const byDateUrls = requestedUrls.filter((url) => url.includes("requests-by-provider-date"));
    expect(byDateUrls.at(-1)).toContain("billingType=api");
    expect(container.querySelector('[data-tooltip*="42.50"]')).not.toBeNull();
    expect(container.textContent).toContain("Metered API billing only (subscriptions excluded)");
    expect(localStorage.getItem("omniroute:analytics-billing-filter")).toBe("api");

    const subRadio = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[role="radio"]')
    ).find((btn) => btn.textContent?.trim() === "Subscriptions");
    expect(subRadio).toBeTruthy();

    await act(async () => {
      subRadio!.click();
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(requestedUrls.some((url) => url.includes("billingType=subscription"))).toBe(true);
    expect(container.querySelector('[data-tooltip*="195.00"]')).not.toBeNull();
    expect(container.textContent).toContain("API-equivalent value of subscription usage");
    expect(localStorage.getItem("omniroute:analytics-billing-filter")).toBe("subscription");
  });
});
