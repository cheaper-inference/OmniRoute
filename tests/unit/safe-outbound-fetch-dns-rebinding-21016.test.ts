// Regression tests for #21016: blind SSRF via DNS rebinding on the bypassProxyPatch egress path.
//
// When `guard !== "none"` and `bypassProxyPatch: true` (used by `directHttpsRequest` for NVIDIA
// and Z.AI validation), safeOutboundFetch previously skipped DNS pinning and dropped `connectGuard`,
// falling back to raw unpatched `getOriginalFetch()` with `failClosed: false`. A hostname that
// answered with a public IP during pre-connect validation and rebound to 169.254.169.254 or
// 127.0.0.1 at socket connect time bypassed the guard, and a failing DNS lookup failed open.
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import http from "node:http";
import type { AddressInfo } from "node:net";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { safeOutboundFetch, SafeOutboundFetchError, setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { directHttpsRequest } = await import("../../src/lib/providers/validation/headers.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

type LookupCallback = (...args: unknown[]) => void;
type LookupOptions = { all?: boolean } | undefined;
type CallbackLookup = (
  hostname: string,
  options: LookupOptions | LookupCallback,
  callback?: LookupCallback
) => void;
type PromiseLookup = (hostname: string, options?: LookupOptions) => Promise<unknown>;

const dnsModule = dns as unknown as { lookup: CallbackLookup };
const dnsPromises = dns.promises as unknown as { lookup: PromiseLookup };
const originalCallbackLookup = dnsModule.lookup;
const originalPromisesLookup = dnsPromises.lookup;

const PROXY_ENV_KEYS = [
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "http_proxy",
  "https_proxy",
  "ALL_PROXY",
  "all_proxy",
] as const;

const savedProxyEnv: Record<string, string | undefined> = {};
for (const key of PROXY_ENV_KEYS) {
  savedProxyEnv[key] = process.env[key];
}
const savedAllowPrivate = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
const savedAllowLocal = process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;

let callbackAliases: Record<string, string> = {};
let promiseHandlers: Record<string, () => Promise<Array<{ address: string; family: number }>>> = {};
let callbackLookupHits: string[] = [];

test.before(() => {
  dnsModule.lookup = (hostname, options, callback) => {
    const cb = (typeof options === "function" ? options : callback) as LookupCallback;
    const opts = typeof options === "function" ? {} : options || {};
    const address = callbackAliases[hostname];
    if (!address) return originalCallbackLookup(hostname, options, callback);
    callbackLookupHits.push(hostname);
    const family = address.includes(":") ? 6 : 4;
    process.nextTick(() =>
      opts.all ? cb(null, [{ address, family }]) : cb(null, address, family)
    );
    return undefined;
  };
  dnsPromises.lookup = async (hostname, options) => {
    const handler = promiseHandlers[hostname];
    if (!handler) return originalPromisesLookup(hostname, options);
    const entries = await handler();
    return options?.all ? entries : entries[0];
  };
});

test.beforeEach(() => {
  callbackAliases = {};
  promiseHandlers = {};
  callbackLookupHits = [];
  setSafeOutboundPinnedFetchTestOverride(undefined);
  for (const key of PROXY_ENV_KEYS) {
    delete process.env[key];
  }
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
});

test.afterEach(() => {
  setSafeOutboundPinnedFetchTestOverride(undefined);
});

test.after(() => {
  dnsModule.lookup = originalCallbackLookup;
  dnsPromises.lookup = originalPromisesLookup;
  setSafeOutboundPinnedFetchTestOverride(undefined);
  for (const key of PROXY_ENV_KEYS) {
    if (savedProxyEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedProxyEnv[key];
  }
  if (savedAllowPrivate === undefined) delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  else process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = savedAllowPrivate;
  if (savedAllowLocal === undefined) delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
  else process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = savedAllowLocal;
  resetDbInstance();
});

async function withLoopbackListener<T>(
  run: (port: number, hits: () => number) => Promise<T>,
  bindAddress: "127.0.0.1" | "::1" = "127.0.0.1"
): Promise<T> {
  let count = 0;
  const server = http.createServer((_req, res) => {
    count += 1;
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ secret: "internal" }));
  });
  await new Promise<void>((resolve) => server.listen(0, bindAddress, () => resolve()));
  try {
    return await run((server.address() as AddressInfo).port, () => count);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

async function captureFetchError(promise: Promise<unknown>): Promise<SafeOutboundFetchError> {
  try {
    await promise;
    assert.fail("expected safeOutboundFetch to reject");
  } catch (error) {
    assert.ok(
      error instanceof SafeOutboundFetchError,
      `expected SafeOutboundFetchError, got: ${String(error)}`
    );
    return error;
  }
}

test("bypassProxyPatch with block-metadata pins to the validated IP and skips second DNS lookup (#21016)", async () => {
  const host = "rebind-imds.21016.test";
  // Second lookup (if an unpinned fetch tried to re-resolve) would return IMDS.
  callbackAliases[host] = "169.254.169.254";

  const pinnedTargets: Array<{ address: string; family: number }> = [];
  setSafeOutboundPinnedFetchTestOverride((address, family) => {
    pinnedTargets.push({ address, family });
    return async () => new Response("ok", { status: 200 });
  });

  // Deliberately omit `pinDns` to verify safeOutboundFetch enforces pinning on bypassProxyPatch.
  const response = await safeOutboundFetch(`http://${host}:18080/v1/chat/completions`, {
    method: "POST",
    guard: "block-metadata",
    bypassProxyPatch: true,
    allowRedirect: false,
    retry: false,
    timeoutMs: 800,
    dnsLookup: async () => [{ address: "203.0.113.10", family: 4 }],
  });

  assert.equal(response.status, 200);
  assert.deepEqual(pinnedTargets, [{ address: "203.0.113.10", family: 4 }]);
  assert.deepEqual(
    callbackLookupHits,
    [],
    "pinned socket must never trigger a second DNS lookup that could rebind to IMDS"
  );
});

test("bypassProxyPatch with public-only blocks real-socket DNS rebinding to loopback even when pinDns is false (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const host = "rebind-loopback.21016.test";
    // Second lookup would rebind to the live loopback listener.
    callbackAliases[host] = "127.0.0.1";

    const error = await captureFetchError(
      safeOutboundFetch(`http://${host}:${port}/v1/chat/completions`, {
        method: "POST",
        guard: "public-only",
        bypassProxyPatch: true,
        pinDns: false,
        allowRedirect: false,
        retry: false,
        timeoutMs: 400,
        // First lookup returns unreachable RFC 5737 TEST-NET-3 public address.
        dnsLookup: async () => [{ address: "203.0.113.11", family: 4 }],
      })
    );

    assert.notEqual(error.code, "URL_GUARD_BLOCKED");
    assert.equal(hits(), 0, "rebound loopback listener must never receive the request");
    assert.deepEqual(
      callbackLookupHits,
      [],
      "real pinned undici socket must not re-resolve the hostname"
    );
  });
});

