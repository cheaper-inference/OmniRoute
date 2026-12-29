import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ToolBackups from "@/app/(dashboard)/dashboard/cli-code/components/ToolBackups";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("keeps backup visibility controlled by the card and exposes the empty state", () => {
  const props = { backups: [], restoringBackup: null, onToggle: vi.fn(), onRestore: vi.fn() };
  const { rerender } = render(<ToolBackups {...props} expanded={false} />);
  expect(screen.queryByText("noBackupsAvailable")).toBeNull();
  fireEvent.click(screen.getByRole("button", { expanded: false }));
  expect(props.onToggle).toHaveBeenCalledOnce();
  rerender(<ToolBackups {...props} expanded />);
  expect(screen.getByText("noBackupsAvailable")).toBeTruthy();
});

it("restores the selected backup by id and disables only the pending restore", () => {
  const onRestore = vi.fn();
  const backups = ["first", "second"].map((id) => ({
    id,
    originalFile: id + ".json",
    createdAt: "2026-01-01T00:00:00Z",
  }));
  render(
    <ToolBackups
      backups={backups}
      expanded
      onToggle={vi.fn()}
      restoringBackup="first"
      onRestore={onRestore}
    />
  );
  expect(screen.getByRole("button", { expanded: true }).textContent).toContain("(2)");
  expect(screen.getByText("second.json")).toBeTruthy();
  const [, pending, ready] = screen.getAllByRole("button");
  fireEvent.click(pending);
  fireEvent.click(ready);
  expect(onRestore.mock.calls).toEqual([["second"]]);
});
