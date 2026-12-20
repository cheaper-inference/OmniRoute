import {
  describe,
  it,
  mock,
  before,
  after,
  beforeEach,
  afterEach,
  type TestContext,
} from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import plugin from "../src/index.js";
import { startRefreshLoop } from "../src/refresh-loop.js";
import { diskSnapshotPath, memoryCacheKey } from "../src/cache.js";

interface ReloadCounter {
  count: number;
  onReload?: () => void;
  shouldReplay?: () => boolean;
}

interface SetupResult {
  added: Array<{ info?: { id?: string }; models?: Array<{ id?: string }> }>;
  ctx: Record<string, unknown>;
}

function isolateDisk(): () => void {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-cf-"));
  const prev = process.env.OPENCODE_DATA_DIR;
  process.env.OPENCODE_DATA_DIR = dir;
  return () => {
    if (prev === undefined) delete process.env.OPENCODE_DATA_DIR;
    else process.env.OPENCODE_DATA_DIR = prev;
  };
}

function setupCtx(
  providerId: string,
  reloads: ReloadCounter,
  apiKey = "k-" + providerId
): SetupResult {
  const added: SetupResult["added"] = [];
  let transformCb: ((editor: { add: (input: unknown) => void }) => void) | undefined;
  const ctx: Record<string, unknown> = {
    options: { baseURL: "https://gw.example.com", providerId, apiKey, modelCacheTtlMs: 60000 },
    provider: {
      transform: (cb: (editor: { add: (input: unknown) => void }) => void) => {
        transformCb = cb;
        cb({ add: (input: unknown) => added.push(input as SetupResult["added"][number]) });
        return Promise.resolve({ dispose: async () => {} });
      },
      reload: async () => {
        reloads.count += 1;
        if (transformCb && (reloads.shouldReplay?.() ?? true)) {
          transformCb({
            add: (input: unknown) => added.push(input as SetupResult["added"][number]),
          });
        }
        reloads.onReload?.();
      },
    },
    model: { transform: () => Promise.resolve({ dispose: async () => {} }) },
    integration: { transform: () => Promise.resolve({ dispose: async () => {} }) },
  };
  return { added, ctx };
}

function ok(body: unknown): Record<string, unknown> {
  return { ok: true, status: 200, statusText: "OK", json: async () => body };
}

async function silence<T>(fn: () => Promise<T>): Promise<T> {
  const warn = console.warn;
  const log = console.log;
  console.warn = () => {};
  console.log = () => {};
  try {
    return await fn();
  } finally {
    console.warn = warn;
    console.log = log;
  }
}

function lastPublished(added: SetupResult["added"]): SetupResult["added"][number] | undefined {
  return added.length > 0 ? added[added.length - 1] : undefined;
}

function publishedIds(added: SetupResult["added"]): string[] {
  const last = lastPublished(added);
  const models = (last?.models ?? []) as Array<{ id?: string }>;
  return models.map((m) => String(m.id));
}

const registryKey = Symbol.for("omniroute.opencode-plugin-v2.refresh-loops");

function getRegistry(): Map<
  string,
  { stop: () => void; state: { entries: Map<string, unknown> } }
> {
  const g = globalThis as unknown as Record<
    symbol,
    Map<string, { stop: () => void; state: { entries: Map<string, unknown> } }>
  >;
  if (!g[registryKey]) g[registryKey] = new Map();
  return g[registryKey];
}

