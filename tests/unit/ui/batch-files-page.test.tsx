// @vitest-environment jsdom
import type { ComponentProps } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BatchFilesPage from "@/app/(dashboard)/dashboard/batch/files/page";
import type FilesListTab from "@/app/(dashboard)/dashboard/batch/FilesListTab";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/app/(dashboard)/dashboard/batch/components/FilesConceptCard", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/batch/components/UploadFileModal", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/batch/FilesListTab", () => ({
  default: ({ files, batches, filesTotal, loading }: ComponentProps<typeof FilesListTab>) =>
    loading ? null : (
      <output>
        {files[0]?.createdAt ?? "-"}|{filesTotal}|{batches?.[0]?.inputFileId ?? "-"}
      </output>
    ),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [{ data: [{ created_at: 123 }], total_count: 42 }, 200, "123|42|file-1"],
  [{}, 200, "-|0|file-1"],
  [{ data: {} }, 200, "-|0|-"],
  [{}, 503, "-|0|file-1"],
] as const)(
  "loads file and batch results for %j with status %i",
  async (payload, status, expected) => {
    const request = vi
      .fn()
      .mockResolvedValueOnce(Response.json(payload, { status }))
      .mockResolvedValueOnce(Response.json({ data: [{ input_file_id: "file-1" }] }));
    vi.stubGlobal("fetch", request);
    render(<BatchFilesPage />);
    expect((await screen.findByRole("status")).textContent).toBe(expected);
    expect(request).toHaveBeenNthCalledWith(1, "/api/v1/files?limit=20");
    expect(request).toHaveBeenNthCalledWith(2, "/api/v1/batches?limit=20");
  }
);
