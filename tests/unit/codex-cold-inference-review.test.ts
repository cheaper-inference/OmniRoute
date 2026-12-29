import assert from "node:assert/strict";
import test, { mock } from "node:test";
import dns from "node:dns";
import http from "node:http";
import { createPinnedFetch } from "../../src/shared/network/dnsPinnedFetch.ts";
import { setSafeOutboundPinnedFetchTestOverride } from "../../src/shared/network/safeOutboundFetch.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import {
  DEFAULT_CODEX_CLIENT_VERSION,
  clearCodexClientVersionCache,
  resetCodexClientVersionCacheForTests,
  refreshCodexClientVersion,
  getCodexClientVersionSource,
  seedCodexClientVersionCache,
} from "../../open-sse/config/codexClient.ts";
import { setCliVersionOverrides } from "../../open-sse/config/cliVersions.ts";

// Always newer than the packaged pin, which every release can raise.
const [PIN_MAJOR, PIN_MINOR] = DEFAULT_CODEX_CLIENT_VERSION.split(".").map(Number);
const REGISTRY = `${PIN_MAJOR}.${PIN_MINOR + 10}.0`;
const NEXT_REGISTRY = `${PIN_MAJOR}.${PIN_MINOR + 11}.0`;
const CALLER = "0.168.0";
const DASHBOARD = "0.170.0";
const ENV_PIN = "0.169.0";

function resetVersionState() {
  clearCodexClientVersionCache();
  resetCodexClientVersionCacheForTests();
  setCliVersionOverrides({});
  delete process.env.CODEX_CLIENT_VERSION;
  // A fresh release version keeps the background GitHub lookup out of these tests.
  seedCodexClientVersionCache(DEFAULT_CODEX_CLIENT_VERSION);
}

// Under a test runner inference never waits for the registry. Clear that marker during each test
// so the production path is the one exercised.
const runnerContext = process.env.NODE_TEST_CONTEXT;
test.beforeEach(() => {
  delete process.env.NODE_TEST_CONTEXT;
});
test.afterEach(() => {
  if (runnerContext !== undefined) process.env.NODE_TEST_CONTEXT = runnerContext;
});

type Harness = {
  registry: number;
  inference: number;
  observed: string[];
  restore: () => void;
};

// Install a synthetic transport: the pinned/public registry face returns a
// fixed version, and chatgpt.com inference records the advertised `version`
// header. No real provider or network is ever touched; DNS is stubbed and the
// outbound fetch is the test override.
function installHarness(options?: {
  registry?: () => Promise<Response>;
  inference?: () => Promise<Response>;
}): Harness {
  const oldFetch = globalThis.fetch;
  const oldWs = process.env.OMNIROUTE_CODEX_WS_ENABLED;
  process.env.OMNIROUTE_CODEX_WS_ENABLED = "false";
  const state: Harness = {
    registry: 0,
    inference: 0,
    observed: [],
    restore: () => {},
  };
  const lookup = mock.method(
    dns.promises,
    "lookup",
    async () => [{ address: "8.8.8.8", family: 4 }] as never
  );
  setSafeOutboundPinnedFetchTestOverride((address, family) => {
    assert.equal(address, "8.8.8.8");
    assert.equal(family, 4);
    return (async (url) => {
      assert.match(String(url), /^https:\/\/registry\.npmjs\.org\//);
      state.registry++;
      return options?.registry
        ? options.registry()
        : Response.json({ name: "@openai/codex", version: REGISTRY });
    }) as typeof fetch;
  });
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /^https:\/\/chatgpt\.com\/backend-api\/codex\//);
    state.inference++;
    state.observed.push(new Headers(init?.headers).get("version") || "");
    return options?.inference
      ? options.inference()
      : Response.json(
          { error: { code: "misalignment_policy_violation", message: "synthetic" } },
          { status: 403 }
        );
  };
  state.restore = () => {
    globalThis.fetch = oldFetch;
    lookup.mock.restore();
    setSafeOutboundPinnedFetchTestOverride(undefined);
    if (oldWs === undefined) delete process.env.OMNIROUTE_CODEX_WS_ENABLED;
    else process.env.OMNIROUTE_CODEX_WS_ENABLED = oldWs;
    resetVersionState();
  };
  return state;
}

