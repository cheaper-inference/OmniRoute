// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { LogExportPageClient } from "@/app/(dashboard)/dashboard/log-export/LogExportPageClient";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("shows the status fallback for a non-Error load rejection", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue("offline"));
  render(<LogExportPageClient />);
  expect(await screen.findByText("errLoadStatus")).toBeTruthy();
  expect(screen.queryByText("offline")).toBeNull();
});

it("keeps the field and message from a nested status error", async () => {
  const error = { message: "Invalid schedule", details: [{ field: "cron", message: "Missing" }] };
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(Response.json({ error }, { status: 400 }))
      .mockResolvedValueOnce(Response.json({ types: [] }))
  );
  render(<LogExportPageClient />);
  expect(await screen.findByText("Invalid schedule (cron: Missing)")).toBeTruthy();
});

it.each([
  ["btnTest", "errConnectionTest"],
  ["btnRunNow", "errExportRun"],
  ["btnDisable", "errUpdateDestination"],
])("shows the action fallback and releases %s after rejection", async (label, fallback) => {
  const destination = {
    id: "sample",
    name: "Sample",
    enabled: true,
    typeLabel: "Example",
    typeAvailable: true,
    pending: 0,
    exportedTotal: 0,
    batchSize: 100,
  };
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ destinations: [destination] }))
    .mockResolvedValueOnce(Response.json({ types: [] }))
    .mockRejectedValueOnce({ message: "offline" });
  vi.stubGlobal("fetch", request);
  render(<LogExportPageClient />);
  const button = await screen.findByRole("button", { name: label });
  fireEvent.click(button);
  expect(await screen.findByText(fallback)).toBeTruthy();
  expect(button.hasAttribute("disabled")).toBe(false);
});

it("keeps the message of an Error thrown while loading status", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Service unavailable")));
  render(<LogExportPageClient />);
  expect(await screen.findByText("Service unavailable")).toBeTruthy();
});
