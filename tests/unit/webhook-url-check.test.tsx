import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useWebhookUrlCheck } from "../../src/app/(dashboard)/dashboard/webhooks/components/steps/integrations/useWebhookUrlCheck";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([
  { body: { valid: true }, state: "ok" },
  { body: { valid: false, reason: "blocked_private" }, state: "blocked" },
  { body: { valid: "yes", reason: "blocked_private" }, state: "ok" },
  { body: null, state: "invalid" },
  { body: "invalid", state: "invalid" },
])("maps $body to $state after the debounce", async ({ body, state }) => {
  vi.useFakeTimers();
  const request = vi.fn().mockResolvedValue(Response.json(body));
  vi.stubGlobal("fetch", request);
  const { result, unmount } = renderHook(() => useWebhookUrlCheck("https://example.com/hook"));
  try {
    expect(request).not.toHaveBeenCalled();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });
    expect(request).toHaveBeenCalledTimes(1);
    expect(result.current).toBe(state);
  } finally {
    unmount();
  }
});
