import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import DailyCreditCheckIn from "../../../src/app/(dashboard)/dashboard/quota/DailyCreditCheckIn";
import messages from "../../../src/i18n/messages/en.json";

const disabled = {
  "codebuddy-cn": { enabled: false, outcomes: {} },
  qoder: { enabled: false, outcomes: {} },
  workbuddy: { enabled: false, outcomes: {} },
};

function renderSettings() {
  render(
    <NextIntlClientProvider locale="en" messages={{ usage: messages.usage }}>
      <DailyCreditCheckIn />
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("saves explicit consent for the chosen provider and leaves the other off", async () => {
  const updated = {
    ...disabled,
    "codebuddy-cn": { enabled: true, outcomes: { "already-claimed": 1 } },
  };
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json(disabled))
    .mockResolvedValueOnce(Response.json(updated));
  vi.stubGlobal("fetch", fetchMock);
  renderSettings();

  const codeBuddy = await screen.findByRole("switch", { name: "CodeBuddy CN" });
  const qoder = screen.getByRole("switch", { name: "Qoder" });
  expect(screen.getByRole("switch", { name: "WorkBuddy" })).toBeDefined();
  expect(codeBuddy.getAttribute("aria-checked")).toBe("false");
  expect(qoder.getAttribute("aria-checked")).toBe("false");
  expect(fetchMock).toHaveBeenCalledTimes(1);

  fireEvent.click(codeBuddy);
  await waitFor(() => expect(codeBuddy.getAttribute("aria-checked")).toBe("true"));
  expect(qoder.getAttribute("aria-checked")).toBe("false");
  expect(fetchMock).toHaveBeenLastCalledWith("/api/settings/checkin", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ provider: "codebuddy-cn", enabled: true }),
  });
  expect(screen.getByText("Already collected: 1")).toBeDefined();
});

it("shows the load error instead of crashing the quota page on a malformed settings response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(Response.json({ providers: [] })));
  renderSettings();
  expect((await screen.findByRole("alert")).textContent).toBe(messages.usage.dailyCheckInLoadError);
  expect(screen.queryByRole("switch")).toBeNull();
});

it("keeps consent off and shows an error if saving fails", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json(disabled))
    .mockResolvedValueOnce(new Response(null, { status: 500 }));
  vi.stubGlobal("fetch", fetchMock);
  renderSettings();
  const qoder = await screen.findByRole("switch", { name: "Qoder" });
  fireEvent.click(qoder);
  expect((await screen.findByRole("alert")).textContent).toBe(
    "Could not save daily credit settings."
  );
  expect(qoder.getAttribute("aria-checked")).toBe("false");
});