function syntheticRequest(overrides?: Record<string, unknown>) {
  return {
    model: "gpt-5.5",
    body: { model: "gpt-5.5", input: [{ role: "user", content: "synthetic" }] },
    stream: false,
    credentials: {
      accessToken: "synthetic",
      providerSpecificData: { codexFingerprintMode: "off" },
    },
    ...overrides,
  };
}

test("release observation is not downgraded by older registry metadata", async () => {
  resetVersionState();
  seedCodexClientVersionCache("9.0.0");
  const h = installHarness();
  try {
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(h.registry, 1);
    assert.deepEqual(h.observed, ["9.0.0"]);
  } finally {
    h.restore();
  }
});

test("newer registry observation wins over release and survives refresh failure", async () => {
  resetVersionState();
  seedCodexClientVersionCache("0.171.0");
  let now = 1_800_000_000_000;
  const originalNow = Date.now;
  Date.now = () => now;
  let calls = 0;
  const h = installHarness({
    registry: async () => {
      calls++;
      return calls === 1
        ? Response.json({ name: "@openai/codex", version: REGISTRY })
        : new Response(null, { status: 503 });
    },
  });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    now += 6 * 60 * 60 * 1000 + 1;
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(h.registry, 2);
    assert.deepEqual(h.observed, [REGISTRY, REGISTRY]);
  } finally {
    Date.now = originalNow;
    h.restore();
  }
});

test("malformed registry data never enters diagnostics", async () => {
  resetVersionState();
  const warnings: string[] = [];
  const warn = mock.method(console, "warn", (...args: unknown[]) => {
    warnings.push(args.join(" "));
  });
  const h = installHarness({ registry: async () => new Response("LEAKME") });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(h.registry, 1);
    assert.ok(warnings.length > 0);
    assert.ok(!warnings.join(" ").includes("LEAKME"));
  } finally {
    warn.mock.restore();
    h.restore();
  }
});

test("foreign registry error messages never enter diagnostics", async () => {
  resetVersionState();
  const warnings: string[] = [];
  const warn = mock.method(console, "warn", (...args: unknown[]) => {
    warnings.push(args.join(" "));
  });
  const h = installHarness({
    registry: async () => {
      throw new Error("LEAKME-foreign-error");
    },
  });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /registry transport or body failure/);
    assert.ok(!warnings[0].includes("LEAKME"));
  } finally {
    warn.mock.restore();
    h.restore();
  }
});

test("cold inference obtains available registry version before its first dispatch", async () => {
  resetVersionState();
  const h = installHarness();
  try {
    const result = await new CodexExecutor().execute(syntheticRequest());
    assert.equal(result.response.status, 403);
    assert.equal(h.inference, 1);
    assert.equal(h.registry, 1);
    assert.deepEqual(h.observed, [REGISTRY]);
  } finally {
    h.restore();
  }
});

test("explicit dashboard override wins and suppresses the registry fetch", async () => {
  resetVersionState();
  setCliVersionOverrides({ codex: DASHBOARD });
  const h = installHarness();
  try {
    await new CodexExecutor().execute(syntheticRequest({ clientHeaders: { version: CALLER } }));
    assert.equal(h.registry, 0);
    assert.deepEqual(h.observed, [DASHBOARD]);
  } finally {
    h.restore();
  }
});

test("valid caller version wins over env and suppresses the registry fetch", async () => {
  resetVersionState();
  process.env.CODEX_CLIENT_VERSION = ENV_PIN;
  const h = installHarness();
  try {
    await new CodexExecutor().execute(syntheticRequest({ clientHeaders: { version: CALLER } }));
    assert.equal(h.registry, 0);
    assert.deepEqual(h.observed, [CALLER]);
  } finally {
    h.restore();
  }
});

test("env pin is advertised and suppresses the registry fetch when no caller version", async () => {
  resetVersionState();
  process.env.CODEX_CLIENT_VERSION = ENV_PIN;
  const h = installHarness();
  try {
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(h.registry, 0);
    assert.deepEqual(h.observed, [ENV_PIN]);
  } finally {
    h.restore();
  }
});

test("warm cache advertises the cached version without a second registry fetch", async () => {
  resetVersionState();
  const h = installHarness();
  try {
    await new CodexExecutor().execute(syntheticRequest());
    await new CodexExecutor().execute(syntheticRequest());
    assert.equal(h.registry, 1);
    assert.deepEqual(h.observed, [REGISTRY, REGISTRY]);
  } finally {
    h.restore();
  }
});