test("bypassProxyPatch still enforces DNS pinning and fail-closed checks when HTTP_PROXY env is set (#21016)", async () => {
  process.env.HTTP_PROXY = "http://127.0.0.1:1";
  process.env.HTTPS_PROXY = "http://127.0.0.1:1";

  const host = "rebind-under-env-proxy.21016.test";
  callbackAliases[host] = "169.254.169.254";

  const pinnedAddresses: string[] = [];
  setSafeOutboundPinnedFetchTestOverride((address) => {
    pinnedAddresses.push(address);
    return async () => new Response("pinned-ok", { status: 200 });
  });

  const response = await safeOutboundFetch(`http://${host}:18080/v1/chat/completions`, {
    method: "POST",
    guard: "block-metadata",
    bypassProxyPatch: true,
    allowRedirect: false,
    retry: false,
    timeoutMs: 800,
    dnsLookup: async () => [{ address: "203.0.113.12", family: 4 }],
  });

  assert.equal(response.status, 200);
  assert.deepEqual(pinnedAddresses, ["203.0.113.12"]);
  assert.deepEqual(callbackLookupHits, []);

  // DNS failure must also fail closed even while HTTP_PROXY is configured.
  const lookupErr = await captureFetchError(
    safeOutboundFetch(`http://${host}:18080/v1/chat/completions`, {
      method: "POST",
      guard: "block-metadata",
      bypassProxyPatch: true,
      allowRedirect: false,
      retry: false,
      timeoutMs: 800,
      dnsLookup: async () => {
        throw new Error("SERVFAIL");
      },
    })
  );
  assert.equal(lookupErr.code, "NETWORK_ERROR");
  assert.equal(lookupErr.isRetryable, false);
  assert.deepEqual(callbackLookupHits, []);
});

