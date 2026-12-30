// @vitest-environment jsdom
// The connection row of a refused Command Code Go plan says what happened and what to do, until
// a request or a key test passes. Before, a paused row read "connected" or "rate limited" next
// to the raw text of the provider.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import ConnectionRow, {
  type ConnectionRowProps,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";
import messages from "../../src/i18n/messages/en.json";

const noop = () => {};
const REFUSAL = "[403]: Your Go plan doesn't include API access. Upgrade to Provider or higher.";
const BADGE = "Plan not accepted here";
const EXPLANATION =
  "The Command Code $1 Go plan can only be used in Command Code's own apps. Use a plan with API access, or another connection.";

type Connection = ConnectionRowProps["connection"];
const roots: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function rowText(connection: Connection): string {
  const props = {
    connection: { id: "conn-1", provider: "command-code", isActive: true, ...connection },
    isOAuth: false,
    isFirst: false,
    isLast: false,
    onMoveUp: noop,
    onMoveDown: noop,
    onToggleActive: noop,
    onToggleRateLimit: noop,
    onRetest: noop,
    onEdit: noop,
    onDelete: noop,
  } as ConnectionRowProps;
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() =>
    root.render(
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <ConnectionRow {...props} />
      </NextIntlClientProvider>
    )
  );
  roots.push({ root, el });
  return el.textContent ?? "";
}

const HOUR_MS = 60 * 60 * 1000;
/** The pause as the chat path stores it: epoch ms in a TEXT column. */
const pauseEndingIn = (ms: number) => `${Date.now() + ms}.0`;

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  for (const { root, el } of roots.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
});

describe("connection row of a refused Command Code Go plan", () => {
  // The pause leaves the test status as it was, so a paused row can still be "active".
  for (const [testStatus, hoursLeft] of [
    ["active", 20],
    ["unavailable", 20],
    ["active", -1],
  ] as const) {
    it(`explains the refusal (test status ${testStatus}, pause ends in ${hoursLeft} h)`, () => {
      const text = rowText({
        testStatus,
        lastErrorType: "project_route_error",
        lastError: REFUSAL,
        errorCode: 403,
        rateLimitedUntil: pauseEndingIn(hoursLeft * HOUR_MS),
      });
      expect(text).toContain(BADGE);
      expect(text).toContain(EXPLANATION);
      expect(text).not.toContain("Rate limited");
      expect(text).not.toContain("connected");
      expect(text).not.toContain(REFUSAL);
    });
  }

  it("explains the refusal after a failed key test", () => {
    const text = rowText({
      testStatus: "error",
      lastErrorType: "plan_not_accepted",
      lastError: EXPLANATION,
    });
    expect(text).toContain(BADGE);
    expect(text.split(EXPLANATION)).toHaveLength(2);
  });

  it("keeps a usage limit as rate limited", () => {
    const lastError = "[429]: usage limit reached on your Go plan";
    const text = rowText({
      testStatus: "unavailable",
      lastErrorType: "upstream_rate_limited",
      lastError,
      errorCode: 429,
      rateLimitedUntil: new Date(Date.now() + 20 * HOUR_MS).toISOString(),
    });
    expect(text).toContain("Rate limited");
    expect(text).toContain(lastError);
    expect(text).not.toContain(BADGE);
  });

  it("does not apply the Command Code text to another provider", () => {
    const text = rowText({
      provider: "openai-compatible",
      testStatus: "unavailable",
      lastErrorType: "project_route_error",
      lastError: REFUSAL,
      errorCode: 403,
      rateLimitedUntil: pauseEndingIn(20 * HOUR_MS),
    });
    expect(text).toContain(REFUSAL);
    expect(text).not.toContain(BADGE);
  });

  it("goes back to connected when the refusal is cleared", () => {
    const text = rowText({ testStatus: "active" });
    expect(text).toContain("connected");
    expect(text).not.toContain(BADGE);
  });

  // Both say more about the account than the plan does.
  for (const [testStatus, ownBadge] of [
    ["banned", "403 Banned"],
    ["credits_exhausted", "No credits"],
  ] as const) {
    it(`keeps the badge of a ${testStatus} account`, () => {
      const text = rowText({ testStatus, lastError: REFUSAL, errorCode: 403 });
      expect(text).toContain(ownBadge);
      expect(text).toContain(REFUSAL);
      expect(text).not.toContain(BADGE);
    });
  }
});
