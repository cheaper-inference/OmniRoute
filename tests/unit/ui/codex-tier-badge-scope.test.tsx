import { expect, it } from "vitest";

import { getCodexServiceTierBadge } from "@/app/(dashboard)/dashboard/providers/[id]/components/codexServiceTierBadge";
import { getServiceTierDisplayLabel } from "@/shared/utils/serviceTierLabels";

const messages = new Map([
  ["providerDetailGlobalPriorityActive", "Fast for all connections"],
  ["providerDetailConnectionPriorityActive", "Fast for this connection"],
  ["providerDetailGlobalFlexActive", "Flex for all connections"],
  ["providerDetailConnectionFlexActive", "Flex for this connection"],
]);
const translate = Object.assign((key: string) => messages.get(key) ?? key, {
  has: (key: string) => messages.has(key),
});

it("distinguishes global and connection-specific priority titles", () => {
  expect(getCodexServiceTierBadge(translate, "priority", true)).toMatchObject({
    label: "Fast",
    icon: "bolt",
    title: "Fast for all connections",
  });
  expect(getCodexServiceTierBadge(translate, "priority", false)?.title).toBe(
    "Fast for this connection"
  );
});

it("keeps the Flex badge styling when its scope changes", () => {
  for (const global of [true, false]) {
    expect(getCodexServiceTierBadge(translate, "flex", global)).toEqual({
      label: "Flex",
      icon: "speed",
      tone: "chart-2",
      title: global ? "Flex for all connections" : "Flex for this connection",
    });
  }
});

it("shows no badge for the default tier in either scope", () => {
  expect(getCodexServiceTierBadge(translate, "default", true)).toBeNull();
  expect(getCodexServiceTierBadge(translate, "default", false)).toBeNull();
});

it("uses the same fallback names for provider badges and cost labels", () => {
  for (const tier of ["priority", "flex"] as const) {
    expect(getCodexServiceTierBadge(translate, tier, false)?.label).toBe(
      getServiceTierDisplayLabel(translate, tier)
    );
  }
});
