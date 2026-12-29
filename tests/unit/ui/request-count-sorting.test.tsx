// @vitest-environment jsdom
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import RequestCountTable from "@/shared/components/analytics/RequestCountTable";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ["date", "Day"],
  ["provider", "Service"],
  ["requests", "Calls"],
  ["totalTokens", "Tokens"],
] as const)("reports the %s field and exposes its current sort direction", (field, label) => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  const onToggleSort = vi.fn();
  const props = {
    rows: [],
    sortBy: field,
    onToggleSort,
    dateLabel: "Day",
    providerLabel: "Service",
    requestsLabel: "Calls",
    totalLabel: "Tokens",
  };
  const view = render(<RequestCountTable {...props} sortOrder="asc" />);
  const header = () => view.getByRole("columnheader", { name: label });
  expect(header().getAttribute("aria-sort")).toBe("ascending");
  for (const cell of view.getAllByRole("columnheader")) {
    if (cell !== header()) expect(cell.getAttribute("aria-sort")).toBe("none");
  }
  fireEvent.click(within(header()).getByRole("button"));
  expect(onToggleSort).toHaveBeenCalledExactlyOnceWith(field);
  view.rerender(<RequestCountTable {...props} sortOrder="desc" />);
  expect(header().getAttribute("aria-sort")).toBe("descending");
});
