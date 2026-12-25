import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { after, before, mock, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to a temporary directory before running this test");
const dataDir = mkdtempSync(join(process.env.DATA_DIR, "usage-metrics-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_PLUGINS_DIR = join(dataDir, "plugins");
// Keep the test process on the console logger without the pretty-print worker.
process.env.NODE_ENV = "production";
process.env.APP_LOG_TO_FILE = "false";
process.env.API_KEY_SECRET = "test-only-key-signing-secret";
process.env.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT = "http://collector.test/custom/metrics";
process.env.OTEL_EXPORTER_OTLP_METRICS_PROTOCOL = "http/json";
process.env.OTEL_EXPORTER_OTLP_METRICS_HEADERS = "authorization=Bearer%20collector-test";
process.env.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE = "cumulative";
process.env.OTEL_METRICS_EXPORTER = "otlp";
process.env.OTEL_METRIC_EXPORT_INTERVAL = "25";
process.env.OBSERVABILITY_METRICS_ENDPOINT_ENABLED = "true";
process.env.OBSERVABILITY_METRICS_ENDPOINT_PASSWORD = "scrape-test:password";

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { stopSpendBatchWriter } = await import("../../src/lib/spend/batchWriter.ts");
const { closeSharedLoggerResource } = await import("../../src/shared/utils/loggerResource.ts");
const { saveRequestUsage } = await import("../../src/lib/usage/usageHistory.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { recordNonStreamingUsageStats } =
  await import("../../open-sse/handlers/chatCore/nonStreamingUsageStats.ts");
const { recordStreamingUsageStats } =
  await import("../../open-sse/handlers/chatCore/streamingUsageStats.ts");
const { collectUsageMetricsText, recordMissingUsageMetrics, startUsageMetrics } =
  await import("../../src/lib/observability/usageMetrics.ts");
const { readUsageMetricsOtlpConfig } =
  await import("../../src/lib/observability/usageMetricsConfig.ts");
const { startUsageMetricsExporter, unixTimeNanos } =
  await import("../../src/lib/observability/usageMetricsExport.ts");

type Point = {
  attributes: { key: string; value: { stringValue?: string; boolValue?: boolean } }[];
  startTimeUnixNano: string;
  timeUnixNano: string;
  asInt?: string;
  asDouble?: number;
};
type Metric = {
  name: string;
  sum: { isMonotonic: boolean; aggregationTemporality: number; dataPoints: Point[] };
};
type Payload = { resourceMetrics: { scopeMetrics: { metrics: Metric[] }[] }[] };

const model = "gpt-4o-mini";
const endpoint = "/v1/chat/completions";
const usage = { prompt_tokens: 100, completion_tokens: 20, total_tokens: 120 };
let latestPayload: Payload | undefined;
let reply: () => Response;
let stopMetrics: (() => void) | undefined;

before(async () => {
  await ensureDbInitialized();
  await updatePricing({ openai: { [model]: { input: 2, output: 5 } } });
  mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url === process.env.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT) {
      assert.equal(init?.method, "POST");
      assert.equal(new Headers(init?.headers).get("content-type"), "application/json");
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer collector-test");
      latestPayload = JSON.parse(String(init?.body));
      return Response.json({});
    }
    return reply();
  });
  stopMetrics = startUsageMetrics();
});

after(async () => {
  stopMetrics?.();
  await closeCallLogSaves(3000);
  await stopSpendBatchWriter();
  resetDbInstance();
  await closeSharedLoggerResource();
  rmSync(dataDir, { recursive: true, force: true });
});

function completion(stream: boolean, fail: boolean): Response {
  if (fail && !stream)
    return Response.json({ error: { message: "mock failure" } }, { status: 400 });
  const base = { id: "mock-chat", created: 1, model };
  if (!stream) {
    return Response.json({
      ...base,
      object: "chat.completion",
      choices: [
        { index: 0, message: { role: "assistant", content: "Hello" }, finish_reason: "stop" },
      ],
      usage,
    });
  }
  const chunk = (delta: object, finish_reason: string | null, extra = {}) =>
    `data: ${JSON.stringify({
      ...base,
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta, finish_reason }],
      ...extra,
    })}\n\n`;
  const first = chunk({ role: "assistant", content: "Hello" }, null);
  const final = fail
    ? 'data: {"error":{"message":"mock stream failure","type":"server_error"}}\n\n'
    : chunk({}, "stop", { usage });
  return new Response(first + final + "data: [DONE]\n\n", {
    headers: { "content-type": "text/event-stream" },
  });
}

async function runChat(
  key: Awaited<ReturnType<typeof createApiKey>>,
  stream: boolean,
  fail: boolean
) {
  reply = () => completion(stream, fail);
  const body = { model, stream, messages: [{ role: "user", content: "hello" }] };
  const result = await handleChatCore({
    body,
    modelInfo: { provider: "openai", model, extendedContext: false },
    credentials: { apiKey: "provider-test-key", providerSpecificData: {} },
    connectionId: `connection-${key.name}`,
    apiKeyInfo: key,
    onCredentialsRefreshed: undefined,
    onRequestSuccess: undefined,
    onStreamFailure: undefined,
    onDisconnect: undefined,
    userAgent: undefined,
    comboName: undefined,
    clientRawRequest: {
      endpoint: endpoint + "?token=query-test-secret",
      body,
      headers: new Headers({ authorization: `Bearer ${key.key}` }),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    skipUpstreamRetry: true,
  });
  if (stream) {
    assert.equal(result.success, true);
    const drained = await result.response.text().catch((error: unknown) => String(error));
    assert.match(drained, fail ? /error|failure/i : /Hello/);
  } else {
    assert.equal(result.success, !fail);
    await result.response.text();
  }
}

function metricsIn(payload: Payload | undefined): Metric[] {
  return (payload?.resourceMetrics ?? []).flatMap((resource) =>
    resource.scopeMetrics.flatMap((scope) => scope.metrics)
  );
}

function metricPoints(name: string): Point[] {
  return metricsIn(latestPayload)
    .filter((metric) => metric.name === name)
    .flatMap((metric) => {
      assert.equal(metric.sum.isMonotonic, true);
      assert.equal(metric.sum.aggregationTemporality, 2);
      return metric.sum.dataPoints;
    });
}

function metricValue(name: string, keyName: string, status: string, type?: string): number {
  const relevant = metricPoints(name).filter((point) => {
    const labels = Object.fromEntries(
      point.attributes.map(({ key, value }) => [key, value.stringValue])
    );
    return labels.key_name === keyName && labels.status === status && labels.type === type;
  });
  assert.ok(relevant.length <= 1, `duplicate points for ${name} / ${keyName} / ${status}`);
  const point = relevant[0];
  if (!point) return 0;
  assert.ok(BigInt(point.startTimeUnixNano) <= BigInt(point.timeUnixNano));
  return Number(point.asInt ?? point.asDouble);
}

test("exports one terminal usage count per JSON and SSE outcome, with per-key tokens and cost", async () => {
  const jsonKey = await createApiKey("JSON team", "test-machine");
  const streamKey = await createApiKey("SSE team", "test-machine");
  await runChat(jsonKey, false, false);
  await runChat(jsonKey, false, true);
  await runChat(streamKey, true, false);
  await runChat(streamKey, true, true);

  const duplicate = {
    provider: "openai",
    model,
    apiKeyId: "duplicate-id",
    apiKeyName: "Duplicate team",
    timestamp: "2026-11-29T12:00:00.000Z",
    endpoint,
    tokens: { input: 10, output: 2, cacheRead: 3, cacheCreation: 4, reasoning: 1 },
    calculatedCostUsd: 0.125,
  };
  await saveRequestUsage(duplicate);
  await saveRequestUsage(duplicate);

  for (let i = 0; i < 30; i++) {
    if (
      metricValue("omniroute.cost.usd", "Duplicate team", "ok") > 0 &&
      metricValue("omniroute.cost.usd", streamKey.name, "ok") > 0
    )
      break;
    await delay(25);
  }
  assert.ok(latestPayload, "the in-memory collector received no OTLP usage metrics");
  for (const key of [jsonKey, streamKey]) {
    assert.equal(metricValue("omniroute.requests", key.name, "ok"), 1);
    assert.equal(metricValue("omniroute.requests", key.name, "error"), 1);
    assert.equal(metricValue("omniroute.tokens", key.name, "ok", "prompt"), 100);
    assert.equal(metricValue("omniroute.tokens", key.name, "ok", "completion"), 20);
    assert.ok(Math.abs(metricValue("omniroute.cost.usd", key.name, "ok") - 0.0003) < 1e-12);
  }
  const jsonPoints = metricPoints("omniroute.requests").filter((point) =>
    point.attributes.some(
      ({ key, value }) => key === "key_name" && value.stringValue === jsonKey.name
    )
  );
  assert.ok(
    jsonPoints.every((point) =>
      point.attributes.some(
        ({ key, value }) => key === "endpoint" && value.stringValue === endpoint
      )
    )
  );
  assert.equal(metricValue("omniroute.requests", "Duplicate team", "ok"), 1);
  assert.equal(metricValue("omniroute.cost.usd", "Duplicate team", "ok"), 0.125);
  for (const [type, expected] of Object.entries({
    prompt: 10,
    completion: 2,
    cached: 3,
    cache_creation: 4,
    reasoning: 1,
  })) {
    assert.equal(metricValue("omniroute.tokens", "Duplicate team", "ok", type), expected);
  }
  for (const secret of [
    jsonKey.key,
    streamKey.key,
    "provider-test-key",
    "query-test-secret",
    "collector-test",
  ]) {
    assert.ok(!JSON.stringify(latestPayload).includes(secret));
  }
});

test("separates missing usage, empty usage and interrupted requests", async () => {
  const context = {
    provider: "openai",
    model: "status-model",
    connectionId: null,
    startTime: Date.now(),
    apiKeyInfo: null,
    effectiveServiceTier: "standard" as const,
    isCombo: false,
    comboStrategy: null,
    endpoint,
  };
  recordNonStreamingUsageStats(null, { ...context, traceEnabled: false });
  recordStreamingUsageStats(null, {
    ...context,
    streamStatus: 200,
    ttft: 0,
    streamErrorCode: null,
  });
  recordStreamingUsageStats(null, {
    ...context,
    streamStatus: 499,
    ttft: 0,
    streamErrorCode: "client_disconnected",
  });
  await saveRequestUsage({ ...context, status: "200", tokens: { input: 0, output: 0 } });
  await saveRequestUsage({ ...context, status: "499", success: false, tokens: { input: 5 } });

  const text = collectUsageMetricsText();
  for (const [status, count] of Object.entries({ no_usage: 2, empty: 1, aborted: 1 })) {
    assert.ok(
      text.includes(
        `omniroute_requests_total{key_name="no-key",model="status-model",provider="openai",endpoint="${endpoint}",status="${status}"} ${count}\n`
      )
    );
  }
  assert.match(text, /omniroute_tokens_total\{[^\n]*status="aborted",type="prompt"\} 5/);
});

test("delta export advances only once after a successful collector response", async (t) => {
  const config = readUsageMetricsOtlpConfig({
    OTEL_EXPORTER_OTLP_ENDPOINT: "http://delta-collector.test/base/",
    OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE: "delta",
    OTEL_METRIC_EXPORT_INTERVAL: "25",
  });
  assert.ok(config);
  assert.equal(config.endpoint, "http://delta-collector.test/base/v1/metrics");
  assert.equal(
    readUsageMetricsOtlpConfig({
      OTEL_METRICS_EXPORTER: "none",
      OTEL_EXPORTER_OTLP_ENDPOINT: config.endpoint,
    }),
    null
  );
  const observed: Point[] = [];
  const originalFetch = globalThis.fetch;
  let value = 2;
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input) !== config.endpoint) return originalFetch(input, init);
    const [metric] = metricsIn(JSON.parse(String(init?.body)));
    assert.equal(metric.sum.aggregationTemporality, 1);
    observed.push(metric.sum.dataPoints[0]);
    value += 3;
    return new Response(null, { status: observed.length === 1 ? 503 : 200 });
  });
  const stop = startUsageMetricsExporter(config, unixTimeNanos(), () => [
    { metric: "omniroute.requests", attributes: { key_name: "delta" }, value },
  ]);
  t.after(stop);
  for (let i = 0; i < 40 && observed.length < 3; i++) await delay(25);
  assert.deepEqual(
    observed.slice(0, 3).map((point) => point.asInt),
    ["2", "5", "3"]
  );
  assert.equal(observed[1].startTimeUnixNano, observed[0].startTimeUnixNano);
  assert.equal(observed[2].startTimeUnixNano, observed[1].timeUnixNano);
});

