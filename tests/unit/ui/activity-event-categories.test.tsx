import { describe, expect, it } from "vitest";

import {
  matchesCategory,
  type EventCategory,
} from "@/app/(dashboard)/dashboard/activity/components/EventTypeFilter";

const categories: EventCategory[] = [
  "providers",
  "combos",
  "apikeys",
  "settings",
  "quota",
  "auth",
  "system",
];

function matchingFilters(action: string) {
  return categories.filter((category) => matchesCategory(action, category));
}

describe("activity feed categories", () => {
  it("groups budget and quota actions without also matching nested provider names", () => {
    expect(matchingFilters("budget.provider.exceeded")).toEqual(["quota"]);
    expect(matchingFilters("quota.reset")).toEqual(["quota"]);
    expect(matchingFilters("provider.quota.reset")).toEqual(["providers"]);
  });

  it("includes every system event family, including the last prefix in the group", () => {
    for (const action of [
      "update.started",
      "deploy.completed",
      "skill.added",
      "cloud_agent.started",
      "mcp.connected",
      "webhook.sent",
    ]) {
      expect(matchingFilters(action), action).toEqual(["system"]);
    }
  });

  it("separates individual actions from similarly named categories", () => {
    expect(matchingFilters("combo.updated")).toEqual(["combos"]);
    expect(matchingFilters("apiKey.created")).toEqual(["apikeys"]);
    expect(matchingFilters("settings.changed")).toEqual(["settings"]);
    expect(matchingFilters("auth.login")).toEqual(["auth"]);
  });

  it("keeps unknown and incomplete actions visible only in the unfiltered feed", () => {
    for (const action of [
      "",
      "provider",
      "providers.created",
      "quota_reset",
      "apikey.created",
      "setting.changed",
      "unknown.auth.login",
    ]) {
      expect(matchingFilters(action), action).toEqual([]);
      expect(matchesCategory(action, "all")).toBe(true);
    }
  });
});
