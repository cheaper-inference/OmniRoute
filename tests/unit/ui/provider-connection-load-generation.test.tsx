// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useProviderConnections } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderConnections";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    warning: vi.fn(),
  }),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function deferredResponse() {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((done) => {
    resolve = done;
  });
  return { promise, finish: (data: unknown) => resolve(new Response(JSON.stringify(data))) };
}
/** PUT /api/providers/:id answers with the saved row, as the real route does. */
function putReceipt(url: string, init: RequestInit) {
  const id = url.slice("/api/providers/".length);
  return Response.json({ connection: { id, ...JSON.parse(String(init.body)) } });
}
function requests() {
  const a = {
    connections: deferredResponse(),
    nodes: deferredResponse(),
    proxy: deferredResponse(),
  };
  const b = {
    connections: deferredResponse(),
    nodes: deferredResponse(),
    proxy: deferredResponse(),
  };
  let nodeCall = 0;
  let proxyCall = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string, init?: RequestInit) => {
      if (url === "/api/providers?provider=test-a") return a.connections.promise;
      if (url === "/api/providers?provider=test-b") return b.connections.promise;
      if (url === "/api/provider-nodes") return (nodeCall++ === 0 ? a : b).nodes.promise;
      if (url === "/api/settings/proxy") return (proxyCall++ === 0 ? a : b).proxy.promise;
      if (init?.method === "PUT") return Promise.resolve(putReceipt(url, init));
      return Promise.resolve(new Response("{}"));
    })
  );
  return { a, b };
}
async function finish(
  batch: ReturnType<typeof requests>["a"],
  provider: string,
  connections = [{ id: provider, provider }]
) {
  await act(async () => {
    batch.connections.finish({ connections });
    batch.nodes.finish({ nodes: [{ id: provider }] });
    batch.proxy.finish({ marker: provider });
    await Promise.all([batch.connections.promise, batch.nodes.promise, batch.proxy.promise]);
  });
}
function mount() {
  return renderHook(({ provider }) => useProviderConnections(provider, false, false), {
    initialProps: { provider: "test-a" },
  });
}

it("keeps the current provider connection, node and proxy config when old loads finish last", async () => {
  const { a, b } = requests();
  const { result, rerender } = mount();
  rerender({ provider: "test-b" });
  await finish(b, "test-b");
  expect(result.current.connections).toEqual([{ id: "test-b", provider: "test-b" }]);
  expect(result.current.providerNode).toEqual({ id: "test-b" });
  expect(result.current.proxyConfig).toEqual({ marker: "test-b" });
  await finish(a, "test-a");
  expect(result.current.connections).toEqual([{ id: "test-b", provider: "test-b" }]);
  expect(result.current.providerNode).toEqual({ id: "test-b" });
  expect(result.current.proxyConfig).toEqual({ marker: "test-b" });
});

it("does not finish loading when the previous provider resolves before the current one", async () => {
  const { a, b } = requests();
  const { result, rerender } = mount();
  rerender({ provider: "test-b" });
  await finish(a, "test-a");
  expect(result.current.loading).toBe(true);
  expect(result.current.connections).toEqual([]);
  await finish(b, "test-b");
  expect(result.current.loading).toBe(false);
  expect(result.current.connections).toEqual([{ id: "test-b", provider: "test-b" }]);
});

it("applies initial loads normally for the mounted provider", async () => {
  const { a } = requests();
  const { result } = mount();
  expect(result.current.loading).toBe(true);
  await finish(a, "test-a");
  expect(result.current.loading).toBe(false);
  expect(result.current.connections).toEqual([{ id: "test-a", provider: "test-a" }]);
  expect(result.current.providerNode).toEqual({ id: "test-a" });
  expect(result.current.proxyConfig).toEqual({ marker: "test-a" });
});

it("keeps saved rows for one stale read without duplicating or resurrecting a deleted row", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a");
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [] } : {})
  );
  const saved = { id: "second", provider: "test-a", name: "Second" };
  await act(async () => {
    await result.current.refreshConnectionsWithoutResult([
      { ...saved, name: "First name" },
      { ...saved, apiKey: "fixture-only", refreshToken: "fixture-only" },
      { id: "other", provider: "test-b" },
    ]);
  });
  expect(result.current.connections).toEqual([saved]);
  await act(async () => {
    await result.current.fetchConnections();
  });
  expect(result.current.connections).toEqual([]);
});

