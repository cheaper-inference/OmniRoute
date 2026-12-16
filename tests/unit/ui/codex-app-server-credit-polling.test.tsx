import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import ProviderLimits from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits";
import { computeCanRedeemResetCredit } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils";
import messages from "@/i18n/messages/en.json";

const provider = "codex-app-server";
const id = "app-server-account";
const connection = { id, provider, name: "App Server", authType: "oauth", isActive: true };
const oldTime = "2026-12-05T18:00:00.000Z";
const resetTime = "2026-12-05T18:01:00.000Z";
const nextTime = "2026-12-05T18:02:00.000Z";

type ApplyCaches = (connections: unknown[], caches: Record<string, unknown>) => void;

// Every mounted ProviderLimits runs its own cache polling, so a poll reaches each mounted
// instance. Recording only the last-rendered instance's callback raced with the 1 s clock
// re-renders: with two tabs mounted, whichever tab ticked last received the poll, and a poll
// meant for the second tab could land on the first one after it unmounted.
const polling = vi.hoisted(() => {
  const mounted = new Set<{ current: ApplyCaches }>();
  return {
    mounted,
    apply: (connections: unknown[], caches: Record<string, unknown>) => {
      for (const instance of mounted) instance.current(connections, caches);
    },
  };
});

vi.unmock("next-intl");

vi.mock(
  "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/useCachedQuotaPolling",
  async () => {
    const { useEffect, useRef } = await vi.importActual<typeof import("react")>("react");
    return {
      useCachedQuotaPolling: (
        _readConnections: unknown,
        _readLimits: unknown,
        apply: ApplyCaches
      ) => {
        const latest = useRef(apply);
        latest.current = apply;
        useEffect(() => {
          polling.mounted.add(latest);
          return () => {
            polling.mounted.delete(latest);
          };
        }, []);
      },
    };
  }
);

vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid", () => ({
  default: ({
    connections,
    quotaData,
    onRefresh,
    onOpenResetCredits,
  }: {
    connections: Array<{ provider: string }>;
    quotaData: Record<
      string,
      {
        raw: {
          bankedResetCredits?: number;
          fetchedAt: string;
          resetCreditRedemptionPending?: true;
        };
      }
    >;
    onRefresh: (connectionId: string, providerId: string) => void;
    onOpenResetCredits: (connectionId: string, providerId: string) => void;
  }) => (
    <>
      <output aria-label="Credit count">
        {quotaData[id]?.raw.resetCreditRedemptionPending === true
          ? "Pending"
          : quotaData[id]?.raw.bankedResetCredits}
      </output>
      <output aria-label="Observed at">{quotaData[id]?.raw.fetchedAt}</output>
      <button onClick={() => onOpenResetCredits(id, connections[0].provider)}>
        Open reset credits
      </button>
      <button onClick={() => onRefresh(id, connections[0].provider)}>Refresh account</button>
    </>
  ),
}));

vi.mock(
  "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/CodexResetCreditsModal",
  () => ({
    default: ({ onRedeem }: { onRedeem: (selection: string) => void }) => (
      <button onClick={() => onRedeem("selected-credit")}>Redeem credit</button>
    ),
  })
);

function snapshot(fetchedAt: string, bankedResetCredits: number, source = "manual") {
  return {
    fetchedAt,
    source,
    bankedResetCredits,
    resetCreditRedemptionAvailable: true,
    quotas: { session: { remaining: 50, limit: 100 } },
  };
}

const initialUsage = snapshot(oldTime, 2);
const pendingUsage = {
  ...snapshot(resetTime, 2),
  bankedResetCredits: undefined,
  resetCreditRedemptionAvailable: false,
  resetCreditRedemptionPending: true,
};

function mockUsageRequests(
  post: object | Promise<object>,
  status = 200,
  account = connection,
  readUsage: () => object = () => initialUsage,
  readCache: () => object = () => initialUsage
) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, options?: RequestInit) => {
      if (input === "/api/providers/client") return Response.json({ connections: [account] });
      if (input === "/api/usage/provider-limits")
        return Response.json({ caches: { [id]: readCache() } });
      if (input === `/api/usage/${id}`) return Response.json(readUsage());
      if (input === "/api/usage/codex-reset-credit" && options?.method === "POST") {
        return Response.json(await post, { status });
      }
      if (input.startsWith("/api/usage/codex-reset-credit?")) {
        return Response.json({
          credits: [{ selectionToken: "selected-credit" }],
          availableCount: 2,
        });
      }
      return Response.json({});
    })
  );
}

