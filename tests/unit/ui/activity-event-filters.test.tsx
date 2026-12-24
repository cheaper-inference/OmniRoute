// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it } from "vitest";
import ActivityFeed from "@/app/(dashboard)/dashboard/activity/components/ActivityFeed";
import ActivityItem from "@/app/(dashboard)/dashboard/activity/components/ActivityItem";
import {
  matchesCategory,
  type EventCategory,
} from "@/app/(dashboard)/dashboard/activity/components/EventTypeFilter";
import { HIGH_LEVEL_ACTIONS } from "@/lib/audit/highLevelActions";
import messages from "@/i18n/messages/en.json";

const BY_FILTER: Partial<Record<EventCategory, string[]>> = {
  settings: ["settings.update", "settings.update_failed"],
  apikeys: [
    "apiKey.create",
    "apiKey.regenerate",
    "apiKey.ban",
    "apiKey.unban",
    "apiKey.activate",
    "apiKey.deactivate",
    "apiKey.scopes.grant",
    "apiKey.scopes.revoke",
    "apiKey.scopes.update",
    "apiKey.delete",
  ],
  combos: ["combo.stale_model_ref.pruned", "combo.stale_model_refs.flagged"],
  system: ["webhook.create", "webhook.update", "webhook.delete"],
};

// [action, actor, target, sentence on screen]
const PHRASES: [string, string, string, string][] = [
  ["apiKey.create", "system", "key-1", "system created API key key-1"],
  ["apiKey.regenerate", "system", "key-1", "system rotated API key key-1"],
  ["apiKey.ban", "system", "key-1", "system banned API key key-1"],
  ["apiKey.unban", "system", "key-1", "system unbanned API key key-1"],
  ["apiKey.activate", "system", "key-1", "system activated API key key-1"],
  ["apiKey.deactivate", "system", "key-1", "system deactivated API key key-1"],
  ["apiKey.scopes.grant", "system", "key-1", "system granted the manage scope to API key key-1"],
  ["apiKey.scopes.revoke", "system", "key-1", "system removed the manage scope from API key key-1"],
  ["apiKey.scopes.update", "system", "key-1", "system changed the scopes of API key key-1"],
  ["apiKey.delete", "system", "key-1", "system deleted API key key-1"],
  ["webhook.create", "admin", "https://example.com", "admin created webhook https://example.com"],
  ["webhook.update", "admin", "https://example.com", "admin updated webhook https://example.com"],
  ["webhook.delete", "admin", "https://example.com", "admin removed webhook https://example.com"],
  [
    "combo.stale_model_ref.pruned",
    "system",
    "my-combo",
    "system removed a model that left the catalog from combo my-combo",
  ],
  [
    "combo.stale_model_refs.flagged",
    "system",
    "openai",
    "system flagged combos using models that left the openai catalog",
  ],
  [
    "provider.credentials.exported",
    "admin",
    "provider-transfer",
    "admin exported provider credentials",
  ],
];

function renderEnglish(node: React.ReactNode) {
  return render(
    <NextIntlClientProvider locale="en" messages={messages}>
      {node}
    </NextIntlClientProvider>
  );
}

afterEach(cleanup);

describe("Activity event filters", () => {
  for (const [category, actions] of Object.entries(BY_FILTER)) {
    it(`${category} finds every listed event that belongs to it`, () => {
      const found = HIGH_LEVEL_ACTIONS.filter((a) => matchesCategory(a, category as EventCategory));
      expect([...found].sort()).toEqual([...actions].sort());
    });
  }

  it.each(PHRASES)("writes a sentence for %s", (action, actor, target, sentence) => {
    renderEnglish(
      <ul>
        <ActivityItem entry={{ action, actor, target, timestamp: new Date().toISOString() }} />
      </ul>
    );
    expect(screen.getByText(sentence)).toBeTruthy();
  });

  it("does not promise events for creating combos in the empty state", () => {
    renderEnglish(<ActivityFeed entries={[]} />);
    const text = screen.getByTestId("activity-empty-state").textContent ?? "";
    expect(text).not.toContain("create combos");
    expect(text).toContain("model sync");
  });
});
