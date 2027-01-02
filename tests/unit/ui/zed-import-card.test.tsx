// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ZedImportCard from "@/app/(dashboard)/dashboard/providers/[id]/components/ZedImportCard";

vi.mock("next-intl", () => ({
  useTranslations: () => Object.assign((key: string) => key, { rich: (key: string) => key }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  { manual: false, reason: { message: "offline" }, expected: "offline" },
  { manual: false, reason: null, expected: "zedImportFailed" },
  { manual: true, reason: new Error("busy"), expected: "busy" },
  { manual: true, reason: "offline", expected: "zedManualImportFailed" },
])(
  "reports $expected and allows retry after import failure",
  async ({ manual, reason, expected }) => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(reason));
    const notify = { success: vi.fn(), info: vi.fn(), error: vi.fn() };
    const fetchConnections = vi.fn();
    render(<ZedImportCard notify={notify} fetchConnections={fetchConnections} />);
    if (manual) {
      fireEvent.click(screen.getByText("zedManualTitle"));
      fireEvent.change(screen.getByLabelText("zedPasteApiKey"), { target: { value: "sample" } });
    }
    const button = screen.getByRole("button", {
      name: manual ? /zedImportAction/ : /zedImportButton/,
    });
    fireEvent.click(button);
    await waitFor(() => expect(notify.error).toHaveBeenCalledWith(expected));
    expect(button.hasAttribute("disabled")).toBe(false);
    expect(fetchConnections).not.toHaveBeenCalled();
    expect(notify.success).not.toHaveBeenCalled();
  }
);
