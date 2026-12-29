import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CsvMappingStep from "@/app/(dashboard)/dashboard/batch/components/wizard/CsvMappingStep";

afterEach(cleanup);

function applyRows(...rows: string[]) {
  const ready = vi.fn();
  render(
    <CsvMappingStep
      csvContent={["id,text", ...rows].join("\n")}
      mapping={{ id: "custom_id", text: "body.messages[0].content" }}
      destination={{ provider: "openai", model: "gpt-4o", endpoint: "/v1/chat/completions" }}
      onChange={vi.fn()}
      onJsonlReady={ready}
    />
  );
  fireEvent.click(screen.getByRole("button", { name: "Apply mapping" }));
  return ready;
}

it("forwards valid rows in order and counts each skipped row once", () => {
  const ready = applyRows('first,"hello, world"', ",", ",no ID", "last,bye");
  expect(ready).toHaveBeenCalledTimes(1);
  const [jsonl, parsed, skipped] = ready.mock.calls[0];
  expect([parsed, skipped]).toEqual([2, 2]);
  expect(
    jsonl
      .trim()
      .split("\n")
      .map((line: string) => JSON.parse(line))
  ).toMatchObject([
    { custom_id: "first", body: { messages: [{ content: "hello, world" }] } },
    { custom_id: "last", body: { messages: [{ content: "bye" }] } },
  ]);
  expect(screen.getByText("2 rows parsed")).toBeTruthy();
  expect(screen.getByText("2 rows skipped")).toBeTruthy();
  expect(screen.getByText("Row 4: custom_id is empty")).toBeTruthy();
});

it("limits diagnostics to five and withholds output when all rows lack IDs", () => {
  const ready = applyRows(",one", ",two", ",three", ",four", ",five", ",six");
  expect(ready).not.toHaveBeenCalled();
  expect(screen.getByText("0 rows parsed")).toBeTruthy();
  expect(screen.getByText("6 rows skipped")).toBeTruthy();
  expect(screen.getAllByText(/^Row \d+:/)).toHaveLength(5);
  expect(screen.queryByText(/^Row 7:/)).toBeNull();
});

it("reports a header with no data separately from skipped rows", () => {
  const ready = applyRows();
  expect(ready).not.toHaveBeenCalled();
  expect(screen.getByText("Row 0: CSV has no data rows")).toBeTruthy();
  expect(screen.queryByText(/rows skipped/)).toBeNull();
});

it("offers no mapping controls for an empty CSV", () => {
  render(
    <CsvMappingStep
      csvContent=""
      mapping={{}}
      destination={null}
      onChange={vi.fn()}
      onJsonlReady={vi.fn()}
    />
  );
  expect(screen.getByText("No columns detected in CSV header.")).toBeTruthy();
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.getByRole("button", { name: "Apply mapping" }).hasAttribute("disabled")).toBe(true);
});
