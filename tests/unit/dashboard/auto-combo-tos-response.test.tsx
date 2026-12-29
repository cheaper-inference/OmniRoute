import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AutoComboTosControl from "@/app/(dashboard)/dashboard/combos/AutoComboTosControl";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function setup(snapshot: unknown, confirmation: unknown = null) {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json(snapshot))
    .mockResolvedValueOnce(Response.json(confirmation));
  vi.stubGlobal("fetch", request);
  const changed = vi.fn();
  render(<AutoComboTosControl onPolicyChange={changed} />);
  return { request, changed, toggle: screen.getByRole("switch") };
}

it.each([null, {}, { excludeTosAvoid: "false" }])(
  "keeps the toggle disabled for %j",
  async (snapshot) => {
    const { toggle, changed } = setup(snapshot);
    expect(await screen.findByRole("alert")).toHaveTextContent("autoTosLoadError");
    expect(toggle).toBeDisabled();
    expect(changed).not.toHaveBeenCalled();
  }
);

it.each([{ excludeTosAvoid: true }, { excludeTosAvoid: "false" }, null])(
  "retains the previous value for an unconfirmed update %j",
  async (confirmation) => {
    const { toggle, changed } = setup({ excludeTosAvoid: true }, confirmation);
    await waitFor(() => expect(toggle).toBeEnabled());
    fireEvent.click(toggle);
    expect(await screen.findByRole("alert")).toHaveTextContent("autoTosSaveError");
    expect(toggle).not.toBeChecked();
    expect(changed).not.toHaveBeenCalled();
  }
);

it.each([true, false])("accepts a confirmed change from excludeTosAvoid=%s", async (initial) => {
  const { toggle, changed, request } = setup(
    { excludeTosAvoid: initial },
    { excludeTosAvoid: !initial }
  );
  await waitFor(() => expect(toggle).toBeEnabled());
  expect(toggle).toHaveAttribute("aria-checked", String(!initial));
  fireEvent.click(toggle);
  await waitFor(() => expect(changed).toHaveBeenCalledTimes(1));
  expect(toggle).toHaveAttribute("aria-checked", String(initial));
  expect(request).toHaveBeenLastCalledWith(
    "/api/settings",
    expect.objectContaining({
      method: "PATCH",
      body: JSON.stringify({ excludeTosAvoid: !initial }),
    })
  );
});