describe("catalog freshness (background refresh loop)", () => {
  let restoreDisk: (() => void) | undefined;

  afterEach(() => {
    const reg = getRegistry();
    for (const entry of reg.values()) {
      try {
        entry.stop();
      } catch {
        // ignore
      }
    }
    reg.clear();
    if (restoreDisk) {
      restoreDisk();
      restoreDisk = undefined;
    }
    mock.timers.reset();
  });

  async function assertGatewayPublishesModel(
    t: TestContext,
    providerId: string,
    modelId: string,
    installations = 1
  ) {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const intervalMs = 60_000;
    let now = Date.now();
    t.mock.method(Date, "now", () => now);
    let gatewayModels = [{ id: "m1" }];
    let modelFetches = 0;
    t.mock.method(globalThis, "fetch", (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) {
        modelFetches += 1;
        return ok({ data: gatewayModels }) as unknown as Response;
      }
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch);
    const host = new EventTarget();
    let active: SetupResult | undefined;
    const reloads: ReloadCounter = {
      count: 0,
      onReload: () => {
        host.dispatchEvent(new Event("reloaded"));
        if (active && publishedIds(active.added).length > 1) {
          host.dispatchEvent(new Event("catalog-changed"));
        }
      },
    };
    await silence(async () => {
      for (let index = 0; index < installations; index += 1) {
        // Expire the disk cache before the next install without advancing the scheduled ticks.
        now += intervalMs + 1;
        active = setupCtx(providerId, reloads);
        await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(active.ctx);
        assert.deepEqual(publishedIds(active.added), ["m1"]);
      }
      assert.ok(active);
      assert.deepEqual(publishedIds(active.added), ["m1"]);
      assert.equal(getRegistry().size, 1, "only one loop registered for the providerId");

      const fetchesBeforeTick = modelFetches;
      const reloadsBeforeTick = reloads.count;
      const updated = once(host, "catalog-changed", { signal: t.signal });
      gatewayModels = [{ id: "m1" }, { id: modelId }];
      now += intervalMs;
      mock.timers.tick(intervalMs);
      await updated;
      assert.ok(
        publishedIds(active.added).includes(modelId),
        `${modelId} is served after background refresh`
      );
      // All intervals due on this tick start their models fetch before the host replay.
      assert.equal(modelFetches - fetchesBeforeTick, 1, "one models fetch on the tick");
      assert.equal(reloads.count - reloadsBeforeTick, 1, "one reload on the tick");
    });
  }

  it(
    "served catalog follows the gateway after a background refresh",
    { timeout: 10_000 },
    async (t) => {
      await assertGatewayPublishesModel(t, "t1", "m2");
    }
  );

  it("an unchanged catalog does not request a reload", async () => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    const gatewayModels = [{ id: "m1" }];
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) return ok({ data: gatewayModels }) as unknown as Response;
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch;
    const reloads: ReloadCounter = { count: 0 };
    const { added, ctx } = setupCtx("t2", reloads);
    try {
      await silence(async () => {
        await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(ctx);
        await new Promise((r) => setTimeout(r, 200));
        const before = reloads.count;
        await mock.timers.tick(60000);
        await new Promise((r) => setTimeout(r, 200));
        assert.equal(reloads.count - before, 0, "no reload when content is unchanged");
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("a refresh never overlaps itself", async () => {
    mock.timers.enable({ apis: ["setInterval"] });
    let refreshCalls = 0;
    const stop = startRefreshLoop({
      intervalMs: 10,
      refresh: async () => {
        refreshCalls += 1;
        await new Promise((r) => setTimeout(r, 200));
      },
      logger: { warn: () => {} },
    });
    try {
      await mock.timers.tick(25);
      await new Promise((r) => setTimeout(r, 70));
      assert.ok(refreshCalls <= 1, `expected at most one in-flight refresh, got ${refreshCalls}`);
    } finally {
      stop();
    }
  });

  it(
    "a second install replaces the loop instead of stacking it",
    { timeout: 10_000 },
    async (t) => {
      await assertGatewayPublishesModel(t, "t4", "m2", 3);
    }
  );

  it("the period is clamped to the 60s floor", async () => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    let modelsCalls = 0;
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) {
        modelsCalls += 1;
        return ok({ data: [{ id: "m1" }] }) as unknown as Response;
      }
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch;
    const reloads: ReloadCounter = { count: 0 };
    const { ctx } = setupCtx("t5", reloads);
    (ctx as { options: { modelCacheTtlMs: number } }).options.modelCacheTtlMs = 1;
    try {
      await silence(async () => {
        await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(ctx);
        await new Promise((r) => setTimeout(r, 200));
        const baseline = modelsCalls;
        await mock.timers.tick(30000);
        await new Promise((r) => setTimeout(r, 20));
        assert.equal(modelsCalls, baseline, "no tick before the 60s floor");
        await mock.timers.tick(30000);
        await new Promise((r) => setTimeout(r, 200));
        assert.equal(modelsCalls, baseline + 1, "first useful tick lands at 60s");
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("a failed refresh keeps the last known catalog and logs", async () => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    let modelsCalls = 0;
    const warns: string[] = [];
    const origWarn = console.warn;
    const origLog = console.log;
    console.log = () => {};
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) {
        modelsCalls += 1;
        if (modelsCalls >= 2) throw new Error("boom");
        return ok({ data: [{ id: "m1" }] }) as unknown as Response;
      }
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch;
    const reloads: ReloadCounter = { count: 0 };
    const { added, ctx } = setupCtx("t6", reloads);
    try {
      console.warn = (...args: unknown[]) => warns.push(args.map(String).join(" "));
      await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(ctx);
      await new Promise((r) => setTimeout(r, 200));
      const before = reloads.count;
      await mock.timers.tick(60000);
      await new Promise((r) => setTimeout(r, 200));
      assert.ok(publishedIds(added).includes("m1"), "last known catalog stays published");
      assert.equal(reloads.count - before, 0, "no reload when the refresh failed");
      assert.ok(
        warns.some((w) => /models fetch failed|background refresh failed/i.test(w)),
        "a warning is logged"
      );
    } finally {
      console.warn = origWarn;
      console.log = origLog;
      globalThis.fetch = origFetch;
    }
  });

  it("the stale memory entry is removed when the credential moves", async () => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    const origEnv = process.env.OMNIROUTE_API_KEY;
    delete process.env.OMNIROUTE_API_KEY;
    let connectionKey: string | undefined;
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) return ok({ data: [{ id: "m1" }] }) as unknown as Response;
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch;
    const reloads: ReloadCounter = { count: 0 };
    const { ctx } = setupCtx("t7", reloads, "");
    const ctxObj = ctx as {
      integration: {
        connection?: {
          active: (id: string) => Promise<unknown>;
          resolve: (c: unknown) => Promise<unknown>;
        };
      };
    };
    ctxObj.integration.connection = {
      active: async () => (connectionKey === undefined ? undefined : { id: "conn" }),
      resolve: async () => ({ type: "key", key: connectionKey }),
    };
    const origLog = console.log;
    console.log = () => {};
    try {
      connectionKey = undefined;
      await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(ctx);
      await new Promise((r) => setTimeout(r, 50));
      const entries = getRegistry().get("t7")?.state.entries;
      assert.ok(entries, "the installation is registered");
      // Without a key the models fetcher refuses to run, so nothing is cached
      // under the initial (empty) credential yet. Seed that slot to stand for
      // a catalog cached before the credential moved.
      const baseURL = "https://gw.example.com";
      const previousKey = memoryCacheKey(baseURL, "\0");
      entries.set(previousKey, { models: [{ id: "old" }], combos: [], fetchedAt: Date.now() });
      connectionKey = "key-moved";
      await mock.timers.tick(60000);
      await new Promise((r) => setTimeout(r, 50));
      assert.equal(
        entries.has(previousKey),
        false,
        "the entry cached under the previous credential is evicted"
      );
      assert.deepEqual(
        [...entries.keys()],
        [memoryCacheKey(baseURL, "key-moved\0key-moved")],
        "only the entry for the new credential remains"
      );
    } finally {
      console.log = origLog;
      if (origEnv === undefined) delete process.env.OMNIROUTE_API_KEY;
      else process.env.OMNIROUTE_API_KEY = origEnv;
      globalThis.fetch = origFetch;
    }
  });

  it("refreshes each loaded directory and workspace without stopping its peers", { timeout: 10_000 }, async (t) => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    let gatewayModels = [{ id: "m1" }];
    globalThis.fetch = (async (url: unknown) =>
      Response.json(String(url).includes("/v1/models") ? { data: gatewayModels } : { combos: [] })
    ) as typeof fetch;

    const makeLocation = (directory: string, workspaceID: string) => {
      const host = new EventTarget();
      const installation = setupCtx("scope", {
        count: 0,
        onReload: () => {
          if (publishedIds(installation.added).includes("m2")) {
            host.dispatchEvent(new Event("updated"));
          }
        },
      });
      installation.ctx.location = { directory, workspaceID };
      return { ...installation, host };
    };

    try {
      await silence(async () => {
        const first = makeLocation("/tmp/project-a", "workspace-a");
        const replacement = makeLocation("/tmp/project-a", "workspace-a");
        const otherWorkspace = makeLocation("/tmp/project-a", "workspace-b");
        const otherDirectory = makeLocation("/tmp/project-b", "workspace-a");
        const setup = (plugin as { setup: (ctx: unknown) => Promise<() => void> }).setup;
        const stopFirst = await setup(first.ctx);
        await setup(replacement.ctx);
        const stopOtherWorkspace = await setup(otherWorkspace.ctx);
        await setup(otherDirectory.ctx);
        stopFirst();
        assert.equal(getRegistry().size, 3);

        const updated = Promise.all(
          [replacement, otherWorkspace, otherDirectory].map(({ host }) =>
            once(host, "updated", { signal: t.signal })
          )
        );
        gatewayModels = [{ id: "m1" }, { id: "m2" }];
        mock.timers.tick(60_000);
        await updated;

        assert.deepEqual(publishedIds(first.added), ["m1"]);
        stopOtherWorkspace();
        assert.equal(getRegistry().size, 2);
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("retries an unchanged catalog when reload did not replay the transform", { timeout: 10_000 }, async (t) => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    let gatewayModels = [{ id: "m1" }];
    globalThis.fetch = (async (url: unknown) =>
      Response.json(String(url).includes("/v1/models") ? { data: gatewayModels } : { combos: [] })
    ) as typeof fetch;
    const events = new EventTarget();
    let replay = true;
    const reloads: ReloadCounter = {
      count: 0,
      shouldReplay: () => replay,
      onReload: () => events.dispatchEvent(new Event("reload")),
    };
    const { ctx, added } = setupCtx("unacknowledged", reloads);
    Object.assign(ctx.options as object, { combos: false, enrichment: false });

    try {
      await silence(async () => {
        await (plugin as { setup: (ctx: unknown) => Promise<() => void> }).setup(ctx);
        await new Promise((r) => setTimeout(r, 50));
        assert.deepEqual(publishedIds(added), ["m1"]);

        replay = false;
        gatewayModels = [{ id: "m1" }, { id: "m2" }];
        const first = once(events, "reload", { signal: t.signal });
        mock.timers.tick(60_000);
        await first;
        assert.deepEqual(publishedIds(added), ["m1"]);

        replay = true;
        const second = once(events, "reload", { signal: t.signal });
        await new Promise((r) => setTimeout(r, 50));
        mock.timers.tick(60_000);
        await second;
        assert.deepEqual(publishedIds(added), ["m1", "m2"]);

        await new Promise((r) => setTimeout(r, 50));
        const count = reloads.count;
        mock.timers.tick(60_000);
        await new Promise((r) => setTimeout(r, 50));
        assert.equal(reloads.count, count, "acknowledged payload is not reloaded again");
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("refreshes when usage restores a model without a raw catalog change", { timeout: 10_000 }, async (t) => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    const fillers = Array.from({ length: 10 }, (_, i) => ({
      id: `zzz/filler-${i}`, owned_by: "zzz", context_length: 100_000,
    }));
    const usageOnly = { id: "zzz/usage-only", owned_by: "zzz", context_length: 1000 };
    let byModel: Array<{ model: string }> = [];
    const calls = new EventTarget();
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) return Response.json({ data: [...fillers, usageOnly] });
      if (href.includes("/api/usage/analytics")) {
        const rows = byModel;
        calls.dispatchEvent(new Event("usage"));
        return Response.json({ byModel: rows });
      }
      return Response.json({ combos: [] });
    }) as typeof fetch;
    const host = new EventTarget();
    const reloads: ReloadCounter = {
      count: 0,
      onReload: () => host.dispatchEvent(new Event("reload")),
    };
    const { ctx, added } = setupCtx("usage-refresh", reloads);
    Object.assign(ctx.options as object, {
      managementReadToken: "test-management-key", usageMemory: true, combos: false, enrichment: false,
    });

    try {
      await silence(async () => {
        await (plugin as { setup: (ctx: unknown) => Promise<() => void> }).setup(ctx);
        assert.equal(publishedIds(added).length, fillers.length);
        assert.ok(!publishedIds(added).includes(usageOnly.id));
        const restored = once(host, "reload", { signal: t.signal });
        byModel = [{ model: usageOnly.id }];
        mock.timers.tick(60_000);
        await restored;
        assert.ok(publishedIds(added).includes(usageOnly.id));

        // Let the tick settle, then prove an unchanged membership is not replayed.
        await new Promise((r) => setTimeout(r, 50));
        const usageRead = once(calls, "usage", { signal: t.signal });
        const count = reloads.count;
        mock.timers.tick(60_000);
        await usageRead;
        await new Promise((r) => setTimeout(r, 50));
        assert.equal(reloads.count, count);
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("gateway change converges without a restart", { timeout: 10_000 }, async (t) => {
    await assertGatewayPublishesModel(t, "f1", "m2");
  });

  it("disk snapshot and served catalog stay coherent after a tick", async () => {
    restoreDisk = isolateDisk();
    mock.timers.enable({ apis: ["setInterval"] });
    const origFetch = globalThis.fetch;
    let gatewayModels = [{ id: "m1" }];
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      if (href.includes("/v1/models")) return ok({ data: gatewayModels }) as unknown as Response;
      return ok({ combos: [] }) as unknown as Response;
    }) as typeof fetch;
    const reloads: ReloadCounter = { count: 0 };
    const { added, ctx } = setupCtx("f2", reloads);
    try {
      await silence(async () => {
        gatewayModels = [{ id: "m1" }, { id: "m2" }];
        await (plugin as { setup: (c: unknown) => Promise<() => void> }).setup(ctx);
        await new Promise((r) => setTimeout(r, 200));
        await mock.timers.tick(60000);
        await new Promise((r) => setTimeout(r, 200));
      });
      const { readFile } = await import("node:fs/promises");
      const snap = JSON.parse(await readFile(diskSnapshotPath("f2"), "utf8")) as {
        models: Array<{ id: string }>;
      };
      const snapIds = snap.models.map((m) => m.id);
      const served = publishedIds(added);
      assert.ok(
        served.every((id) => snapIds.includes(id)),
        "served ids are a subset of the snapshot"
      );
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("a reactivated gateway branch is served without a restart", { timeout: 10_000 }, async (t) => {
    await assertGatewayPublishesModel(t, "f3", "nvidia/direct");
  });
});
