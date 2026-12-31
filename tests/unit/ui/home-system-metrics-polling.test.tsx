// @vitest-environment jsdom
import React from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import HomeSystemMetricsCards, {
  type SystemMetrics,
} from "@/app/(dashboard)/home/HomeSystemMetricsCards";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

function sample(cpuPercent: number) {
  const host: SystemMetrics["host"] = {
    cpuPercent,
    cpuCount: 2,
    platform: "linux",
    memory: { totalBytes: 1024, usedBytes: 512, freeBytes: 512, usedPercent: 50 },
  };
  return Response.json({ host });
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each([
  { label: "an abort", reason: new DOMException("cancelled", "AbortError") },
  { label: "a network failure", reason: new TypeError("offline") },
])("keeps the previous sample after $label and resumes polling", async ({ reason }) => {
  vi.useFakeTimers();
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(sample(12))
    .mockRejectedValueOnce(reason)
    .mockResolvedValueOnce(sample(36));
  vi.stubGlobal("fetch", fetchMock);
  const { container: element } = render(<HomeSystemMetricsCards />);
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
  expect(element.textContent).toContain("12.0%");
  await act(async () => {
    await vi.advanceTimersByTimeAsync(3500);
  });
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(element.textContent).toContain("12.0%");
  await act(async () => {
    await vi.advanceTimersByTimeAsync(3500);
  });
  expect(element.textContent).toContain("36.0%");
});
