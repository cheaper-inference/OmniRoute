import { expect, test } from "vitest";

import {
  classifyConnectionBilling,
  isOverageSafe,
  isPlanIncluded,
} from "@omniroute/open-sse/services/autoCombo/connectionBilling.ts";

const plan = {
  provider: "example",
  authType: "oauth",
  billing: "subscription",
  overage: "hard-stop",
  reason: "Example plan",
} as const;

test("missing provider names cannot match a plan in the default or supplied catalog", () => {
  const connection = { provider: "", authType: "oauth" };
  const verdict = classifyConnectionBilling(connection);
  expect(verdict.billing).toBe("unknown");
  expect(classifyConnectionBilling(connection, [{ ...plan, provider: "" }])).toEqual(verdict);
});

test("a plan limited to one sign-in method does not cover other or unspecified methods", () => {
  for (const authType of [null, undefined, "", "apikey"]) {
    const verdict = classifyConnectionBilling({ provider: "example", authType }, [plan]);
    expect(verdict.billing).toBe("unknown");
    expect(verdict.overage).toBe("unknown");
    expect(isPlanIncluded(verdict)).toBe(false);
    expect(isOverageSafe(verdict)).toBe(false);
  }
});

test("a provider-wide entry can classify a connection without a sign-in method", () => {
  const general = { ...plan, authType: undefined, reason: "All methods" };
  const verdict = classifyConnectionBilling({ provider: "example" }, [plan, general]);
  expect(verdict).toEqual({ billing: "subscription", overage: "hard-stop", reason: "All methods" });
});