test("expired registry cache is refreshed before inference", async () => {
  resetVersionState();
  const originalNow = Date.now;
  let now = 1_800_000_000_000;
  Date.now = () => now;
  let release!: (value: Response) => void;
  const pending = new Promise<Response>((resolve) => {
    release = resolve;
  });
  let calls = 0;
  const h = installHarness({
    registry: () =>
      ++calls === 1
        ? Promise.resolve(Response.json({ name: "@openai/codex", version: REGISTRY }))
        : pending,
  });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    now += 6 * 60 * 60 * 1000 + 1;
    const next = new CodexExecutor().execute(syntheticRequest());
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(h.inference, 1);
    release(Response.json({ name: "@openai/codex", version: NEXT_REGISTRY }));
    await next;
    assert.equal(h.registry, 2);
    assert.deepEqual(h.observed, [REGISTRY, NEXT_REGISTRY]);
  } finally {
    release(Response.json({ name: "@openai/codex", version: NEXT_REGISTRY }));
    Date.now = originalNow;
    h.restore();
  }
});

test("registry failure falls back to the pinned version without blocking inference", async () => {
  resetVersionState();
  const h = installHarness({
    registry: async () => Response.json({ error: "nope" }, { status: 503 }),
  });
  try {
    const result = await new CodexExecutor().execute(syntheticRequest());
    assert.equal(result.response.status, 403);
    assert.equal(h.registry, 1);
    assert.deepEqual(h.observed, [DEFAULT_CODEX_CLIENT_VERSION]);
  } finally {
    h.restore();
  }
});

test("a slow registry does not delay inference past the bounded deadline", async () => {
  resetVersionState();
  let release!: (value: Response) => void;
  const pending = new Promise<Response>((resolve) => {
    release = resolve;
  });
  const h = installHarness({ registry: () => pending });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      new CodexExecutor().execute(syntheticRequest()),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve("timed-out"), 8_000);
      }),
    ]);
    assert.notEqual(result, "timed-out");
    assert.equal(h.inference, 1);
    assert.deepEqual(h.observed, [DEFAULT_CODEX_CLIENT_VERSION]);
  } finally {
    if (timer) clearTimeout(timer);
    release(Response.json({ name: "@openai/codex", version: REGISTRY }));
    h.restore();
  }
});

test("a late registry reply after deadline cannot publish a new version", async () => {
  resetVersionState();
  let release!: (value: Response) => void;
  const pending = new Promise<Response>((resolve) => {
    release = resolve;
  });
  const h = installHarness({ registry: () => pending });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    assert.deepEqual(h.observed, [DEFAULT_CODEX_CLIENT_VERSION]);
    release(Response.json({ name: "@openai/codex", version: REGISTRY }));
    await new Promise((resolve) => setImmediate(resolve));
    await new CodexExecutor().execute(syntheticRequest());
    assert.deepEqual(h.observed, [DEFAULT_CODEX_CLIENT_VERSION, DEFAULT_CODEX_CLIENT_VERSION]);
  } finally {
    release(Response.json({ name: "@openai/codex", version: REGISTRY }));
    h.restore();
  }
});

test("an uncooperative registry cannot hold the shared refresh promise forever", async () => {
  resetVersionState();
  let calls = 0;
  const refresh = refreshCodexClientVersion(async () => {
    calls++;
    return new Promise<Response>(() => {});
  });
  const result = await Promise.race([
    refresh,
    new Promise<string>((resolve) => setTimeout(() => resolve("stuck"), 6000)),
  ]);
  assert.equal(result, DEFAULT_CODEX_CLIENT_VERSION);
  assert.equal(getCodexClientVersionSource(), "fallback");
  const originalNow = Date.now;
  try {
    Date.now = () => originalNow() + 60 * 60 * 1000;
    for (let i = 0; i < 3; i++) {
      await refreshCodexClientVersion(async () => {
        calls++;
        return Response.json({});
      });
    }
    assert.equal(calls, 1);
    assert.equal(getCodexClientVersionSource(), "fallback");
  } finally {
    Date.now = originalNow;
  }
});

