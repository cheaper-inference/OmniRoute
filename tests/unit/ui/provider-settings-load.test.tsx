// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useProviderSettings } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderSettings";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => ({}) }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("ignores an older initial response after a manual refresh", async () => {
  let resolveInitial!: (response: Response) => void;
  const first = new Promise<Response>((resolve) => {
    resolveInitial = resolve;
  });
  const request = vi.fn(async () => Response.json({})).mockReturnValueOnce(first);
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(() => useProviderSettings("codex"));
  expect(request).toHaveBeenCalledTimes(1);
  await act(async () => {
    await result.current.loadCodexSettings();
  });
  expect(result.current.codexSettingsLoaded).toBe(true);
  await act(async () => {
    resolveInitial(new Response(null, { status: 503 }));
    await first;
  });
  expect(result.current.codexSettingsLoaded).toBe(true);
  expect(result.current.codexSettingsLoadError).toBeNull();
  expect(request).toHaveBeenCalledTimes(2);
});

it("loads only the selected provider and retries failed routing settings", async () => {
  const request = vi
    .fn(async () => Response.json({ preferClaudeCodeForUnprefixedClaudeModels: true }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }));
  vi.stubGlobal("fetch", request);
  const { result, rerender } = renderHook((id: string) => useProviderSettings(id), {
    initialProps: "other",
  });
  expect(request).not.toHaveBeenCalled();
  rerender("claude");
  await waitFor(() => expect(result.current.claudeRoutingSettingsLoadError).toContain("503"));
  await act(async () => {
    await result.current.loadClaudeRoutingSettings();
  });
  expect(result.current.claudeRoutingSettingsLoaded).toBe(true);
  expect(result.current.claudeRoutingSettingsLoadError).toBeNull();
  expect(result.current.preferClaudeCodeForUnprefixedClaudeModels).toBe(true);
  expect(request).toHaveBeenCalledTimes(2);
});
