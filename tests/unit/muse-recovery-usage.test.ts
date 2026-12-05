import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "muse-recovery-"));
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const { executeProviderRequest } =
  await import("../../open-sse/handlers/chatCore/executeProviderRequest.ts");
type Deps =
  import("../../open-sse/handlers/chatCore/executeProviderRequest.ts").ExecuteProviderRequestDeps;

let seedNumber = 0;
async function seed() {
  return providers.createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    isActive: true,
    testStatus: "active",
    accessToken: "synthetic-old",
    email: `synthetic-${++seedNumber}@example.invalid`,
    providerSpecificData: { subsTierName: "Synthetic tier" },
  });
}

function dependencies(
  connection: Awaited<ReturnType<typeof seed>>,
  execute: Deps["executor"]["execute"],
  continuation = false
): Deps {
  const controller = new AbortController();
  const credentials = { ...connection, connectionId: connection.id };
  const body = {
    model: "muse-spark-1.3-contributor",
    messages: [{ role: "user", content: "offline test" }],
  };
  const settings = {
    resilienceSettings: {
      streamRecovery: {
        enabled: true,
        continueMidStream: continuation,
      },
    },
  };
  return {
    agentGoalPolicy: {
      detected: false,
      readinessMaxTimeoutMs: 600_000,
      streamRecoveryEnabled: false,
    },
    assertManagedLeaseFence: () => {},
    buildUpstreamHeadersForExecute: () => ({}),
    clientRawRequest: { headers: new Headers(), signal: controller.signal },
    clientResponseFormat: "chat.completions",
    connectionId: connection.id,
    correlationId: null,
    credentials,
    dedupEnabled: false,
    dedupHash: null,
    effectiveModel: body.model,
    executor: { execute },
    extendedContext: false,
    getExecutionCredentials: () => credentials,
    getExecutorClientHeaders: () => ({}),
    isModelScope: () => false,
    isOpencodeClient: false,
    log: null,
    model: body.model,
    onCredentialsRefreshed: async (next) => {
      await providers.updateProviderConnection(connection.id, next);
    },
    pendingScope: {
      id: null,
      model: body.model,
      provider: "muse-code",
      connectionId: connection.id,
    },
    provider: "muse-code",
    providerRequestCapture: { capture: () => {}, body: (fallback: unknown) => fallback },
    rawBody: body,
    recordKeyHealthStatus: () => {},
    requestedModel: body.model,
    resilienceSettings: resolveResilienceSettings(settings),
    settings,
    skipUpstreamRetry: false,
    stream: true,
    streamController: { signal: controller.signal },
    targetFormat: "openai",
    trace: () => {},
    traceId: "codex-stream-owner",
    translatedBody: body,
    trustedEffortContext: {},
    upstreamStream: true,
    userAgent: "offline-owner-fence-test",
  };
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("Muse recovery retry stores the retry stream subscription evidence", async () => {
  const connection = await seed();
  let calls = 0;
  const event = {
    type: "response.subscription_usage",
    subscription: {
      tier: "retry-tier",
      window: { used_percent: 6, resets_at: 4102444800, window_duration_mins: 300 },
    },
  };
  const wire = `event: response.subscription_usage\ndata: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`;
  const deps = dependencies(connection, async () => {
    calls++;
    if (calls === 1)
      return new Response(
        new ReadableStream({
          start(c) {
            c.error(new Error("terminated"));
          },
        }),
        { headers: { "content-type": "text/event-stream" } }
      );
    return new Response(wire, { headers: { "content-type": "text/event-stream" } });
  });
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  const received = await result.response.text();
  assert.equal(calls, 2, "actual recovery must dispatch a second attempt");
  assert.equal(received, wire, "recovered bytes are preserved");
  let reading: unknown;
  for (let i = 0; i < 100; i++) {
    const row = await providers.getProviderConnectionById(connection.id);
    reading = row?.providerSpecificData?.subscriptionUsage;
    if (reading) break;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.ok(reading, "retry usage must be persisted on the serving connection");
});

test("a failed Muse response does not write quota evidence", async () => {
  const connection = await seed();
  const wire = `event: response.subscription_usage\ndata: ${JSON.stringify({ type: "response.subscription_usage", subscription: { weekly: { used_percent: 55, resets_at: 4102444800 } } })}\n\n`;
  const deps = dependencies(
    connection,
    async () =>
      new Response(wire, { status: 500, headers: { "content-type": "text/event-stream" } })
  );
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  assert.equal(result.response.status, 500);
  assert.equal(await result.response.text(), wire);
  await new Promise((resolve) => setTimeout(resolve, 25));
  const row = await providers.getProviderConnectionById(connection.id);
  assert.equal(row?.providerSpecificData?.subscriptionUsage, undefined);
});

const USAGE_WIRE = `event: response.subscription_usage\ndata: ${JSON.stringify({
  type: "response.subscription_usage",
  subscription: { tier: "t", weekly: { used_percent: 41, resets_at: 4102444800 } },
})}\n\ndata: [DONE]\n\n`;

async function pump(response: Response) {
  const reader = response.body!.getReader();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const r = await reader.read();
    if (r.done) break;
    chunks.push(r.value);
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8");
}

async function settledUsage(id: string) {
  for (let i = 0; i < 40; i++) {
    const row = await providers.getProviderConnectionById(id);
    if (row?.providerSpecificData?.subscriptionUsage)
      return row.providerSpecificData.subscriptionUsage;
    await new Promise((r) => setTimeout(r, 5));
  }
  return undefined;
}

test("2xx Muse stream persists quota and preserves bytes", async () => {
  const connection = await seed();
  let calls = 0;
  const deps = dependencies(connection, async () => {
    calls++;
    return new Response(USAGE_WIRE, { headers: { "content-type": "text/event-stream" } });
  });
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  const text = await pump(result.response);
  assert.equal(text, USAGE_WIRE, "bytes forwarded unchanged");
  assert.equal(calls, 1, "exactly one upstream dispatch");
  const usage = await settledUsage(connection.id);
  assert.ok(usage, "usage persisted");
  assert.equal((usage as { weekly?: { usedPercent?: number } }).weekly?.usedPercent, 41);
});

test("alternate serving connection: usage lands on the actual (refreshed) connection id", async () => {
  const original = await seed();
  const alternate = await seed();
  const deps = dependencies(
    original,
    async () => new Response(USAGE_WIRE, { headers: { "content-type": "text/event-stream" } })
  );
  // Credentials resolve to the alternate connection actually serving the request.
  const altCreds = { connectionId: alternate.id };
  deps.getExecutionCredentials = () => altCreds as never;
  deps.credentials = altCreds as never;
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  await pump(result.response);
  assert.ok(
    await settledUsage(alternate.id),
    "usage recorded on the serving (alternate) connection"
  );
  const originalRow = await providers.getProviderConnectionById(original.id);
  assert.equal(
    originalRow?.providerSpecificData?.subscriptionUsage,
    undefined,
    "original connection id must not receive another connection's usage"
  );
});

test("probe request does not write account usage state", async () => {
  const connection = await seed();
  const deps = dependencies(
    connection,
    async () => new Response(USAGE_WIRE, { headers: { "content-type": "text/event-stream" } })
  );
  const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");
  await runAsProbe(
    async () => {
      const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
      assert.equal(await pump(result.response), USAGE_WIRE);
    },
    { isolateFailures: true }
  );
  await new Promise((r) => setTimeout(r, 25));
  const row = await providers.getProviderConnectionById(connection.id);
  assert.equal(
    row?.providerSpecificData?.subscriptionUsage,
    undefined,
    "probe must not persist usage"
  );
});

test("non-Muse provider stream is not observed", async () => {
  const connection = await seed();
  const deps = dependencies(
    connection,
    async () => new Response(USAGE_WIRE, { headers: { "content-type": "text/event-stream" } })
  );
  deps.provider = "openai";
  deps.pendingScope = { ...deps.pendingScope, provider: "openai" };
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  const text = await pump(result.response);
  assert.equal(text, USAGE_WIRE, "non-muse bytes unchanged");
  await new Promise((r) => setTimeout(r, 25));
  const row = await providers.getProviderConnectionById(connection.id);
  assert.equal(
    row?.providerSpecificData?.subscriptionUsage,
    undefined,
    "non-muse provider must not persist Muse usage"
  );
});

test("early recovery remains observable when continuation is enabled", async () => {
  const connection = await seed();
  let calls = 0;
  const deps = dependencies(
    connection,
    async () => {
      calls++;
      if (calls === 1)
        return new Response(
          new ReadableStream({
            start(c) {
              c.error(new Error("terminated"));
            },
          }),
          { headers: { "content-type": "text/event-stream" } }
        );
      return new Response(USAGE_WIRE, { headers: { "content-type": "text/event-stream" } });
    },
    true
  );
  const result = await executeProviderRequest(deps, "muse-spark-1.3-contributor");
  const text = await pump(result.response);
  assert.equal(calls, 2, "continuation retry dispatched");
  assert.equal(text, USAGE_WIRE, "continuation retry bytes preserved");
  assert.ok(await settledUsage(connection.id), "continuation retry usage observed");
});
