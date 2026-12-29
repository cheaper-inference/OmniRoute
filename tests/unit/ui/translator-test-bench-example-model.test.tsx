// @vitest-environment jsdom
/**
 * #23852: the Test Bench reuses the translator examples with the model the person picked.
 * `reasoning_effort: "none"` belongs to the example's own model and must not follow another one.
 */
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const picked = vi.hoisted(() => ({ model: "" }));

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useProviderOptions", () => ({
  useProviderOptions: () => ({
    provider: "openai",
    setProvider: vi.fn(),
    providerOptions: [{ value: "openai", label: "OpenAI" }],
  }),
}));
vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useAvailableModels", () => ({
  useAvailableModels: () => ({
    model: picked.model,
    setModel: vi.fn(),
    availableModels: [picked.model],
    pickModelForFormat: () => picked.model,
  }),
}));

import TestBenchAccordion from "@/app/(dashboard)/dashboard/translator/components/advanced/TestBenchAccordion";

let root: Root;
let container: HTMLElement;

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

/** Runs every scenario and returns the bodies the bench asked to translate. */
async function runAllWith(model: string): Promise<Record<string, unknown>[]> {
  picked.model = model;
  const sent: Record<string, unknown>[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      if (!url.includes("/api/translator/translate")) return new Response("data: ok\n\n");
      sent.push(JSON.parse(String(init.body)).body);
      return Response.json({ success: true, result: {} });
    })
  );
  await act(async () => root.render(<TestBenchAccordion forceOpen />));
  const runAll = [...container.querySelectorAll("button")].find((button) =>
    button.textContent?.includes("runAllTests")
  );
  await act(async () => runAll!.click());
  await vi.waitFor(() => expect(sent).toHaveLength(8));
  return sent;
}

describe("Test Bench example bodies", () => {
  it.each(["gpt-6-luna", "openai/gpt-6-luna"])("keeps reasoning off for %s", async (model) => {
    const withTools = (await runAllWith(model)).filter((body) => "reasoning_effort" in body);
    expect(withTools.length).toBeGreaterThan(0);
    for (const body of withTools) expect(body).toMatchObject({ model, reasoning_effort: "none" });
  });

  it.each(["gpt-4-turbo", "openai/gpt-4-turbo"])(
    "sends no reasoning_effort to %s",
    async (model) => {
      const bodies = await runAllWith(model);
      expect(bodies.every((body) => body.model === model)).toBe(true);
      expect(bodies.filter((body) => "reasoning_effort" in body)).toEqual([]);
    }
  );
});