it.each([
  { cap: { maxConcurrent: 7 }, expected: 7 },
  { cap: {}, expected: 4 },
  { cap: { maxConcurrent: null }, expected: null },
])("keeps a same-ID save public with maxConcurrent=$expected", async ({ cap, expected }) => {
  const { a } = requests();
  const { result } = mount();
  const row = { id: "existing", provider: "test-a" };
  const existing = {
    ...row,
    name: "Before",
    maxConcurrent: 4,
    apiKey: "old-mask",
    defaultModel: "previous-model",
    providerSpecificData: { region: "old" },
  };
  const settings = {
    rateLimitProtection: true,
    healthCheckInterval: 0,
    projectId: "fixture-project",
    rateLimitOverrides: { rpm: 12, executionMaxWaitMs: 500, modelConcurrency: { sample: 3 } },
  };
  await finish(a, row.provider, [existing]);

  const refresh = requests().a;
  const saved = {
    ...row,
    name: "After",
    ...cap,
    ...settings,
    providerSpecificData: { autoSync: true, accessToken: "fixture-only" },
    apiKey: "fixture-only",
    accessToken: "fixture-only",
    refreshToken: "fixture-only",
    idToken: "fixture-only",
  };
  let pending: Promise<void>;
  await act(async () => {
    pending = result.current.refreshConnectionsWithoutResult([saved]);
  });
  const projected = [
    {
      ...row,
      ...settings,
      name: "After",
      maxConcurrent: expected,
      providerSpecificData: { autoSync: true },
    },
  ];
  expect(result.current.connections).toEqual(projected);
  await act(async () => {
    refresh.connections.finish({ connections: [] });
    refresh.nodes.finish({ nodes: [] });
    await pending;
  });
  expect(result.current.connections).toEqual(projected);
});

it.each([
  { fields: {}, expected: 60 },
  { fields: { healthCheckInterval: null }, expected: undefined },
  { fields: { healthCheckInterval: 0 }, expected: 0 },
])("projects a same-ID health check interval of $expected", async ({ fields, expected }) => {
  const { a } = requests();
  const { result } = mount();
  const row = { id: "existing", provider: "test-a" };
  const existing = { ...row, healthCheckInterval: 60 };
  await finish(a, row.provider, [existing]);
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [] } : {})
  );
  await act(() => result.current.refreshConnectionsWithoutResult([{ ...row, ...fields }]));
  expect(result.current.connections).toEqual([{ ...row, healthCheckInterval: expected }]);
});

it("keeps an unlisted save across reads, then accepts removal once listed", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a");
  const first = { id: "first", provider: "test-a" };
  const second = { id: "second", provider: "test-a" };
  const third = { id: "third", provider: "test-a" };
  const fourth = { id: "fourth", provider: "test-a" };

  async function save(row: typeof first, connections: (typeof first)[]) {
    vi.stubGlobal("fetch", async (url: string) =>
      Response.json(url.startsWith("/api/providers?") ? { connections } : {})
    );
    await act(() => result.current.refreshConnectionsWithoutResult([row]));
    return result.current.connections.map((connection) => connection.id).sort();
  }

  expect(await save(first, [])).toEqual(["first"]);
  expect(await save(second, [second])).toEqual(["first", "second"]);
  expect(await save(third, [first, second, third])).toEqual(["first", "second", "third"]);
  expect(await save(fourth, [fourth])).toEqual(["fourth"]);
});

it.each(["saved", "existing", "neither"])(
  "keeps acknowledged edits while waiting for nodes (row omitted: %s)",
  async (omitted) => {
    const { a } = requests();
    const { result } = mount();
    const provider = "test-a";
    const existing = { id: "existing", provider, name: "Old", isActive: true, quotaVisible: false };
    const saved = { id: "saved", provider, name: "New", isActive: false, quotaVisible: true };
    const deleted = { id: "deleted", provider };
    await finish(a, provider, [existing, deleted]);
    expect(result.current.connections).toContainEqual(deleted);

    const nodes = deferredResponse();
    const connections = [saved, existing]
      .filter((row) => row.id !== omitted)
      .map((row) => ({ ...row, name: `Server ${row.id}` }));
    const puts: [string, RequestInit["body"]][] = [];
    vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
      if (url.startsWith("/api/providers?")) return Response.json({ connections });
      if (url === "/api/provider-nodes") return nodes.promise;
      if (init?.method === "PUT") {
        puts.push([url, init.body]);
        return putReceipt(url, init);
      }
      return Response.json({});
    });
    let pending: Promise<void>;
    await act(async () => {
      pending = result.current.refreshConnectionsWithoutResult([saved]);
    });
    for (const row of [saved, existing]) {
      const isActive = !row.isActive;
      const quotaVisible = !row.quotaVisible;
      await act(() => result.current.handleUpdateConnectionStatus(row.id, isActive));
      await act(() => result.current.handleToggleQuotaVisibility(row.id, quotaVisible));
      const url = `/api/providers/${row.id}`;
      expect(puts).toContainEqual([url, JSON.stringify({ isActive })]);
      expect(puts).toContainEqual([url, JSON.stringify({ quotaVisible })]);
      expect(result.current.connections.find((c) => c.id === row.id)).toMatchObject({
        isActive,
        quotaVisible,
      });
    }
    await act(async () => {
      nodes.finish({ nodes: [{ id: provider }] });
      await pending;
    });
    expect(result.current.connections).toHaveLength(2);
    for (const row of [saved, existing]) {
      expect(result.current.connections.find((c) => c.id === row.id)).toMatchObject({
        name: omitted === row.id ? row.name : `Server ${row.id}`,
        isActive: !row.isActive,
        quotaVisible: !row.quotaVisible,
      });
    }
  }
);

