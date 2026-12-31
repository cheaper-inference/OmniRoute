// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CustomCliCard from "@/app/(dashboard)/dashboard/cli-code/components/CustomCliCard";

const translate = vi.hoisted(() => vi.fn<(key: string) => string>());
vi.mock("next-intl", () => ({ useTranslations: () => translate }));
afterEach(cleanup);

it.each([
  ["Personalized", "Personalized"],
  ["custom", "Custom"],
  ["cliTools.custom", "Custom"],
])("renders the CLI badge when the translator returns %s", (result, expected) => {
  translate.mockImplementation((key) => (key === "custom" ? result : key));
  render(
    <CustomCliCard tool={{ name: "Example CLI" }} baseUrl="http://localhost:20128" apiKeys={[]} />
  );
  expect(screen.getByText(expected)).toBeTruthy();
});
