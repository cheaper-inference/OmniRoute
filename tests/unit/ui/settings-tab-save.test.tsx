// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BackgroundDegradationTab from "@/app/(dashboard)/dashboard/settings/components/BackgroundDegradationTab";
import ThinkingBudgetTab from "@/app/(dashboard)/dashboard/settings/components/ThinkingBudgetTab";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", async () => ({
  Card: (await import("@/shared/components/Card")).default,
  Toggle: (await import("@/shared/components/Toggle")).default,
  Button: (await import("@/shared/components/Button")).default,
  ModelSelectField: () => null,
  Collapsible: () => null,
  Input: () => null,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("omits background stats from PUT and uses the returned settings and counters", async () => {
  const settings = { enabled: false, degradationMap: {}, detectionPatterns: ["keep"] };
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ ...settings, stats: { detected: 7, tokensSaved: 10 } }))
    .mockResolvedValueOnce(
      Response.json({ ...settings, stats: { detected: 19, tokensSaved: 22 } })
    );
  vi.stubGlobal("fetch", request);
  render(<BackgroundDegradationTab />);
  await screen.findByText("7");
  const toggle = screen.getByRole("switch", { name: "enableDegradation" });
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  await screen.findByText("19");
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  expect(request.mock.calls[1][0]).toBe("/api/settings/background-degradation");
  const init = request.mock.calls[1][1];
  expect(init?.method).toBe("PUT");
  expect(JSON.parse(String(init?.body))).toEqual({ ...settings, enabled: true });
});

it("keeps the selected thinking mode when a successful PUT returns no body", async () => {
  const settings = { mode: "passthrough", customBudget: 4096, effortLevel: "low" };
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(settings))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", request);
  render(<ThinkingBudgetTab />);
  const mode = screen.getByRole<HTMLInputElement>("radio", { name: /thinkingModeAuto/ });
  await waitFor(() => expect(mode.disabled).toBe(false));
  fireEvent.click(mode);
  await screen.findByText("saved");
  expect(mode.checked).toBe(true);
  expect(request.mock.calls[1][0]).toBe("/api/settings/thinking-budget");
  const init = request.mock.calls[1][1];
  expect(init?.method).toBe("PUT");
  expect(JSON.parse(String(init?.body))).toEqual({ ...settings, mode: "auto" });
});