it("keeps a policy change without losing other settings returned by the server", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a");
  const saved = {
    id: "new",
    provider: "test-a",
    providerSpecificData: { allowPaidCredits: false },
  };
  const nodes = deferredResponse();
  vi.stubGlobal("fetch", async (url: string) => {
    if (url === "/api/provider-nodes") return nodes.promise;
    if (url.startsWith("/api/providers?")) {
      return Response.json({
        connections: [
          { ...saved, providerSpecificData: { allowPaidCredits: false, autoSync: true } },
        ],
      });
    }
    return Response.json({});
  });
  let pending: Promise<void>;
  await act(async () => {
    pending = result.current.refreshConnectionsWithoutResult([saved]);
  });
  await act(() => result.current.handleToggleCodexPaidCredits(saved.id, true));
  expect(
    result.current.connections.find((row) => row.id === saved.id)?.providerSpecificData
  ).toMatchObject({ allowPaidCredits: true });
  await act(async () => {
    nodes.finish({ nodes: [] });
    await pending;
  });
  expect(result.current.connections[0].providerSpecificData).toEqual({
    allowPaidCredits: true,
    autoSync: true,
  });
});

it("keeps both toggles off when a delayed refresh saw them on", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a", []);
  const saved = {
    id: "saved",
    provider: "test-a",
    name: "Saved",
    isActive: false,
    providerSpecificData: { allowPaidCredits: false },
  };
  const refresh = requests().a;
  let pending: Promise<void>;
  await act(async () => {
    pending = result.current.refreshConnectionsWithoutResult([saved]);
  });
  expect(result.current.connections).toEqual([saved]);

  await act(() => result.current.handleUpdateConnectionStatus(saved.id, true));
  await act(() => result.current.handleToggleCodexPaidCredits(saved.id, true));
  const intermediate = {
    ...saved,
    isActive: true,
    providerSpecificData: { allowPaidCredits: true },
  };
  expect(result.current.connections).toEqual([intermediate]);
  refresh.connections.finish({
    connections: [
      {
        ...intermediate,
        name: "Server",
        providerSpecificData: { ...intermediate.providerSpecificData, autoSync: true },
      },
    ],
  });
  await act(() => result.current.handleUpdateConnectionStatus(saved.id, false));
  await act(() => result.current.handleToggleCodexPaidCredits(saved.id, false));
  expect(result.current.connections).toEqual([saved]);
  await act(async () => {
    refresh.nodes.finish({ nodes: [] });
    await pending;
  });
  expect(result.current.connections).toEqual([
    { ...saved, name: "Server", providerSpecificData: { allowPaidCredits: false, autoSync: true } },
  ]);
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [intermediate] } : {})
  );
  await act(async () => {
    await result.current.fetchConnections();
  });
  expect(result.current.connections).toEqual([intermediate]);
});

