// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { cardToggleProps } from "@/app/(dashboard)/dashboard/cli-code/components/cardToggle";

afterEach(cleanup);

it("exposes a focusable button and announces the current expansion state", () => {
  const toggle = vi.fn();
  const view = render(<div {...cardToggleProps(false, toggle)}>Tool</div>);
  const header = screen.getByRole("button", { name: "Tool", expanded: false });
  expect(header.tabIndex).toBe(0);
  fireEvent.click(header);
  expect(toggle).toHaveBeenCalledTimes(1);
  view.rerender(<div {...cardToggleProps(true, toggle)}>Tool</div>);
  expect(screen.getByRole("button", { expanded: true })).toBe(header);
});

it.each(["Enter", " "])("consumes %j on the header and toggles exactly once", (key) => {
  const toggle = vi.fn();
  render(<div {...cardToggleProps(false, toggle)}>Tool</div>);
  const header = screen.getByRole("button");
  header.focus();
  expect(document.activeElement).toBe(header);
  expect(fireEvent.keyDown(header, { key })).toBe(false);
  expect(toggle).toHaveBeenCalledTimes(1);
});

it("leaves unrelated keys and events from descendants untouched", () => {
  const toggle = vi.fn();
  render(
    <div {...cardToggleProps(true, toggle)}>
      <span>Tool</span>
    </div>
  );
  expect(fireEvent.keyDown(screen.getByRole("button"), { key: "Escape" })).toBe(true);
  expect(fireEvent.keyDown(screen.getByText("Tool"), { key: "Enter" })).toBe(true);
  expect(toggle).not.toHaveBeenCalled();
});

it("keeps a permanently expanded detail header out of the tab order", () => {
  render(<div {...cardToggleProps(true)}>Tool</div>);
  expect(screen.queryByRole("button")).toBeNull();
  const header = screen.getByText("Tool");
  expect(header.tabIndex).toBe(-1);
  expect(header.hasAttribute("aria-expanded")).toBe(false);
});