test("pinned native transport closes a stalled registry body at deadline", async () => {
  resetVersionState();
  let closed!: () => void;
  const peerClosed = new Promise<void>((resolve) => {
    closed = resolve;
  });
  const server = http.createServer((req, res) => {
    req.socket.once("close", closed);
    res.writeHead(200, { "content-type": "application/json" });
    res.write('{"name":"@openai/codex",');
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const h = installHarness();
  setSafeOutboundPinnedFetchTestOverride(() => {
    const pinned = createPinnedFetch("127.0.0.1", 4);
    return ((_url, init) =>
      pinned(`http://registry.invalid:${address.port}/latest`, init)) as typeof fetch;
  });
  try {
    await new CodexExecutor().execute(syntheticRequest());
    await Promise.race([
      peerClosed,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("peer remained open")), 1500).unref()
      ),
    ]);
    assert.deepEqual(h.observed, [DEFAULT_CODEX_CLIENT_VERSION]);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    h.restore();
  }
});

test("cold concurrent inference shares one refresh and both advertise it", async () => {
  resetVersionState();
  const oldFetch = globalThis.fetch;
  const oldWs = process.env.OMNIROUTE_CODEX_WS_ENABLED;
  process.env.OMNIROUTE_CODEX_WS_ENABLED = "false";
  const lookup = mock.method(
    dns.promises,
    "lookup",
    async () => [{ address: "8.8.8.8", family: 4 }] as never
  );
  let enter!: () => void;
  const entered = new Promise<void>((resolve) => {
    enter = resolve;
  });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let registry = 0;
  const versions: string[] = [];
  setSafeOutboundPinnedFetchTestOverride(
    () =>
      (async () => {
        registry++;
        enter();
        await gate;
        return Response.json({ name: "@openai/codex", version: REGISTRY });
      }) as typeof fetch
  );
  globalThis.fetch = async (_url, init) => {
    versions.push(new Headers(init?.headers).get("version") || "");
    return Response.json({ ok: true });
  };
  try {
    const first = new CodexExecutor().execute(syntheticRequest());
    const second = new CodexExecutor().execute(syntheticRequest());
    await entered;
    release();
    await Promise.all([first, second]);
    assert.equal(registry, 1);
    assert.deepEqual(versions.sort(), [REGISTRY, REGISTRY]);
  } finally {
    release();
    globalThis.fetch = oldFetch;
    lookup.mock.restore();
    setSafeOutboundPinnedFetchTestOverride(undefined);
    if (oldWs === undefined) delete process.env.OMNIROUTE_CODEX_WS_ENABLED;
    else process.env.OMNIROUTE_CODEX_WS_ENABLED = oldWs;
    resetVersionState();
  }
});

test("one cancelled caller does not retire the shared refresh for its peer", async () => {
  resetVersionState();
  const oldFetch = globalThis.fetch;
  const oldWs = process.env.OMNIROUTE_CODEX_WS_ENABLED;
  process.env.OMNIROUTE_CODEX_WS_ENABLED = "false";
  const lookup = mock.method(
    dns.promises,
    "lookup",
    async () => [{ address: "8.8.8.8", family: 4 }] as never
  );
  let enter!: () => void;
  const entered = new Promise<void>((resolve) => {
    enter = resolve;
  });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let registry = 0;
  const versions: string[] = [];
  setSafeOutboundPinnedFetchTestOverride(
    () =>
      (async () => {
        registry++;
        enter();
        await gate;
        return Response.json({ name: "@openai/codex", version: REGISTRY });
      }) as typeof fetch
  );
  globalThis.fetch = async (_url, init) => {
    versions.push(new Headers(init?.headers).get("version") || "");
    return Response.json({ ok: true });
  };
  const controller = new AbortController();
  try {
    const first = new CodexExecutor().execute(syntheticRequest({ signal: controller.signal }));
    const second = new CodexExecutor().execute(syntheticRequest());
    await entered;
    controller.abort();
    await assert.rejects(first, { name: "AbortError" });
    assert.deepEqual(versions, []);
    release();
    await second;
    assert.equal(registry, 1);
    assert.deepEqual(versions, [REGISTRY]);
  } finally {
    release();
    globalThis.fetch = oldFetch;
    lookup.mock.restore();
    setSafeOutboundPinnedFetchTestOverride(undefined);
    if (oldWs === undefined) delete process.env.OMNIROUTE_CODEX_WS_ENABLED;
    else process.env.OMNIROUTE_CODEX_WS_ENABLED = oldWs;
    resetVersionState();
  }
});