it("isolates overlapping submissions and retires failed or already settled saves", async () => {
  const { a } = requests();
  const { result } = mount();
  const existing = { id: "shared", provider: "test-a", isActive: true };
  await finish(a, existing.provider, [existing]);
  const reads: string[] = [];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    if (init?.method === "PUT") return putReceipt(url, init);
    if (!url.startsWith("/api/providers?")) return Response.json({});
    reads.push(url);
    return Response.json({ connections: [] });
  });
  const submit = () => {
    let complete!: ReturnType<typeof result.current.beginConnectionSave>;
    act(() => {
      complete = result.current.beginConnectionSave();
    });
    return complete;
  };
  const first = submit();
  const failed = submit();
  await act(() => result.current.handleUpdateConnectionStatus(existing.id, false));
  const later = submit();
  act(() => failed());
  await act(async () => {
    failed([existing]);
    first([{ ...existing, priority: 3 }]);
  });
  expect(result.current.connections).toEqual([{ ...existing, isActive: false, priority: 3 }]);
  await act(async () => {
    first([{ ...existing, priority: 8 }]);
    later([{ ...existing, priority: 4 }]);
  });
  expect(reads).toHaveLength(2);
  expect(result.current.connections).toEqual([{ ...existing, priority: 4 }]);
});

it("keeps a newer save when an earlier batch confirms the same ID last", async () => {
  const { a } = requests();
  const { result } = mount();
  const original = { id: "shared", provider: "test-a", name: "First", isActive: true };
  const latest = { ...original, name: "Latest" };
  const other = { id: "other", provider: original.provider };
  await finish(a, original.provider, [original]);
  let earlier!: ReturnType<typeof result.current.beginConnectionSave>;
  let later!: typeof earlier;
  act(() => {
    earlier = result.current.beginConnectionSave();
  });
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [latest] } : {})
  );
  await act(() => result.current.handleUpdateConnectionStatus(original.id, false));
  await act(async () => {
    later = result.current.beginConnectionSave();
    later([latest]);
  });
  expect(result.current.connections).toEqual([latest]);
  const list = deferredResponse();
  vi.stubGlobal("fetch", async (url: string) =>
    url.startsWith("/api/providers?") ? list.promise : Response.json({})
  );
  act(() => earlier([original, other]));
  expect(result.current.connections).toEqual([latest, other]);
  await act(async () => list.finish({ connections: [original, other] }));
  expect(result.current.connections).toEqual([latest, other]);
});

it.each(["single", "batch"])("does not restore a row after a confirmed %s delete", async (mode) => {
  const { a } = requests();
  const { result } = mount();
  const deleted = { id: "removed", name: "Removed", provider: "test-a" };
  const created = { id: "created", name: "New", provider: "test-a" };
  await finish(a, deleted.provider, [deleted]);
  let complete!: ReturnType<typeof result.current.beginConnectionSave>;
  act(() => {
    complete = result.current.beginConnectionSave();
    if (mode === "batch") result.current.setSelectedIds(new Set([deleted.id]));
    else result.current.deleteConfirm.request(deleted.id, deleted.name);
  });
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [] } : {})
  );
  await act(() =>
    mode === "batch"
      ? result.current.handleBatchDeleteConfirm()
      : result.current.deleteConfirm.confirm()
  );
  expect(result.current.connections).toEqual([]);
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url.startsWith("/api/providers?") ? { connections: [deleted] } : {})
  );
  await act(async () => complete([deleted, created]));
  expect(result.current.connections).toEqual([created]);
});

it("recovers a missing save response without undoing an acknowledged edit", async () => {
  const { a } = requests();
  const { result } = mount();
  const existing = { id: "existing", provider: "test-a", isActive: true };
  const recovered = { id: "recovered", provider: "test-a" };
  await finish(a, existing.provider, [existing]);
  let complete!: ReturnType<typeof result.current.beginConnectionSave>;
  act(() => {
    complete = result.current.beginConnectionSave();
  });
  const server = [{ ...existing, priority: 4 }, recovered];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) =>
    init?.method === "PUT"
      ? putReceipt(url, init)
      : Response.json(url.startsWith("/api/providers?") ? { connections: server } : {})
  );
  await act(() => result.current.handleUpdateConnectionStatus(existing.id, false));
  await act(async () => complete([]));
  expect(result.current.connections).toEqual([
    { ...existing, isActive: false, priority: 4 },
    recovered,
  ]);
  await act(async () => {
    await result.current.fetchConnections();
  });
  expect(result.current.connections).toEqual(server);
});

