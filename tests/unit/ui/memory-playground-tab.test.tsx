// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PlaygroundTab from "@/app/(dashboard)/dashboard/memory/components/tabs/PlaygroundTab";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ["hybrid", '{"error":{"message":"Preview failed"}}', "Preview failed"],
  ["semantic", "not JSON", "playground.errorFetch"],
  ["exact", '{"error":{}}', "playground.errorFetch"],
])(
  "submits a trimmed %s query and displays the preview error",
  async (strategy, response, message) => {
    const request = vi.fn().mockResolvedValue(new Response(response, { status: 400 }));
    vi.stubGlobal("fetch", request);
    render(<PlaygroundTab />);
    fireEvent.change(screen.getByTestId("playground-query-input"), {
      target: { value: "  query  " },
    });
    if (strategy !== "hybrid")
      fireEvent.change(screen.getByTestId("playground-strategy-select"), {
        target: { value: strategy },
      });
    fireEvent.click(screen.getByTestId("playground-submit"));
    expect(await screen.findByText(message)).toBeTruthy();
    expect(request).toHaveBeenCalledWith(
      "/api/memory/retrieve-preview",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ query: "query", strategy, maxTokens: 2000, limit: 20 }),
      })
    );
  }
);