test("bypassProxyPatch fails closed on DNS resolution failure when guard is active (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const host = "fail-closed.21016.test";
    callbackAliases[host] = "127.0.0.1";

    for (const guard of ["block-metadata", "public-only"] as const) {
      const errOnThrow = await captureFetchError(
        safeOutboundFetch(`http://${host}:${port}/probe`, {
          method: "POST",
          guard,
          bypassProxyPatch: true,
          allowRedirect: false,
          retry: false,
          timeoutMs: 800,
          dnsLookup: async () => {
            throw new Error("ENOTFOUND");
          },
        })
      );
      assert.equal(errOnThrow.code, "NETWORK_ERROR", `${guard}: throw must fail closed`);
      assert.equal(errOnThrow.isRetryable, false, `${guard}: fail-closed lookup is non-retryable`);

      const errOnEmpty = await captureFetchError(
        safeOutboundFetch(`http://${host}:${port}/probe`, {
          method: "POST",
          guard,
          bypassProxyPatch: true,
          allowRedirect: false,
          retry: false,
          timeoutMs: 800,
          dnsLookup: async () => [],
        })
      );
      assert.equal(errOnEmpty.code, "NETWORK_ERROR", `${guard}: empty answer must fail closed`);
    }

    assert.equal(hits(), 0, "failed DNS lookup must never fall through to unpinned fetch");
    assert.deepEqual(callbackLookupHits, []);
  });
});

test("bypassProxyPatch rejects initial DNS answers containing blocked addresses (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const imdsErr = await captureFetchError(
      safeOutboundFetch(`http://mixed-imds.21016.test:${port}/probe`, {
        method: "POST",
        guard: "block-metadata",
        bypassProxyPatch: true,
        allowRedirect: false,
        retry: false,
        timeoutMs: 800,
        dnsLookup: async () => [
          { address: "93.184.216.34", family: 4 },
          { address: "169.254.169.254", family: 4 },
        ],
      })
    );
    assert.equal(imdsErr.code, "URL_GUARD_BLOCKED");

    const privateErr = await captureFetchError(
      safeOutboundFetch(`http://mixed-private.21016.test:${port}/probe`, {
        method: "POST",
        guard: "public-only",
        bypassProxyPatch: true,
        allowRedirect: false,
        retry: false,
        timeoutMs: 800,
        dnsLookup: async () => [
          { address: "93.184.216.34", family: 4 },
          { address: "127.0.0.1", family: 4 },
        ],
      })
    );
    assert.equal(privateErr.code, "URL_GUARD_BLOCKED");
    assert.equal(hits(), 0);
  });
});

test("bypassProxyPatch with allowRedirect still enforces connect-time guard against DNS rebinding (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const imdsHost = "rebind-redirect-imds.21016.test";
    callbackAliases[imdsHost] = "169.254.169.254";

    for (const guard of ["block-metadata", "public-only"] as const) {
      const error = await captureFetchError(
        safeOutboundFetch(`http://${imdsHost}:18999/probe`, {
          method: "GET",
          guard,
          bypassProxyPatch: true,
          allowRedirect: true,
          retry: false,
          timeoutMs: 800,
          dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
        })
      );
      assert.equal(error.code, "URL_GUARD_BLOCKED", `${guard}: connect guard must block IMDS`);
    }

    const loopbackHost = "rebind-redirect-loopback.21016.test";
    callbackAliases[loopbackHost] = "127.0.0.1";

    const loopbackErr = await captureFetchError(
      safeOutboundFetch(`http://${loopbackHost}:${port}/probe`, {
        method: "GET",
        guard: "public-only",
        bypassProxyPatch: true,
        allowRedirect: true,
        retry: false,
        timeoutMs: 800,
        dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
      })
    );
    assert.equal(loopbackErr.code, "URL_GUARD_BLOCKED");
    assert.equal(hits(), 0);
  });
});

test("directHttpsRequest pins DNS and blocks IMDS / DNS rebinding / DNS failure (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const rebindHost = "direct-rebind.21016.test";
    promiseHandlers[rebindHost] = async () => [{ address: "203.0.113.20", family: 4 }];
    callbackAliases[rebindHost] = "127.0.0.1";

    const pinnedAddresses: string[] = [];
    setSafeOutboundPinnedFetchTestOverride((address) => {
      pinnedAddresses.push(address);
      return async () => new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const okRes = await directHttpsRequest(
      `http://${rebindHost}:${port}/v1/chat/completions`,
      { method: "POST", body: "{}" },
      1000
    );
    assert.equal(okRes.status, 200);
    assert.deepEqual(pinnedAddresses, ["203.0.113.20"]);
    assert.equal(hits(), 0, "directHttpsRequest must not reach rebound loopback listener");
    assert.deepEqual(callbackLookupHits, []);

    // Metadata resolution is blocked before any connection.
    const metadataHost = "direct-imds.21016.test";
    promiseHandlers[metadataHost] = async () => [{ address: "169.254.169.254", family: 4 }];
    const blockedErr = await captureFetchError(
      directHttpsRequest(`http://${metadataHost}/latest/meta-data/`, { method: "POST" }, 1000)
    );
    assert.equal(blockedErr.code, "URL_GUARD_BLOCKED");

    // Failed DNS lookup fails closed instead of falling through to unpinned fetch.
    const brokenHost = "direct-failclosed.21016.test";
    promiseHandlers[brokenHost] = async () => {
      throw new Error("EAI_AGAIN");
    };
    callbackAliases[brokenHost] = "127.0.0.1";
    const failClosedErr = await captureFetchError(
      directHttpsRequest(
        `http://${brokenHost}:${port}/v1/chat/completions`,
        { method: "POST" },
        1000
      )
    );
    assert.equal(failClosedErr.code, "NETWORK_ERROR");
    assert.equal(hits(), 0);
  });
});

