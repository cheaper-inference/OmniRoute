// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ProviderDisplayModeControl from "@/app/(dashboard)/dashboard/providers/components/ProviderDisplayModeControl";

afterEach(cleanup);

it("uses available labels and keeps English fallbacks for missing keys", () => {
  const t = Object.assign(
    vi.fn(() => "Alle"),
    { has: (key: string) => key === "providerDisplayModeAll" }
  );
  render(
    <ProviderDisplayModeControl mode="all" disabledConfigured={false} onChange={vi.fn()} t={t} />
  );
  expect(screen.getByText("Alle")).toBeTruthy();
  expect(screen.getByText("Configured")).toBeTruthy();
  expect(screen.getByTestId("provider-display-mode-all").title).toBe(
    "Show every provider in grouped sections."
  );
});

it("uses fallback copy when the translator has no availability check", () => {
  const t = vi.fn(() => "missing");
  render(
    <ProviderDisplayModeControl mode="all" disabledConfigured={false} onChange={vi.fn()} t={t} />
  );
  expect(screen.getByText("All")).toBeTruthy();
  expect(t).not.toHaveBeenCalled();
});
