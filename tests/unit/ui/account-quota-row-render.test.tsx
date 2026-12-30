// @vitest-environment jsdom
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AccountQuotaRow from "@/app/(dashboard)/dashboard/costs/quota-share/components/AccountQuotaRow";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("returns to the loading placeholder when the last connection is removed", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ caches: {} })));
  const view = render(<AccountQuotaRow provider="openai" connectionIds={["one", "two"]} />);
  const placeholder = view.container.textContent;
  expect(view.getByText("accountQuotaTitle")).toBeTruthy();
  expect(view.getByText("accountQuotaNone")).toBeTruthy();
  await waitFor(() => expect(view.getAllByText("accountQuotaNone")).toHaveLength(2));
  view.rerender(<AccountQuotaRow provider="openai" connectionIds={[]} />);
  expect(view.container.textContent).toBe(placeholder);
});
