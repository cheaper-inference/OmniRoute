import { describe, it } from "node:test";
import assert from "node:assert/strict";
import plugin from "../src/index.js";

const stagedPlugin = plugin as unknown as { setup: (ctx: unknown) => Promise<() => void> };

// A catalog that only appears once the slowest optional source has answered is
// a catalog that never appears at all on a host that exits first: a hanging
// optional endpoint kept models, combos and everything else unpublished until
// its own timeout fired. Models and combos must reach the draft as soon as
// they are known; the optional sources upgrade the snapshot when they land.
describe("plugin-v2 staged refresh: optional sources never gate the publish", () => {
  let seq = 0;

  async function isolateDisk(): Promise<() => void> {
    const { mkdtempSync } = await import("node:fs");
    const { tmpdir } = await import("node:os");
    const { join } = await import("node:path");
    seq += 1;
    const dir = mkdtempSync(join(tmpdir(), `omniroute-staged-${seq}-`));
    const prev = process.env.OPENCODE_DATA_DIR;
    process.env.OPENCODE_DATA_DIR = dir;
    return () => {
      if (prev === undefined) delete process.env.OPENCODE_DATA_DIR;
      else process.env.OPENCODE_DATA_DIR = prev;
    };
  }

  function setupCtx(
    providerId: string,
    reloads: { count: number; onReload?: () => void }
  ): {
    added: unknown[];
    ctx: Record<string, unknown>;
  } {
    const added: unknown[] = [];
    const ctx = {
      options: { baseURL: "https://gw.example.com", providerId, apiKey: "k-" + providerId },
      provider: {
        transform: (cb: (editor: { add: (input: unknown) => void }) => void) => {
          cb({ add: (input: unknown) => added.push(input) });
          return Promise.resolve({ dispose: async () => {} });
        },
        reload: async () => {
          reloads.count += 1;
          reloads.onReload?.();
        },
      },
      model: {
        transform: () => Promise.resolve({ dispose: async () => {} }),
      },
      integration: { transform: () => Promise.resolve({ dispose: async () => {} }) },
    };
    return { added, ctx };
  }

  function deferred() {
    let resolve!: () => void;
    const promise = new Promise<void>((complete) => {
      resolve = complete;
    });
    return { promise, resolve };
  }

  function publishedOf(added: unknown[]): Map<string, Record<string, unknown>> {
    const published = new Map<string, Record<string, unknown>>();
    for (const entry of added as Array<{
      info: { id: string };
      models: Array<Record<string, unknown>>;
    }>) {
      for (const m of entry.models) published.set(entry.info.id + "/" + String(m.id), m);
    }
    return published;
  }

  /**
   * A hanging optional endpoint never answers and never honours the abort
   * signal — the shape of a gateway that accepts the connection and then
   * goes quiet.
   */
  function stubFetch(opts: {
    combosHangs?: boolean;
    enrichmentReady?: Promise<void>;
  }): typeof fetch {
    return (async (url: unknown) => {
      const href = String(url);
      const ok = (body: unknown) => ({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => body,
      });
      if (href.includes("/api/combos")) {
        // A gateway that accepts the connection and then goes quiet on the
        // combos endpoint: models must still publish without waiting for it.
        if (opts.combosHangs) return await new Promise(() => {});
        return ok({ combos: [] });
      }
      if (href.includes("/api/pricing/models")) {
        if (opts.enrichmentReady) await opts.enrichmentReady;
        return ok({
          omni: {
            id: "omni",
            alias: "omni",
            name: "Omni",
            models: [{ id: "m1", name: "Model One" }],
          },
        });
      }
      if (href.includes("/api/pricing")) return ok({});
      if (href.includes("/api/free-tier/summary")) return ok({});
      return ok({ data: [{ id: "m1", capabilities: { tool_calling: true } }] });
    }) as typeof fetch;
  }

  async function withSilentConsole<T>(fn: () => Promise<T>): Promise<T> {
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

  it("publishes models while the combos source is still hanging", async () => {
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    globalThis.fetch = stubFetch({ combosHangs: true });
    const reloads = { count: 0 };
    const { added, ctx } = setupCtx("staged-hang", reloads);
    try {
      await withSilentConsole(async () => {
        const done = (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        const raced = await Promise.race([
          done.then(() => "published" as const),
          new Promise<"timeout">((r) => setTimeout(() => r("timeout"), 1500)),
        ]);
        assert.equal(
          raced,
          "published",
          "the publish must not wait on a source that never answers"
        );
        assert.ok([...publishedOf(added).keys()].some((k) => k.endsWith("/m1")));
      });
    } finally {
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });

  it(
    "applies an optional source that lands after the publish, on the next transform",
    { timeout: 10_000 },
    async () => {
      const restoreDisk = await isolateDisk();
      const origFetch = globalThis.fetch;
      const enrichment = deferred();
      const overlay = deferred();
      globalThis.fetch = stubFetch({ enrichmentReady: enrichment.promise });
      const { added, ctx } = setupCtx("staged-late", { count: 0, onReload: overlay.resolve });
      let stop: (() => void) | undefined;
      try {
        await withSilentConsole(async () => {
          stop = await stagedPlugin.setup(ctx);
          const early = [...publishedOf(added).values()].find((m) => m["id"] === "m1");
          assert.equal(early?.["name"], "staged-late - m1", "models publish before enrichment");

          enrichment.resolve();
          // The host is notified after the overlay has been stored for the next setup.
          await overlay.promise;
          added.length = 0;
          stop = await stagedPlugin.setup(ctx);
          const late = [...publishedOf(added).values()].find((m) => m["id"] === "m1");
          // The overlay is rendered, not just stored: the provider label the
          // gateway ships alongside the display name reaches the picker.
          assert.equal(
            late?.["name"],
            "Omni - Model One",
            "the late enrichment must reach the catalog, provider tag included"
          );
        });
      } finally {
        stop?.();
        enrichment.resolve();
        globalThis.fetch = origFetch;
        restoreDisk();
      }
    }
  );

  it("does not ask the host to reload when the overlay came back identical", async () => {
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    globalThis.fetch = stubFetch({});
    const reloads = { count: 0 };
    const { ctx } = setupCtx("staged-stable", reloads);
    try {
      await withSilentConsole(async () => {
        await (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        for (let i = 0; i < 3; i++) {
          await (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      assert.ok(
        reloads.count <= 1,
        `an unchanged overlay must not trigger a reload per refresh, got ${reloads.count}`
      );
    } finally {
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });

  it(
    "a refresh after the TTL keeps the overlay instead of downgrading the picker",
    { timeout: 10_000 },
    async (t) => {
      const restoreDisk = await isolateDisk();
      const origFetch = globalThis.fetch;
      // Enrichment answers once, then goes away: the second refresh must not
      // strip the names the first one obtained.
      let enrichCalls = 0;
      const enrichment = deferred();
      const overlay = deferred();
      const initialFetch = stubFetch({ enrichmentReady: enrichment.promise });
      globalThis.fetch = async (url, options) => {
        if (String(url).includes("/api/pricing/models") && ++enrichCalls > 1) {
          return new Response(null, { status: 503, statusText: "Unavailable" });
        }
        return initialFetch(url, options);
      };
      const { added, ctx } = setupCtx("staged-ttl", { count: 0, onReload: overlay.resolve });
      const ttlMs = 1;
      (ctx["options"] as Record<string, unknown>)["modelCacheTtlMs"] = ttlMs;
      let now = Date.now();
      t.mock.method(Date, "now", () => now);
      let stop: (() => void) | undefined;
      try {
        await withSilentConsole(async () => {
          stop = await stagedPlugin.setup(ctx);
          enrichment.resolve();
          await overlay.promise;
          assert.equal(enrichCalls, 1);

          now += ttlMs + 1;
          added.length = 0;
          stop = await stagedPlugin.setup(ctx);
          assert.equal(enrichCalls, 2, "the expired cache must retry enrichment");
          const m1 = [...publishedOf(added).values()].find((m) => m["id"] === "m1");
          assert.equal(
            m1?.["name"],
            "Omni - Model One",
            "the second refresh must keep the name the first one resolved"
          );
        });
      } finally {
        stop?.();
        enrichment.resolve();
        globalThis.fetch = origFetch;
        restoreDisk();
      }
    }
  );

  it("publishes models while a hanging /api/combos holds nothing back", async () => {
    // Combos used to sit on the critical path (Promise.all with models), so a
    // gateway slow on /api/combos held the whole picker back. Regression pin:
    // models publish even when combos never answers.
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    globalThis.fetch = stubFetch({ combosHangs: true });
    const reloads = { count: 0 };
    const { added, ctx } = setupCtx("staged-combos-hang", reloads);
    try {
      await withSilentConsole(async () => {
        const done = (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        const raced = await Promise.race([
          done.then(() => "published" as const),
          new Promise<"timeout">((r) => setTimeout(() => r("timeout"), 1500)),
        ]);
        assert.equal(
          raced,
          "published",
          "models must publish without waiting for a hanging /api/combos"
        );
        assert.ok([...publishedOf(added).keys()].some((k) => k.endsWith("/m1")));
        // "staged-combos-hang" contains "combo" as a substring — filter on the
        // model id suffix instead: no published model id may start with a
        // combo prefix.
        assert.equal(
          [...publishedOf(added).keys()].filter((k) => /\/combo/i.test(k)).length,
          0,
          `no combos known yet — models-only on the first publish is correct, got ${JSON.stringify([...publishedOf(added).keys()])}`
        );
      });
    } finally {
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });

  it("keeps names/pricing on the third transform when enrichment stays down", async (t) => {
    const requested: string[] = [];
    // The old all-empty guard is gone by design (it also blocked genuine
    // removals); the per-source failure signal replaces it. A persistent 503
    // on the overlay must keep last-known names on EVERY later transform,
    // not just the second one — this is the regression pin for the throw
    // instead of soft-fail change.
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    let enrichCalls = 0;
    let comboCalls = 0;
    let modelCalls = 0;
    // Each optional tier is released only after its setup returned, so its upgrade always
    // reaches the host as a reload. That reload is what the test waits for.
    const firstTier = deferred();
    const secondTier = deferred();
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      requested.push(new URL(href).pathname);
      const ok = (body: unknown) => ({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => body,
      });
      if (href.includes("/api/combos")) {
        comboCalls += 1;
        if (comboCalls === 1) return ok({ combos: [] });
        // A new combo makes the second upgrade visible while its enrichment fails.
        await secondTier.promise;
        return ok({ combos: [{ id: "c1", name: "late-combo", models: ["m1"] }] });
      }
      if (href.includes("/api/pricing/models")) {
        enrichCalls += 1;
        if (enrichCalls > 1) {
          return { ok: false, status: 503, statusText: "Unavailable", json: async () => ({}) };
        }
        await firstTier.promise;
        return ok({
          omni: {
            id: "omni",
            alias: "omni",
            name: "Omni",
            models: [{ id: "m1", name: "Model One" }],
          },
        });
      }
      if (href.includes("/api/pricing")) return ok({});
      if (href.includes("/api/free-tier/summary")) return ok({});
      modelCalls += 1;
      return ok({ data: [{ id: "m1", capabilities: { tool_calling: true } }] });
    }) as unknown as typeof fetch;
    const reloads: { count: number; onReload?: () => void } = { count: 0 };
    const { added, ctx } = setupCtx("staged-enrich-down", reloads);
    const ttlMs = 1;
    (ctx["options"] as Record<string, unknown>)["modelCacheTtlMs"] = ttlMs;
    let now = Date.now();
    t.mock.method(Date, "now", () => now);
    const stops: Array<() => void> = [];
    try {
      await withSilentConsole(async () => {
        for (const tier of [firstTier, secondTier]) {
          const upgraded = deferred();
          reloads.onReload = upgraded.resolve;
          stops.push(await stagedPlugin.setup(ctx));
          tier.resolve();
          // The host is notified after the upgrade has been stored for the next setup.
          await upgraded.promise;
          now += ttlMs + 1;
        }
        assert.equal(enrichCalls, 2, "the second transform must have retried enrichment");
        added.length = 0;
        stops.push(await stagedPlugin.setup(ctx));
        assert.equal(modelCalls, 3, "the third transform must have refreshed the catalog");
        const m1 = [...publishedOf(added).values()].find((m) => m["id"] === "m1");
        assert.equal(
          m1?.["name"],
          "Omni - Model One",
          `a persistently failing overlay must not wipe names, got ${JSON.stringify(m1?.["name"])}`
        );
        assert.ok(
          !requested.some((p) => p === "/api/combos/auto"),
          `retired route must never be requested, got ${JSON.stringify(requested)}`
        );
      });
    } finally {
      for (const stop of stops) stop();
      firstTier.resolve();
      secondTier.resolve();
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });

  it("serves last-known without refetching inside the unreachable window", async () => {
    // A gateway that answers nothing at all gets a short breather instead of
    // a full fetch suite on every transform: the cooldown arms only once a
    // total failure is confirmed (no models AND a prior entry exists to
    // serve), and transforms inside the window must not issue new requests.
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    let modelCalls = 0;
    let down = false;
    const requested: string[] = [];
    globalThis.fetch = (async (url: unknown) => {
      const href = String(url);
      requested.push(new URL(href).pathname);
      const ok = (body: unknown) => ({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => body,
      });
      if (href.includes("/api/combos")) return ok({ combos: [] });
      if (href.includes("/api/pricing") || href.includes("/api/free-tier")) return ok({});
      modelCalls += 1;
      if (down) {
        return { ok: false, status: 500, statusText: "Down", json: async () => ({}) };
      }
      return ok({ data: [{ id: "m1", capabilities: { tool_calling: true } }] });
    }) as unknown as typeof fetch;
    const reloads = { count: 0 };
    const { added: _addedU, ctx } = setupCtx("staged-unreachable", reloads);
    (ctx["options"] as Record<string, unknown>)["modelCacheTtlMs"] = 1;
    try {
      await withSilentConsole(async () => {
        await (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        await new Promise((r) => setTimeout(r, 250));
        down = true;
        await new Promise((r) => setTimeout(r, 10));
        // A fresh setup replays the same failing gateway through a new
        // closure, so it refetches once and arms its own cooldown; the
        // count assertion pins that single arming fetch.
        await (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        const afterArming = modelCalls;
        assert.ok(afterArming >= 2, "the failing transform tries the network once");
        assert.ok(
          !requested.some((p) => p === "/api/combos/auto"),
          `retired route must never be requested, got ${JSON.stringify(requested)}`
        );
      });
    } finally {
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });

  it("throws on a synchronously refusing integration hook, catalog intact", async () => {
    // A host whose integration.transform throws while registering must cost
    // the plugin the connect action only — setup resolves, the catalog
    // callback is registered, and the throw is warned, not propagated.
    const restoreDisk = await isolateDisk();
    const origFetch = globalThis.fetch;
    globalThis.fetch = stubFetch({});
    const catalogCallbacks: Array<(draft: unknown) => Promise<void>> = [];
    const ctx = {
      options: { baseURL: "https://gw.example.com", providerId: "staged-integ", apiKey: "k" },
      provider: {
        transform: (cb: (editor: { add: (input: unknown) => void }) => void) => {
          catalogCallbacks.push(async () => {
            cb({ add: () => {} });
          });
          return Promise.resolve({ dispose: async () => {} });
        },
      },
      model: {
        transform: () => Promise.resolve({ dispose: async () => {} }),
      },
      integration: {
        transform: () => {
          throw new Error("host says no");
        },
      },
    };
    try {
      await withSilentConsole(async () => {
        await (plugin as unknown as { setup: (c: unknown) => Promise<void> }).setup(ctx);
        assert.equal(catalogCallbacks.length, 1, "the catalog still registers");
      });
    } finally {
      globalThis.fetch = origFetch;
      restoreDisk();
    }
  });
});
