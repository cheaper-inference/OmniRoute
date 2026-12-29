// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ComboHealthTab from "@/app/(dashboard)/dashboard/analytics/ComboHealthTab";
import ProviderUtilizationTab from "@/app/(dashboard)/dashboard/analytics/ProviderUtilizationTab";

vi.mock("next-intl", () => {
  const translate = Object.assign((key: string) => key, {
    rich: (key: string, tags: { strong: (text: string) => React.ReactNode }) => tags.strong(key),
  });
  return { useTranslations: () => translate };
});
vi.mock("@/lib/display/useProviderNodeMap", () => ({ useProviderNodeMap: () => ({}) }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  {
    name: "comboHealth",
    Tab: ComboHealthTab,
    steps: ["Create", "Send", "Automatic"],
    data: { health: { combos: [] }, errors: {} },
  },
  {
    name: "providerUtilization",
    Tab: ProviderUtilizationTab,
    steps: ["Connect", "Enable", "Automatic"],
    data: { providers: [], data: [] },
  },
])(
  "shows the ordered $name guidance when no data is available",
  async ({ name, Tab, steps, data }) => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json(data))
    );
    render(<Tab />);
    expect(await screen.findByText(name + "GettingStarted")).toBeTruthy();
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(3);
    steps.forEach((step, i) => {
      const text = within(items[i]).getByText(name + "Step" + step);
      expect(text.tagName).toBe(i === 0 ? "STRONG" : "SPAN");
    });
  }
);
