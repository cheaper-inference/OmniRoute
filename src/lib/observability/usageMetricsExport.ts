import { randomUUID } from "node:crypto";

import type { UsageMetricsOtlpConfig } from "./usageMetricsConfig";

type Attributes = Record<string, string | boolean>;
const usageMetricNames = ["omniroute.requests", "omniroute.tokens", "omniroute.cost.usd"] as const;
type MetricName = (typeof usageMetricNames)[number];

export interface UsageMetricSample {
  metric: MetricName;
  attributes: Attributes;
  value: number;
}

function escapeLabel(value: string | boolean): string {
  return String(value).replaceAll("\\", "\\\\").replaceAll("\n", "\\n").replaceAll('"', '\\"');
}

export function formatUsageMetrics(samples: readonly UsageMetricSample[]): string {
  const lines: string[] = [];
  for (const metric of usageMetricNames) {
    const name = metric.replaceAll(".", "_") + "_total";
    lines.push(`# TYPE ${name} counter`);
    for (const sample of samples.filter((sample) => sample.metric === metric)) {
      const labels = Object.entries(sample.attributes).map(
        ([key, value]) => `${key.replaceAll(".", "_")}="${escapeLabel(value)}"`
      );
      lines.push(`${name}{${labels.join(",")}} ${sample.value}`);
    }
  }
  return lines.join("\n") + "\n";
}

export function unixTimeNanos(): string {
  return String(BigInt(Date.now()) * 1_000_000n);
}

function encodeAttributes(attributes: Attributes) {
  return Object.entries(attributes).map(([key, value]) => ({
    key,
    value: typeof value === "boolean" ? { boolValue: value } : { stringValue: value },
  }));
}

function buildOtlpMetrics(
  resource: ReturnType<typeof encodeAttributes>,
  delta: boolean,
  samples: readonly UsageMetricSample[],
  startTimeUnixNano: string,
  timeUnixNano: string
) {
  const metrics = usageMetricNames.flatMap((name) => {
    const dataPoints = samples
      .filter((sample) => sample.metric === name)
      .map((sample) => ({
        attributes: encodeAttributes(sample.attributes),
        startTimeUnixNano,
        timeUnixNano,
        ...(name === "omniroute.cost.usd"
          ? { asDouble: sample.value }
          : { asInt: String(sample.value) }),
      }));
    if (dataPoints.length === 0) return [];
    return [
      {
        name,
        sum: { aggregationTemporality: delta ? 1 : 2, isMonotonic: true, dataPoints },
        ...(name === "omniroute.cost.usd" ? { unit: "USD" } : {}),
      },
    ];
  });
  return {
    resourceMetrics: [
      {
        resource: { attributes: resource },
        scopeMetrics: [{ scope: { name: "omniroute.usage" }, metrics }],
      },
    ],
  };
}

export function startUsageMetricsExporter(
  config: UsageMetricsOtlpConfig,
  startedAt: string,
  collect: () => UsageMetricSample[]
): () => void {
  const resource = encodeAttributes({
    "service.name": config.serviceName,
    "service.instance.id": randomUUID(),
  });
  let inFlight = false;
  let lastExportTime = startedAt;
  let lastExport = new Map<string, number>();
  const sampleKey = (sample: UsageMetricSample) =>
    JSON.stringify([sample.metric, sample.attributes]);

  async function exportMetrics() {
    if (inFlight) return;
    inFlight = true;
    try {
      const time = unixTimeNanos();
      const totals = collect();
      const samples = config.delta
        ? totals
            .map((sample) => ({
              ...sample,
              value: sample.value - (lastExport.get(sampleKey(sample)) ?? 0),
            }))
            .filter((sample) => sample.value > 0)
        : totals;
      if (!samples.length) return;
      const payload = buildOtlpMetrics(resource, config.delta, samples, lastExportTime, time);
      const response = await fetch(config.endpoint, {
        method: "POST",
        headers: config.headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(config.timeoutMs),
        redirect: "error",
      });
      if (response.ok && config.delta) {
        lastExportTime = time;
        lastExport = new Map(totals.map((sample) => [sampleKey(sample), sample.value]));
      }
      await response.body?.cancel();
    } catch {
      // Export is best effort. The next interval can collect the current totals.
    } finally {
      inFlight = false;
    }
  }

  const timer = setInterval(() => void exportMetrics(), config.intervalMs).unref();
  return () => clearInterval(timer);
}
