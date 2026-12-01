// Muse Code reports subscription usage on every Responses stream (`response.subscription_usage`,
// after `response.completed`). The provider request path must pass the stream through unchanged
// and keep the reading on the connection; the usage fetcher must report it as session/weekly
// windows.
import test from "node:test";
import assert from "node:assert/strict";

const usageModule = await import("../../open-sse/services/museSubscriptionUsage.ts");
const {
  MUSE_SUBSCRIPTION_USAGE_EVENT,
  parseMuseSubscriptionUsageEvent,
  tapMuseSubscriptionUsage,
  readStoredMuseSubscriptionUsage,
  museUsageQuotas,
  observeMuseSubscriptionUsage,
} = usageModule;
const { getMuseUsage } = await import("../../open-sse/services/usage/museCode.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");

// Shape recorded from the Muse Code client's own traffic; values are synthetic.
const SESSION_RESET = 4_102_444_800; // 2100-01-01T00:00:00Z
const WEEKLY_RESET = SESSION_RESET + 3 * 24 * 3600;
const frame = {
  subscription: {
    tier: "synthetic-tier",
    weekly: { resets_at: WEEKLY_RESET, used_percent: 4 },
    window: { resets_at: SESSION_RESET, used_percent: 6, window_duration_mins: 300 },
  },
  type: MUSE_SUBSCRIPTION_USAGE_EVENT,
};

