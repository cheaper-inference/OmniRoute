// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { useAuthFileHandlers } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useAuthFileHandlers";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function setup(t: (key: string) => string, ok: boolean) {
  vi.stubGlobal("fetch", async () => new Response(null, { status: ok ? 200 : 400 }));
  const notify = { success: vi.fn(), error: vi.fn() };
  const { result } = renderHook(() =>
    useAuthFileHandlers({
      t,
      notify,
      parseApiErrorMessage: async (_res, fallback) => fallback,
      getAttachmentFilename: vi.fn(),
    })
  );
  return { notify, result };
}

it("translates only available success messages", async () => {
  const translate = vi.fn((key: string) => "translated " + key);
  const { notify, result } = setup(
    Object.assign(translate, { has: (key: string) => key === "codexAuthAppliedLocal" }),
    true
  );
  await act(() => result.current.handleApplyCodexAuthLocal("one"));
  await act(() => result.current.handleApplyClaudeAuthLocal("two"));
  expect(notify.success.mock.calls).toEqual([
    ["translated codexAuthAppliedLocal"],
    ["Claude auth applied locally"],
  ]);
  expect(translate).toHaveBeenCalledTimes(1);
});

it("uses the four distinct error fallbacks when has is absent", async () => {
  const translate = vi.fn((key: string) => key);
  const { notify, result } = setup(translate, false);
  await act(() => result.current.handleApplyCodexAuthLocal("one"));
  await act(() => result.current.handleExportCodexAuthFile("one"));
  await act(() => result.current.handleApplyClaudeAuthLocal("two"));
  await act(() => result.current.handleExportClaudeAuthFile("two"));
  expect(translate).not.toHaveBeenCalled();
  expect(notify.error.mock.calls).toEqual([
    ["Failed to apply Codex auth.json locally"],
    ["Failed to export Codex auth.json"],
    ["Failed to apply Claude auth locally"],
    ["Failed to export Claude auth file"],
  ]);
});

it("looks up the export message pair for each provider before reporting failure", async () => {
  const has = vi.fn(() => true);
  const { notify, result } = setup(
    Object.assign((key: string) => "translated " + key, { has }),
    false
  );
  await act(() => result.current.handleExportCodexAuthFile("one"));
  await act(() => result.current.handleExportClaudeAuthFile("two"));
  expect(has.mock.calls).toEqual([
    ["codexAuthExported"],
    ["codexAuthExportFailed"],
    ["claudeAuthExported"],
    ["claudeAuthExportFailed"],
  ]);
  expect(notify.error.mock.calls).toEqual([
    ["translated codexAuthExportFailed"],
    ["translated claudeAuthExportFailed"],
  ]);
});
