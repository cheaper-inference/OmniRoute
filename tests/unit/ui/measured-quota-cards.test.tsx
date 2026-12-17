import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import ProviderLimits from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits";
import type QuotaCardGrid from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid";
import messages from "@/i18n/messages/en.json";

vi.unmock("next-intl");
vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid", () => ({
  default: ({
    connections,
    quotaData,
    errors,
    lastRefreshedAt,
    onRefresh,
  }: Parameters<typeof QuotaCardGrid>[0]) =>
    connections.map(({ id, provider }) => (
      <div key={id}>
        <button onClick={() => onRefresh(id, provider)}>Refresh {id}</button>
        <output aria-label={id}>
          {quotaData[id]?.quotas[0]?.remainingPercentage} {lastRefreshedAt[id]}{" "}
          {quotaData[id]?.stale?.since} {quotaData[id]?.stale?.reason} {errors[id]}
        </output>
      </div>
    )),
}));

const first = "2026-12-14T00:01:00.000Z";
const manual = "2026-12-14T00:02:00.000Z";
const newer = "2026-12-14T00:03:00.000Z";
const reading = (remainingPercentage: number, fetchedAt: string) => ({
  fetchedAt,
  quotas: { weekly: { remainingPercentage } },
});
const tick = (ms = 5000) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

async function mount(live: object, profile = { agyHome: "aaaabbbb", importedAt: "" }) {
  vi.useFakeTimers();
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  const connections = [
    { id: "acp", provider: "agy-acp", authType: "none", providerSpecificData: profile },
    { id: "hermes", provider: "agy", authType: "oauth" },
  ];
  const cache = vi
    .fn<() => Promise<Response>>()
    .mockResolvedValueOnce(
      Response.json({ caches: { acp: reading(10, first), hermes: reading(20, first) } })
    );
  vi.stubGlobal("fetch", async (url: string) => {
    if (url === "/api/providers/client") return Response.json({ connections });
    if (url === "/api/usage/provider-limits") return cache();
    if (url === "/api/usage/acp" || url === "/api/usage/hermes") return Response.json(live);
    return Response.json({});
  });
  render(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      <ProviderLimits />
    </NextIntlClientProvider>
  );
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`10 ${first}`);
  return cache;
}

async function startPoll(live: object, profile?: { agyHome: string; importedAt: string }) {
  const cache = await mount(live, profile);
  const pending = Promise.withResolvers<Response>();
  cache.mockReturnValueOnce(pending.promise);
  await tick();
  expect(cache).toHaveBeenCalledTimes(2);
  return { cache, pending };
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("clears a batch error only for an account with a newer measured balance", async () => {
  const cache = await mount(reading(40, manual));
  const previous = { acp: reading(10, first), hermes: reading(20, first) };
  cache.mockResolvedValueOnce(
    Response.json({ caches: previous, errors: { acp: "CLI offline", hermes: "Quota unavailable" } })
  );
  fireEvent.click(screen.getByRole("button", { name: /refresh all/i }));
  await tick(0);
  const acp = screen.getByLabelText("acp");
  const hermes = screen.getByLabelText("hermes");
  expect(acp).toHaveTextContent("CLI offline");
  expect(hermes).toHaveTextContent("Quota unavailable");
  cache.mockResolvedValueOnce(Response.json({ caches: previous }));
  await tick();
  expect(acp).toHaveTextContent("CLI offline");
  cache.mockResolvedValueOnce(
    Response.json({
      caches: { acp: reading(0, newer), hermes: { ...reading(95, newer), _stale: true } },
    })
  );
  await tick();
  expect(acp).toHaveTextContent(`0 ${newer}`);
  expect(acp).not.toHaveTextContent("CLI offline");
  expect(hermes).toHaveTextContent("Quota unavailable");
});

it("does not put an older batch error over a newer manual reading", async () => {
  const cache = await mount(reading(40, manual));
  const pending = Promise.withResolvers<Response>();
  cache.mockReturnValueOnce(pending.promise);
  fireEvent.click(screen.getByRole("button", { name: /refresh all/i }));
  await tick(0);
  fireEvent.click(screen.getByRole("button", { name: "Refresh acp" }));
  await tick(0);
  pending.resolve(
    Response.json({ caches: { acp: reading(10, first) }, errors: { acp: "Old error" } })
  );
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`40 ${manual}`);
  expect(screen.getByLabelText("acp")).not.toHaveTextContent("Old error");
});

