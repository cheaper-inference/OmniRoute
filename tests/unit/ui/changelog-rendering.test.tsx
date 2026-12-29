// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ChangelogViewer, {
  splitReleaseHeading,
} from "@/app/(dashboard)/dashboard/changelog/components/ChangelogViewer";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ChangelogViewer", () => {
  it("preserves prerelease hyphens and keeps malformed headings intact", () => {
    expect(splitReleaseHeading("  1.2.3-rc.1 - 2026-02-01  ")).toEqual({
      version: "1.2.3-rc.1",
      date: "2026-02-01",
    });
    expect(splitReleaseHeading("[1.2.3] extra")).toEqual({ version: "[1.2.3] extra", date: null });
  });

  it("renders a non-ISO label as text and distinguishes local and repository links", async () => {
    const markdown = [
      "## [1.2.3-rc.1] - Preview",
      "",
      "### Changes",
      "",
      "**Read** [notes](#notes) and [docs](docs/guide.md).",
    ].join("\n");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(markdown))
    );
    render(<ChangelogViewer />);
    const label = await screen.findByText("Preview");
    expect(label.closest("time")).toBeNull();
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("Changes");
    const notes = screen.getByRole("link", { name: "notes" });
    expect(notes.getAttribute("href")).toBe("#notes");
    expect(notes.hasAttribute("target")).toBe(false);
    const docs = screen.getByRole("link", { name: "docs" });
    expect(docs.getAttribute("href")).toBe(
      "https://github.com/cheaper-inference/OmniRoute/blob/main/docs/guide.md"
    );
    expect(docs.getAttribute("target")).toBe("_blank");
    expect(docs.getAttribute("rel")).toContain("noopener");
  });

  it("keeps labels and inline code readable when link targets are unusable", async () => {
    const markdown = "## [Unreleased]\n\nSee [missing]() and [invalid](https://[) for `example`.";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(markdown))
    );
    render(<ChangelogViewer />);
    await screen.findByText("missing");
    for (const label of ["missing", "invalid"]) {
      expect(screen.getByText(label).closest("a")).toBeNull();
    }
    expect(screen.getByText("example").tagName).toBe("CODE");
  });

  it("replaces the loading status with a retry action on HTTP failure", async () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("## [Unexpected]", { status: 503 }))
    );
    render(<ChangelogViewer />);
    expect(screen.getByRole("status").textContent).toContain("loading");
    expect(await screen.findByRole("button", { name: "retry" })).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getByText("changelogLoadFailed")).toBeTruthy();
    expect(report).toHaveBeenCalledWith(
      expect.objectContaining({ message: expect.stringContaining("503") })
    );
  });
});
