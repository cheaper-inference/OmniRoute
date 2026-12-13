// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { it, expect, vi, afterEach } from "vitest";
import { PlaygroundStudio } from "@/app/(dashboard)/dashboard/playground/PlaygroundStudio";
import type { ChatThread } from "@/lib/playground/chatThread";
import type { StreamMetrics } from "@/shared/schemas/playground";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
vi.mock("@/app/(dashboard)/dashboard/playground/components/StudioConfigPane", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/playground/components/StudioTopBar", () => ({
  default: ({ metrics }: { metrics: StreamMetrics }) => (
    <output aria-label="Tokens">{metrics.tokensOut}</output>
  ),
}));
const callbacks = vi.hoisted(() => new Map<ChatThread, (count: number) => void>());
vi.mock("next/dynamic", () => ({
  default: () =>
    function SimulatedTurn({
      thread,
      onMetricsUpdate,
    }: {
      thread?: ChatThread;
      onMetricsUpdate?: (metrics: StreamMetrics) => void;
    }) {
      if (thread)
        callbacks.set(thread, (tokensOut) => {
          const metrics = {
            tokensOut,
            tokensIn: 5,
            ttftMs: 20,
            tps: 500,
            costUsd: null,
            totalMs: 100,
          };
          thread.update({
            messages: [{ id: "answer", role: "assistant", content: "Answer", metrics }],
          });
          onMetricsUpdate?.(metrics);
        });
      return null;
    },
}));

afterEach(() => {
  cleanup();
  callbacks.clear();
});
it("displays usage from the active thread when a background reply finishes late", async () => {
  render(<PlaygroundStudio />);
  const [first] = callbacks.values();
  const count = () => screen.getByLabelText("Tokens").textContent;
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.click(await screen.findByText("New chat"));
  const [original, second] = callbacks.keys();
  act(() => callbacks.get(second)!(12));
  expect(count()).toBe("12");
  act(() => first(30));
  expect(count()).toBe("12");
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.click(await screen.findByText("Chat 1"));
  expect(count()).toBe("30");
  act(() => original.clear());
  expect(count()).toBe("0");
});
