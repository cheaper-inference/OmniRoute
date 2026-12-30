// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ComboCatalogTable from "@/app/(dashboard)/dashboard/models/ComboCatalogTable";
import type { ComboCatalogStep } from "@/app/(dashboard)/dashboard/models/comboCatalogUtils";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { name?: string; count?: number }) =>
    [key, values?.name ?? values?.count].filter(Boolean).join(" "),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function catalog(models: ComboCatalogStep[]) {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  const onSort = vi.fn();
  const view = render(
    <ComboCatalogTable
      rows={[
        {
          id: "row-1",
          name: "demo",
          displayName: "Demo",
          strategy: "round-robin",
          status: "paused",
          models,
          memberCount: models.length,
        },
      ]}
      page={1}
      pageCount={1}
      totalCount={1}
      startIndex={0}
      selectedIds={new Set()}
      activeTestingKeys={new Set()}
      testResults={{}}
      sortField="name"
      sortDirection="asc"
      onSort={onSort}
      onToggleSelect={vi.fn()}
      onToggleSelectAll={vi.fn()}
      onTestCombo={vi.fn()}
      onPrevious={vi.fn()}
      onNext={vi.fn()}
    />
  );
  return { ...view, onSort };
}

it("labels the first three members and counts both hidden members", () => {
  const view = catalog([
    { model: "provider/first", label: "Preferred" },
    { model: "nested", kind: "combo-ref" },
    { model: "provider/group/third" },
    { model: "provider/fourth" },
    { model: "provider/fifth" },
  ]);
  expect(view.getByTitle("provider/first").textContent).toBe("Preferred");
  expect(view.getByTitle("nested").textContent).toBe("comboRefMember nested");
  expect(view.getByTitle("provider/group/third").textContent).toBe("third");
  expect(view.queryByTitle("provider/fourth")).toBeNull();
  view.getByText("moreMembers 2");
  view.getByText("5 modelCountPlural");
});

it("sorts by member count even for an empty combo", () => {
  const view = catalog([]);
  view.getByText("0 modelCountPlural");
  expect(view.queryByText(/moreMembers/)).toBeNull();
  fireEvent.click(view.getByText("members"));
  expect(view.onSort).toHaveBeenCalledWith("memberCount");
});
