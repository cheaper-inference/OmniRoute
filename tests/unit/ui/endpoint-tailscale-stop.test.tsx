import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import EndpointPageClient from "@/app/(dashboard)/dashboard/endpoint/EndpointPageClient";
import messages from "@/i18n/messages/en.json";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/dashboard/endpoint",
  useSearchParams: () => new URLSearchParams(),
}));

const text = messages.endpoint;
const DISABLE = "/api/tunnels/tailscale/disable";
const ENABLE = "/api/tunnels/tailscale/enable";
const status = { supported: true, installed: true, loggedIn: true, phase: "stopped" };

/** Shows the page with the Funnel open or closed. The routes in `answers` reply as given. */
async function renderPage(running: boolean, answers: Record<string, () => Response> = {}) {
  const fetchMock = vi.fn<typeof fetch>(async (input) => {
    const url = String(input);
    if (answers[url]) return answers[url]();
    if (url === "/api/tunnels/tailscale") {
      return Response.json({ ...status, running, phase: running ? "running" : "stopped" });
    }
    return Response.json(url === "/v1/models" ? { data: [] } : {});
  });
  vi.stubGlobal("fetch", fetchMock);
  const { compliance: _compliance, ...pageMessages } = messages;
  await act(async () => {
    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={pageMessages}>
        <EndpointPageClient machineId="" />
      </NextIntlClientProvider>
    );
  });
  return (url: string) => fetchMock.mock.calls.filter(([input]) => String(input) === url).length;
}

async function click(button: HTMLElement) {
  await act(async () => {
    fireEvent.click(button);
  });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("asks before it stops the Funnel, and Cancel changes nothing", async () => {
  const callsTo = await renderPage(true);

  await click(await screen.findByRole("button", { name: text.tailscaleDisable }));
  const dialog = await screen.findByRole("alertdialog");
  expect(within(dialog).getByText(/you may lose remote access/)).toBeTruthy();
  await click(within(dialog).getByRole("button", { name: messages.common.cancel }));

  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(callsTo(DISABLE)).toBe(0);
});

it("stops the Funnel after the question and shows what is still running", async () => {
  const callsTo = await renderPage(true, {
    [DISABLE]: () =>
      Response.json({
        success: true,
        funnel: "open_elsewhere",
        daemon: "needs_password",
        status: { ...status, running: false },
      }),
  });

  await click(await screen.findByRole("button", { name: text.tailscaleDisable }));
  const dialog = await screen.findByRole("alertdialog");
  await click(within(dialog).getByRole("button", { name: text.tailscaleDisable }));

  const notice = await screen.findByText(new RegExp(text.tailscaleOpenElsewhere));
  expect(notice.textContent).toContain(
    `${text.tailscaleStopped}. ${text.tailscaleOpenElsewhere} ${text.tailscaleDaemonNeedsPassword}`
  );
  expect(callsTo(DISABLE)).toBe(1);
});

it("shows why the Funnel did not open", async () => {
  const error = "Port 443 is already in use by another Tailscale entry.";
  await renderPage(false, { [ENABLE]: () => Response.json({ error }, { status: 409 }) });

  await click(await screen.findByRole("button", { name: text.tailscaleEnable }));

  expect(await screen.findByText(error)).toBeTruthy();
});
