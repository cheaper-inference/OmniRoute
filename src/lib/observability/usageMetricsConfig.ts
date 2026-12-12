import { z } from "zod";

import { parseAndValidateNonMetadataUrl } from "@/shared/network/outboundUrlGuard";

const enabledValues = new Set(["true", "1", "yes", "on"]);
const milliseconds = z.coerce.number().int().positive().max(2_147_483_647);
const transportHeaders = new Set([
  "host",
  "content-length",
  "transfer-encoding",
  "connection",
  "content-encoding",
]);

export function isUsageScrapeEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return enabledValues.has((env.OBSERVABILITY_METRICS_ENDPOINT_ENABLED ?? "").trim().toLowerCase());
}

function collectorHeaders(raw: string): Headers {
  const headers = new Headers({ "content-type": "application/json" });
  for (const pair of raw.split(",")) {
    if (!pair.trim()) continue;
    const separator = pair.indexOf("=");
    if (separator < 1) throw new Error("Invalid OTLP metrics header");
    const name = pair.slice(0, separator).trim().toLowerCase();
    if (transportHeaders.has(name) || name === "content-type") continue;
    headers.set(name, decodeURIComponent(pair.slice(separator + 1).trim()));
  }
  return headers;
}

function exportSettings(env: NodeJS.ProcessEnv) {
  const intervalMs = milliseconds.catch(60_000).parse(env.OTEL_METRIC_EXPORT_INTERVAL);
  const timeoutMs = milliseconds
    .catch(30_000)
    .parse(
      env.OTEL_EXPORTER_OTLP_METRICS_TIMEOUT ??
        env.OTEL_EXPORTER_OTLP_TIMEOUT ??
        env.OTEL_METRIC_EXPORT_TIMEOUT
    );
  return {
    headers: collectorHeaders(
      env.OTEL_EXPORTER_OTLP_METRICS_HEADERS ?? env.OTEL_EXPORTER_OTLP_HEADERS ?? ""
    ),
    serviceName: env.OTEL_SERVICE_NAME?.trim() || "omniroute",
    intervalMs,
    timeoutMs: Math.min(timeoutMs, intervalMs),
    delta: env.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE?.trim().toLowerCase() === "delta",
  };
}

export function readUsageMetricsOtlpConfig(env: NodeJS.ProcessEnv = process.env) {
  if (env.OTEL_METRICS_EXPORTER?.trim().toLowerCase() === "none") return null;
  const metricsEndpoint = env.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT?.trim();
  const endpoint = metricsEndpoint || env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
  if (!endpoint) return null;
  const protocol = env.OTEL_EXPORTER_OTLP_METRICS_PROTOCOL || env.OTEL_EXPORTER_OTLP_PROTOCOL;
  if (protocol && protocol.trim().toLowerCase() !== "http/json") {
    console.warn("[usage metrics] OTLP metrics require the http/json protocol");
    return null;
  }
  try {
    const url = parseAndValidateNonMetadataUrl(endpoint);
    if (url.hash) throw new Error("Invalid OTLP metrics endpoint fragment");
    if (!metricsEndpoint) url.pathname = url.pathname.replace(/\/+$/, "") + "/v1/metrics";

    return {
      endpoint: url.href,
      ...exportSettings(env),
    };
  } catch {
    console.warn("[usage metrics] Invalid OTLP metrics configuration");
    return null;
  }
}

export type UsageMetricsOtlpConfig = NonNullable<ReturnType<typeof readUsageMetricsOtlpConfig>>;