it("keeps acknowledged edits when another save supersedes a pending list read", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a", []);
  const first = {
    id: "first",
    provider: "test-a",
    isActive: true,
    providerSpecificData: { codexLimitPolicy: { use5h: true, useWeekly: true } },
  };
  const second = { id: "second", provider: "test-a" };
  const stale = {
    ...first,
    priority: 3,
    providerSpecificData: { autoSync: true, codexLimitPolicy: { use5h: true, useWeekly: false } },
  };
  const slow = deferredResponse();
  let reads = 0;
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    if (init?.method === "PUT") return putReceipt(url, init);
    if (!url.startsWith("/api/providers?")) return Response.json({});
    return reads++ === 0 ? slow.promise : Response.json({ connections: [stale, second] });
  });
  let pending: Promise<void>;
  await act(async () => {
    pending = result.current.refreshConnectionsWithoutResult([first]);
  });
  await act(() => result.current.handleUpdateConnectionStatus(first.id, false));
  await act(() => result.current.handleToggleCodexLimit(first.id, "use5h", false));
  await act(() => result.current.refreshConnectionsWithoutResult([second]));
  const expected = {
    ...stale,
    isActive: false,
    providerSpecificData: { autoSync: true, codexLimitPolicy: { use5h: false, useWeekly: false } },
  };
  expect(result.current.connections).toEqual([expected, second]);
  await act(async () => {
    slow.finish({ connections: [first] });
    await pending;
  });
  expect(result.current.connections).toEqual([expected, second]);
  await act(async () => {
    await result.current.fetchConnections();
  });
  expect(result.current.connections).toEqual([stale, second]);
});

it("keeps both confirmed saves when the second refresh finishes first", async () => {
  const { a } = requests();
  const { result } = mount();
  await finish(a, "test-a");
  const slow = deferredResponse();
  const first = { id: "first", provider: "test-a" };
  const second = { id: "second", provider: "test-a" };
  let reads = 0;
  vi.stubGlobal("fetch", async (url: string) => {
    if (!url.startsWith("/api/providers?")) return Response.json({});
    return reads++ === 0 ? slow.promise : Response.json({ connections: [second] });
  });
  let pending: Promise<void>;
  await act(async () => {
    pending = result.current.refreshConnectionsWithoutResult([first]);
    await result.current.refreshConnectionsWithoutResult([second]);
  });
  expect(result.current.connections.map((row) => row.id).sort()).toEqual(["first", "second"]);
  await act(async () => {
    slow.finish({ connections: [first] });
    await pending;
  });
  expect(result.current.connections.map((row) => row.id).sort()).toEqual(["first", "second"]);
});

it("keeps the compatible node when the post-save read temporarily omits it", async () => {
  const provider = "openai-compatible-new";
  const node = { id: provider, name: "New endpoint" };
  let nodes = [node];
  vi.stubGlobal("fetch", async (url: string) =>
    Response.json(url === "/api/provider-nodes" ? { nodes } : { connections: [] })
  );
  const { result } = renderHook(() => useProviderConnections(provider, true, false));
  await act(async () => {
    await result.current.fetchConnections();
  });
  expect(result.current.providerNode).toMatchObject(node);
  nodes = [];
  await act(async () => {
    await result.current.refreshConnectionsWithoutResult([{ id: "first", provider }]);
  });
  expect(result.current.providerNode).toMatchObject(node);
  expect(result.current.connections).toEqual([{ id: "first", provider }]);
});

it("ignores a save that completes after navigating away from its provider", async () => {
  const { a, b } = requests();
  const { result, rerender } = mount();
  await finish(a, "test-a");
  const savedOnA = result.current.refreshConnectionsWithoutResult;
  rerender({ provider: "test-b" });
  await finish(b, "test-b");
  await act(async () => {
    await savedOnA([{ id: "late", provider: "test-a" }]);
  });
  expect(result.current.connections).toEqual([{ id: "test-b", provider: "test-b" }]);
});

it("ignores a late confirmation after leaving and reopening the same provider", async () => {
  const { a, b } = requests();
  const { result, rerender } = mount();
  await finish(a, "test-a");
  let complete!: ReturnType<typeof result.current.beginConnectionSave>;
  act(() => {
    complete = result.current.beginConnectionSave();
  });
  rerender({ provider: "test-b" });
  await finish(b, "test-b");
  const fresh = { id: "fresh", provider: "test-a" };
  const current = requests().a;
  rerender({ provider: "test-a" });
  await finish(current, "test-a", [fresh]);
  const fetch = vi.fn(async () => Response.json({ connections: [] }));
  vi.stubGlobal("fetch", fetch);
  await act(async () => {
    complete([{ id: "obsolete", provider: "test-a" }]);
  });
  expect(fetch).not.toHaveBeenCalled();
  expect(result.current.connections).toEqual([fresh]);
});

it("allows pending loads to settle after unmount", async () => {
  const { a } = requests();
  const { unmount } = mount();
  unmount();
  await finish(a, "test-a");
});
