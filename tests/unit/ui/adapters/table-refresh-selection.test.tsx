// @vitest-environment jsdom
import { useState } from "react";
import FilterBar from "@/shared/components/FilterBar";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import DataTable, { type DataTableRow, type DataTableColumn } from "@/shared/components/DataTable";

afterEach(cleanup);

it("keeps a zero-ID selection and custom heading while refreshing reordered rows", () => {
  const rows = [
    { id: 0, name: "Alpha" },
    { id: 42, name: "Beta" },
  ];
  const props = {
    label: "Usage",
    columns: [{ key: "name", label: "Team", maxWidth: "12rem" }],
    renderHeader: (column: DataTableColumn) => <strong>{column.label} name</strong>,
    renderCell: (row: DataTableRow, column: DataTableColumn) => String(row[column.key]),
    selectedId: 0,
  };
  const view = render(<DataTable {...props} data={rows} />);
  const selected = () => view.getByRole("row", { name: "Alpha" }).getAttribute("aria-selected");
  expect(selected()).toBe("true");
  view.rerender(<DataTable {...props} data={rows} loading />);
  view.getByRole("status");
  expect(view.getByText("Alpha").closest("tr")?.getAttribute("aria-selected")).toBe("true");
  view.rerender(<DataTable {...props} data={[rows[1], rows[0]]} />);
  expect(view.queryByRole("status")).toBeNull();
  view.getByRole("columnheader", { name: "Team name" });
  expect(view.getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["Beta", "Alpha"]);
  expect(selected()).toBe("true");
  expect(view.getByRole("row", { name: "Beta" }).getAttribute("aria-selected")).toBe("false");
  expect(view.getByRole("cell", { name: "Alpha" }).style.maxWidth).toBe("12rem");
});

it("keeps the selected row when clearing a filter restores earlier rows", () => {
  function FilteredTable() {
    const [status, setStatus] = useState("down");
    const rows = [
      { id: 42, name: "Beta", status: "ok" },
      { id: 0, name: "Alpha", status: "down" },
    ];
    return (
      <>
        <FilterBar
          filters={[{ key: "status", label: "Status", options: ["ok", "down"] }]}
          activeFilters={{ status }}
          onSearchChange={() => {}}
          onFilterChange={(_, value) => setStatus(value)}
        />
        <DataTable
          label="Usage"
          columns={[{ key: "name", label: "Team" }]}
          data={rows.filter((row) => !status || row.status === status)}
          selectedId={0}
          renderCell={(row) => String(row.name)}
        />
      </>
    );
  }
  const view = render(<FilteredTable />);
  expect(view.queryByRole("row", { name: "Beta" })).toBeNull();
  expect(view.getByRole("row", { name: "Alpha" }).getAttribute("aria-selected")).toBe("true");
  fireEvent.click(view.getByRole("button", { name: "Clear filters" }));
  expect(view.getByRole("row", { name: "Beta" }).getAttribute("aria-selected")).toBe("false");
  expect(view.getByRole("row", { name: "Alpha" }).getAttribute("aria-selected")).toBe("true");
});
