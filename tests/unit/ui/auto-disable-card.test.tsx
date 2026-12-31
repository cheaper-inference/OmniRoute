import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AutoDisableCard from "@/app/(dashboard)/dashboard/settings/components/AutoDisableCard";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: { count: number }) =>
    values ? key + " " + values.count : key,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("uses the default threshold for a null settings response", async () => {
  vi.stubGlobal("fetch", async () => Response.json(null));
  render(<AutoDisableCard />);
  await screen.findByText("failures 3");
});

it("sends the normalized draft and displays the saved threshold", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ enabled: 1, threshold: "7", scope: "invalid" }))
    .mockResolvedValueOnce(Response.json({ enabled: true, threshold: 5, scope: "subscription" }));
  vi.stubGlobal("fetch", request);
  render(<AutoDisableCard />);
  fireEvent.click(await screen.findByRole("button", { name: "edit" }));
  fireEvent.click(screen.getByRole("button", { name: "save" }));
  await screen.findByText("failures 5");
  expect(request).toHaveBeenLastCalledWith(
    "/api/settings/auto-disable-accounts",
    expect.objectContaining({
      method: "PUT",
      body: JSON.stringify({ enabled: true, threshold: 3, scope: "all" }),
    })
  );
});
