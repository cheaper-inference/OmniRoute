// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useConnectionAutoSync } from "../hooks/useConnectionAutoSync";
import type { ConnectionRowConnection } from "../components/ConnectionRow";

const t = Object.assign((key: string) => key, { has: () => false });

const notify = { success: vi.fn(), error: vi.fn(), info: vi.fn() };

const roots: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function renderHandler(initial: ConnectionRowConnection[]) {
  const refresh = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
  let latest: {
    handler: (id: string, enabled: boolean) => Promise<void>;
    connections: ConnectionRowConnection[];
  } | null = null;
  function Wrapper() {
    const [connections, setConnections] = React.useState(initial);
    const handler = useConnectionAutoSync(connections, setConnections, notify, t, refresh);
    React.useEffect(() => {
      latest = { handler, connections };
    });
    return null;
  }
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => root.render(<Wrapper />));
  roots.push({ root, el });
  return {
    get: () => {
      if (!latest) throw new Error("Hook did not render");
      return latest;
    },
    refresh,
  };
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", vi.fn<typeof fetch>());
  vi.clearAllMocks();
});

afterEach(() => {
  for (const { root, el } of roots.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
});

describe("useConnectionAutoSync", () => {
  it("PUTs the autoSync flag and notifies success", async () => {
    const conns: ConnectionRowConnection[] = [
      { id: "conn-1", providerSpecificData: { autoSync: false } },
    ];
    const h = renderHandler(conns);
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValue(new Response());

    await act(async () => {
      await h.get().handler("conn-1", true);
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      "/api/providers/conn-1",
      expect.objectContaining({
        method: "PUT",
        body: JSON.stringify({
          providerSpecificData: { autoSync: true },
        }),
      })
    );
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "/api/providers/conn-1/sync-models",
      expect.objectContaining({ method: "POST" })
    );
    expect(h.refresh).toHaveBeenCalledTimes(1);
    expect(notify.success).toHaveBeenCalled();
  });

  it("spreads existing providerSpecificData instead of replacing it", async () => {
    const conns: ConnectionRowConnection[] = [
      { id: "conn-1", providerSpecificData: { someOtherFlag: 42, autoSync: false } },
    ];
    const h = renderHandler(conns);
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValue(new Response());

    await act(async () => {
      await h.get().handler("conn-1", true);
    });

    const request = fetchMock.mock.calls[0]?.[1];
    if (request?.method !== "PUT" || typeof request.body !== "string") {
      throw new Error("Expected a JSON PUT request");
    }
    const body: unknown = JSON.parse(request.body);
    expect(body).toEqual({
      providerSpecificData: { someOtherFlag: 42, autoSync: true },
    });
    expect(h.get().connections).toEqual([
      { id: "conn-1", providerSpecificData: { someOtherFlag: 42, autoSync: true } },
    ]);
  });

  it("notifies error when the PUT fails", async () => {
    const conns: ConnectionRowConnection[] = [
      { id: "conn-1", providerSpecificData: { autoSync: false } },
    ];
    const h = renderHandler(conns);
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));

    await act(async () => {
      await h.get().handler("conn-1", true);
    });

    expect(notify.error).toHaveBeenCalled();
    expect(notify.success).not.toHaveBeenCalled();
  });

  it("notifies autoSyncDisabled (info) when disabling autoSync", async () => {
    const conns: ConnectionRowConnection[] = [
      { id: "conn-1", providerSpecificData: { autoSync: true } },
    ];
    const h = renderHandler(conns);
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(new Response());

    await act(async () => {
      await h.get().handler("conn-1", false);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(h.refresh).not.toHaveBeenCalled();
    expect(notify.info).toHaveBeenCalledWith("autoSyncDisabled");
    expect(notify.success).not.toHaveBeenCalled();
  });
  it("does not resync a connection already enabled", async () => {
    const h = renderHandler([{ id: "conn-1", providerSpecificData: { autoSync: true } }]);
    const mock = vi.mocked(fetch);
    mock.mockResolvedValue(new Response());
    await act(async () => {
      await h.get().handler("conn-1", true);
    });
    expect(mock).toHaveBeenCalledTimes(1);
    expect(h.refresh).not.toHaveBeenCalled();
  });

  it("retains the enabled flag after an immediate sync failure", async () => {
    const h = renderHandler([{ id: "conn-1", providerSpecificData: { autoSync: false } }]);
    const mock = vi.mocked(fetch);
    mock.mockResolvedValueOnce(new Response());
    mock.mockResolvedValueOnce(new Response(null, { status: 502 }));
    await act(async () => {
      await h.get().handler("conn-1", true);
    });
    expect(h.get().connections[0].providerSpecificData?.autoSync).toBe(true);
    expect(notify.error).toHaveBeenCalledWith("autoSyncImmediateFailed");
  });
});
