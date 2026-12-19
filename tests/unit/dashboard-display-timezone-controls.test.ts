import assert from "node:assert/strict";
import test from "node:test";

import { JSDOM } from "jsdom";
import { createElement, Fragment, type ComponentProps } from "react";
import { NextIntlClientProvider } from "next-intl";

import messages from "@/i18n/messages/en.json";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";

const STORAGE_KEY = "omniroute:display-time-zone";

function CurrentTimeZone() {
  return createElement("output", null, useDisplayTimeZone());
}

test("appearance and custom ranges share the display zone, including cross-tab changes", async (t) => {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    url: "http://localhost/",
    pretendToBeVisual: true,
  });
  const { window } = dom;
  const globals = {
    window,
    document: window.document,
    localStorage: window.localStorage,
    Event: window.Event,
    CustomEvent: window.CustomEvent,
    Element: window.Element,
    HTMLElement: window.HTMLElement,
    HTMLInputElement: window.HTMLInputElement,
    Node: window.Node,
    NodeFilter: window.NodeFilter,
    MutationObserver: window.MutationObserver,
    getComputedStyle: window.getComputedStyle.bind(window),
    requestAnimationFrame: window.requestAnimationFrame.bind(window),
    cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
  };
  const previousGlobals = Object.entries(globals).map(([name, value]) => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    return [name, previous] as const;
  });
  const { act, cleanup, fireEvent, render, screen } = await import("@testing-library/react");
  t.after(() => {
    cleanup();
    for (const [name, previous] of previousGlobals) {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else Reflect.deleteProperty(globalThis, name);
    }
    window.close();
  });
  // Radix selects its DOM effect and portal container when the module loads.
  const { default: DisplayTimeZoneSetting } =
    await import("@/app/(dashboard)/dashboard/settings/components/DisplayTimeZoneSetting");
  const { default: CustomRangePicker } =
    await import("@/shared/components/analytics/CustomRangePicker");
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2025-03-10T02:30:00Z") });

  const onApply = t.mock.fn<(start: string, end: string) => void>();
  const rangePickerProps: ComponentProps<typeof CustomRangePicker> = {
    start: "2025-03-09T04:30:00Z",
    end: "2025-03-10T02:30:00Z",
    open: true,
    onOpenChange: () => {},
    onApply,
    children: createElement("button", null, "Custom range"),
  };
  function controls(showRange: boolean, range = rangePickerProps) {
    return createElement(
      NextIntlClientProvider,
      { locale: "en", messages, timeZone: "UTC" },
      createElement(
        Fragment,
        null,
        createElement(DisplayTimeZoneSetting),
        createElement(CurrentTimeZone),
        showRange && createElement(CustomRangePicker, range)
      )
    );
  }

  const view = render(controls(false));
  const zoneField = () =>
    screen.getByRole<HTMLInputElement>("combobox", { name: "Display time zone" });
  const save = () => fireEvent.click(screen.getByRole("button", { name: messages.common.save }));
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const currentZone = () => screen.getByRole("status").textContent;
  assert.equal(currentZone(), browserZone);

  fireEvent.change(zoneField(), { target: { value: "Mars/Olympus" } });
  save();
  assert.ok(screen.getByText(messages.settings.displayTimeZoneInvalid));
  assert.equal(window.localStorage.getItem(STORAGE_KEY), null);
  assert.equal(currentZone(), browserZone);

  fireEvent.change(zoneField(), { target: { value: " America/New_York " } });
  save();
  assert.equal(window.localStorage.getItem(STORAGE_KEY), "America/New_York");
  assert.equal(currentZone(), "America/New_York");

  view.rerender(controls(true));
  const start = () => screen.getByLabelText<HTMLInputElement>(messages.analytics.rangeStart);
  const end = () => screen.getByLabelText<HTMLInputElement>(messages.analytics.rangeEnd);
  assert.equal(start().value, "2025-03-08T23:30");
  assert.equal(end().value, "2025-03-09T22:30");

  const apply = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.analytics.rangeApply,
  });
  fireEvent.change(start(), { target: { value: "2025-03-10T00:00" } });
  assert.equal(apply.disabled, true);
  fireEvent.click(apply);
  assert.equal(onApply.mock.callCount(), 0);

  for (const [name, startValue, endValue] of [
    [messages.analytics.rangeToday, "2025-03-09T00:00", "2025-03-09T22:30"],
    [messages.analytics.rangeYesterday, "2025-03-08T00:00", "2025-03-08T23:59"],
    [messages.analytics.rangeLast3Days, "2025-03-06T22:30", "2025-03-09T22:30"],
    [messages.analytics.rangeThisWeek, "2025-03-09T00:00", "2025-03-09T22:30"],
    [messages.analytics.rangeLast14Days, "2025-02-23T22:30", "2025-03-09T22:30"],
    [messages.analytics.rangeThisMonth, "2025-03-01T00:00", "2025-03-09T22:30"],
  ]) {
    fireEvent.click(screen.getByRole("button", { name }));
    assert.equal(start().value, startValue, name);
    assert.equal(end().value, endValue, name);
  }
  fireEvent.click(screen.getByRole("button", { name: messages.analytics.rangeYesterday }));
  fireEvent.click(apply);
  t.mock.timers.tick(45_123);
  fireEvent.click(screen.getByRole("button", { name: messages.analytics.rangeToday }));
  fireEvent.click(apply);
  assert.deepEqual(
    onApply.mock.calls.map(({ arguments: args }) => args),
    [
      ["2025-03-08T05:00:00.000Z", "2025-03-09T04:59:59.999Z"],
      ["2025-03-09T05:00:00.000Z", "2025-03-10T02:30:45.123Z"],
    ]
  );

  await t.test("a time zone change keeps both ends of a preset", async () => {
    const switchZone = async (zone: string) => {
      window.localStorage.setItem(STORAGE_KEY, zone);
      await act(async () => {
        window.dispatchEvent(new window.StorageEvent("storage", { key: STORAGE_KEY }));
      });
    };
    await switchZone("UTC");
    fireEvent.click(screen.getByRole("button", { name: messages.analytics.rangeToday }));
    await switchZone("America/New_York");
    assert.equal(start().value, "2025-03-09T20:00");
    assert.equal(end().value, "2025-03-09T22:30");
    fireEvent.click(apply);
    assert.deepEqual(onApply.mock.calls.at(-1)?.arguments, [
      "2025-03-10T00:00:00.000Z",
      "2025-03-10T02:30:45.123Z",
    ]);
  });

  await t.test("applying an overlapping wall time preserves untouched endpoint instants", () => {
    const originalStart = "2025-11-02T05:30:12.123Z";
    const originalEnd = "2025-11-02T06:30:45.456Z";
    view.rerender(controls(false));
    view.rerender(controls(true, { ...rangePickerProps, start: originalStart, end: originalEnd }));
    const applyOverlap = () => {
      fireEvent.click(screen.getByRole("button", { name: messages.analytics.rangeApply }));
      return onApply.mock.calls.at(-1)?.arguments;
    };

    assert.equal(start().value, "2025-11-02T01:30");
    assert.equal(end().value, "2025-11-02T01:30");
    assert.deepEqual(applyOverlap(), [originalStart, originalEnd]);

    fireEvent.change(start(), { target: { value: "2025-11-02T01:29" } });
    assert.deepEqual(applyOverlap(), ["2025-11-02T05:29:00.000Z", originalEnd]);

    fireEvent.change(start(), { target: { value: "2025-11-02T01:30" } });
    fireEvent.change(end(), { target: { value: "2025-11-02T01:31" } });
    assert.deepEqual(applyOverlap(), [originalStart, "2025-11-02T05:31:00.000Z"]);
  });

  view.rerender(controls(false));
  window.localStorage.setItem(STORAGE_KEY, "Asia/Tokyo");
  await act(async () => {
    window.dispatchEvent(new window.StorageEvent("storage", { key: "unrelated" }));
  });
  assert.equal(currentZone(), "America/New_York");
  await act(async () => {
    window.dispatchEvent(new window.StorageEvent("storage", { key: STORAGE_KEY }));
  });
  assert.equal(zoneField().value, "Asia/Tokyo");
  assert.equal(currentZone(), "Asia/Tokyo");

  fireEvent.change(zoneField(), { target: { value: "" } });
  save();
  assert.equal(window.localStorage.getItem(STORAGE_KEY), "");
  assert.equal(currentZone(), browserZone);
});
