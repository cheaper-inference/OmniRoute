import { expect, it } from "vitest";

import {
  fieldNumber,
  fieldText,
} from "@/app/(dashboard)/dashboard/settings/components/numberFieldText";

it("keeps a cleared field distinct from an explicit zero across form edits", () => {
  expect(fieldText(null)).toBe("");
  expect(fieldNumber(fieldText(null))).toBeNull();
  expect(fieldText(0)).toBe("0");
  expect(fieldNumber(fieldText(0))).toBe(0);
  expect(fieldNumber("  \t ")).toBeNull();
});

it("preserves finite numbers when switching between stored and editable values", () => {
  for (const value of [-1.25, 0, 60_000]) {
    expect(fieldNumber(value)).toBe(value);
    expect(fieldNumber(`  ${fieldText(value)}  `)).toBe(value);
  }
});

it("rejects malformed, overflowing and non-finite numeric settings", () => {
  for (const value of ["12ms", "1e309", "NaN", NaN, Infinity, -Infinity]) {
    expect(fieldNumber(value)).toBeNull();
  }
});

it("does not coerce missing values, booleans or arrays to numeric settings", () => {
  for (const value of [undefined, null, false, true, [], [42]]) {
    expect(fieldNumber(value)).toBeNull();
  }
});
