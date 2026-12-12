// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DesktopUpdates from "@/shared/components/DesktopUpdates";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const status = {
  enabled: true,
  minutes: 5,
  version: "3.8.57",
  seconds: 16,
  deferred: false,
  recovery: null,
  verified: null,
  supported: true,
};

it("shows the pending version and a keyboard-accessible Later action with English digits in RTL", async () => {
  const later = vi.fn(async () => ({ ...status, deferred: true, seconds: null }));
  const dispose = vi.fn();
  vi.stubGlobal("electronAPI", {
    getIdleUpdate: async () => status,
    onIdleUpdate: () => dispose,
    deferIdleUpdate: later,
  });
  const { unmount } = render(
    <div dir="rtl">
      <DesktopUpdates />
    </div>
  );
  expect(await screen.findByText(/3\.8\.57.*16/)).toBeTruthy();
  const button = screen.getByRole("button", { name: "Later" });
  button.focus();
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  await waitFor(() => expect(later).toHaveBeenCalledOnce());
  unmount();
  expect(dispose).toHaveBeenCalledOnce();
});

it("settings change a quiet period only on explicit action", async () => {
  const configureIdleUpdate = vi.fn(async () => ({ ...status, minutes: 15 }));
  vi.stubGlobal("electronAPI", {
    getIdleUpdate: async () => status,
    onIdleUpdate: () => () => {},
    configureIdleUpdate,
  });
  render(<DesktopUpdates settings />);
  expect(await screen.findByText("Install when idle")).toBeTruthy();
  expect(configureIdleUpdate).not.toHaveBeenCalled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "15" } });
  expect(configureIdleUpdate).toHaveBeenCalledWith({ enabled: true, minutes: 15 });
});

it("checks drafts, visible approvals and queued work while exposing only a boolean", async () => {
  const { trackDesktopWork } = await import("@/shared/components/DesktopUpdates");
  const { container } = render(
    <div>
      <textarea />
      <aside />
      <input type="text" />
    </div>
  );
  const tracker = trackDesktopWork(document);
  const input = container.querySelector("textarea")!;
  expect(tracker.busy()).toBe(false);
  fireEvent.input(input, { target: { value: "یادداشت کاربر" } });
  expect(tracker.busy()).toBe(true);
  fireEvent.input(input, { target: { value: "" } });
  expect(tracker.busy()).toBe(false);
  const panel = container.querySelector("aside")!;
  panel.setAttribute("data-desktop-busy", "true");
  expect(tracker.busy()).toBe(true);
  panel.removeAttribute("data-desktop-busy");
  panel.setAttribute("role", "alertdialog");
  expect(tracker.busy()).toBe(true);
  panel.removeAttribute("role");
  tracker.dispose();
  expect(tracker.busy()).toBe(false);
});
