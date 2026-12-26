/**
 * Configuration for opt-in quota window auto-ping.
 */

export const QUOTA_AUTOPING_TICK_INTERVAL_MS = 60_000;
// How long a connection must stay quiet after a failed ping before we retry it.
export const QUOTA_AUTOPING_FAILURE_COOLDOWN_MS = 15 * 60 * 1000;
// Poll fixed windows around their reset boundary and accept a short observation delay.
export const QUOTA_AUTOPING_REFRESH_AHEAD_MS = 5 * 60 * 1000;
// Must spend the regular Gemini quota family, the one the scheduler tracks (gemini_session /
// gemini_weekly): Carbon draws from the separate Argon weekly pool. Hydrogen is also the only
// model on the Free & Plus plans, so the ping works on every plan.
export const ANTIGRAVITY_AUTO_PING_MODEL = "gemini-4-hydrogen-low";
// #13601: never ping to warm a window whose reset is further out than this.
// The Codex session window rolls every ~5h; a reset days away means the
// account is long-term exhausted/disabled and the ping can only fail —
// previously one such account produced 146 futile `ping failed` warns.
export const QUOTA_AUTOPING_FAR_RESET_SKIP_MS = 24 * 60 * 60 * 1000;

export type QuotaAutoPingProvider = "codex" | "antigravity";

export type QuotaAutoPingProviderConfig = {
  settingsKey: "codexAutoPing" | "antigravityAutoPing";
  quotaKey: string;
  /** Never re-ping the same connection more often than this, even across resets. */
  minPingIntervalMs: number;
  pingText: string;
};

type CodexAutoPingConfig = QuotaAutoPingProviderConfig & {
  resetAtDriftMs: number;
  pingInstructions: string;
  pingReasoningEffort: string;
};

export const QUOTA_AUTO_PING_PROVIDER_IDS = ["codex", "antigravity"] as const;

export const QUOTA_AUTOPING_PROVIDERS = {
  codex: {
    settingsKey: "codexAutoPing",
    quotaKey: "session",
    resetAtDriftMs: 30_000,
    minPingIntervalMs: 10 * 60 * 1000,
    pingText: "hi",
    pingInstructions: "Reply with OK.",
    pingReasoningEffort: "none",
  },
  antigravity: {
    settingsKey: "antigravityAutoPing",
    quotaKey: "gemini_session",
    minPingIntervalMs: 10 * 60 * 1000,
    pingText: "hi",
  },
} satisfies { codex: CodexAutoPingConfig; antigravity: QuotaAutoPingProviderConfig };
