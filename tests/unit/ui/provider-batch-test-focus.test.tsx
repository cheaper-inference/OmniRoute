import { afterEach, expect, it, vi } from "vitest";

import {
  resolveBatchTestOpener,
  restoreBatchTestFocus,
} from "@/app/(dashboard)/dashboard/providers/[id]/hooks/batchTestFocus";

function mountButton() {
  const button = document.createElement("button");
  document.body.append(button);
  return button;
}

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

it("prefers the clicked trigger and falls back to the focused control, excluding body", () => {
  const active = mountButton();
  const clicked = mountButton();
  active.focus();
  expect(resolveBatchTestOpener({ currentTarget: clicked })).toBe(clicked);
  expect(resolveBatchTestOpener({ currentTarget: window })).toBe(active);
  active.blur();
  expect(resolveBatchTestOpener()).toBeNull();
});

it("waits for the trigger to be enabled on the next render", () => {
  vi.useFakeTimers();
  const trigger = mountButton();
  trigger.disabled = true;
  restoreBatchTestFocus(trigger);
  trigger.disabled = false;
  expect(document.activeElement).toBe(document.body);
  vi.runAllTimers();
  expect(document.activeElement).toBe(trigger);
});

it.each(["removed", "disabled"])("skips a trigger %s before focus returns", (state) => {
  vi.useFakeTimers();
  const trigger = mountButton();
  const focus = vi.spyOn(trigger, "focus");
  restoreBatchTestFocus(trigger);
  if (state === "removed") trigger.remove();
  else trigger.disabled = true;
  vi.runAllTimers();
  expect(focus).not.toHaveBeenCalled();
});

it("schedules no focus change without an opener", () => {
  vi.useFakeTimers();
  restoreBatchTestFocus(null);
  expect(vi.getTimerCount()).toBe(0);
});
