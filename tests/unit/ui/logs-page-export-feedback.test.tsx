// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import LogsPage from "@/app/(dashboard)/dashboard/logs/page";
import { LOG_EXPORT_HEADERS } from "@/shared/utils/logExport";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { hours?: string }) =>
    values?.hours ? `${key} ${values.hours}` : key,
}));
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
vi.mock("@/shared/components", () => ({
  ConfirmModal: () => null,
  RequestLoggerV2: () => null,
}));

async function chooseExportRange() {
  render(<LogsPage />);
  fireEvent.keyDown(screen.getByRole("button", { name: "export" }), { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("menuitem", { name: "lastNHours 1h" }));
}

function observeDownload() {
  const createObjectURL = vi.fn(() => "blob:synthetic-logs-export");
  const revokeObjectURL = vi.fn();
  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL = createObjectURL;
      static revokeObjectURL = revokeObjectURL;
    }
  );
  return {
    click: vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {}),
    createObjectURL,
    revokeObjectURL,
  };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Logs page request-log export feedback", () => {
  it.each([
    ["HTTP failure", () => Promise.resolve(new Response(null, { status: 503 }))],
    ["network failure", () => Promise.reject(new Error("temporary network error"))],
  ])("shows an error without downloading when the export returns %s", async (_name, request) => {
    vi.stubGlobal("fetch", vi.fn(request));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const download = observeDownload();

    await chooseExportRange();

    expect(await screen.findByText("exportFailed")).toBeTruthy();
    expect(download.createObjectURL).not.toHaveBeenCalled();
    expect(download.click).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "export" }).hasAttribute("disabled")).toBe(false);
  });

  it("still downloads a capped export and explains the truncation", async () => {
    const download = observeDownload();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json(
          { logs: [], count: 0 },
          {
            headers: {
              [LOG_EXPORT_HEADERS.count]: "0",
              [LOG_EXPORT_HEADERS.capped]: "true",
              [LOG_EXPORT_HEADERS.limit]: "1",
              [LOG_EXPORT_HEADERS.totalAvailable]: "2",
            },
          }
        )
      )
    );

    await chooseExportRange();

    await waitFor(() => expect(download.click).toHaveBeenCalledOnce());
    expect(download.revokeObjectURL).toHaveBeenCalledWith("blob:synthetic-logs-export");
    expect(screen.getByText(/Export truncated: only 0 of 2 log entries/)).toBeTruthy();
    expect(screen.queryByText("exportFailed")).toBeNull();
  });
});
