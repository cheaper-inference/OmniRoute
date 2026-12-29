// @vitest-environment jsdom
// #24539 — the pay-as-you-go opt-in of a Mistral connection is saved from the edit form.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "mistral" }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));
vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const { default: EditConnectionModal } =
  await import("../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal");

const SWITCH = 'input[role="switch"][aria-label="Use pay-as-you-go after the included budget"]';
let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({}))
  );
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

function render(provider: string, providerSpecificData: object, onSave = vi.fn(async () => {})) {
  const connection = { id: "c1", provider, name: "C", authType: "apikey", providerSpecificData };
  const props = { isOpen: true, providerId: provider, connection, onSave, onClose: () => {} };
  act(() => root.render(<EditConnectionModal {...(props as never)} />));
  return onSave;
}
const click = (el: Element) =>
  act(() => void el.dispatchEvent(new MouseEvent("click", { bubbles: true })));
const saveButton = () =>
  [...document.querySelectorAll("button")].find((button) => button.textContent?.trim() === "save")!;

for (const stored of [false, true]) {
  it(`turns the stored ${stored} into ${!stored} and keeps the other settings`, async () => {
    const onSave = render("mistral", { allowPaidCredits: stored, someFlag: "keep" });
    const toggle = document.querySelector(SWITCH)!;
    expect(toggle.getAttribute("aria-checked")).toBe(String(stored));
    click(toggle);
    click(saveButton());
    await vi.waitFor(() => expect(onSave).toHaveBeenCalled());
    const [[saved]] = onSave.mock.calls as unknown as [[{ providerSpecificData: object }]];
    expect(saved.providerSpecificData).toMatchObject({
      allowPaidCredits: !stored,
      someFlag: "keep",
    });
  });
}

it("is not shown for another provider", () => {
  render("openai", {});
  expect(document.querySelector(SWITCH)).toBeNull();
});
