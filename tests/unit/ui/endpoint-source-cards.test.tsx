// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import NotionSourceCard from "@/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard";
import ObsidianSourceCard from "@/app/(dashboard)/dashboard/endpoint/components/ObsidianSourceCard";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("expands and collapses each source independently", async () => {
  const fetchMock = vi.fn(async () => Response.json({ connected: false, webdavEnabled: false }));
  vi.stubGlobal("fetch", fetchMock);
  const view = render(
    <>
      <NotionSourceCard />
      <ObsidianSourceCard />
    </>
  );
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));
  const notion = view.getByRole("button", { name: /Notion/ });
  const obsidian = view.getByRole("button", { name: /Obsidian/ });
  expect(notion.getAttribute("aria-expanded")).toBe("false");
  expect(obsidian.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(notion);
  expect(notion.getAttribute("aria-expanded")).toBe("true");
  expect(view.getByPlaceholderText("ntn_... or secret_...")).toBeTruthy();
  expect(view.queryByPlaceholderText("obsidianApiKeyPlaceholder")).toBeNull();
  fireEvent.click(obsidian);
  fireEvent.click(notion);
  expect(notion.getAttribute("aria-expanded")).toBe("false");
  expect(obsidian.getAttribute("aria-expanded")).toBe("true");
  expect(view.queryByPlaceholderText("ntn_... or secret_...")).toBeNull();
  expect(view.getByPlaceholderText("obsidianApiKeyPlaceholder")).toBeTruthy();
});

it("dismisses source feedback without collapsing the form", async () => {
  const fetchMock = vi.fn(async () => Response.json({ connected: false, webdavEnabled: false }));
  vi.stubGlobal("fetch", fetchMock);
  const view = render(<ObsidianSourceCard />);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  const toggle = view.getByRole("button", { name: /Obsidian/ });
  fireEvent.click(toggle);
  fireEvent.click(view.getByRole("button", { name: "obsidianConnect" }));
  expect(view.getByText("obsidianEnterToken")).toBeTruthy();
  fireEvent.click(view.getByRole("button", { name: "close" }));
  expect(view.queryByText("obsidianEnterToken")).toBeNull();
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
});
