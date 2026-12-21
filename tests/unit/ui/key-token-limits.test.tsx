import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import KeyTokenLimits from "../../../src/app/(dashboard)/dashboard/usage/components/KeyTokenLimits";
import messages from "../../../src/i18n/messages/en.json";

vi.unmock("next-intl");

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("saves a weekly output limit and displays its usage after reloading", async () => {
  let limits: object[] = [];
  const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
    if (init?.method === "POST") {
      limits = [
        {
          id: "weekly-out",
          ...JSON.parse(String(init.body)),
          tokensUsed: 10,
          nextResetAt: Date.UTC(2026, 11, 7),
        },
      ];
    }
    if (init?.method === "DELETE") limits = [];
    return { ok: true, json: async () => ({ limits }) };
  });
  vi.stubGlobal("fetch", fetchMock);

  render(
    <NextIntlClientProvider
      locale="en"
      timeZone="UTC"
      messages={{ common: messages.common, usage: messages.usage }}
    >
      <KeyTokenLimits apiKeyId="key-42" />
    </NextIntlClientProvider>
  );

  fireEvent.change(await screen.findByRole("combobox", { name: "Reset Interval" }), {
    target: { value: "weekly" },
  });
  fireEvent.change(screen.getByRole("combobox", { name: "Token Type" }), {
    target: { value: "output" },
  });
  fireEvent.change(screen.getByLabelText("Output tokens"), { target: { value: "50" } });
  fireEvent.click(screen.getByRole("button", { name: "Save Limits" }));

  await screen.findByText(/10 of 50 used/);
  const saved = fetchMock.mock.calls.find(([, init]) => init?.method === "POST");
  expect(saved?.[0]).toBe("/api/usage/token-limits");
  expect(JSON.parse(String(saved?.[1]?.body))).toEqual({
    apiKeyId: "key-42",
    scopeType: "global",
    metric: "output",
    resetInterval: "weekly",
    tokenLimit: 50,
  });

  fireEvent.click(screen.getByRole("button", { name: "Remove Limit" }));
  await waitFor(() => expect(screen.queryByText(/10 of 50 used/)).toBeNull());
  expect(fetchMock).toHaveBeenCalledWith("/api/usage/token-limits?id=weekly-out", {
    method: "DELETE",
  });
});
