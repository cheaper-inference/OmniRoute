// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import LocalPreview, {
  SearchableText,
} from "@/app/(dashboard)/dashboard/playground/components/LocalPreview";
import ImageEvidence from "@/app/(dashboard)/dashboard/playground/components/ImageEvidence";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

it("reads a selected Markdown file without any inference call or embedded network image and guards unsaved text", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<LocalPreview />);
  const file = new File(
    ["# Local note\n![pixel](https://untrusted.example/pixel.png)"],
    "notes.md",
    { type: "text/markdown" }
  );
  fireEvent.change(container.querySelector("input[type=file]")!, { target: { files: [file] } });
  expect(await screen.findByText("Local note")).toBeTruthy();
  expect(document.querySelector("img")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Source" }));
  expect(screen.getByText(/# Local note/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Edit" }));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "changed" } });
  fireEvent.click(screen.getByRole("button", { name: "Close preview" }));
  expect(await screen.findByText("Discard your unsaved changes?")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  await waitFor(() => expect(screen.queryByText("Discard your unsaved changes?")).toBeNull());
  expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("changed");
  expect(fetch).not.toHaveBeenCalled();
});

it("virtualizes a large CSV and its exact source remains available", async () => {
  const { container } = render(<LocalPreview />);
  const file = new File(
    [Array.from({ length: 1500 }, (_, i) => i + ",row").join("\r\n")],
    "report.csv"
  );
  fireEvent.change(container.querySelector("input[type=file]")!, { target: { files: [file] } });
  await screen.findByRole("table");
  expect(screen.getAllByRole("row").length).toBeLessThan(60);
  fireEvent.scroll(screen.getByRole("table").parentElement!, { target: { scrollTop: 1200 * 52 } });
  expect(await screen.findByText("1200")).toBeTruthy();
  expect(screen.queryByText("0")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Source" }));
  await waitFor(() => expect(screen.getByText(/1499,row/)).toBeTruthy());
});

it("keeps PDF search and the chat search independent and leaves the original text selectable", () => {
  render(
    <>
      <input type="search" aria-label="Chat search" defaultValue="chat" />
      <SearchableText text={"Blue sky and blue sea"} />
    </>
  );
  fireEvent.change(screen.getByRole("searchbox", { name: "Find in preview" }), {
    target: { value: "blue" },
  });
  expect(document.querySelectorAll("mark").length).toBe(2);
  expect((screen.getByLabelText("Chat search") as HTMLInputElement).value).toBe("chat");
});

it("renders cited references as accessible links without fetching an untrusted URL", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  render(
    <ImageEvidence
      evidence={{
        images: [
          {
            url: "https://cdn.example/photo.jpg",
            source: "https://example.org/story",
            caption: "Sea",
          },
        ],
        detail: "low",
      }}
    />
  );
  expect(screen.getByRole("link", { name: "Sea" }).getAttribute("href")).toBe(
    "https://cdn.example/photo.jpg"
  );
  expect(screen.getByRole("link", { name: "Source" }).getAttribute("href")).toBe(
    "https://example.org/story"
  );
  expect(screen.getByText(/low/)).toBeTruthy();
  expect(fetch).not.toHaveBeenCalled();
});

it("preserves Unicode offsets in preview search and treats regex symbols as text", () => {
  render(<SearchableText text="İ blue .*" />);
  const find = screen.getByRole("searchbox", { name: "Find in preview" });
  fireEvent.change(find, { target: { value: "BLUE" } });
  expect(document.querySelector("mark")?.textContent).toBe("blue");
  fireEvent.change(find, { target: { value: ".*" } });
  expect(document.querySelector("mark")?.textContent).toBe(".*");
});