async function click(name: string) {
  const button = await screen.findByRole("button", { name });
  await act(async () => fireEvent.click(button));
}

function expectSnapshot(count: number | "Pending", fetchedAt: string) {
  expect(screen.getByLabelText("Credit count").textContent).toBe(String(count));
  expect(screen.getByLabelText("Observed at").textContent).toBe(fetchedAt);
}

async function redeemCredit() {
  render(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      <ProviderLimits />
    </NextIntlClientProvider>
  );
  await click("Open reset credits");
  expectSnapshot(2, oldTime);
  await click("Redeem credit");
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("App Server reset-credit quota refresh", () => {
  it.each([200, 409])(
    "retains observed usage from a %i response across stale reads",
    async (status) => {
      mockUsageRequests(
        { usage: snapshot(resetTime, 1), appServerCacheFloorAt: resetTime },
        status
      );
      await redeemCredit();
      expectSnapshot(1, resetTime);

      act(() => polling.apply([connection], {}));
      act(() => polling.apply([connection], { [id]: initialUsage }));
      act(() => polling.apply([connection], { [id]: snapshot(nextTime, 9, "upstream-response") }));
      await click("Refresh account");
      await click(messages.usage.refreshAll);
      expectSnapshot(1, resetTime);

      act(() => polling.apply([connection], { [id]: snapshot(resetTime, 0) }));
      expectSnapshot(0, resetTime);
      act(() => polling.apply([connection], { [id]: snapshot(nextTime, 3) }));
      act(() => polling.apply([connection], { [id]: snapshot(resetTime, 0) }));
      expectSnapshot(3, nextTime);
    }
  );

  it.each([
    ["reset", 1],
    ["alreadyRedeemed", 2],
  ] as const)("awaits a strictly newer observation for pending %s", async (outcome, count) => {
    mockUsageRequests({ outcome, refreshPending: true, appServerCacheFloorAt: resetTime });
    await redeemCredit();
    expectSnapshot(count, oldTime);

    act(() => polling.apply([connection], { [id]: snapshot(resetTime, 9) }));
    expectSnapshot(count, oldTime);
    act(() => polling.apply([connection], { [id]: snapshot(nextTime, 0) }));
    expectSnapshot(0, nextTime);
  });

  it("keeps a persisted pending balance on reload, in a second tab, and across delayed polls", async () => {
    let cached: object = initialUsage;
    mockUsageRequests(
      { outcome: "reset", refreshPending: true, appServerCacheFloorAt: resetTime },
      200,
      connection,
      () => cached,
      () => cached
    );
    const firstTab = render(
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <ProviderLimits />
      </NextIntlClientProvider>
    );
    await click("Open reset credits");
    expectSnapshot(2, oldTime);
    await click("Redeem credit");
    cached = pendingUsage;
    act(() => polling.apply([connection], { [id]: pendingUsage }));
    expectSnapshot("Pending", resetTime);

    const secondTab = render(
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <ProviderLimits />
      </NextIntlClientProvider>
    );
    const secondTabCredit = await within(secondTab.container).findByLabelText("Credit count");
    expect(polling.mounted.size).toBe(2);
    await waitFor(() => expect(secondTabCredit.textContent).toBe("Pending"));
    act(() => polling.apply([connection], { [id]: snapshot(resetTime, 2) }));
    expect(secondTabCredit.textContent).toBe("Pending");
    firstTab.unmount();
    expect(polling.mounted.size).toBe(1);
    act(() => polling.apply([connection], { [id]: snapshot(nextTime, 0) }));
    expectSnapshot(0, nextTime);

    secondTab.unmount();
    const reloaded = render(
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <ProviderLimits />
      </NextIntlClientProvider>
    );
    await waitFor(() =>
      expect(reloaded.getByLabelText("Credit count").textContent).toBe("Pending")
    );
  });

  it("resumes OAuth projection only after a newer direct legacy Codex observation", async () => {
    const legacy = { ...connection, provider: "codex" };
    mockUsageRequests(
      { outcome: "reset", refreshPending: true, appServerCacheFloorAt: resetTime },
      200,
      legacy
    );
    await redeemCredit();
    expectSnapshot(1, oldTime);

    const oauth = { ...snapshot(nextTime, 3), resetCreditRedemptionAvailable: undefined };
    act(() => polling.apply([legacy], { [id]: { ...oauth, source: "upstream-response" } }));
    act(() => polling.apply([legacy], { [id]: { ...oauth, fetchedAt: resetTime } }));
    expectSnapshot(1, oldTime);

    act(() => polling.apply([legacy], { [id]: oauth }));
    expectSnapshot(3, nextTime);
    act(() =>
      polling.apply([legacy], {
        [id]: { ...oauth, bankedResetCredits: 4, source: "upstream-response" },
      })
    );
    act(() => polling.apply([legacy], { [id]: snapshot(resetTime, 0) }));
    expectSnapshot(4, nextTime);
  });

  it("accepts projected direct OAuth usage only with a fresh underlying legacy read", async () => {
    const legacy = { ...connection, provider: "codex" };
    const projection = {
      ...snapshot("2026-12-05T18:03:00.000Z", 3, "upstream-response"),
      resetCreditRedemptionAvailable: undefined,
    };
    let response: object = projection;
    mockUsageRequests(
      { outcome: "reset", refreshPending: true, appServerCacheFloorAt: resetTime },
      200,
      legacy,
      () => response
    );
    await redeemCredit();
    await click("Refresh account");
    expectSnapshot(1, oldTime);

    response = { ...projection, oauthUsageFetchedAt: oldTime };
    await click("Refresh account");
    expectSnapshot(1, oldTime);

    response = { ...projection, oauthUsageFetchedAt: nextTime };
    await click("Refresh account");
    expectSnapshot(3, projection.fetchedAt);
  });

  it.each([{ usage: snapshot(resetTime, 1) }, { outcome: "reset", refreshPending: true }])(
    "retains newer polled usage when a held redemption response arrives",
    async (body) => {
      const response = Promise.withResolvers<object>();
      mockUsageRequests(response.promise);
      await redeemCredit();
      act(() => polling.apply([connection], { [id]: snapshot(nextTime, 3) }));
      expectSnapshot(3, nextTime);

      await act(async () => response.resolve({ ...body, appServerCacheFloorAt: resetTime }));
      expectSnapshot(3, nextTime);
    }
  );

  it("keeps an intervening redeemed count while awaiting a post-receipt observation", async () => {
    const response = Promise.withResolvers<object>();
    const interimTime = "2026-12-05T18:00:30.000Z";
    mockUsageRequests(response.promise);
    await redeemCredit();
    act(() => polling.apply([connection], { [id]: snapshot(interimTime, 1) }));

    await act(async () =>
      response.resolve({
        outcome: "reset",
        refreshPending: true,
        appServerCacheFloorAt: resetTime,
      })
    );
    expectSnapshot(1, interimTime);

    act(() => polling.apply([connection], { [id]: snapshot(resetTime, 0) }));
    expectSnapshot(1, interimTime);
    act(() => polling.apply([connection], { [id]: snapshot(nextTime, 0) }));
    expectSnapshot(0, nextTime);
  });

  it("uses effective redemption availability for legacy Codex and requires it for App Server", () => {
    const credits = [{ isResetCredits: true, creditCount: 1 }];
    const available = { raw: { resetCreditRedemptionAvailable: true } };
    const unavailable = { raw: { resetCreditRedemptionAvailable: false } };

    expect(computeCanRedeemResetCredit("codex", credits)).toBe(true);
    expect(computeCanRedeemResetCredit("codex", credits, available)).toBe(true);
    expect(computeCanRedeemResetCredit("codex", credits, unavailable)).toBe(false);
    expect(computeCanRedeemResetCredit(provider, credits)).toBe(false);
    expect(computeCanRedeemResetCredit(provider, credits, available)).toBe(true);
    expect(computeCanRedeemResetCredit(provider, credits, unavailable)).toBe(false);
  });
});
