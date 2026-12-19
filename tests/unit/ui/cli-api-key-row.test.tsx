import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CliApiKeyRow from "@/app/(dashboard)/dashboard/cli-code/components/CliApiKeyRow";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("uses the supplied selection and emits an id when the selection changes", () => {
  const onChange = vi.fn();
  const apiKeys = [
    { id: "one", key: "first****" },
    { id: "two", key: "second****" },
  ];
  render(<CliApiKeyRow apiKeys={apiKeys} value="two" onChange={onChange} cloudEnabled />);
  const input = screen.getByRole("combobox", { name: "apiKey" }) as HTMLSelectElement;
  expect(input.value).toBe("two");
  fireEvent.change(input, { target: { value: "one" } });
  expect(onChange).toHaveBeenCalledWith("one");
});

it.each([
  [true, "noApiKeysCreateOne"],
  [false, "defaultOmnirouteKey"],
] as const)("shows the correct empty hint for cloudEnabled=%s", (cloudEnabled, hint) => {
  render(<CliApiKeyRow apiKeys={[]} value="" onChange={vi.fn()} cloudEnabled={cloudEnabled} />);
  expect(screen.getByText(hint)).toBeTruthy();
  expect(screen.queryByRole("combobox")).toBeNull();
});