it("ignores a missing entry only for the account refreshed during that GET", async () => {
  const { cache, pending } = await startPoll(reading(40, manual));
  fireEvent.click(screen.getByRole("button", { name: "Refresh acp" }));
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`40 ${manual}`);

  pending.resolve(Response.json({ caches: { hermes: reading(95, newer) } }));
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`40 ${manual}`);
  expect(screen.getByLabelText("hermes")).toHaveTextContent(`95 ${newer}`);

  cache.mockResolvedValueOnce(Response.json({ caches: { acp: { fetchedAt: newer, quotas: {} } } }));
  await tick();
  expect(screen.getByLabelText("acp")).toHaveTextContent(`40 ${manual}`);
  cache.mockResolvedValueOnce(Response.json({ caches: {} }));
  await tick();
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe("");
  cache.mockResolvedValueOnce(Response.json({ caches: { acp: reading(90, newer) } }));
  await tick();
  expect(screen.getByLabelText("acp")).toHaveTextContent(`90 ${newer}`);
});

it("rejects a pre-refresh tie but accepts a newer result from the same poll", async () => {
  const { pending } = await startPoll(reading(40, manual));
  fireEvent.click(screen.getByRole("button", { name: "Refresh acp" }));
  fireEvent.click(screen.getByRole("button", { name: "Refresh hermes" }));
  await tick(0);
  pending.resolve(
    Response.json({ caches: { acp: reading(5, manual), hermes: reading(90, newer) } })
  );
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`40 ${manual}`);
  expect(screen.getByLabelText("hermes")).toHaveTextContent(`90 ${newer}`);
});

it("does not restore a profile cleared by a refresh while a GET was pending", async () => {
  const { cache, pending } = await startPoll(reading(40, manual));
  cache.mockResolvedValueOnce(Response.json({ caches: {} }));
  fireEvent.click(screen.getByRole("button", { name: /refresh all/i }));
  await tick(0);
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe("");
  pending.resolve(Response.json({ caches: { acp: reading(10, first) } }));
  await tick(0);
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe("");
});

it("drops a previous ACP profile after reconnect, even with a delayed GET", async () => {
  const profile = { agyHome: "aaaabbbb", importedAt: "" };
  const { cache, pending } = await startPoll(reading(40, manual), profile);
  profile.agyHome = "ccccdddd";
  profile.importedAt = newer;
  fireEvent.click(screen.getByRole("button", { name: "Refresh acp" }));
  await tick(0);
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe("");
  pending.resolve(Response.json({ caches: { acp: reading(10, first) } }));
  await tick(0);
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe("");
  cache.mockResolvedValueOnce(Response.json({ caches: { acp: reading(75, newer) } }));
  await tick();
  expect(screen.getByLabelText("acp")).toHaveTextContent(`75 ${newer}`);
});

it("clears a stale ACP balance when the server requires a new sign-in", async () => {
  const { cache, pending } = await startPoll({
    ...reading(10, first),
    _stale: true,
    _staleSince: first,
  });
  fireEvent.click(screen.getByRole("button", { name: "Refresh acp" }));
  await tick(0);
  pending.resolve(Response.json({ caches: {} }));
  await tick(0);
  expect(screen.getByLabelText("acp")).toHaveTextContent(`10 ${first} ${first}`);
  const acp = { fetchedAt: first, quotas: {}, plan: null, message: "Sign-in required" };
  cache.mockResolvedValueOnce(Response.json({ caches: { acp } }));
  await tick();
  expect(screen.getByLabelText("acp").textContent?.trim()).toBe(first);
});

it("keeps a manual stale warning across delayed and later equal-time GETs", async () => {
  const snapshot = reading(20, first);
  const { cache, pending } = await startPoll({
    ...snapshot,
    _stale: true,
    _staleSince: first,
    _staleReason: "Offline",
  });
  fireEvent.click(screen.getByRole("button", { name: "Refresh hermes" }));
  await tick(0);
  const warning = screen.getByLabelText("hermes");
  expect(warning).toHaveTextContent("Offline");
  pending.resolve(Response.json({ caches: { hermes: snapshot } }));
  await tick(0);
  expect(warning).toHaveTextContent("Offline");
  cache.mockResolvedValueOnce(Response.json({ caches: { hermes: snapshot } }));
  await tick();
  expect(warning).toHaveTextContent(`20 ${first} ${first} Offline`);
  cache.mockResolvedValueOnce(Response.json({ caches: { hermes: reading(100, newer) } }));
  await tick();
  expect(warning).toHaveTextContent(`100 ${newer}`);
  expect(warning).not.toHaveTextContent("Offline");
});
