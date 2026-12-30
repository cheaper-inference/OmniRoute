import { act, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentProps } from "react";
import { afterEach, expect, it, vi } from "vitest";

import messages from "@/i18n/messages/en.json";
import { StarUnlockCard } from "@/shared/components/StarUnlockCard";

vi.unmock("next-intl");

const device = {
  flowId: "be8035b9-37ec-4aeb-8c58-0326a2b6593a",
  userCode: "WDJB-MJHT",
  verificationUri: "https://github.com/login/device",
  expiresInSeconds: 60,
  intervalSeconds: 5,
};

function mount(props: ComponentProps<typeof StarUnlockCard>, locale = "en-US") {
  return render(
    <NextIntlClientProvider
      locale={locale}
      timeZone="UTC"
      messages={{ starUnlock: messages.starUnlock }}
    >
      <StarUnlockCard {...props} />
    </NextIntlClientProvider>
  );
}

function advance(ms: number) {
  return act(async () => vi.advanceTimersByTimeAsync(ms));
}

async function click(name: string) {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("shows the device code, waits for GitHub, and rechecks the star without a new login", async () => {
  vi.useFakeTimers();
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(device))
    .mockResolvedValueOnce(Response.json({ state: "pending" }))
    .mockResolvedValueOnce(Response.json({ state: "not_starred" }))
    .mockResolvedValueOnce(Response.json({ state: "unlocked", login: "octo" }));
  vi.stubGlobal("fetch", fetcher);
  const onUnlocked = vi.fn();
  mount({ state: "locked", onUnlocked });

  await click("Unlock with GitHub");
  expect(screen.getByText(device.userCode)).toBeTruthy();
  expect(
    screen.getByRole("link", { name: /github\.com\/login\/device/ }).getAttribute("href")
  ).toBe(device.verificationUri);
  await advance(4999);
  expect(fetcher).toHaveBeenCalledTimes(1);
  await advance(1);
  expect(fetcher).toHaveBeenNthCalledWith(
    2,
    "/api/radar/star/poll",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ flowId: device.flowId }),
    })
  );
  await advance(4999);
  expect(fetcher).toHaveBeenCalledTimes(2);
  await advance(1);
  expect(
    screen.getByText("We could not find your star yet. Star the repository, then check again.")
  ).toBeTruthy();
  expect(screen.getByRole("link", { name: "Star the repository" }).getAttribute("href")).toBe(
    "https://github.com/cheaper-inference/OmniRoute"
  );

  await click("Check again");
  expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
    "/api/radar/star/start",
    "/api/radar/star/poll",
    "/api/radar/star/poll",
    "/api/radar/star/recheck",
  ]);
  expect(screen.getByText("Unlocked as @octo. Thank you for the star.")).toBeTruthy();
  expect(onUnlocked).toHaveBeenCalledTimes(1);
});

it("refreshes the page instead of reporting a failure when the star is no longer required", async () => {
  vi.useFakeTimers();
  const notRequired = () =>
    Response.json({ error: { code: "star_not_required" } }, { status: 409 });
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(notRequired())
    .mockResolvedValueOnce(Response.json(device))
    .mockResolvedValueOnce(Response.json({ state: "not_starred" }))
    .mockResolvedValueOnce(notRequired());
  vi.stubGlobal("fetch", fetcher);
  const onUnlocked = vi.fn();
  mount({ state: "locked", onUnlocked });
  const failure = "GitHub did not answer. Try again in a few minutes.";

  await click("Unlock with GitHub");
  expect(onUnlocked).toHaveBeenCalledTimes(1);
  expect(screen.queryByText(failure)).toBeNull();
  await advance(60000);
  expect(fetcher).toHaveBeenCalledTimes(1);

  await click("Unlock with GitHub");
  await advance(5000);
  await click("Check again");
  expect(onUnlocked).toHaveBeenCalledTimes(2);
  expect(screen.queryByText(failure)).toBeNull();
});

it("slows polling when requested and stops it on unmount", async () => {
  vi.useFakeTimers();
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(device))
    .mockResolvedValueOnce(Response.json({ state: "slow_down", intervalSeconds: 12 }))
    .mockResolvedValueOnce(Response.json({ state: "pending" }));
  vi.stubGlobal("fetch", fetcher);
  const view = mount({ state: "locked" });

  await click("Unlock with GitHub");
  await advance(5000);
  await advance(11999);
  expect(fetcher).toHaveBeenCalledTimes(2);
  await advance(1);
  expect(fetcher).toHaveBeenCalledTimes(3);
  view.unmount();
  await advance(60000);
  expect(fetcher).toHaveBeenCalledTimes(3);
});

it.each([
  ["expired", "The GitHub code expired. Request a new code to try again."],
  ["denied", "GitHub authorization was declined. Unlock again to retry."],
  ["rate_limited", "GitHub did not answer. Try again in a few minutes."],
  ["unavailable", "GitHub did not answer. Try again in a few minutes."],
  ["token_invalid", "GitHub did not answer. Try again in a few minutes."],
])("offers a fresh login after a %s response", async (state, message) => {
  vi.useFakeTimers();
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(device))
    .mockResolvedValueOnce(Response.json({ state }));
  vi.stubGlobal("fetch", fetcher);
  mount({ state: "locked" });

  await click("Unlock with GitHub");
  await advance(5000);
  expect(screen.getByText(message)).toBeTruthy();
  expect(screen.getByRole("button", { name: "Unlock with GitHub" })).toBeTruthy();
  await advance(60000);
  expect(fetcher).toHaveBeenCalledTimes(2);
});

it("expires a device code locally and aborts an in-flight poll", async () => {
  vi.useFakeTimers();
  const fetcher = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ ...device, expiresInSeconds: 6 }))
    .mockImplementationOnce(() => new Promise(() => {}));
  vi.stubGlobal("fetch", fetcher);
  mount({ state: "locked" });

  await click("Unlock with GitHub");
  await advance(6000);
  expect(fetcher.mock.calls[1]?.[1]?.signal?.aborted).toBe(true);
  expect(
    screen.getByText("The GitHub code expired. Request a new code to try again.")
  ).toBeTruthy();
});

it("formats the cutover date using the dashboard locale", () => {
  mount({ state: "announced", enforceAfter: "2027-04-03T00:00:00Z" }, "en-GB");
  expect(
    screen.getByText(
      "From 3 April 2027, live Radar updates will ask for a GitHub star. Unlock now to keep them."
    )
  ).toBeTruthy();
});

it("does not display an unlocked card without a login", () => {
  expect(mount({ state: "unlocked" }).container.firstChild).toBeNull();
});
