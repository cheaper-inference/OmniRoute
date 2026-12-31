// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import FilterBar from "@/shared/components/FilterBar";

afterEach(cleanup);

it("clears every configured filter when only the last selection is active", () => {
  const props = {
    filters: [
      { key: "provider", label: "Provider" },
      { key: "status", label: "Status", options: ["ok", "down"] },
    ],
    onSearchChange: vi.fn(),
    onFilterChange: vi.fn(),
  };
  const view = render(
    <FilterBar {...props} activeFilters={{ provider: undefined, status: "down" }} />
  );
  const clear = { name: "Clear filters" };
  fireEvent.click(view.getByRole("button", clear));
  expect(props.onSearchChange).toHaveBeenCalledExactlyOnceWith("");
  expect(props.onFilterChange.mock.calls).toEqual([
    ["provider", ""],
    ["status", ""],
  ]);

  view.rerender(<FilterBar {...props} activeFilters={{ provider: undefined, status: "" }} />);
  expect(view.queryByRole("button", clear)).toBeNull();
  expect(view.getByRole<HTMLSelectElement>("combobox", { name: "Status" }).value).toBe("");
});

it("resets a standalone search without emitting a filter change", () => {
  const onSearchChange = vi.fn();
  const onFilterChange = vi.fn();
  const view = render(
    <FilterBar
      searchValue="model"
      placeholder="Find a model"
      onSearchChange={onSearchChange}
      onFilterChange={onFilterChange}
    />
  );
  expect(view.getByPlaceholderText("Find a model")).toBe(view.getByRole("searchbox"));
  fireEvent.click(view.getByRole("button", { name: "Clear filters" }));
  expect(onSearchChange).toHaveBeenCalledExactlyOnceWith("");
  expect(onFilterChange).not.toHaveBeenCalled();
});
