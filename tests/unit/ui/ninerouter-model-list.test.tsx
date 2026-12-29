// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { NinerouterModelList } from "@/app/(dashboard)/dashboard/providers/services/components/NinerouterModelList";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("keeps the previous models on refresh failure and replaces them on retry", async () => {
  const fetchModels = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ data: [{ id: "9router/a", available: false }] }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ data: [{ id: "9router/b" }] }));
  vi.stubGlobal("fetch", fetchModels);
  render(<NinerouterModelList />);
  await screen.findByText("9router/a");
  expect(fetchModels).toHaveBeenCalledWith("/api/services/9router/models");
  fireEvent.click(screen.getByText("refreshNow"));
  await screen.findByText("HTTP 503");
  expect(screen.getByText("9router/a")).toBeTruthy();
  fireEvent.click(screen.getByText("refreshNow"));
  await screen.findByText("9router/b");
  expect(fetchModels).toHaveBeenLastCalledWith("/api/services/9router/models?refresh=true");
  expect(screen.queryByText("HTTP 503")).toBeNull();
  expect(screen.queryByText("9router/a")).toBeNull();
});

it.each([null, {}, { data: "missing" }])(
  "uses an empty list for an invalid envelope %j",
  async (body) => {
    vi.stubGlobal("fetch", async () => Response.json(body));
    render(<NinerouterModelList />);
    await screen.findByText("noModels");
  }
);