function sse(events: Array<{ event: string; data: unknown }>): string {
  return events
    .map(({ event, data }) => `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
    .join("");
}

const museStream = sse([
  { event: "response.created", data: { type: "response.created", response: { id: "resp_1" } } },
  {
    event: "response.output_text.delta",
    data: { type: "response.output_text.delta", delta: "ok" },
  },
  {
    event: "response.completed",
    data: { type: "response.completed", response: { id: "resp_1", status: "completed" } },
  },
  { event: MUSE_SUBSCRIPTION_USAGE_EVENT, data: frame },
]);

function sseResponse(text: string, chunkSize = text.length): Response {
  const bytes = new TextEncoder().encode(text);
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (let i = 0; i < bytes.length; i += chunkSize) {
        controller.enqueue(bytes.slice(i, i + chunkSize));
      }
      controller.close();
    },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
}

test("parses a subscription usage frame into session and weekly windows", () => {
  const observedAt = new Date("2099-12-31T22:00:00.000Z");
  assert.deepEqual(parseMuseSubscriptionUsageEvent(frame, observedAt), {
    tierId: "synthetic-tier",
    window: {
      usedPercent: 6,
      resetAt: "2100-01-01T00:00:00.000Z",
      windowSeconds: 18_000,
    },
    weekly: {
      usedPercent: 4,
      resetAt: "2100-01-04T00:00:00.000Z",
      windowSeconds: 604_800,
    },
    observedAt: "2099-12-31T22:00:00.000Z",
  });
});

test("ignores other events and out-of-domain windows instead of clamping them", () => {
  assert.equal(parseMuseSubscriptionUsageEvent({ ...frame, type: "response.completed" }), null);
  assert.equal(parseMuseSubscriptionUsageEvent(null), null);
  const bad = (window: unknown, weekly: unknown) =>
    parseMuseSubscriptionUsageEvent({
      type: MUSE_SUBSCRIPTION_USAGE_EVENT,
      subscription: { window, weekly },
    });
  assert.equal(
    bad({ used_percent: 101, resets_at: SESSION_RESET, window_duration_mins: 300 }, null),
    null
  );
  assert.equal(
    bad({ used_percent: -1, resets_at: SESSION_RESET, window_duration_mins: 300 }, null),
    null
  );
  assert.equal(bad({ used_percent: 5, window_duration_mins: 300 }, null), null);
  assert.equal(bad({ used_percent: 5, resets_at: SESSION_RESET }, null), null, "no duration");
  assert.equal(
    bad({ used_percent: 5, resets_at: 1e16, window_duration_mins: 300 }, null),
    null,
    "a reset beyond the Date range has no instant to report"
  );
  const weeklyOnly = bad(null, { used_percent: 7, resets_at: WEEKLY_RESET });
  assert.equal(weeklyOnly?.window, undefined);
  assert.equal(weeklyOnly?.weekly?.usedPercent, 7);
});

test("the tap passes the stream through byte for byte at every chunk boundary", async () => {
  for (const chunkSize of [1, 2, 7, 64, museStream.length]) {
    const crlf = museStream.replace(/\n/g, "\r\n");
    const readings: unknown[] = [];
    const tapped = tapMuseSubscriptionUsage(sseResponse(crlf, chunkSize), (u) => {
      readings.push(u);
    });
    assert.equal(await tapped.text(), crlf, `CRLF, chunk size ${chunkSize}`);
    assert.equal(readings.length, 1, `CRLF: one reading at chunk size ${chunkSize}`);
  }
  for (const chunkSize of [1, 2, 7, 64, museStream.length]) {
    const readings: unknown[] = [];
    const tapped = tapMuseSubscriptionUsage(sseResponse(museStream, chunkSize), (usage) => {
      readings.push(usage);
    });
    assert.equal(await tapped.text(), museStream, `chunk size ${chunkSize}`);
    assert.equal(readings.length, 1, `one reading at chunk size ${chunkSize}`);
    assert.equal((readings[0] as { window: { usedPercent: number } }).window.usedPercent, 6);
  }
});

test("the tap reports nothing for a stream without a usage frame, and leaves non-SSE alone", async () => {
  const readings: unknown[] = [];
  const plain = sse([{ event: "response.completed", data: { type: "response.completed" } }]);
  assert.equal(
    await tapMuseSubscriptionUsage(sseResponse(plain), (u) => void readings.push(u)).text(),
    plain
  );
  assert.deepEqual(readings, []);
  const json = new Response('{"ok":true}', { headers: { "content-type": "application/json" } });
  assert.equal(
    tapMuseSubscriptionUsage(json, () => assert.fail("not SSE")),
    json
  );
});

test("an out-of-range frame or an oversized block never breaks the stream", async () => {
  const outOfRange = sse([
    {
      event: MUSE_SUBSCRIPTION_USAGE_EVENT,
      data: {
        type: MUSE_SUBSCRIPTION_USAGE_EVENT,
        subscription: { window: { used_percent: 5, resets_at: 1e16, window_duration_mins: 300 } },
      },
    },
  ]);
  const ignored: unknown[] = [];
  const first = tapMuseSubscriptionUsage(sseResponse(outOfRange, 5), (u) => void ignored.push(u));
  assert.equal(await first.text(), outOfRange);
  assert.deepEqual(ignored, []);

  // 3 MiB without a blank line, then the usage frame: the block is dropped, the frame still read.
  const oversized = `data: ${"x".repeat(3 * 1024 * 1024)}\n\n` + museStream;
  const readings: Array<{ window?: { usedPercent: number } }> = [];
  const second = tapMuseSubscriptionUsage(sseResponse(oversized, 64 * 1024), (u) => {
    readings.push(u);
  });
  assert.equal(await second.text(), oversized);
  assert.equal(readings.length, 1);
  assert.equal(readings[0].window?.usedPercent, 6);
});

test("an oversized block cannot turn its tail into a subscription reading", async () => {
  const prefix = `data: ${"x".repeat(1024 * 1024 + 32)}`;
  // These are two data fields in ONE oversized event, not a fresh usage event.
  const forgedTail = `\ndata: ${JSON.stringify(frame)}\n\n`;
  const bytes = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.encode(prefix));
      controller.enqueue(bytes.encode(forgedTail));
      controller.close();
    },
  });
  const readings: unknown[] = [];
  const response = new Response(body, { headers: { "content-type": "text/event-stream" } });
  const output = await tapMuseSubscriptionUsage(
    response,
    (usage) => void readings.push(usage)
  ).text();
  assert.equal(output, prefix + forgedTail);
  assert.deepEqual(readings, [], "a discarded block stays discarded through its terminator");
});

test("oversized blocks resynchronize at CRLF boundaries without recording their tails", async () => {
  const encoder = new TextEncoder();
  const prefix = `data: ${"x".repeat(1024 * 1024 + 32)}`;
  const forgedTail = `\r\ndata: ${JSON.stringify(frame)}`;
  const valid = museStream.replace(/\n/g, "\r\n");
  for (const separator of [
    ["\r", "\n", "\r", "\n"],
    ["\r\n", "\r\n"],
    ["\r\n\r", "\n"],
  ]) {
    const chunks = [prefix, forgedTail, ...separator, valid];
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
        controller.close();
      },
    });
    const readings: unknown[] = [];
    const tapped = tapMuseSubscriptionUsage(
      new Response(body, { headers: { "content-type": "text/event-stream" } }),
      (usage) => void readings.push(usage)
    );
    assert.equal(await tapped.text(), chunks.join(""));
    assert.equal(readings.length, 1, "only the next complete event contributes usage");
  }
});

test("window duration overflow and invalid stored observation times are not quota evidence", () => {
  assert.equal(
    parseMuseSubscriptionUsageEvent({
      type: MUSE_SUBSCRIPTION_USAGE_EVENT,
      subscription: {
        window: { used_percent: 5, resets_at: SESSION_RESET, window_duration_mins: 1e308 },
      },
    }),
    null
  );
  const reading = parseMuseSubscriptionUsageEvent(frame);
  assert.ok(reading);
  assert.equal(readStoredMuseSubscriptionUsage({ ...reading, observedAt: "invalid" }), null);
});

test("a failing usage recorder never breaks the stream", async () => {
  const unhandled: unknown[] = [];
  const onUnhandled = (reason: unknown) => unhandled.push(reason);
  process.on("unhandledRejection", onUnhandled);
  try {
    const throwing = tapMuseSubscriptionUsage(sseResponse(museStream, 5), () => {
      throw new Error("store down");
    });
    assert.equal(await throwing.text(), museStream);
    const rejecting = tapMuseSubscriptionUsage(sseResponse(museStream, 5), async () => {
      throw new Error("store down");
    });
    assert.equal(await rejecting.text(), museStream);
    await new Promise((resolve) => setTimeout(resolve, 0));
  } finally {
    process.off("unhandledRejection", onUnhandled);
  }
  assert.deepEqual(unhandled, []);
});

test("the usage fetcher reports a stored reading as session and weekly windows", async () => {
  const stored = parseMuseSubscriptionUsageEvent(frame, new Date("2099-12-31T22:00:00.000Z"));
  const result = await getMuseUsage(undefined, {
    subsTierName: "Synthetic tier",
    isSubsActive: true,
    subscriptionUsage: stored,
  });
  const quotas = result.quotas as Record<string, Record<string, unknown>>;
  assert.deepEqual(Object.keys(quotas).sort(), ["session", "weekly"]);
  assert.equal(quotas.session.used, 6);
  assert.equal(quotas.session.total, 100);
  assert.equal(quotas.session.remainingPercentage, 94);
  assert.equal(quotas.session.resetAt, "2100-01-01T00:00:00.000Z");
  assert.equal(quotas.session.windowSeconds, 18_000);
  assert.equal(quotas.session.fractionReported, true);
  assert.equal(quotas.session.displayName, "Session (5h)");
  assert.equal(quotas.weekly.used, 4);
  assert.equal(quotas.weekly.resetAt, "2100-01-04T00:00:00.000Z");
  assert.equal(result.resetAt, "2100-01-01T00:00:00.000Z");
  assert.equal(result.plan, "Synthetic tier");
  assert.match(String(result.message), /Synthetic tier \(active\)/);
});

test("a window that has reset since the reading no longer reports its old fraction", () => {
  const stored = parseMuseSubscriptionUsageEvent(frame);
  assert.ok(stored);
  const afterSessionReset = Date.parse("2100-01-02T00:00:00.000Z");
  const quotas = museUsageQuotas(stored, afterSessionReset);
  assert.equal(quotas.session.used, 0);
  assert.equal(quotas.session.resetAt, null);
  assert.equal(quotas.session.fractionReported, false);
  assert.equal(quotas.weekly.used, 4, "the weekly window has not reset yet");
  assert.equal(quotas.weekly.fractionReported, true);
});

test("a malformed stored reading is treated as no reading", async () => {
  assert.equal(
    readStoredMuseSubscriptionUsage({ observedAt: "x", window: { usedPercent: 500 } }),
    null
  );
  const result = await getMuseUsage(undefined, { subscriptionUsage: { window: "nope" } });
  assert.equal("quotas" in result, false);
  assert.match(String(result.message), /first request/);
});

test("only Muse Code responses from a real (non-probe) connection are observed", async () => {
  const untouched = sseResponse(museStream);
  const notProbe = async () => false;
  for (const input of [
    { provider: "openai", connectionId: "c1", isProbe: notProbe },
    { provider: "muse-code", connectionId: null, isProbe: notProbe },
    { provider: "muse-code", connectionId: "c1", isProbe: async () => true },
  ]) {
    assert.equal(
      await observeMuseSubscriptionUsage({ ...input, response: untouched }),
      untouched,
      JSON.stringify({ ...input, isProbe: undefined })
    );
  }
  const observed = await observeMuseSubscriptionUsage({
    provider: "muse-code",
    connectionId: "c1",
    response: sseResponse(museStream),
    isProbe: notProbe,
  });
  assert.equal(await observed.text(), museStream);
});

async function storedUsageOf(connectionId: string): Promise<unknown> {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const row = (await providers.getProviderConnectionById(connectionId)) as {
      providerSpecificData?: Record<string, unknown>;
    } | null;
    if (row?.providerSpecificData?.subscriptionUsage)
      return row.providerSpecificData.subscriptionUsage;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  return undefined;
}

test("a Muse Code request through the chat core keeps the reading on its connection", async () => {
  core.resetDbInstance();
  const connection = (await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "Muse fixture",
    accessToken: "fixture-inference-key",
    providerSpecificData: { subsTierName: "Synthetic tier" },
  })) as { id: string };
  const body = { model: "muse-spark-1.3-contributor", input: "hi", stream: true };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => sseResponse(museStream, 3)) as typeof fetch;
  try {
    const result = (await handleChatCore({
      body,
      modelInfo: {
        provider: "muse-code",
        model: "muse-spark-1.3-contributor",
        extendedContext: false,
      },
      credentials: {
        accessToken: "fixture-inference-key",
        connectionId: connection.id,
        providerSpecificData: { subsTierName: "Synthetic tier" },
      },
      clientRawRequest: {
        endpoint: "/v1/responses",
        body,
        headers: new Headers({ accept: "text/event-stream" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      log: { debug() {}, info() {}, warn() {}, error() {} },
    })) as { success: boolean; response?: Response; error?: string };
    assert.equal(result.success, true, result.error);
    assert.ok(result.response);
    await result.response.text();
  } finally {
    globalThis.fetch = originalFetch;
  }
  const reading = readStoredMuseSubscriptionUsage(await storedUsageOf(connection.id));
  assert.ok(reading, "the reading was stored on the connection");
  assert.equal(reading.tierId, "synthetic-tier");
  assert.equal(reading.window?.usedPercent, 6);
  assert.equal(reading.weekly?.usedPercent, 4);
  const row = (await providers.getProviderConnectionById(connection.id)) as {
    providerSpecificData: Record<string, unknown>;
  };
  assert.equal(row.providerSpecificData.subsTierName, "Synthetic tier", "other keys are kept");
  // The chat core logs the call in the background; close the database only after it is saved.
  assert.equal(await waitForCallLogSaves(10_000), true);
  core.resetDbInstance();
});

test("a valid oversized quota event must not leave an older reading current", async () => {
  const old = JSON.stringify({
    type: "response.subscription_usage",
    subscription: { weekly: { used_percent: 17, resets_at: 4102444800 } },
  });
  const recent = JSON.stringify({
    type: "response.subscription_usage",
    subscription: { weekly: { used_percent: 22, resets_at: 4102444800 } },
    padding: "x".repeat(3 * 1024 * 1024),
  });
  const wire = `data: ${old}\n\ndata: ${recent}\n\n`;
  const seen: number[] = [];
  const response = tapMuseSubscriptionUsage(sseResponse(wire), (usage) => {
    seen.push(usage.weekly!.usedPercent);
  });
  assert.equal(await response.text(), wire);
  assert.deepEqual(seen, [22], "a complete valid newer frame must replace stale usage");
});

test("valid 17 MiB quota frame updates the prior reading", async () => {
  const previous = JSON.stringify({
    type: "response.subscription_usage",
    subscription: { weekly: { used_percent: 17, resets_at: 4102444800 } },
  });
  const newer = JSON.stringify({
    type: "response.subscription_usage",
    subscription: { weekly: { used_percent: 22, resets_at: 4102444800 } },
    padding: "x".repeat(17 * 1024 * 1024),
  });
  const wire = `data: ${previous}\n\ndata: ${newer}\n\n`;
  const readings: number[] = [];
  const response = tapMuseSubscriptionUsage(sseResponse(wire), (u) => {
    if (u.weekly) readings.push(u.weekly.usedPercent);
  });
  assert.equal(await response.text(), wire);
  assert.deepEqual(readings, [22]);
});

test("stream-only exhausted quota is advisory to generic hard preflight", async () => {
  const { convertUsageToQuotaInfo } =
    await import("../../open-sse/services/genericQuotaFetcher.ts");
  const usage = await getMuseUsage(undefined, {
    subscriptionUsage: {
      observedAt: "2025-01-01T00:00:00Z",
      weekly: { usedPercent: 100, resetAt: "2100-01-01T00:00:00Z", windowSeconds: 604800 },
    },
  });
  assert.equal((usage.quotas as Record<string, { used: number }>).weekly.used, 100);
  assert.equal(usage.source, "stream");
  assert.equal(convertUsageToQuotaInfo(usage, { provider: "muse-code" }), null);
});

test("unknown Muse cached quota cannot exclude but a real 429 still does", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const id = "synthetic-muse-cache-boundary";
  q.setQuotaCache(id, "muse-code", {
    weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" },
  });
  assert.equal(q.isQuotaExhaustedForRequest(id, "muse-code"), false);
  assert.equal(q.getQuotaWindowStatus(id, "weekly")?.reachedThreshold ?? false, false);
  q.markAccountExhaustedFrom429(id, "muse-code");
  assert.equal(q.isQuotaExhaustedForRequest(id, "muse-code"), true);
  q.__clearForTests();
});

test("actual credential selection ignores an untrusted Muse quota snapshot", async () => {
  const auth = await import("../../src/sse/services/auth.ts");
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic quota selection",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  q.setQuotaCache(c.id, "muse-code", {
    weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" },
  });
  const selected = await auth.getProviderCredentials(
    "muse-code",
    null,
    [c.id],
    "muse-spark-1.3-contributor"
  );
  assert.equal(selected?.connectionId, c.id);
  assert.notEqual(selected?.allRateLimited, true);
  q.__clearForTests();
});

test("trusted console quota blocks before and after native snapshot hydration", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic console snapshot",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  q.setQuotaCache(
    c.id,
    "muse-code",
    { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } },
    {},
    { source: "console" }
  );
  assert.equal(
    q.isQuotaExhaustedForRequest(c.id, "muse-code"),
    true,
    "console cache is authoritative"
  );
  q.__clearForTests();
  assert.equal(
    q.isQuotaExhaustedForRequest(c.id, "muse-code"),
    true,
    "console snapshot survives restart"
  );
  q.__clearForTests();
});

test("new untrusted Muse snapshot supersedes an older trusted console window", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic provenance downgrade",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const quota = { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } };
  q.setQuotaCache(c.id, "muse-code", quota, {}, { source: "console" });
  assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), true);
  q.setQuotaCache(c.id, "muse-code", quota);
  assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), false);
  q.__clearForTests();
  assert.equal(
    q.isQuotaExhaustedForRequest(c.id, "muse-code"),
    false,
    "restart must not revive older console authority"
  );
  q.__clearForTests();
});

test("reset-aware combo includes untagged Muse snapshots but excludes trusted console exhaustion", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  const policy = await import("../../open-sse/services/quotaPreflight.ts");
  const combo = await import("../../open-sse/services/combo/quotaStrategies.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "combo synthetic",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  policy.registerQuotaFetcher("muse-code", async () => null);
  const target = {
    provider: "muse-code",
    providerId: "muse-code",
    modelStr: "muse-code/muse-spark-1.3-contributor",
    executionKey: "synthetic",
    connectionId: c.id,
  };
  const quotas = { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } };
  q.setQuotaCache(c.id, "muse-code", quotas);
  q.__clearForTests();
  const first = await combo.expandTargetsByQuotaAwareConnections([target], "test", {}, [c.id]);
  assert.ok(
    first.expandedTargets.some((x) => x.connectionId === c.id),
    "untrusted snapshot cannot exclude"
  );
  q.setQuotaCache(c.id, "muse-code", quotas, {}, { source: "console" });
  q.__clearForTests();
  const second = await combo.expandTargetsByQuotaAwareConnections([target], "test", {}, [c.id]);
  assert.equal(
    second.expandedTargets.length,
    0,
    "trusted console snapshot excludes exhausted account"
  );
  q.__clearForTests();
});

test("partial trusted console refresh cannot revive an omitted stale console window on restart", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "mixed provenance",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const old = { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } };
  q.setQuotaCache(c.id, "muse-code", old, {}, { source: "console" });
  q.setQuotaCache(
    c.id,
    "muse-code",
    { session: { remainingPercentage: 80, resetAt: "2100-01-01T00:00:00Z" } },
    {},
    { source: "console" }
  );
  assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), false);
  q.__clearForTests();
  assert.equal(
    q.isQuotaExhaustedForRequest(c.id, "muse-code"),
    false,
    "old omitted weekly snapshot cannot be revived by a newer partial source"
  );
  q.__clearForTests();
});

test("untrusted replacement does not resurrect omitted console windows on restart", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "mixed untrusted",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  q.setQuotaCache(
    c.id,
    "muse-code",
    { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } },
    {},
    { source: "console" }
  );
  q.setQuotaCache(c.id, "muse-code", {
    session: { remainingPercentage: 80, resetAt: "2100-01-01T00:00:00Z" },
  });
  assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), false);
  q.__clearForTests();
  assert.equal(
    q.isQuotaExhaustedForRequest(c.id, "muse-code"),
    false,
    "stale trusted weekly must not survive a later untrusted revision"
  );
  q.__clearForTests();
});

test("providerLimits propagates console source through cache and SQLite hydration", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  const limits = await import("../../src/lib/usage/providerLimits.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic limits",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { museConsoleSession: "synthetic" },
  });
  const original = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (!url.startsWith("https://dev.meta.ai/api/portal/")) throw new Error("unexpected network");
    return Response.json(
      url.endsWith("/teams")
        ? { teams: [{ team_id: "synthetic" }] }
        : {
            subscription_quota: {
              window_weighted_used: 100,
              window_weighted_limit: 100,
              window_resets_at: 4102444800,
              weekly_weighted_used: 100,
              weekly_weighted_limit: 100,
              weekly_resets_at: 4102444800,
            },
          }
    );
  };
  try {
    const result = await limits.fetchLiveProviderLimits(c.id);
    assert.equal(result.usage.source, "console");
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), true);
    q.__clearForTests();
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), true);
  } finally {
    globalThis.fetch = original;
    q.__clearForTests();
  }
});

test("native background refresh records console authority and hydrates it", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  q.stopBackgroundRefresh();
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "background synthetic",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { museConsoleSession: "synthetic" },
  });
  q.setQuotaCache(c.id, "muse-code", {
    weekly: { remainingPercentage: 80, resetAt: "2100-01-01T00:00:00Z" },
  });
  q.getQuotaCache(c.id)!.fetchedAt = Date.now() - 360000;
  const oldFetch = globalThis.fetch,
    oldInterval = globalThis.setInterval;
  let tick: (() => Promise<void>) | undefined;
  globalThis.setInterval = ((fn: () => Promise<void>) => {
    tick = fn;
    return { unref() {} } as unknown as ReturnType<typeof setInterval>;
  }) as typeof setInterval;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (!url.startsWith("https://dev.meta.ai/api/portal/")) throw Error("unexpected network");
    return Response.json(
      url.endsWith("/teams")
        ? { teams: [{ team_id: "synthetic" }] }
        : {
            subscription_quota: {
              window_weighted_used: 100,
              window_weighted_limit: 100,
              window_resets_at: 4102444800,
              weekly_weighted_used: 100,
              weekly_weighted_limit: 100,
              weekly_resets_at: 4102444800,
            },
          }
    );
  };
  try {
    q.startBackgroundRefresh();
    assert.ok(tick);
    await tick();
    assert.equal(q.getQuotaCache(c.id)?.museConsoleAuthority, true);
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), true);
    q.__clearForTests();
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), true);
  } finally {
    q.stopBackgroundRefresh();
    globalThis.fetch = oldFetch;
    globalThis.setInterval = oldInterval;
    q.__clearForTests();
  }
});

test("overlapping console fetches do not allow older completion to overwrite newer quota", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  const limits = await import("../../src/lib/usage/providerLimits.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "race synthetic",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { museConsoleSession: "synthetic" },
  });
  const oldFetch = globalThis.fetch;
  let release!: () => void, entered!: () => void;
  const gate = new Promise<void>((r) => (release = r)),
    started = new Promise<void>((r) => (entered = r));
  let quotaCalls = 0;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (!url.startsWith("https://dev.meta.ai/api/portal/")) throw Error("unexpected network");
    if (url.endsWith("/teams")) return Response.json({ teams: [{ team_id: "synthetic" }] });
    const n = ++quotaCalls;
    if (n === 1) {
      entered();
      await gate;
    }
    const used = n === 1 ? 100 : 0;
    return Response.json({
      subscription_quota: {
        window_weighted_used: used,
        window_weighted_limit: 100,
        window_resets_at: 4102444800,
        weekly_weighted_used: used,
        weekly_weighted_limit: 100,
        weekly_resets_at: 4102444800,
      },
    });
  };
  try {
    const old = limits.fetchLiveProviderLimits(c.id);
    await started;
    await limits.fetchLiveProviderLimits(c.id);
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), false);
    release();
    await old;
    assert.equal(
      q.isQuotaExhaustedForRequest(c.id, "muse-code"),
      false,
      "older console result cannot overwrite newer console result"
    );
    q.__clearForTests();
    assert.equal(q.isQuotaExhaustedForRequest(c.id, "muse-code"), false);
  } finally {
    release();
    globalThis.fetch = oldFetch;
    q.__clearForTests();
  }
});

test("overlapping stream and console keep per-snapshot provenance across a fresh process", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  const limits = await import("../../src/lib/usage/providerLimits.ts");
  const { spawnSync } = await import("node:child_process");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic mixed overlap",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      museConsoleSession: "synthetic",
      subscriptionUsage: {
        observedAt: "2025-01-01T00:00:00Z",
        weekly: { usedPercent: 100, resetAt: "2100-01-01T00:00:00Z", windowSeconds: 604800 },
      },
    },
  });
  const oldFetch = globalThis.fetch;
  let release!: () => void, entered!: () => void;
  const gate = new Promise<void>((r) => (release = r)),
    started = new Promise<void>((r) => (entered = r));
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (!url.startsWith("https://dev.meta.ai/api/portal/")) throw Error("unexpected network");
    if (url.endsWith("/teams")) return Response.json({ teams: [{ team_id: "synthetic" }] });
    entered();
    await gate;
    return Response.json({
      subscription_quota: {
        window_weighted_used: 100,
        window_weighted_limit: 100,
        window_resets_at: 4102444800,
        weekly_weighted_used: 100,
        weekly_weighted_limit: 100,
        weekly_resets_at: 4102444800,
      },
    });
  };
  try {
    const consoleCall = limits.fetchLiveProviderLimits(c.id);
    await started;
    await providers.updateProviderConnection(c.id, {
      providerSpecificData: {
        museConsoleSession: null,
        subscriptionUsage: {
          observedAt: "2025-01-01T00:00:00Z",
          weekly: { usedPercent: 100, resetAt: "2100-01-01T00:00:00Z", windowSeconds: 604800 },
        },
      },
    });
    const stream = await limits.fetchLiveProviderLimits(c.id);
    assert.equal(stream.usage.source, "stream");
    assert.equal(q.getQuotaCache(c.id)?.museConsoleAuthority ?? false, false);
    release();
    const consoleResult = await consoleCall;
    assert.equal(consoleResult.usage.source, "console");
    assert.equal(q.getQuotaCache(c.id)?.museConsoleAuthority, true);
    const code = `import {isQuotaExhaustedForRequest} from "./src/domain/quotaCache.ts"; console.log("RESULT="+isQuotaExhaustedForRequest(${JSON.stringify(c.id)},"muse-code"));`;
    const child = spawnSync(
      process.execPath,
      ["--import", "tsx/esm", "--input-type=module", "-e", code],
      {
        cwd: process.cwd(),
        env: { ...process.env, DATA_DIR: core.DATA_DIR },
        encoding: "utf8",
        timeout: 30000,
      }
    );
    assert.equal(child.status, 0, child.stderr);
    assert.match(child.stdout, /RESULT=true/);
  } finally {
    release();
    globalThis.fetch = oldFetch;
    q.__clearForTests();
  }
});

test("quota weighted selection treats untrusted Muse windows as unknown while preserving authoritative marks", async () => {
  const q = await import("../../src/domain/quotaCache.ts");
  const policy = await import("../../open-sse/services/quotaPreflight.ts");
  const combo = await import("../../open-sse/services/combo/quotaStrategies.ts");
  q.__clearForTests();
  const c = await providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic weighted",
    accessToken: "synthetic",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  policy.registerQuotaFetcher("muse-code", async () => null);
  const t = {
    provider: "muse-code",
    providerId: "muse-code",
    modelStr: "muse-code/muse-spark-1.3-contributor",
    executionKey: "synthetic",
    connectionId: c.id,
  };
  const quotas = { weekly: { remainingPercentage: 0, resetAt: "2100-01-01T00:00:00Z" } };
  const order = () => combo.orderTargetsByQuotaWeighted([t], "test", {}, {}, [c.id]);
  q.setQuotaCache(c.id, "muse-code", quotas);
  assert.equal(q.isAccountQuotaExhausted(c.id), false);
  assert.equal(q.getQuotaWeightedRemainingPercent(c.id), null);
  assert.equal((await order()).length, 1);
  q.__clearForTests();
  assert.equal((await order()).length, 1, "untrusted snapshot is not hard authority");
  q.setQuotaCache(c.id, "muse-code", quotas, {}, { source: "console" });
  assert.equal(q.isAccountQuotaExhausted(c.id), true);
  assert.equal((await order()).length, 0);
  q.__clearForTests();
  assert.equal((await order()).length, 0, "trusted console hydration stays authoritative");
  q.markAccountExhaustedFrom429(c.id, "muse-code");
  assert.equal(q.isAccountQuotaExhausted(c.id), true);
  assert.equal((await order()).length, 0);
  q.setQuotaCache("synthetic-other-weight", "other", quotas);
  assert.equal(q.isAccountQuotaExhausted("synthetic-other-weight"), true);
  assert.equal(q.getQuotaWeightedRemainingPercent("synthetic-other-weight"), 0);
  q.__clearForTests();
});
