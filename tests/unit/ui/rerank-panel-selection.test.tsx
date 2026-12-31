// @vitest-environment jsdom
import React, { type ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import RerankPanel from "../../../src/app/(dashboard)/dashboard/search-tools/components/RerankPanel";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", () => ({
  Button: ({ children, disabled, onClick }: ComponentProps<"button">) => (
    <button disabled={disabled} onClick={onClick}>
      {children}
    </button>
  ),
  Select: ({
    value,
    onChange,
    options,
  }: ComponentProps<"select"> & {
    options: { value: string; label: string }[];
  }) => (
    <select value={value} onChange={onChange}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("posts the chosen reranker instead of the initial model", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      Response.json({ data: [{ id: "chat" }, { id: "rerank-a" }, { id: "rerank-b" }] })
    )
    .mockResolvedValueOnce(Response.json({ results: [] }));
  vi.stubGlobal("fetch", request);
  render(
    <RerankPanel
      query="trees"
      results={[{ title: "Oak", snippet: "Oak tree", url: "/oak" }]}
      onClose={vi.fn()}
    />
  );
  const select = await screen.findByRole("combobox");
  expect(screen.getAllByRole("option")).toHaveLength(2);
  expect(select).toHaveProperty("value", "rerank-a");
  fireEvent.change(select, { target: { value: "rerank-b" } });
  fireEvent.click(screen.getByRole("button", { name: "rerank" }));
  await screen.findByRole("button", { name: "rerank" });
  const [url, init] = request.mock.calls[1];
  expect(url).toBe("/api/v1/rerank");
  expect(init?.method).toBe("POST");
  expect(JSON.parse(String(init?.body))).toMatchObject({
    model: "rerank-b",
    query: "trees",
    documents: ["Oak tree"],
  });
});
