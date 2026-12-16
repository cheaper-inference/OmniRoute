// Cursor renewal plan, Task 6 — useProviderConnections' handleRefreshToken()
// now branches on provider === "cursor" to POST the dedicated /refresh-cursor
// route (Task 4) instead of the generic /refresh route, which always silently
// 502s for Cursor connections (no refresh_token by design).
//
// NOTE ON LOCATION: per tests/unit/ui/connectionsSearchFilter.test.tsx's own
// documented finding, vitest.mcp.config.ts's
// `src/app/(dashboard)/**/__tests__/**/*.test.tsx` glob never actually matches
// (tinyglobby treats the literal `(dashboard)` segment as an empty extglob
// group) — confirmed independently during this plan's Task 5 testing via a
// direct fast-glob probe. This file lives under tests/unit/ui/ instead,
// mirroring connectionsSearchFilter.test.tsx exactly, which IS collected by
// vitest.config.ts (`tests/unit/**/*.test.tsx`) and run via `npm run
// test:vitest:ui`.
import React, { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "cursor" }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/providers/cursor",
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) =>
    values ? `${key}:${JSON.stringify(values)}` : key,
}));

const notify = {
  success: vi.fn(),
  error: vi.fn(),
  info: vi.fn(),
  warning: vi.fn(),
};
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => notify,
}));

const CURSOR_CONNECTION = {
  id: "conn-cursor-1",
  provider: "cursor",
  name: "Cursor Account",
  email: "cursor@example.com",
};
const OPENAI_CONNECTION = {
  id: "conn-openai-1",
  provider: "openai",
  name: "OpenAI Account",
  email: "openai@example.com",
};

function jsonResponse(status: number, body: unknown) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
    headers: { get: () => null },
  } as Response;
}

interface FetchCall {
  url: string;
  method: string;
}

function installFetchMock(
  connectionsFixture: unknown[],
  refreshResponse: { status: number; body: unknown }
) {
  const calls: FetchCall[] = [];
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = (init?.method || "GET").toUpperCase();
    calls.push({ url, method });

    if ((url === "/api/providers" || url.startsWith("/api/providers?")) && method === "GET") {
      return jsonResponse(200, { connections: connectionsFixture });
    }
    if (url === "/api/provider-nodes" && method === "GET") {
      return jsonResponse(200, { nodes: [] });
    }
    if (/\/api\/providers\/[^/]+\/(refresh-cursor|refresh)$/.test(url) && method === "POST") {
      return jsonResponse(refreshResponse.status, refreshResponse.body);
    }
    if (url === "/api/providers" && method === "PATCH") {
      return jsonResponse(refreshResponse.status, refreshResponse.body);
    }
    if (/\/api\/providers\/[^/]+$/.test(url) && method === "PUT") {
      return jsonResponse(refreshResponse.status, refreshResponse.body);
    }
    return jsonResponse(200, {});
  });
  vi.stubGlobal("fetch", fn);
  return { fn, calls };
}

// The hook's module tree is heavy — importing it inside the first test's body
// takes several seconds on a slow/loaded host, blowing vitest's default 5s
// per-test timeout and making this file flaky (the first test would time out,
// leaving a stale fetch stub that pollutes its siblings). Import it once at
// module scope so the cost is paid during collection, not inside a test.
// (Static import can't be used: the hook must load only AFTER the mocks above
// are registered, and top-level `await import` guarantees that ordering.)
const { useProviderConnections } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderConnections");
type HookResult = ReturnType<typeof useProviderConnections>;