test("nvidia and zai provider validation defeat DNS rebinding and fail closed on lookup errors (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const rebindHost = "provider-rebind.21016.test";
    promiseHandlers[rebindHost] = async () => [{ address: "203.0.113.25", family: 4 }];
    callbackAliases[rebindHost] = "127.0.0.1";

    const pinnedAddresses: string[] = [];
    setSafeOutboundPinnedFetchTestOverride((address) => {
      pinnedAddresses.push(address);
      return async () => new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });
    });

    const nvidiaRebind = await validateProviderApiKey({
      provider: "nvidia",
      apiKey: "nv-key",
      providerSpecificData: { baseUrl: `http://${rebindHost}:${port}/v1` },
    });
    assert.equal(nvidiaRebind.valid, false);
    assert.equal(nvidiaRebind.error, "Invalid API key");

    const zaiRebind = await validateProviderApiKey({
      provider: "zai",
      apiKey: "zai-key",
      providerSpecificData: { baseUrl: `http://${rebindHost}:${port}` },
    });
    assert.equal(zaiRebind.valid, false);
    assert.equal(zaiRebind.error, "Invalid API key");

    assert.deepEqual(pinnedAddresses, ["203.0.113.25", "203.0.113.25"]);
    assert.equal(hits(), 0, "rebound loopback server must never receive NVIDIA/Z.AI probes");
    assert.deepEqual(callbackLookupHits, []);

    // Metadata DNS resolution must be rejected for both validators.
    setSafeOutboundPinnedFetchTestOverride(undefined);
    const imdsHost = "provider-imds.21016.test";
    promiseHandlers[imdsHost] = async () => [{ address: "169.254.169.254", family: 4 }];

    const nvidiaImds = await validateProviderApiKey({
      provider: "nvidia",
      apiKey: "nv-key",
      providerSpecificData: { baseUrl: `http://${imdsHost}/v1` },
    });
    assert.equal(nvidiaImds.valid, false);

    const zaiImds = await validateProviderApiKey({
      provider: "zai",
      apiKey: "zai-key",
      providerSpecificData: { baseUrl: `http://${imdsHost}` },
    });
    assert.equal(zaiImds.valid, false);

    // DNS lookup failure must fail closed rather than falling back to unpinned fetch.
    const nxHost = "provider-nxdomain.21016.test";
    promiseHandlers[nxHost] = async () => {
      throw new Error("ENOTFOUND");
    };
    callbackAliases[nxHost] = "127.0.0.1";

    const nvidiaNx = await validateProviderApiKey({
      provider: "nvidia",
      apiKey: "nv-key",
      providerSpecificData: { baseUrl: `http://${nxHost}:${port}/v1` },
    });
    assert.equal(nvidiaNx.valid, false);

    const zaiNx = await validateProviderApiKey({
      provider: "zai",
      apiKey: "zai-key",
      providerSpecificData: { baseUrl: `http://${nxHost}:${port}` },
    });
    assert.equal(zaiNx.valid, false);
    assert.equal(hits(), 0);
  });
});

