// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SessionRecorderBar } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/components/session/SessionRecorderBar";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it.each([
  [0, "00:00"],
  [3599, "59:59"],
  [3600, "1:00:00"],
  [90065, "25:01:05"],
] as const)("displays %i seconds as %s without a session name", (elapsed, expected) => {
  const view = render(
    <SessionRecorderBar
      recording
      session={null}
      elapsed={elapsed}
      onStart={vi.fn()}
      onStop={vi.fn()}
    />
  );
  expect(view.getByText(expected).textContent).toBe(expected);
  expect(view.queryByText("notRecording")).toBeNull();
});

it("switches controls and clears the previous name and timer when idle", () => {
  const callbacks = { onStart: vi.fn(), onStop: vi.fn() };
  const session = {
    id: "demo",
    name: "Preview",
    startedAt: "2026-03-01T00:00:00Z",
    requestCount: 0,
  };
  const idle = (
    <SessionRecorderBar {...callbacks} recording={false} session={session} elapsed={65} />
  );
  const view = render(idle);
  fireEvent.click(view.getByRole("button", { name: "recordSession" }));
  expect(callbacks.onStart).toHaveBeenCalledWith();
  expect(callbacks.onStop).not.toHaveBeenCalled();

  view.rerender(<SessionRecorderBar {...callbacks} recording session={session} elapsed={65} />);
  view.getByText("Preview");
  view.getByText("01:05");
  fireEvent.click(view.getByRole("button", { name: "stopSession" }));
  expect(callbacks.onStop).toHaveBeenCalledOnce();

  view.rerender(idle);
  view.getByText("notRecording");
  expect(view.queryByText("Preview")).toBeNull();
  expect(view.queryByText("01:05")).toBeNull();
  expect(view.queryByRole("button", { name: "stopSession" })).toBeNull();
});
