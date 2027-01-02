/**
 * i18n coverage for TimingTab + TimingWaterfall (R4 fix #3).
 * Source-text inspection — no JSDOM render needed.
 *
 * Round-3 F-I18N translated ConversationTab/StatsTab/StatsCharts but missed
 * TimingTab (5 labels) and TimingWaterfall (2 labels). Round-4 closed the gap.
 */
import { describe, it } from "vitest";
import { z } from "zod";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TIMING_TAB = path.resolve(
  __dirname,
  "../../../src/app/(dashboard)/dashboard/tools/traffic-inspector/components/tabs/TimingTab.tsx"
);
const TIMING_WATERFALL = path.resolve(
  __dirname,
  "../../../src/app/(dashboard)/dashboard/tools/traffic-inspector/components/shared/TimingWaterfall.tsx"
);
const EN = path.resolve(__dirname, "../../../src/i18n/messages/en.json");
const PT = path.resolve(__dirname, "../../../src/i18n/messages/pt-BR.json");

const tabSrc = readFileSync(TIMING_TAB, "utf-8");
const waterfallSrc = readFileSync(TIMING_WATERFALL, "utf-8");
const label = z.string().min(1);
const timingCatalog = z.object({
  trafficInspector: z.object({
    timingNoData: label,
    timingTotalLatency: label,
    timingTimestamp: label,
    timingMethod: label,
    timingStatus: label,
    timingRequestSize: label,
    timingResponseSize: label,
  }),
});
const commonCatalog = z.object({
  common: z.object({ understand: label }),
});

function readCatalog(file: string): unknown {
  return JSON.parse(readFileSync(file, "utf-8"));
}

const en = readCatalog(EN);
const pt = readCatalog(PT);

describe("Timing i18n (R4 fix #3)", () => {
  it("TimingTab uses useTranslations and has no hardcoded English labels", () => {
    assert.ok(tabSrc.includes('useTranslations("trafficInspector")'));
    for (const lit of ["Timestamp", "Method", "Status", "Request size", "Response size"]) {
      assert.ok(
        !new RegExp(`<span[^>]*>${lit}</span>`).test(tabSrc),
        `TimingTab must not render hardcoded "${lit}" — use t() instead`
      );
    }
    for (const key of [
      "timingTimestamp",
      "timingMethod",
      "timingStatus",
      "timingRequestSize",
      "timingResponseSize",
    ]) {
      assert.ok(tabSrc.includes(`t("${key}")`), `TimingTab must call t("${key}")`);
    }
  });

  it("TimingWaterfall translates the empty state and total latency label", () => {
    assert.ok(!waterfallSrc.includes("No timing data available."));
    assert.ok(!waterfallSrc.includes(">Total latency<"));
    assert.ok(waterfallSrc.includes('t("timingNoData")'));
    assert.ok(waterfallSrc.includes('t("timingTotalLatency")'));
  });

  it("All 7 new timing keys exist in both en.json and pt-BR.json", () => {
    assert.equal(Object.keys(timingCatalog.parse(en).trafficInspector).length, 7);
    assert.equal(Object.keys(timingCatalog.parse(pt).trafficInspector).length, 7);
  });

  it("common.understand is present in both locales (RiskNoticeModal namespace)", () => {
    assert.equal(commonCatalog.parse(en).common.understand, "I understand");
    assert.equal(commonCatalog.parse(pt).common.understand, "Eu entendo");
  });
});
