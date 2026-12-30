import { afterEach, beforeEach, expect, it, vi } from "vitest";

import {
  calculateDiversityScore,
  configureDiversity,
  getDiversityReport,
  getProviderDiversityBoost,
  recordProviderUsage,
  resetDiversity,
} from "../../../open-sse/services/autoCombo/providerDiversity";

beforeEach(() => {
  vi.useFakeTimers({ now: 1000 });
  resetDiversity();
  configureDiversity({ ttlMs: 100 });
});

afterEach(() => {
  resetDiversity();
  vi.useRealTimers();
});

it("includes the TTL boundary and recomputes shares without another request", () => {
  recordProviderUsage("first");
  vi.advanceTimersByTime(50);
  recordProviderUsage("second");
  vi.advanceTimersByTime(50);
  expect(getDiversityReport()).toMatchObject({
    score: 1,
    totalRequests: 2,
    providers: { first: { count: 1, share: 0.5 }, second: { count: 1, share: 0.5 } },
  });
  vi.advanceTimersByTime(1);
  const report = getDiversityReport();
  expect(report.providers).toEqual({ second: { count: 1, share: 1 } });
  expect(report.totalRequests).toBe(1);
  expect(report.score).toBe(0);
  expect(getProviderDiversityBoost("first")).toBe(1);
  expect(getProviderDiversityBoost("second")).toBe(0);
});

it("restores neutral boosts after all requests expire and starts a fresh distribution", () => {
  recordProviderUsage("previous");
  vi.advanceTimersByTime(101);
  expect(calculateDiversityScore()).toBe(1);
  expect(getDiversityReport()).toMatchObject({ totalRequests: 0, providers: {} });
  expect(getProviderDiversityBoost("previous")).toBe(0.5);
  expect(getProviderDiversityBoost("new")).toBe(0.5);
  recordProviderUsage("new");
  expect(getDiversityReport().providers).toEqual({ new: { count: 1, share: 1 } });
  expect(calculateDiversityScore()).toBe(0);
  expect(getProviderDiversityBoost("previous")).toBe(1);
});
