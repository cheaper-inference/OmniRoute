// @vitest-environment jsdom
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RequestRow } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/components/RequestRow";
import type { InterceptedRequest } from "@/mitm/inspector/types";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

function show(overrides: Partial<InterceptedRequest>) {
  const request: InterceptedRequest = {
    id: "demo",
    source: "agent-bridge",
    timestamp: "2026-03-01T10:00:00Z",
    method: "GET",
    host: "example.invalid",
    path: "/demo",
    requestHeaders: {},
    requestBody: null,
    requestSize: 0,
    responseHeaders: {},
    responseBody: null,
    responseSize: 0,
    status: 200,
    ...overrides,
  };
  return render(<RequestRow request={request} selected={false} onClick={vi.fn()} />);
}

it.each([
  [1023, "1023B"],
  [1024, "1.0KB"],
  [1536, "1.5KB"],
  [1048576, "1.0MB"],
  [1572864, "1.5MB"],
] as const)("formats %i response bytes as %s", (responseSize, label) => {
  const view = show({ responseSize });
  expect(view.getByRole("button").contains(view.getByText(label))).toBe(true);
});

it.each([
  ["in-flight", "text-text-muted"],
  ["error", "text-error"],
  [299, "text-success"],
  [300, "text-warning"],
  [499, "text-warning"],
  [500, "text-error"],
] as const)("marks status %s with %s", (status, tone) => {
  expect(show({ status }).getByText(String(status)).classList.contains(tone)).toBe(true);
});

it("keeps a 32-character path intact and shortens longer paths from the left", () => {
  const path = "/1234567890123456789012345678901";
  const first = show({ path });
  first.getByText(path);
  first.unmount();
  const second = show({ path: path + "2" });
  second.getByText("…345678901234567890123456789012");
});
