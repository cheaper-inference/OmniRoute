// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import ContextViewMode from "@/app/(dashboard)/dashboard/context/ContextViewMode";

afterEach(cleanup);

it("labels the current mode and forwards keyboard selection", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const labels = { viewMode: "View", simpleMode: "Basic", advancedMode: "Detailed" };
  render(<ContextViewMode t={(key) => labels[key]} value="simple" onChange={onChange} />);
  expect(screen.getByRole("radiogroup", { name: "View" })).toBeTruthy();
  expect(screen.getByRole("radio", { name: "Basic", checked: true })).toBeTruthy();
  screen.getByRole("radio", { name: "Detailed", checked: false }).focus();
  await user.keyboard("{Enter}");
  expect(onChange).toHaveBeenCalledWith("advanced");
});

it("retains the English mode fallbacks", () => {
  render(
    <ContextViewMode
      t={(key) => (key === "viewMode" ? "View" : "")}
      value="advanced"
      onChange={vi.fn()}
    />
  );
  expect(screen.getByRole("radio", { name: "Simple", checked: false })).toBeTruthy();
  expect(screen.getByRole("radio", { name: "Advanced", checked: true })).toBeTruthy();
});
