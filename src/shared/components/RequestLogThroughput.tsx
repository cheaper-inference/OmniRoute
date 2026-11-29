"use client";

import { useTranslations } from "next-intl";
import { formatDuration } from "@/shared/utils/formatting";
import {
  buildLogTpsTitle,
  computeLogE2eTps,
  computeLogTps,
  formatLogRate,
} from "@/shared/utils/logTps";

type ThroughputLog = {
  duration?: number | null;
  ttft?: number | null;
  generationMs?: number | null;
  tokens?: { out?: number | null; reasoning?: number | null };
};

export default function RequestLogThroughput({ log }: { log: ThroughputLog }) {
  const t = useTranslations("requestLogger");
  const generation = computeLogTps(
    log.tokens?.out,
    log.tokens?.reasoning,
    log.duration,
    log.ttft,
    log.generationMs
  );
  const e2e = computeLogE2eTps(log.tokens?.out, log.tokens?.reasoning, log.duration);
  const generationLabel = t("throughputPostFirstToken");
  const e2eLabel = t("throughputEndToEnd");
  const generationValue = t("throughputRate", { value: formatLogRate(generation) });
  const e2eValue = t("throughputRate", { value: formatLogRate(e2e) });
  const timing = generation > 0 ? buildLogTpsTitle(log, generation, formatDuration) : "";
  const explanation = t(
    log.generationMs == null ? "throughputExplanation" : "throughputMeasuredExplanation"
  );
  const description = `${generationLabel}: ${generationValue}. ${e2eLabel}: ${e2eValue}. ${explanation} ${timing}`;
  const color =
    generation <= 0
      ? "text-text-muted"
      : generation >= 80
        ? "text-success"
        : generation >= 30
          ? "text-info"
          : "text-warning";
  return (
    <span
      role="group"
      tabIndex={0}
      aria-label={description}
      title={description}
      className="inline-flex flex-col gap-0.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    >
      <span className={color}>
        <span className="text-3xs text-text-muted">{generationLabel}: </span>
        {generationValue}
      </span>
      <span className="text-text-muted">
        <span className="text-3xs">{e2eLabel}: </span>
        {e2eValue}
      </span>
    </span>
  );
}
