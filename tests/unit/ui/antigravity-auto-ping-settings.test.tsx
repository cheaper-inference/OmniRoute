// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import CodexAutoPingTab from "@/app/(dashboard)/dashboard/settings/components/CodexAutoPingTab";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  InfoTooltip: () => null,
  Toggle: ({ checked, onChange, ariaLabel, disabled }) => (
    <input
      aria-label={ariaLabel}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(event) => onChange(event.currentTarget.checked)}
    />
  ),
}));

vi.mock("@/app/(dashboard)/dashboard/settings/components/CodexWakeupsSection", () => ({
  default: () => null,
}));

const container = document.createElement("div");
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

it("shows the active Antigravity OAuth accounts and persists explicit opt-in", async () => {
  const fetchSettings = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/providers") {
      return Response.json({
        connections: [
          { id: "antigravity-1", provider: "antigravity", authType: "oauth", isActive: true },
          { id: "antigravity-2", provider: "antigravity", authType: "oauth", isActive: false },
          { id: "antigravity-key", provider: "antigravity", authType: "apikey", isActive: true },
          { id: "codex-1", provider: "codex", authType: "oauth", isActive: true },
        ],
      });
    }
    return Response.json({ settingsRevision: init?.method === "PATCH" ? 8 : 7 });
  });
  vi.stubGlobal("fetch", fetchSettings);
  await act(async () => root.render(<CodexAutoPingTab provider="antigravity" />));

  const optIn = container.querySelectorAll<HTMLInputElement>("input");
  expect(optIn).toHaveLength(1);
  expect(container.textContent).toContain("antigravity-1");
  expect(optIn[0].checked).toBe(false);
  await act(async () => optIn[0].click());
  expect(optIn[0].checked).toBe(true);

  const patch = fetchSettings.mock.calls.find(([, init]) => init?.method === "PATCH");
  expect(patch?.[0]).toBe("/api/settings");
  expect(JSON.parse(String(patch?.[1]?.body))).toEqual({
    antigravityAutoPing: { connections: { "antigravity-1": true } },
    expectedRevision: 7,
  });
});
