// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: Record<string, unknown>) => {
    const labels: Record<string, string> = {
      quotaNoData: "No usage data yet",
      quotaRefresh: "Refresh usage",
      quotaCredits: "{count} credits",
      quotaUnlimited: "unlimited",
      quotaResetIn: "resets in {time}",
      quotaPercentLeft: "{percent}% left",
      quotaMoreWindows: "{count} more usage windows",
      quotaWindowMonthly: "Monthly",
      quotaWindowSpark: "Spark",
      quotaDetails: "Usage details",
      quotaPlanBadge: "Subscription plan (from usage data)",
    };
    let value = labels[key] ?? key;
    for (const [name, replacement] of Object.entries(values ?? {})) {
      value = value.replace(`{${name}}`, String(replacement));
    }
    return value;
  },
}));

import ConnectionQuotaPanel from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionQuotaPanel";
import type { ProviderQuotaCacheEntry } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderQuota";
import ConnectionRow, {
  type ConnectionRowConnection,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";

const cleanupCallbacks: Array<() => void> = [];

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  while (cleanupCallbacks.length) cleanupCallbacks.pop()?.();
  document.body.innerHTML = "";
});

function mount(element: React.ReactElement): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  cleanupCallbacks.push(() => act(() => root.unmount()));
  act(() => root.render(element));
  return container;
}

const futureReset = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();

function panelProps(overrides: Partial<Parameters<typeof ConnectionQuotaPanel>[0]> = {}) {
  return {
    providerId: "codex",
    connection: { id: "c1", provider: "codex", name: "Codex account" } as ConnectionRowConnection,
    cache: {
      quotas: {
        session: { used: 0, total: 0, remainingPercentage: 22, resetAt: futureReset(2) },
        weekly: { used: 0, total: 0, remainingPercentage: 43, resetAt: futureReset(96) },
      },
      plan: "pro",
      message: null,
      fetchedAt: new Date().toISOString(),
    } as ProviderQuotaCacheEntry,
    refreshing: false,
    onRefresh: vi.fn(),
    ...overrides,
  };
}

