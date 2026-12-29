// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ApiKeyAutoCombosToggle } from "@/app/(dashboard)/dashboard/api-manager/components/ApiKeyAutoCombosToggle";
import { ApiKeyCcDiscoveryAliasesToggle } from "@/app/(dashboard)/dashboard/api-manager/components/ApiKeyCcDiscoveryAliasesToggle";
import { ApiKeyCompressionToggle } from "@/app/(dashboard)/dashboard/api-manager/components/ApiKeyCompressionToggle";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => namespace + "." + key,
}));

afterEach(cleanup);

it.each([
  ["autoCombos", ApiKeyAutoCombosToggle],
  ["ccDiscoveryAliases", ApiKeyCcDiscoveryAliasesToggle],
  ["compression", ApiKeyCompressionToggle],
] as const)("keeps %s labelled and controlled", (key, Component) => {
  const onToggle = vi.fn();
  const { rerender } = render(<Component enabled={false} onToggle={onToggle} />);
  const name = "settings." + key + "Title";
  expect(screen.getByText(name)).toBeTruthy();
  expect(screen.getByText("settings." + key + "Desc")).toBeTruthy();
  fireEvent.click(screen.getByRole("switch", { name, checked: false }));
  expect(onToggle.mock.calls).toEqual([[]]);
  rerender(<Component enabled onToggle={onToggle} />);
  expect(screen.getByRole("switch", { name, checked: true })).toBeTruthy();
});
