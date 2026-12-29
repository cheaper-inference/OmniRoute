export type WebhookEvent =
  | "request.completed"
  | "request.failed"
  | "quota.exceeded"
  | "proxy.set_aside"
  | "proxy.pool.exhausted"
  | "provider.reset_redeemed"
  | "provider.exhausted"
  | "connection.auth_failed"
  | "token.refresh_failed"
  | "test.ping";

export const WEBHOOK_EVENT_VALUES = [
  "request.completed",
  "request.failed",
  "quota.exceeded",
  "proxy.set_aside",
  "proxy.pool.exhausted",
  "provider.reset_redeemed",
  "provider.exhausted",
  "connection.auth_failed",
  "token.refresh_failed",
  "test.ping",
] as const;

/**
 * Account-level alerts a "*" subscription does not cover: a webhook receives them only when it
 * names them. connection.auth_failed can fire for every account of a pool, so a catch-all
 * endpoint would otherwise start receiving it without asking.
 */
export const OPT_IN_WEBHOOK_EVENTS: readonly WebhookEvent[] = [
  "connection.auth_failed",
  "token.refresh_failed",
];

export function isOptInWebhookEvent(event: string): boolean {
  return (OPT_IN_WEBHOOK_EVENTS as readonly string[]).includes(event);
}

export interface EventDescription {
  label: string;
  description: string;
  emoji: string;
  exampleData: Record<string, unknown>;
}

export const EVENT_DESCRIPTIONS: Record<WebhookEvent, EventDescription> = {
  "request.completed": {
    label: "Request Completed",
    emoji: "✅",
    description: "Triggered when an upstream request completes successfully (HTTP 2xx).",
    exampleData: {
      model: "claude-opus-4-7",
      provider: "claude",
      latencyMs: 1240,
      tokensIn: 142,
      tokensOut: 38,
    },
  },
  "request.failed": {
    label: "Request Failed",
    emoji: "🚨",
    description: "Triggered when a request fails after all retries and fallback combo targets.",
    exampleData: {
      model: "claude-opus-4-7",
      provider: "claude",
      error: "503 Service Unavailable",
      attempts: 3,
    },
  },
  "quota.exceeded": {
    label: "Quota Exceeded",
    emoji: "📊",
    description: "A usage threshold (e.g. 95% of quota) was reached.",
    exampleData: { quota: "daily_tokens", used: 950000, limit: 1000000, pct: 95 },
  },
  "proxy.set_aside": {
    label: "Proxy Set Aside",
    emoji: "🚧",
    description:
      "Triggered when a pool member is temporarily set aside after repeated refusals. Transition only, never per request.",
    exampleData: {
      reason: "ip_quota_429",
      setAsideUntil: "2026-09-24T12:40:00.000Z",
      durationMs: 60000,
      egressKeyMasked: "https://u***@ho***le:8080",
    },
  },
  "proxy.pool.exhausted": {
    label: "Proxy Pool Exhausted",
    emoji: "🪫",
    description:
      "Triggered when every member of a pool scope is set aside and selection falls back to fail-closed serving.",
    exampleData: {
      scope: "global",
      poolSize: 3,
      setAsideCount: 3,
      fallback: "fail-closed-serve",
    },
  },
  "provider.reset_redeemed": {
    label: "Banked Reset Redeemed",
    emoji: "🔄",
    description:
      "Triggered when auto-apply banked resets successfully redeems a reset credit or the Claude weekly session reset for an account.",
    exampleData: {
      connectionId: "conn-a",
      provider: "codex",
      creditType: "codexCredits",
      mode: "eager",
      trigger: "walled-session",
    },
  },
  "provider.exhausted": {
    label: "Provider Exhausted",
    emoji: "🛑",
    description:
      "Triggered when every account of a provider is cooling down, so the provider cannot serve requests. At most once per provider every 10 minutes.",
    exampleData: {
      provider: "openai",
      connectionsCount: 3,
      retryAfter: "2026-11-08T12:40:00.000Z",
    },
  },
  "connection.auth_failed": {
    label: "Connection Auth Failed",
    emoji: "🔑",
    description:
      "Triggered when one account fails authentication: a request got a 401/403 for it (at most once per account every 10 minutes), or it now needs re-authentication (once per episode). A refresh that fixes the token in time sends nothing. Requires explicit subscription.",
    exampleData: {
      provider: "codex",
      connectionId: "conn-a",
      account: "ali*******@*******com",
      stage: "refresh",
      status: null,
      code: "refresh_token_reused",
      needsReauth: true,
    },
  },
  "token.refresh_failed": {
    label: "Token Refresh Failed",
    emoji: "🔐",
    description:
      "An OAuth token refresh failed for a provider connection. Requires explicit subscription.",
    exampleData: { provider: "claude", connectionId: "conn-a", errorClass: "refresh_failed" },
  },
  "test.ping": {
    label: "Test Ping",
    emoji: "🏓",
    description: "Manual test delivery to verify your webhook is reachable.",
    exampleData: { message: "Test ping from OmniRoute", webhookId: "preview" },
  },
};
