// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent } from "@testing-library/react";

// The kit Input adapter reads the "common" namespace (caps-lock hint).
vi.mock("next-intl", () => ({
  useTranslations: () => (k: string) => k,
}));

import ModelIntelligencePanel from "@/app/(dashboard)/dashboard/providers/[id]/components/ModelIntelligencePanel";
import type { ProviderMessageTranslator } from "@/app/(dashboard)/dashboard/providers/[id]/providerCredentialText";

const noop = () => {};

// Minimal translator stub: no `has`, so providerText() always yields the English fallback.
const t = ((key: string) => key) as ProviderMessageTranslator;

function render(ui: React.ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(ui));
  return { container, root };
}

describe("ModelIntelligencePanel", () => {
  beforeEach(() => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders the loading state on mount", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})) as unknown as typeof fetch);
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    expect(container.textContent).toContain("Loading intelligence scores");
  });

  it("renders the error state with a Retry button when fetch rejects", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: false,
          status: 500,
          json: () => Promise.resolve({ error: "boom" }),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(container.textContent).toContain("Failed to load intelligence scores.");
    expect(container.textContent).toContain("Retry");
  });

  it("renders the empty state when the provider has no intelligence scores", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve([]),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(container.textContent).toContain("No intelligence scores available for this provider.");
  });

  it("renders the toolbar with Select All, Free-only toggle, search, and close", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () =>
            Promise.resolve([
              {
                modelId: "kimi-k2.6",
                modelName: "Kimi K2.6",
                score: 0.92,
                eloRaw: 1520,
                confidence: "high",
                category: "chat",
                isFree: true,
              },
            ]),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(container.textContent).toContain("Select All");
    expect(container.textContent).toContain("Free-only");
    expect(container.querySelector('input[placeholder="Search models…"]')).toBeTruthy();
    expect(container.textContent).toContain("kimi-k2.6");
    expect(container.textContent).toContain("0.920");
    // Kit controls, not hand-styled natives: the kit Button/Input/Checkbox classes.
    const close = container.querySelector('button[aria-label="Close panel"]');
    expect(close?.className).toContain("ci-button");
    const search = container.querySelector('input[placeholder="Search models…"]');
    expect(search?.className).toContain("ci-input");
    expect(container.querySelector('input[aria-label="Toggle kimi-k2.6"]')?.className).toContain(
      "ci-checkbox"
    );
    // Each score bar is a named progressbar, so a screen reader announces the score.
    const bar = container.querySelector('[role="progressbar"]');
    expect(bar?.getAttribute("aria-label")).toBe("Intelligence score of kimi-k2.6");
    expect(bar?.getAttribute("aria-valuemin")).toBe("0");
    expect(bar?.getAttribute("aria-valuemax")).toBe("100");
    expect(bar?.getAttribute("aria-valuenow")).toBe("92");
  });

  it("calls onClose when the close button is clicked", async () => {
    const onClose = vi.fn();
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve([]),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={onClose} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    const closeButtons = Array.from(container.querySelectorAll("button")).filter(
      (b) => b.getAttribute("aria-label") === "Close panel"
    );
    expect(closeButtons.length).toBeGreaterThan(0);
    await act(async () => {
      closeButtons[0].click();
    });
    expect(onClose).toHaveBeenCalled();
  });

  it("filters bars by search string", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () =>
            Promise.resolve([
              {
                modelId: "kimi-k2.6",
                modelName: "Kimi K2.6",
                score: 0.92,
                eloRaw: 1520,
                confidence: "high",
                category: "chat",
                isFree: true,
              },
              {
                modelId: "glm-4.7",
                modelName: "GLM 4.7",
                score: 0.54,
                eloRaw: 1204,
                confidence: "low",
                category: "chat",
                isFree: false,
              },
            ]),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    const searchInput = container.querySelector(
      'input[placeholder="Search models…"]'
    ) as HTMLInputElement;
    expect(searchInput).toBeTruthy();
    await act(async () => {
      fireEvent.change(searchInput, { target: { value: "kimi" } });
    });
    expect(container.textContent).toContain("kimi-k2.6");
    expect(container.textContent).not.toContain("glm-4.7");
  });

  it("keeps an unchecked model listed, so it can go back to the comparison", async () => {
    const entry = (modelId: string, score: number) => ({
      modelId,
      modelName: modelId,
      score,
      eloRaw: null,
      confidence: "high",
      category: "chat",
      isFree: false,
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve([entry("kimi-k2.6", 0.92), entry("glm-4.7", 0.54)]),
        })
      ) as unknown as typeof fetch
    );
    const { container } = render(
      <ModelIntelligencePanel t={t} providerId="openai" providerName="OpenAI" onClose={noop} />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    const toggle = (modelId: string) =>
      container.querySelector(`input[aria-label="Toggle ${modelId}"]`) as HTMLInputElement;
    const bars = () =>
      Array.from(container.querySelectorAll('[role="progressbar"]'), (bar) =>
        bar.getAttribute("aria-label")
      );
    const both = ["Intelligence score of kimi-k2.6", "Intelligence score of glm-4.7"];
    expect(bars()).toEqual(both);
    expect(container.textContent).not.toContain("Not in the comparison");

    act(() => {
      fireEvent.click(toggle("kimi-k2.6"));
    });
    expect(bars()).toEqual(["Intelligence score of glm-4.7"]);
    expect(container.textContent).toContain("Not in the comparison");
    expect(toggle("kimi-k2.6").checked).toBe(false);

    act(() => {
      fireEvent.click(toggle("kimi-k2.6"));
    });
    expect(bars()).toEqual(both);
    expect(container.textContent).not.toContain("Not in the comparison");
  });

  it("routes the user-visible strings through the translator when the keys exist", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve([]),
        })
      ) as unknown as typeof fetch
    );
    const translated = Object.assign(
      (key: string, values?: Record<string, unknown>) =>
        `tr:${key}${values ? JSON.stringify(values) : ""}`,
      { has: () => true }
    ) as ProviderMessageTranslator;
    const { container } = render(
      <ModelIntelligencePanel
        t={translated}
        providerId="openai"
        providerName="OpenAI"
        onClose={noop}
      />
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(container.textContent).toContain('tr:intelligenceTitle{"name":"OpenAI"}');
    expect(container.textContent).toContain("tr:intelligenceEmpty");
    expect(container.textContent).toContain("tr:intelligenceSelectAll");
    expect(container.textContent).toContain("tr:intelligenceFreeOnly");
    expect(container.textContent).not.toContain("Select All");
    expect(container.querySelector('input[placeholder="tr:intelligenceSearch"]')).toBeTruthy();
    expect(container.querySelector('button[aria-label="tr:intelligenceClose"]')).toBeTruthy();
  });
});
