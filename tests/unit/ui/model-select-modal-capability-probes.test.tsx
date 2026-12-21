// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import ModelSelectModal from "@/shared/components/ModelSelectModal";

vi.mock("next-intl", () => ({
  useTranslations: () => Object.assign((key: string) => key, { has: () => false }),
}));

afterEach(() => vi.unstubAllGlobals());

it("filters visible models using fresh evidence from the eligible connection without running probes", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const result = (connectionId: string, model: string) => ({
    connectionId,
    model,
    capabilities: {
      chat: { verdict: "answered", probedAt: Date.now() },
      tools: { verdict: "answered", probedAt: Date.now() },
    },
  });
  const fetchMock = vi.fn(async (url: string) =>
    Response.json(
      url === "/api/models/probe"
        ? {
            results: [
              result("eligible", "openai/gpt-4o"),
              result("another-key", "openai/gpt-4o-mini"),
            ],
          }
        : {}
    )
  );
  vi.stubGlobal("fetch", fetchMock);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const providers = [{ provider: "openai", id: "eligible" }];

  try {
    await act(async () =>
      root.render(
        <ModelSelectModal
          isOpen
          onClose={() => {}}
          onSelect={() => {}}
          activeProviders={providers}
          showCombos={false}
        />
      )
    );
    const dialog = document.body.querySelector('[role="dialog"]');
    const models = () =>
      [...(dialog?.querySelectorAll("button[aria-pressed]") ?? [])].map(
        (button) => button.textContent
      );
    expect(models().join(" ")).toMatch(/GPT-4o Mini/i);
    const toolsFilter = [
      ...(dialog?.querySelectorAll('[aria-label="measured"] button') ?? []),
    ].find((button) => button.textContent === "tools") as HTMLButtonElement;
    expect(toolsFilter).toBeDefined();
    await act(async () => toolsFilter.click());
    expect(toolsFilter.getAttribute("aria-pressed")).toBe("true");
    expect(models().join(" ")).toMatch(/GPT-4o/i);
    expect(models().join(" ")).not.toMatch(/GPT-4o Mini/i);
    expect(fetchMock.mock.calls.filter(([url]) => url === "/api/models/probe")).toHaveLength(1);
  } finally {
    await act(async () => root.unmount());
    host.remove();
  }
});