test("guard: none callers with bypassProxyPatch (e.g. selectorClient) remain unaffected (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const host = "selector-host.21016.test";
    callbackAliases[host] = "127.0.0.1";

    let preLookupCalled = false;
    let pinnedOverrideCalled = false;
    setSafeOutboundPinnedFetchTestOverride(() => {
      pinnedOverrideCalled = true;
      return async () => new Response("unexpected", { status: 500 });
    });

    const literalRes = await safeOutboundFetch(`http://127.0.0.1:${port}/proxies`, {
      method: "GET",
      guard: "none",
      bypassProxyPatch: true,
      allowRedirect: false,
      retry: false,
      timeoutMs: 1000,
      dnsLookup: async () => {
        preLookupCalled = true;
        throw new Error("must not run pre-connect DNS lookup when guard is none");
      },
    });
    const hostRes = await safeOutboundFetch(`http://${host}:${port}/proxies`, {
      method: "GET",
      guard: "none",
      bypassProxyPatch: true,
      allowRedirect: false,
      retry: false,
      timeoutMs: 1000,
      dnsLookup: async () => {
        preLookupCalled = true;
        throw new Error("must not run pre-connect DNS lookup when guard is none");
      },
    });

    assert.equal(literalRes.status, 200);
    assert.equal(hostRes.status, 200);
    assert.equal(hits(), 2);
    assert.equal(preLookupCalled, false);
    assert.equal(pinnedOverrideCalled, false);
  });
});

test("pinned bypassProxyPatch preserves IPv4-first preference and falls back to ::1-only listener without re-querying DNS (#21016)", async () => {
  await withLoopbackListener(async (port, hits) => {
    const dualHost = "localhost-v6-only.21016.test";
    // If the socket ever re-queried DNS, it would hit IMDS instead of the checked addresses.
    callbackAliases[dualHost] = "169.254.169.254";

    // Both lookup orders must preserve IPv4-first preference and fall back to ::1 cleanly.
    const lookupOrders = [
      [
        { address: "127.0.0.1", family: 4 },
        { address: "::1", family: 6 },
      ],
      [
        { address: "::1", family: 6 },
        { address: "127.0.0.1", family: 4 },
      ],
    ];

    for (const answers of lookupOrders) {
      const response = await safeOutboundFetch(`http://${dualHost}:${port}/v1/chat/completions`, {
        method: "POST",
        guard: "block-metadata",
        bypassProxyPatch: true,
        allowRedirect: false,
        retry: false,
        timeoutMs: 2000,
        dnsLookup: async () => answers,
      });
      assert.equal(response.status, 200);
    }

    // Verify directHttpsRequest (used by NVIDIA NIM / Z.AI validation) also succeeds against ::1-only.
    promiseHandlers[dualHost] = async () => [
      { address: "127.0.0.1", family: 4 },
      { address: "::1", family: 6 },
    ];
    const directRes = await directHttpsRequest(
      `http://${dualHost}:${port}/v1/chat/completions`,
      { method: "POST", body: "{}" },
      2000
    );
    assert.equal(directRes.status, 200);
    assert.equal(hits(), 3, "all three requests must fall back to the ::1-only listener");
    assert.deepEqual(
      callbackLookupHits,
      [],
      "fallback across validated addresses must never trigger a second DNS lookup"
    );

    // Verify IPv4-first ordering in the pinned address list handed to the pinned fetch factory.
    const recordedPins: Array<{
      address: string;
      family: number;
      addresses?: ReadonlyArray<{ address: string; family: number }>;
    }> = [];
    setSafeOutboundPinnedFetchTestOverride((address, family, addresses) => {
      recordedPins.push({ address, family, addresses });
      return async () => new Response("ok", { status: 200 });
    });
    const orderRes = await safeOutboundFetch(`http://${dualHost}:${port}/v1/chat/completions`, {
      method: "POST",
      guard: "block-metadata",
      bypassProxyPatch: true,
      allowRedirect: false,
      retry: false,
      timeoutMs: 2000,
      dnsLookup: async () => [
        { address: "::1", family: 6 },
        { address: "127.0.0.1", family: 4 },
        { address: "::1", family: 6 },
      ],
    });
    assert.equal(orderRes.status, 200);
    assert.deepEqual(recordedPins, [
      {
        address: "127.0.0.1",
        family: 4,
        addresses: [
          { address: "127.0.0.1", family: 4 },
          { address: "::1", family: 6 },
        ],
      },
    ]);

    // A blocked address alongside ::1 must still reject the entire hostname before connect.
    setSafeOutboundPinnedFetchTestOverride(undefined);
    const blockedErr = await captureFetchError(
      safeOutboundFetch(`http://${dualHost}:${port}/v1/chat/completions`, {
        method: "POST",
        guard: "block-metadata",
        bypassProxyPatch: true,
        allowRedirect: false,
        retry: false,
        timeoutMs: 2000,
        dnsLookup: async () => [
          { address: "169.254.169.254", family: 4 },
          { address: "::1", family: 6 },
        ],
      })
    );
    assert.equal(blockedErr.code, "URL_GUARD_BLOCKED");
    assert.equal(hits(), 3, "blocked multi-address answer must never reach the ::1 listener");
  }, "::1");
});
