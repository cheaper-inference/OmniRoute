import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import RequestLimitsTab from "@/app/(dashboard)/dashboard/settings/components/RequestLimitsTab";
vi.mock("next-intl", () => {
  const t = (key: string) => key;
  return { useTranslations: () => t, useLocale: () => "en" };
});
const request = vi.fn<typeof fetch>();
beforeEach(() => {
  vi.stubGlobal("fetch", request);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  request.mockReset();
});

it.each([null, "offline"])("shows a load error for %s", async (reason) => {
  if (reason === null) request.mockResolvedValueOnce(Response.json(null));
  else request.mockRejectedValueOnce(reason);
  render(<RequestLimitsTab />);
  expect((await screen.findByRole("alert")).textContent).toBe("requestBodyLimitLoadFailed");
});
it("keeps a failed edit and uses the submitted limit when the retry returns no value", async () => {
  request
    .mockResolvedValueOnce(Response.json({ maxBodySizeMb: 12 }))
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(Response.json({}));
  render(<RequestLimitsTab />);
  const input = await screen.findByDisplayValue("12");
  fireEvent.change(input, { target: { value: "24" } });
  const save = screen.getByRole("button", { name: "requestBodyLimitSave" });
  fireEvent.click(save);
  expect((await screen.findByRole("alert")).textContent).toBe("requestBodyLimitSaveFailed");
  fireEvent.click(save);
  await screen.findByText("requestBodyLimitSaveSuccess");
  expect(screen.getByDisplayValue("24")).toBe(input);
  expect(save.hasAttribute("disabled")).toBe(true);
});
