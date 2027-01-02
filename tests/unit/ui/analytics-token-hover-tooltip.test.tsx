// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { TranslationValues } from "next-intl";
import {
  StatCard,
  CompactStatGrid,
  ApiKeyTable,
  ProviderTable,
  MostActiveDay7d,
} from "@/shared/components/analytics/charts";
import { ModelTable } from "@/shared/components/analytics/ModelTable";
import RequestCountTable from "@/shared/components/analytics/RequestCountTable";
import { fmtFull } from "@/shared/utils/formatting";

// The kit Table (KEA-7886) mounts a persistent horizontal scrollbar that measures the table
// with ResizeObserver, which jsdom does not implement.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

// The shared Tooltip is a kit Tooltip (Radix) since KEA-7886: it opens on `pointermove`
// over the trigger element (the Tooltip's child), after `delayMs`, and portals its
// content to document.body with a `role="tooltip"` node that mirrors the content.
const hover = (el: Element | null | undefined) =>
  el?.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerType: "mouse" }));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => {
    const t = (key: string, values?: TranslationValues) => {
      if (values) return `${key}:${JSON.stringify(values)}`;
      return key;
    };
    t.has = () => false;
    return t;
  },
}));

describe("Analytics Token Hover Tooltips", () => {
  let container: HTMLElement;
  // Every root is unmounted before the DOM is wiped: a still-mounted root keeps its open
  // Radix tooltip, which closes (and removes its already-wiped portal node) when the next
  // test opens one — Radix closes other open tooltips on a document-level event.
  let roots: Array<ReturnType<typeof createRoot>> = [];
  const mountRoot = () => {
    const root = createRoot(container);
    roots.push(root);
    return root;
  };

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    act(() => roots.forEach((root) => root.unmount()));
    roots = [];
    container.remove();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("StatCard renders rich custom tooltip when provided, else falls back to value title", async () => {
    vi.useFakeTimers();
    const root = mountRoot();
    await act(async () => {
      root.render(
        <div>
          <StatCard
            icon="generating_tokens"
            label="Total Tokens"
            value="1.5B"
            tooltip={fmtFull(1532481200)}
          />
          <StatCard icon="payments" label="Est. Cost" value="$1180.27" />
        </div>
      );
    });

    const values = container.querySelectorAll(".text-2xl.font-semibold");
    expect(values).toHaveLength(2);
    expect(values[0]?.getAttribute("data-tooltip")).toBe(fmtFull(1532481200));
    expect(values[0]?.textContent).toBe("1.5B");
    expect(values[1]?.getAttribute("title")).toBe("$1180.27");
    expect(values[1]?.textContent).toBe("$1180.27");

    // Trigger hover on the first StatCard value (the Tooltip wraps it in `.ci-tooltip`)
    const trigger = container.querySelector(".ci-tooltip.w-fit.max-w-full");
    expect(trigger).not.toBeNull();

    await act(async () => {
      hover(values[0]);
      await vi.advanceTimersByTimeAsync(250);
    });

    // Check portal tooltip content in document.body
    const tooltipPortal = document.body.querySelector('[role="tooltip"]');
    expect(tooltipPortal).not.toBeNull();
    expect(tooltipPortal?.textContent).toContain("Total Tokens");
    expect(tooltipPortal?.textContent).toContain(`tokens : ${fmtFull(1532481200)} tokens`);
    vi.useRealTimers();
  });

  it("CompactStatGrid renders rich custom tooltip when provided", async () => {
    vi.useFakeTimers();
    const root = mountRoot();
    await act(async () => {
      root.render(
        <CompactStatGrid
          sections={[
            {
              title: "Performance",
              items: [
                {
                  icon: "speed",
                  label: "Avg Tokens/Req",
                  value: "131.5K",
                  tooltip: `tokens : ${fmtFull(131482)} tokens`,
                },
                {
                  icon: "bolt",
                  label: "Fast Requests",
                  value: "0",
                },
              ],
            },
          ]}
        />
      );
    });

    const statElements = container.querySelectorAll(".text-sm.font-semibold.text-right");
    expect(statElements).toHaveLength(2);
    expect(statElements[0]?.getAttribute("data-tooltip")).toBe(
      `tokens : ${fmtFull(131482)} tokens`
    );
    expect(statElements[1]?.getAttribute("title")).toBe("0");

    // Trigger hover on the first stat item
    const trigger = statElements[0]?.closest(".ci-tooltip");
    expect(trigger).not.toBeNull();

    await act(async () => {
      hover(statElements[0]);
      await vi.advanceTimersByTimeAsync(250);
    });

    const tooltipPortal = document.body.querySelector('[role="tooltip"]');
    expect(tooltipPortal).not.toBeNull();
    expect(tooltipPortal?.textContent).toContain("Avg Tokens/Req");
    expect(tooltipPortal?.textContent).toContain(`tokens : ${fmtFull(131482)} tokens`);
    vi.useRealTimers();
  });

  it("ApiKeyTable renders full token counts as title hover tooltips", async () => {
    const root = mountRoot();
    const mockData = [
      {
        apiKeyId: "key-12345678",
        apiKeyName: "Default Key",
        requests: 10,
        promptTokens: 1532000000,
        completionTokens: 6900000,
        totalTokens: 1538900000,
        cost: 12.34,
      },
    ];

    await act(async () => {
      root.render(<ApiKeyTable byApiKey={mockData} />);
    });

    const rows = container.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(1);

    const cells = rows[0]?.querySelectorAll("td");
    // promptTokens
    expect(cells?.[2]?.getAttribute("title")).toBe(fmtFull(1532000000));
    expect(cells?.[2]?.textContent?.trim()).toBe("1.5B");
    // completionTokens
    expect(cells?.[3]?.getAttribute("title")).toBe(fmtFull(6900000));
    expect(cells?.[3]?.textContent?.trim()).toBe("6.9M");
    // totalTokens
    expect(cells?.[4]?.getAttribute("title")).toBe(fmtFull(1538900000));
    expect(cells?.[4]?.textContent?.trim()).toBe("1.5B");
  });

  it("ProviderTable renders full token counts as title hover tooltips", async () => {
    const root = mountRoot();
    const mockData = [
      {
        provider: "anthropic",
        requests: 15,
        promptTokens: 2000000,
        completionTokens: 500000,
        totalTokens: 2500000,
        cost: 5.5,
      },
    ];

    await act(async () => {
      root.render(<ProviderTable byProvider={mockData} />);
    });

    const rows = container.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(1);

    const cells = rows[0]?.querySelectorAll("td");
    // promptTokens
    expect(cells?.[2]?.getAttribute("title")).toBe(fmtFull(2000000));
    expect(cells?.[2]?.textContent?.trim()).toBe("2.0M");
    // completionTokens
    expect(cells?.[3]?.getAttribute("title")).toBe(fmtFull(500000));
    expect(cells?.[3]?.textContent?.trim()).toBe("500.0K");
    // totalTokens
    expect(cells?.[4]?.getAttribute("title")).toBe(fmtFull(2500000));
    expect(cells?.[4]?.textContent?.trim()).toBe("2.5M");
  });

  it("ModelTable renders full token counts as title hover tooltips", async () => {
    const root = mountRoot();
    const mockData = [
      {
        model: "claude-3-7-sonnet",
        requests: 20,
        promptTokens: 10000000,
        completionTokens: 2000000,
        totalTokens: 12000000,
        cost: 10.0,
      },
    ];

    await act(async () => {
      root.render(<ModelTable byModel={mockData} summary={{ totalTokens: 12000000 }} />);
    });

    const rows = container.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(1);

    const cells = rows[0]?.querySelectorAll("td");
    // promptTokens
    expect(cells?.[2]?.getAttribute("title")).toBe(fmtFull(10000000));
    expect(cells?.[2]?.textContent?.trim()).toBe("10.0M");
    // completionTokens
    expect(cells?.[3]?.getAttribute("title")).toBe(fmtFull(2000000));
    expect(cells?.[3]?.textContent?.trim()).toBe("2.0M");
    // totalTokens
    expect(cells?.[4]?.getAttribute("title")).toBe(fmtFull(12000000));
    expect(cells?.[4]?.textContent?.trim()).toBe("12.0M");
  });

  it("RequestCountTable renders full totalTokens count as title hover tooltip", async () => {
    const root = mountRoot();
    const mockData = [
      {
        date: "2026-09-03",
        provider: "openai",
        requests: 5,
        promptTokens: 1000,
        completionTokens: 500,
        totalTokens: 1500000,
      },
    ];

    await act(async () => {
      root.render(
        <RequestCountTable
          rows={mockData}
          sortBy="date"
          sortOrder="desc"
          onToggleSort={() => {}}
          dateLabel="Date"
          providerLabel="Provider"
          requestsLabel="Requests"
          totalLabel="Total"
        />
      );
    });

    const rows = container.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(1);

    const cells = rows[0]?.querySelectorAll("td");
    // totalTokens cell (index 3)
    expect(cells?.[3]?.getAttribute("title")).toBe(fmtFull(1500000));
    expect(cells?.[3]?.textContent?.trim()).toBe("1.5M");
  });

  it("MostActiveDay7d renders rich custom tooltip on hover", async () => {
    vi.useFakeTimers();
    const root = mountRoot();
    // Use today's date formatted as YYYY-MM-DD
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const mockActivityMap: Record<string, number> = {
      [todayKey]: 309080259,
    };

    await act(async () => {
      root.render(<MostActiveDay7d activityMap={mockActivityMap} />);
    });

    const trigger = container.querySelector(".ci-tooltip.w-fit");
    expect(trigger).not.toBeNull();

    await act(async () => {
      hover(trigger?.querySelector("[data-tooltip]"));
      await vi.advanceTimersByTimeAsync(250);
    });

    const tooltipPortal = document.body.querySelector('[role="tooltip"]');
    expect(tooltipPortal).not.toBeNull();
    expect(tooltipPortal?.textContent).toContain(`tokens : ${fmtFull(309080259)} tokens`);
    vi.useRealTimers();
  });
});