test("scrape is opt-in and requires a valid Bearer or Basic password", async () => {
  const { GET } = await import("../../src/app/metrics/route.ts");
  const scrape = (authorization?: string) =>
    GET(
      new Request("http://localhost/metrics", {
        headers: authorization ? { authorization } : {},
      })
    );
  const password = process.env.OBSERVABILITY_METRICS_ENDPOINT_PASSWORD;
  for (const invalid of [
    undefined,
    "Bearer wrong",
    "Basic !!",
    "Basic " + Buffer.from("user:wrong").toString("base64"),
    "Basic " + Buffer.from("username-only").toString("base64"),
  ]) {
    const unauthorized = await scrape(invalid);
    assert.equal(unauthorized.status, 401);
    assert.match(unauthorized.headers.get("www-authenticate") ?? "", /Basic/);
  }
  for (const valid of [
    `Bearer ${password}`,
    "Basic " + Buffer.from(`any-user:${password}`).toString("base64"),
  ]) {
    const response = await scrape(valid);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/plain/);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const text = await response.text();
    assert.match(text, /^# TYPE omniroute_requests_total counter$/m);
    assert.match(
      text,
      /^omniroute_requests_total\{[^\n]*key_name="JSON team"[^\n]*status="ok"[^\n]*\} 1$/m
    );
  }
  delete process.env.OBSERVABILITY_METRICS_ENDPOINT_PASSWORD;
  assert.equal((await scrape()).status, 401);
  process.env.OBSERVABILITY_METRICS_ENDPOINT_ENABLED = "false";
  assert.equal((await scrape()).status, 404);
});

test("caps exported labels while retaining the request totals", () => {
  const counts = () =>
    collectUsageMetricsText()
      .split("\n")
      .filter((line) => line.startsWith("omniroute_requests_total{"));
  const sum = (lines: string[]) =>
    lines.reduce((total, line) => total + Number(line.split(" ").at(-1)), 0);
  const previous = sum(counts());
  const scope = { provider: "openai", model: "cardinality-test", endpoint };
  recordMissingUsageMetrics(scope, { id: "escaped", name: 'team"\\\n' });
  assert.match(collectUsageMetricsText(), /key_name="team\\"\\\\\\n"/);

  for (let key = 0; key < 300; key++) {
    recordMissingUsageMetrics(scope, { id: String(key), name: `name-${key}` });
  }
  const limited = counts();
  assert.ok(limited.length <= 257);
  assert.ok(limited.some((line) => line.includes('{otel_metric_overflow="true"}')));
  assert.equal(sum(limited) - previous, 301);
});
