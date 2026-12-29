// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import SystemPromptTab from "@/app/(dashboard)/dashboard/settings/components/SystemPromptTab";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", async () => ({
  Card: (await import("@/shared/components/Card")).default,
  Toggle: (await import("@/shared/components/Toggle")).default,
  Textarea: (await import("@/shared/components/Textarea")).default,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("loads prompt text and defaults missing fields to empty strings", async () => {
  vi.stubGlobal("fetch", async () => Response.json({ enabled: true, prefixPrompt: "before" }));
  const view = render(<SystemPromptTab />);
  expect(await view.findByDisplayValue("before")).toBeTruthy();
  expect(view.getByPlaceholderText("afterPromptPlaceholder")).toHaveProperty("value", "");
});

it("combines rapid edits to both prompt fields into one delayed save", async () => {
  const writes: unknown[] = [];
  vi.stubGlobal("fetch", async (_url: string, options?: RequestInit) => {
    if (options?.method === "PUT" && typeof options.body === "string")
      writes.push(JSON.parse(options.body));
    return Response.json({ enabled: false });
  });
  const view = render(<SystemPromptTab />);
  const toggle = view.getByRole("switch");
  await waitFor(() => expect(toggle).toHaveProperty("disabled", false));
  vi.useFakeTimers();
  await act(async () => {
    fireEvent.click(toggle);
  });
  expect(writes).toEqual([{ enabled: true, prefixPrompt: "", suffixPrompt: "" }]);
  fireEvent.change(view.getByPlaceholderText("beforePromptPlaceholder"), {
    target: { value: "A" },
  });
  await act(() => vi.advanceTimersByTimeAsync(400));
  fireEvent.change(view.getByPlaceholderText("afterPromptPlaceholder"), { target: { value: "B" } });
  await act(() => vi.advanceTimersByTimeAsync(799));
  expect(writes).toHaveLength(1);
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(writes).toHaveLength(2);
  expect(writes[1]).toEqual({ enabled: true, prefixPrompt: "A", suffixPrompt: "B" });
});
