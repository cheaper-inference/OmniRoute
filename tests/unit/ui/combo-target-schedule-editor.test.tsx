import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ComboTargetScheduleEditor } from "@/app/(dashboard)/dashboard/combos/ComboTargetScheduleEditor";

afterEach(cleanup);

it("keeps invalid input available for correction and applies multiple windows", () => {
  const onChange = vi.fn();
  render(
    <ComboTargetScheduleEditor
      targetName="DeepSeek Flash"
      translate={(_key, fallback) => fallback}
      onChange={onChange}
    />
  );
  fireEvent.click(screen.getByRole("button", { name: /Active hours.*DeepSeek Flash/ }));
  const form = within(screen.getByRole("dialog", { name: "Active hours" }));
  fireEvent.change(form.getByLabelText("Time zone"), { target: { value: "Invalid/Zone" } });
  fireEvent.click(form.getByRole("button", { name: "Apply" }));
  expect(form.getByRole("alert")).toBeTruthy();
  expect(onChange).not.toHaveBeenCalled();
  expect(form.getByLabelText<HTMLInputElement>("Time zone").value).toBe("Invalid/Zone");

  fireEvent.change(form.getByLabelText("Time zone"), { target: { value: "America/New_York" } });
  fireEvent.change(form.getByLabelText("Start"), { target: { value: "22:00" } });
  fireEvent.change(form.getByLabelText("End"), { target: { value: "03:30" } });
  fireEvent.click(form.getByRole("checkbox", { name: "Mon" }));
  fireEvent.click(form.getByRole("button", { name: "Add window" }));
  const secondWindow = within(form.getAllByRole("group", { name: "Active window" })[1]);
  fireEvent.change(secondWindow.getByLabelText("End"), { target: { value: "06:00" } });
  fireEvent.click(form.getByRole("button", { name: "Apply" }));

  expect(onChange).toHaveBeenCalledExactlyOnceWith({
    timezone: "America/New_York",
    windows: [
      { days: ["Sun", "Tue", "Wed", "Thu", "Fri", "Sat"], start: "22:00", end: "03:30" },
      { days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], start: "00:00", end: "06:00" },
    ],
  });
  expect(screen.queryByRole("dialog", { name: "Active hours" })).toBeNull();
});

it("loads and clears a saved schedule", () => {
  const onChange = vi.fn();
  render(
    <ComboTargetScheduleEditor
      targetName="DeepSeek Flash"
      translate={(_key, fallback) => fallback}
      onChange={onChange}
      schedule={{ timezone: "UTC", windows: [{ days: ["Sun"], start: "00:00", end: "24:00" }] }}
    />
  );
  fireEvent.click(screen.getByRole("button", { name: /Active hours.*DeepSeek Flash/ }));
  const form = within(screen.getByRole("dialog", { name: "Active hours" }));
  expect(form.getByLabelText<HTMLInputElement>("End").value).toBe("24:00");
  fireEvent.click(form.getByRole("button", { name: "Clear active hours" }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined);
});
