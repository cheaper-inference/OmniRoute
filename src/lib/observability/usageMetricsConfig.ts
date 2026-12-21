import { z } from "zod";

import { parseOtlpHeaders } from "@omniroute/open-sse/utils/otlpHeaders.ts";

import { parseAndValidateNonMetadataUrl } from "@/shared/network/outboundUrlGuard";

const enabledValues = new Set(["true", "1", "yes", "on"]);
const milliseconds = z.coerce.number().int().positive().max(2_147_483_647);

export function isUsageScrapeEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return enabledValues.has((env.OBSERVABILITY_METRICS_ENDPOINT_ENABLED ?? "").trim().toLowerCase());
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
    headers: parseOtlpHeaders(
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
