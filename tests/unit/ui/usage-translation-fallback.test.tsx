import { expect, it, vi } from "vitest";

import { translateUsageOrFallback } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/i18nFallback.ts";

const key = "quota.remaining";
const fallback = "Remaining quota";

it("skips formatting when the usage catalog lacks the requested key", () => {
  const format = vi.fn(() => "unexpected");
  const t = Object.assign(format, { has: vi.fn(() => false) });
  expect(translateUsageOrFallback(t, key, fallback)).toBe(fallback);
  expect(t.has).toHaveBeenCalledWith(key);
  expect(format).not.toHaveBeenCalled();
});

it("passes interpolation values to the formatter for an available translation", () => {
  const t = Object.assign(
    vi.fn(() => "3 remaining"),
    { has: () => true }
  );
  expect(translateUsageOrFallback(t, key, fallback, { count: 3 })).toBe("3 remaining");
  expect(t).toHaveBeenCalledWith(key, { count: 3 });
});

it.each(["", key, "usage." + key])("replaces unresolved output %j with readable text", (output) => {
  expect(translateUsageOrFallback(() => output, key, fallback)).toBe(fallback);
});

it("keeps the quota label readable when message formatting fails", () => {
  const t = () => {
    throw new RangeError("Invalid format");
  };
  expect(translateUsageOrFallback(t, key, fallback)).toBe(fallback);
});
