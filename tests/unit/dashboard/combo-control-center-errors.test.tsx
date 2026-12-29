import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ComboControlCenterClient from "@/app/(dashboard)/dashboard/combos/ComboControlCenterClient";

vi.mock("next-intl", () => {
  const t = (key: string) => key;
  return { useTranslations: () => t };
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  { body: JSON.stringify({ error: "Missing combo" }), expected: "Missing combo" },
  { body: JSON.stringify({ error: { message: "Not found" } }), expected: "Not found" },
  { body: JSON.stringify({ error: { message: 42 } }), expected: "HTTP 404" },
  { body: "null", expected: "HTTP 404" },
  { body: "<html>", expected: "HTTP 404" },
])("renders the load error for $body", async ({ body, expected }) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body, { status: 404 })));
  render(<ComboControlCenterClient comboId="missing" />);
  expect(await screen.findByText(expected)).toBeTruthy();
});

it("uses the translated fallback for a non-Error rejection", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue({ message: "Offline" }));
  render(<ComboControlCenterClient comboId="missing" />);
  expect(await screen.findByText("loadFailed")).toBeTruthy();
});
