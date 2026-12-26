import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import SearchForm from "@/app/(dashboard)/dashboard/search-tools/components/SearchForm";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
afterEach(cleanup);

it("keeps include and exclude domains independent across filter toggles", () => {
  const onSearch = vi.fn();
  render(
    <SearchForm
      onSearch={onSearch}
      loading={false}
      onCancel={vi.fn()}
      providers={[{ id: "example", name: "Example", status: "active", cost_per_query: 0 }]}
    />
  );
  fireEvent.change(screen.getByPlaceholderText("queryPlaceholder"), {
    target: { value: "example" },
  });
  const filters = screen.getByText("filters");
  fireEvent.click(filters);
  const [include, exclude] = screen.getAllByPlaceholderText("domainPlaceholder");
  fireEvent.change(include, { target: { value: " first.example " } });
  fireEvent.keyDown(include, { key: "Enter" });
  fireEvent.change(exclude, { target: { value: "other.example" } });
  fireEvent.click(screen.getByLabelText("add: excludeDomains"));
  fireEvent.click(filters);
  fireEvent.click(filters);
  fireEvent.click(screen.getByText("search"));
  expect(onSearch).toHaveBeenLastCalledWith(
    expect.objectContaining({
      include_domains: ["first.example"],
      exclude_domains: ["other.example"],
    })
  );
  fireEvent.click(screen.getByLabelText("delete: first.example"));
  fireEvent.click(screen.getByText("search"));
  expect(onSearch.mock.lastCall?.[0].include_domains).toBeUndefined();
  expect(onSearch.mock.lastCall?.[0].exclude_domains).toEqual(["other.example"]);
});
