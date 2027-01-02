// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import UsageStats from "@/shared/components/UsageStats";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  useSearchParams: () => new URLSearchParams("tab=usage&sortBy=provider&sortOrder=asc"),
}));
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/hooks/useDisplayTimeZone", () => ({ useDisplayTimeZone: () => "UTC" }));
vi.mock("@/shared/components/UsageOverview", () => ({ default: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  replace.mockClear();
});

it.each(["model", "account"])(
  "preserves %s columns and sort keys across usage views",
  async (kind) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }));
    render(<UsageStats />);
    const tables = await screen.findAllByRole("table");
    const account = kind === "account";
    const table = within(tables[account ? 1 : 0]);
    const labels = () => table.getAllByRole("columnheader").map((head) => head.textContent);
    const common = ["model", "provider", ...(account ? ["account"] : []), "requests", "lastUsed"];
    expect(labels()).toEqual([...common, "inputTokens", "outputTokens", "totalTokens"]);
    expect(table.getByRole("columnheader", { name: "provider" }).getAttribute("aria-sort")).toBe(
      "ascending"
    );

    function checkSort(name: string, field: string, direction = "asc") {
      fireEvent.click(table.getByRole("button", { name }));
      expect(replace).toHaveBeenLastCalledWith(
        `?tab=usage&sortBy=${field}&sortOrder=${direction}`,
        { scroll: false }
      );
    }
    checkSort("provider", "provider", "desc");
    if (account) checkSort("account", "accountName");
    checkSort("model", "rawModel");
    checkSort("requests", "requests");
    checkSort("lastUsed", "lastUsed");
    checkSort("inputTokens", "promptTokens");
    checkSort("outputTokens", "completionTokens");
    checkSort("totalTokens", "totalTokens");

    fireEvent.click(screen.getByText("costs"));
    expect(labels()).toEqual([...common, "inputCost", "outputCost", "totalCost"]);
    checkSort("inputCost", "promptTokens");
    checkSort("outputCost", "completionTokens");
    checkSort("totalCost", "cost");
  }
);