describe("ConnectionQuotaPanel", () => {
  it("renders window chips (5h/7d remaining%) from a codex cache entry", () => {
    const el = mount(<ConnectionQuotaPanel {...panelProps()} />);
    expect(el.textContent).toContain("5h 22% left");
    expect(el.textContent).toContain("7d 43% left");
  });

  it("shows what is left beside the used amount, also when little is used", () => {
    const quotas = {
      monthly: { used: 14, total: 20000, remainingPercentage: 99.9, resetAt: futureReset(700) },
    };
    const provider = "qwen-cloud-token-plan";
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: provider,
          connection: { id: "plan", provider } as ConnectionRowConnection,
          cache: { quotas } as ProviderQuotaCacheEntry,
        })}
      />
    );
    expect(el.textContent).toContain("Monthly 99.9% left");
    act(() => el.querySelector<HTMLButtonElement>("button[aria-label='Usage details']")!.click());
    expect(el.textContent).toContain("14/20,000 (99.9% left)");
    expect(el.querySelector("[role='meter']")?.getAttribute("aria-valuenow")).toBe("99.9");
  });

  it.each([
    [0, "100%"],
    [1, "99.9%"],
    [19_999, "0.1%"],
    [20_000, "0%"],
  ])("tells a quota with %i of 20,000 used from a full or an empty one", (used, left) => {
    const provider = "qwen-cloud-token-plan";
    const quotas = { monthly: { used, total: 20_000, resetAt: futureReset(700) } };
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: provider,
          connection: { id: "plan", provider } as ConnectionRowConnection,
          cache: { quotas } as ProviderQuotaCacheEntry,
        })}
      />
    );
    expect(el.textContent).toContain(`Monthly ${left} left`);
  });

  it("expands to per-window details with reset countdowns", () => {
    const el = mount(<ConnectionQuotaPanel {...panelProps()} />);
    const toggle = el.querySelector<HTMLButtonElement>("button[aria-label='Usage details']")!;
    expect(toggle).not.toBeNull();
    act(() => toggle.click());
    expect(el.textContent).toContain("resets in ");
  });

  it("renders claude percentage-only windows with compact labels", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "claude",
          connection: {
            id: "c2",
            provider: "claude",
            name: "Claude account",
          } as ConnectionRowConnection,
          cache: {
            quotas: {
              "session (5h)": {
                used: 0,
                total: 0,
                remainingPercentage: 30,
                resetAt: futureReset(3),
              },
              "weekly (7d)": {
                used: 0,
                total: 0,
                remainingPercentage: 80,
                resetAt: futureReset(120),
              },
            },
            plan: "Claude Max",
            message: null,
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    expect(el.textContent).toContain("5h 30% left");
    expect(el.textContent).toContain("7d 80% left");
  });

  it("shows only reported Claude windows and preserves an observed zero", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "claude",
          connection: { id: "claude-weekly", provider: "claude" } as ConnectionRowConnection,
          cache: {
            quotas: {
              "session (5h)": null,
              "weekly (7d)": {
                used: 0,
                total: 100,
                remainingPercentage: 100,
                resetAt: futureReset(120),
              },
            },
            modelQuotas: { "weekly sonnet (7d)": null },
          },
        })}
      />
    );
    expect(el.textContent).toContain("7d 100% left");
    expect(el.textContent).not.toContain("5h");
    expect(el.textContent).not.toContain("sonnet");
    act(() => el.querySelector<HTMLButtonElement>("button[aria-label='Usage details']")!.click());
    expect(el.textContent).not.toContain("session (5h)");
  });

  it("surfaces worst per-model windows as chips when no rolling windows exist (antigravity)", () => {
    const modelQuota = (used: number, remaining: number) => ({
      used,
      total: 100,
      remainingPercentage: remaining,
      resetAt: futureReset(24),
    });
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "antigravity",
          connection: {
            id: "c3",
            provider: "antigravity",
            name: "Antigravity account",
          } as ConnectionRowConnection,
          cache: {
            quotas: {
              "gemini-2.5-pro": modelQuota(10, 90),
              "claude-4-sonnet": modelQuota(4, 96),
              "gemini-3-flash": modelQuota(70, 30),
              "gpt-oss-120b": modelQuota(2, 98),
              "claude-opus-4-6": modelQuota(1, 99),
              credits: { remaining: 120 },
            },
            plan: "Ultra",
            message: null,
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    // no 5h/7d keys → the 3 most-consumed model windows become chips directly
    expect(el.textContent).toContain("gemini-3-flash 30% left");
    expect(el.textContent).toContain("gemini-2.5-pro 90% left");
    expect(el.textContent).toContain("claude-4-sonnet 96% left");
    // remaining two fold behind +2; credits stay a chip
    expect(el.textContent).toContain("+2");
    expect(el.textContent).toContain("120 credits");
    // most-consumed first: flash before pro
    expect(el.textContent!.indexOf("gemini-3-flash")).toBeLessThan(
      el.textContent!.indexOf("gemini-2.5-pro")
    );
  });

  it("shows only one model chip when rolling windows also exist (agy weekly + models)", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "agy",
          connection: {
            id: "c4",
            provider: "agy",
            name: "AGY account",
          } as ConnectionRowConnection,
          cache: {
            quotas: {
              gemini_weekly: {
                used: 0,
                total: 0,
                remainingPercentage: 55,
                resetAt: futureReset(90),
              },
              "gemini-2.5-pro": {
                used: 10,
                total: 100,
                remainingPercentage: 90,
                resetAt: futureReset(24),
              },
              "claude-4-sonnet": {
                used: 4,
                total: 100,
                remainingPercentage: 96,
                resetAt: futureReset(24),
              },
            },
            plan: "Pro",
            message: null,
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    expect(el.textContent).toContain("7d 55% left");
    // single worst model chip (pro), the rest folded
    expect(el.textContent).toContain("gemini-2.5-pro 90% left");
    expect(el.textContent).toContain("+1");
  });

  it("surfaces an upstream error message when only a message row exists", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          cache: {
            quotas: {},
            plan: null,
            message: "usage endpoint rate limited",
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    expect(el.textContent).toContain("usage endpoint rate limited");
  });

  it("surfaces a top-level message alongside parsed quota rows (xiaomi-mimo fallback)", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "xiaomi-mimo",
          connection: {
            id: "c5",
            provider: "xiaomi-mimo",
            name: "MiMo account",
          } as ConnectionRowConnection,
          cache: {
            quotas: {
              monthly: {
                used: 14_954_038_035,
                total: 38_000_000_000,
                remainingPercentage: 60.6,
                resetAt: futureReset(72),
              },
            },
            plan: "Xiaomi MiMo Token Plan (OmniRoute-tracked)",
            message: "MiMo console cookie missing or expired — set the cookie to read live quota.",
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    // the row count must not gate the hint: without this the fallback counters
    // render as if they were live console numbers.
    expect(el.textContent).toContain("MiMo console cookie missing or expired");
  });

  it("offers a first fetch when no cache exists yet and fires onRefresh", () => {
    const onRefresh = vi.fn();
    const el = mount(<ConnectionQuotaPanel {...panelProps({ cache: null, onRefresh })} />);
    expect(el.textContent).toContain("No usage data yet");
    const refresh = el.querySelector<HTMLButtonElement>("button[aria-label='Refresh usage']")!;
    act(() => refresh.click());
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("renders kilocode coding-plan 5h/1w/1mo windows in order before balance", () => {
    const el = mount(
      <ConnectionQuotaPanel
        {...panelProps({
          providerId: "kilocode",
          connection: {
            id: "c-kilo",
            provider: "kilocode",
            name: "Kilo account",
          } as ConnectionRowConnection,
          cache: {
            quotas: {
              balance: {
                remaining: 305.5,
                remainingPercentage: 100,
                currency: "USD",
                displayName: "Balance (USD)",
                unlimited: true,
              },
              codingPlan_byteplus_sub_1_short_term: {
                used: 11,
                total: 100,
                remainingPercentage: 89,
                resetAt: futureReset(2),
                displayName: "Enterprise Coding Plan Lite (5h)",
              },
              codingPlan_byteplus_sub_1_weekly: {
                used: 31,
                total: 100,
                remainingPercentage: 69,
                resetAt: futureReset(24),
                displayName: "Enterprise Coding Plan Lite (1w)",
              },
              codingPlan_byteplus_sub_1_monthly: {
                used: 31,
                total: 100,
                remainingPercentage: 69,
                resetAt: futureReset(240),
                displayName: "Enterprise Coding Plan Lite (1mo)",
              },
            },
            plan: "Kilo Code",
            message: null,
            fetchedAt: new Date().toISOString(),
          },
        })}
      />
    );
    const text = el.textContent ?? "";
    const i5h = text.indexOf("5h 89% left");
    const i7d = text.indexOf("7d 69% left");
    const iMo = text.indexOf("Monthly 69% left");
    const iBal = text.indexOf("$305.50");
    expect(i5h).toBeGreaterThan(-1);
    expect(i7d).toBeGreaterThan(i5h);
    expect(iMo).toBeGreaterThan(i7d);
    expect(iBal).toBeGreaterThan(iMo);
  });

  it("formats USD wallet balance rows as currency instead of generic credits", () => {
    const mountUmans = (id: string, remaining: number) =>
      mount(
        <ConnectionQuotaPanel
          {...panelProps({
            providerId: "openai-compatible-chat-umans",
            connection: {
              id,
              provider: "openai-compatible-chat-umans",
              name: "Umans",
            } as ConnectionRowConnection,
            cache: {
              quotas: {
                balance: {
                  used: 0,
                  total: 0,
                  remaining,
                  remainingPercentage: remaining > 0 ? 100 : 0,
                  resetAt: null,
                  unlimited: false,
                  displayOnly: true,
                  currency: "USD",
                  displayName: "Wallet Balance",
                },
              },
              plan: "Wallet",
              message: null,
              fetchedAt: new Date().toISOString(),
            },
          })}
        />
      );

    const posEl = mountUmans("u1", 26.35);
    expect(posEl.textContent).toContain("$26.35");
    expect(posEl.textContent).not.toContain("credits");

    expect(mountUmans("u2", -3.5).textContent).toContain("-$3.50");
  });
});

describe("ConnectionRow quota gating", () => {
  const claudeCache: ProviderQuotaCacheEntry = {
    quotas: {
      "session (5h)": { used: 0, total: 0, remainingPercentage: 11, resetAt: futureReset(1) },
      "weekly (7d)": { used: 0, total: 0, remainingPercentage: 77, resetAt: futureReset(100) },
    },
    plan: "Claude Max",
    message: null,
    fetchedAt: new Date().toISOString(),
  };

  function rowProps(
    connection: ConnectionRowConnection,
    quotaCache?: ProviderQuotaCacheEntry | null
  ) {
    return {
      connection,
      isOAuth: true,
      isFirst: true,
      isLast: true,
      onMoveUp: () => {},
      onMoveDown: () => {},
      onToggleActive: () => {},
      onToggleRateLimit: () => {},
      onRetest: () => {},
      onEdit: () => {},
      onDelete: () => {},
      quotaCache,
      onRefreshQuota: vi.fn(),
    };
  }

  it("renders the quota strip and the plan badge for a supported provider", () => {
    const el = mount(
      React.createElement(ConnectionRow, {
        ...rowProps(
          { id: "a1", provider: "claude", name: "Claude", testStatus: "active" },
          claudeCache
        ),
      } as never)
    );
    expect(el.textContent).toContain("5h 11% left");
    expect(el.textContent).toContain("7d 77% left");
    expect(el.textContent).toContain("Claude Max");
  });

  it("hides the quota strip when the connection opted out (quotaVisible=false)", () => {
    const el = mount(
      React.createElement(ConnectionRow, {
        ...rowProps(
          {
            id: "a2",
            provider: "claude",
            name: "Claude hidden",
            testStatus: "active",
            quotaVisible: false,
          },
          claudeCache
        ),
      } as never)
    );
    expect(el.textContent).not.toContain("5h 11% left");
    expect(el.textContent).not.toContain("Claude Max");
  });

  it("hides the quota strip for providers without a usage API", () => {
    const el = mount(
      React.createElement(ConnectionRow, {
        ...rowProps(
          { id: "a3", provider: "openai", name: "OpenAI", testStatus: "active" },
          claudeCache
        ),
      } as never)
    );
    expect(el.textContent).not.toContain("5h 11% left");
  });
});