describe("useProviderConnections — handleRefreshToken Cursor branching (Task 6)", () => {
  let container: HTMLElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    notify.success.mockClear();
    notify.error.mockClear();
    notify.info.mockClear();
    notify.warning.mockClear();
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    vi.unstubAllGlobals();
  });

  async function mountHook(providerId: string) {
    let result: HookResult | null = null;

    function TestWrapper() {
      // isCompatible=false: this test exercises handleRefreshToken, not node
      // compatibility. isCompatible=true makes fetchConnections() retry
      // /api/provider-nodes 3x with a real 150ms setTimeout each when no
      // matching node is found (which our fixture never provides) — under
      // heavy parallel test-suite load that real delay stretches enough to
      // make this file flaky/slow. false skips that retry loop entirely.
      const hookResult = useProviderConnections(providerId, false, false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });
    // Let the initial fetchConnections() effect settle before returning.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    return () => result as HookResult;
  }

  it("does not send a bulk activation before an earlier single request finishes", async () => {
    const connection = { ...OPENAI_CONNECTION, isActive: false };
    const { fn } = installFetchMock([connection], { status: 200, body: {} });
    const fallthrough = fn.getMockImplementation()!;
    const sent: string[] = [];
    let storedActive = false;
    let finishFirst!: () => void;
    const firstCanFinish = new Promise<void>((resolve) => {
      finishFirst = resolve;
    });
    fn.mockImplementation(async (input, init) => {
      if (init?.method === "PUT") {
        sent.push("PUT");
        await firstCanFinish;
        storedActive = true;
        return jsonResponse(200, { connection: { ...connection, isActive: storedActive } });
      }
      if (init?.method === "PATCH") {
        sent.push("PATCH");
        storedActive = false;
        return jsonResponse(200, { updated: 1, blocked: [], notFound: [] });
      }
      if (String(input).startsWith("/api/providers")) {
        return jsonResponse(200, {
          connections: [{ ...connection, isActive: storedActive }],
        });
      }
      return fallthrough(input, init);
    });
    const getResult = await mountHook("openai");
    act(() => getResult().handleToggleSelectOne(connection.id));

    let single!: Promise<void>;
    let batch!: Promise<void>;
    let whileFirstWasPending: string[] = [];
    await act(async () => {
      single = getResult().handleUpdateConnectionStatus(connection.id, true);
      await Promise.resolve();
      batch = getResult().handleBatchSetActive(false);
      await Promise.resolve();
      whileFirstWasPending = [...sent];
      finishFirst();
      await Promise.all([single, batch]);
    });
    expect(whileFirstWasPending).toEqual(["PUT"]);
    expect(sent).toEqual(["PUT", "PATCH"]);
    expect(storedActive).toBe(false);
    expect(getResult().connections.find((entry) => entry.id === connection.id)?.isActive).toBe(
      false
    );
  });

  it.each([true, false])(
    "reconciles after the second activation chunk fails (refresh ok=%s)",
    async (refreshOk) => {
      const connections = Array.from({ length: 101 }, (_, i) => ({
        ...OPENAI_CONNECTION,
        id: "account-" + i,
        isActive: false,
      }));
      let stored = connections;
      const { fn } = installFetchMock(connections, { status: 200, body: {} });
      const fallthrough = fn.getMockImplementation()!;
      const chunkSizes: number[] = [];
      let reconciliationReads = 0;
      fn.mockImplementation(async (input, init) => {
        if (init?.method === "PATCH") {
          const { ids } = JSON.parse(String(init.body)) as { ids: string[] };
          chunkSizes.push(ids.length);
          if (chunkSizes.length === 2)
            return jsonResponse(503, { error: "Second batch unavailable" });
          const applied = new Set(ids);
          stored = stored.map((row) => (applied.has(row.id) ? { ...row, isActive: true } : row));
          return jsonResponse(200, { updated: ids.length, blocked: [], notFound: [] });
        }
        if (String(input).startsWith("/api/providers") && chunkSizes.length > 0) {
          reconciliationReads++;
          return refreshOk
            ? jsonResponse(200, { connections: stored })
            : jsonResponse(503, { error: "Could not read connections" });
        }
        return fallthrough(input, init);
      });

      const getResult = await mountHook("openai");
      act(() => {
        for (const row of connections) getResult().handleToggleSelectOne(row.id);
      });
      await act(async () => getResult().handleBatchSetActive(true));

      expect(chunkSizes).toEqual([100, 1]);
      expect(reconciliationReads).toBe(1);
      expect(notify.success).not.toHaveBeenCalled();
      expect(notify.warning.mock.calls[0]?.[0]).toMatch(/100.*updated/i);
      if (!refreshOk) {
        expect(notify.warning.mock.calls[0]?.[0]).toMatch(/status.*not confirmed/i);
      }
      expect(getResult().connections.find((row) => row.id === "account-0")?.isActive).toBe(
        refreshOk
      );
      expect(getResult().connections.find((row) => row.id === "account-100")?.isActive).toBe(false);
    }
  );

  it("lets Disable send during bulk reconciliation and keeps the newer result", async () => {
    const connection = { ...OPENAI_CONNECTION, isActive: false };
    const sibling = { ...connection, id: "another-connection" };
    const { fn } = installFetchMock([connection, sibling], { status: 200, body: {} });
    const fallthrough = fn.getMockImplementation()!;
    let batchWritten = false;
    let releaseNodes!: (response: Response) => void;
    const blockedNodes = new Promise<Response>((resolve) => {
      releaseNodes = resolve;
    });
    let reconciliationStarted!: () => void;
    const reading = new Promise<void>((resolve) => {
      reconciliationStarted = resolve;
    });
    const sent: string[] = [];
    fn.mockImplementation(async (input, init) => {
      if (init?.method === "PATCH") {
        batchWritten = true;
        sent.push("PATCH");
        return jsonResponse(200, { updated: 2 });
      }
      if (init?.method === "PUT") {
        sent.push("PUT");
        return jsonResponse(200, { connection });
      }
      if (batchWritten && String(input) === "/api/provider-nodes") {
        reconciliationStarted();
        return blockedNodes;
      }
      if (batchWritten && String(input).startsWith("/api/providers")) {
        return jsonResponse(200, {
          connections: [
            { ...connection, isActive: true },
            { ...sibling, isActive: true },
          ],
        });
      }
      return fallthrough(input, init);
    });
    const getResult = await mountHook("openai");
    act(() => {
      getResult().handleToggleSelectOne(connection.id);
      getResult().handleToggleSelectOne(sibling.id);
    });
    let batch!: Promise<void>;
    await act(async () => {
      batch = getResult().handleBatchSetActive(true);
      await reading;
    });

    let single!: Promise<void>;
    await act(async () => {
      single = getResult().handleUpdateConnectionStatus(connection.id, false);
    });
    const sentDuringRefresh = [...sent];
    await act(async () => {
      releaseNodes(jsonResponse(200, { nodes: [] }));
      await Promise.all([single, batch]);
    });
    expect(sentDuringRefresh).toEqual(["PATCH", "PUT"]);
    expect(getResult().connections.find((row) => row.id === connection.id)?.isActive).toBe(false);
    expect(getResult().connections.find((row) => row.id === sibling.id)?.isActive).toBe(true);
  });

  it("drops both kinds of queued writes when replacing the provider page", async () => {
    const connection = { ...OPENAI_CONNECTION, isActive: true };
    const { fn } = installFetchMock([connection], { status: 200, body: {} });
    const fallthrough = fn.getMockImplementation()!;
    let finishOld!: (response: Response) => void;
    const oldReceipt = new Promise<Response>((resolve) => {
      finishOld = resolve;
    });
    let stored = true;
    const sent: string[] = [];
    fn.mockImplementation(async (input, init) => {
      if (init?.method === "PUT" || init?.method === "PATCH") {
        const { isActive } = JSON.parse(String(init.body)) as { isActive: boolean };
        sent.push(init.method + ":" + isActive);
        stored = isActive;
        if (sent.length === 1) return oldReceipt;
        return init.method === "PUT"
          ? jsonResponse(200, { connection: { ...connection, isActive } })
          : jsonResponse(200, { updated: 1 });
      }
      return fallthrough(input, init);
    });

    const original = await mountHook("openai");
    act(() => original().handleToggleSelectOne(connection.id));
    let first!: Promise<void>;
    let oldSingle!: Promise<void>;
    let oldBatch!: Promise<void>;
    await act(async () => {
      first = original().handleUpdateConnectionStatus(connection.id, false);
      oldSingle = original().handleUpdateConnectionStatus(connection.id, false);
      oldBatch = original().handleBatchSetActive(false);
    });
    await mountHook("cursor");
    const replacement = await mountHook("openai");
    await act(async () => {
      await replacement().handleUpdateConnectionStatus(connection.id, true);
      finishOld(jsonResponse(200, { connection: { ...connection, isActive: false } }));
      await Promise.all([first, oldSingle, oldBatch]);
    });
    expect(sent).toEqual(["PUT:false", "PUT:true"]);
    expect(stored).toBe(true);
    expect(replacement().connections.find((row) => row.id === connection.id)?.isActive).toBe(true);
  });

  it("does not send the remaining chunks of a batch after unmount", async () => {
    const connections = Array.from({ length: 101 }, (_, i) => ({
      ...OPENAI_CONNECTION,
      id: "account-" + i,
      isActive: false,
    }));
    const { fn } = installFetchMock(connections, { status: 200, body: {} });
    const fallthrough = fn.getMockImplementation()!;
    let finishFirst!: (response: Response) => void;
    const firstReceipt = new Promise<Response>((resolve) => {
      finishFirst = resolve;
    });
    const chunkSizes: number[] = [];
    fn.mockImplementation(async (input, init) => {
      if (init?.method === "PATCH") {
        const { ids } = JSON.parse(String(init.body)) as { ids: string[] };
        chunkSizes.push(ids.length);
        return chunkSizes.length === 1 ? firstReceipt : jsonResponse(200, { updated: 1 });
      }
      return fallthrough(input, init);
    });
    const getResult = await mountHook("openai");
    act(() => {
      for (const row of connections) getResult().handleToggleSelectOne(row.id);
    });
    let batch!: Promise<void>;
    await act(async () => {
      batch = getResult().handleBatchSetActive(true);
    });
    await mountHook("cursor");
    await act(async () => {
      finishFirst(jsonResponse(200, { updated: 100 }));
      await batch;
    });
    expect(chunkSizes).toEqual([100]);
    expect(notify.success).not.toHaveBeenCalled();
  });

  it("keeps a quarantined connection inactive when activation is clamped", async () => {
    const connection = { ...OPENAI_CONNECTION, isActive: false };
    const { fn } = installFetchMock([connection], {
      status: 200,
      body: { connection },
    });
    const getResult = await mountHook("openai");
    await act(async () => {
      await getResult().handleUpdateConnectionStatus(connection.id, true);
    });
    expect(fn).toHaveBeenCalledWith(`/api/providers/${connection.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: true }),
    });
    expect(getResult().connections.find((entry) => entry.id === connection.id)?.isActive).toBe(
      false
    );
    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.warning).toHaveBeenCalledWith(
      "Connection remains disabled because activation was blocked."
    );
  });

  it("warns about blocked batch members rather than reporting complete activation", async () => {
    const connection = { ...OPENAI_CONNECTION, isActive: false };
    installFetchMock([connection], {
      status: 200,
      body: { updated: 1, notFound: ["missing"], blocked: [connection.id] },
    });
    const getResult = await mountHook("openai");
    act(() => {
      for (const id of [connection.id, "eligible", "missing"])
        getResult().handleToggleSelectOne(id);
    });
    await act(async () => {
      await getResult().handleBatchSetActive(true);
    });
    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.warning).toHaveBeenCalledWith("1 updated, 1 blocked, 1 no longer exist.");
  });

  it.each([true, false])("applies ordinary single-connection isActive=%s", async (isActive) => {
    const connection = { ...OPENAI_CONNECTION, isActive: !isActive };
    installFetchMock([connection], {
      status: 200,
      body: { connection: { ...connection, isActive } },
    });
    const getResult = await mountHook("openai");
    await act(async () => getResult().handleUpdateConnectionStatus(connection.id, isActive));
    expect(getResult().connections.find((entry) => entry.id === connection.id)?.isActive).toBe(
      isActive
    );
    expect(notify.warning).not.toHaveBeenCalled();
    expect(notify.error).not.toHaveBeenCalled();
  });

  it.each([{}, null, { connection: { isActive: "true" } }])(
    "does not display activation without a boolean stored result: %j",
    async (body) => {
      const connection = { ...OPENAI_CONNECTION, isActive: false };
      installFetchMock([connection], { status: 200, body });
      const getResult = await mountHook("openai");
      await act(async () => getResult().handleUpdateConnectionStatus(connection.id, true));
      expect(getResult().connections.find((entry) => entry.id === connection.id)?.isActive).toBe(
        false
      );
      expect(notify.error).toHaveBeenCalledWith("failedSaveConnectionRetry");
      expect(notify.success).not.toHaveBeenCalled();
    }
  );

  it.each([
    {
      updated: 0,
      notFound: [],
      blocked: [OPENAI_CONNECTION.id],
      warning: "0 updated, 1 blocked, 0 no longer exist.",
    },
    {
      updated: 1,
      notFound: [],
      blocked: [OPENAI_CONNECTION.id],
      warning: "1 updated, 1 blocked, 0 no longer exist.",
    },
    { updated: 0, notFound: [OPENAI_CONNECTION.id], warning: "batchUpdateNone" },
    {
      updated: 1,
      notFound: [OPENAI_CONNECTION.id],
      warning: 'batchUpdatePartial:{"count":1,"skipped":1}',
    },
  ])("reports the reason for skipped batch members: $warning", async ({ warning, ...body }) => {
    const connection = { ...OPENAI_CONNECTION, isActive: false };
    installFetchMock([connection], { status: 200, body });
    const getResult = await mountHook("openai");
    act(() => {
      getResult().handleToggleSelectOne(connection.id);
      if (body.updated) getResult().handleToggleSelectOne("eligible");
    });
    await act(async () => getResult().handleBatchSetActive(true));
    expect(notify.warning).toHaveBeenCalledWith(warning);
    expect(notify.success).not.toHaveBeenCalled();
  });

  it.each([true, false])("reports successful ordinary batch isActive=%s", async (isActive) => {
    installFetchMock([OPENAI_CONNECTION], {
      status: 200,
      body: { updated: 1, notFound: [], blocked: [] },
    });
    const getResult = await mountHook("openai");
    act(() => getResult().handleToggleSelectOne(OPENAI_CONNECTION.id));
    await act(async () => getResult().handleBatchSetActive(isActive));
    expect(notify.success).toHaveBeenCalledWith(
      `${isActive ? "batchActivateSuccess" : "batchDeactivateSuccess"}:{"count":1}`
    );
    expect(notify.warning).not.toHaveBeenCalled();
    expect(notify.error).not.toHaveBeenCalled();
  });

  it("a Cursor connection triggers a POST to /refresh-cursor, not /refresh", async () => {
    const { calls } = installFetchMock([CURSOR_CONNECTION], {
      status: 200,
      body: { success: true, unchanged: true, message: "Cursor session is already current" },
    });
    const getResult = await mountHook("cursor");

    await act(async () => {
      await getResult().handleRefreshToken(CURSOR_CONNECTION.id);
    });

    const refreshCall = calls.find((c) => c.method === "POST");
    expect(refreshCall?.url).toBe(`/api/providers/${CURSOR_CONNECTION.id}/refresh-cursor`);
  });

  it("a non-Cursor connection still posts to the generic /refresh route (regression)", async () => {
    const { calls } = installFetchMock([OPENAI_CONNECTION], {
      status: 200,
      body: { success: true },
    });
    const getResult = await mountHook("openai");

    await act(async () => {
      await getResult().handleRefreshToken(OPENAI_CONNECTION.id);
    });

    const refreshCall = calls.find((c) => c.method === "POST");
    expect(refreshCall?.url).toBe(`/api/providers/${OPENAI_CONNECTION.id}/refresh`);
  });

  it('"renewed" -> notify.success(tokenRefreshed) and calls fetchConnections()', async () => {
    const { calls } = installFetchMock([CURSOR_CONNECTION], {
      status: 200,
      body: {
        success: true,
        connectionId: CURSOR_CONNECTION.id,
        provider: "cursor",
        expiresAt: "x",
      },
    });
    const getResult = await mountHook("cursor");
    const getCallsBefore = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;

    await act(async () => {
      await getResult().handleRefreshToken(CURSOR_CONNECTION.id);
    });

    expect(notify.success).toHaveBeenCalledWith("tokenRefreshed");
    expect(notify.info).not.toHaveBeenCalled();
    expect(notify.error).not.toHaveBeenCalled();
    const getCallsAfter = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;
    expect(getCallsAfter).toBeGreaterThan(getCallsBefore); // fetchConnections() re-ran
  });

  it('"unchanged" -> notify.info(cursorSessionUnchanged) WITHOUT calling fetchConnections()', async () => {
    const { calls } = installFetchMock([CURSOR_CONNECTION], {
      status: 200,
      body: {
        success: true,
        unchanged: true,
        connectionId: CURSOR_CONNECTION.id,
        provider: "cursor",
        message: "Cursor session is already current — no newer token found on this host.",
      },
    });
    const getResult = await mountHook("cursor");
    const getCallsBefore = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;

    await act(async () => {
      await getResult().handleRefreshToken(CURSOR_CONNECTION.id);
    });

    expect(notify.info).toHaveBeenCalledWith("cursorSessionUnchanged");
    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.error).not.toHaveBeenCalled();
    const getCallsAfter = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;
    expect(getCallsAfter).toBe(getCallsBefore); // fetchConnections() must NOT re-run
  });

  it('"error" (502) -> notify.error(data.error) WITHOUT calling fetchConnections()', async () => {
    const { calls } = installFetchMock([CURSOR_CONNECTION], {
      status: 502,
      body: {
        error: "Token refresh failed — provider returned no new token",
        details: "sanitized",
      },
    });
    const getResult = await mountHook("cursor");
    const getCallsBefore = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;

    await act(async () => {
      await getResult().handleRefreshToken(CURSOR_CONNECTION.id);
    });

    expect(notify.error).toHaveBeenCalledWith(
      "Token refresh failed — provider returned no new token"
    );
    expect(notify.success).not.toHaveBeenCalled();
    expect(notify.info).not.toHaveBeenCalled();
    const getCallsAfter = calls.filter(
      (c) =>
        (c.url === "/api/providers" || c.url.startsWith("/api/providers?")) && c.method === "GET"
    ).length;
    expect(getCallsAfter).toBe(getCallsBefore); // fetchConnections() must NOT re-run
  });
});
