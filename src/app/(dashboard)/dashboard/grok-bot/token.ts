// Refresh before an interactive operation can run into expiry.
export const REFRESH_SKEW_MS = 60_000;

function parseMs(value: string | null | undefined): number {
  if (typeof value !== "string" || value === "") return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function needsRefresh(
  connection: {
    accessToken?: string | null;
    refreshToken?: string | null;
    expiresAt?: string | null;
    tokenExpiresAt?: string | null;
  },
  nowMs: number
): boolean {
  if (typeof connection.accessToken !== "string" || connection.accessToken === "") return true;
  if (typeof connection.refreshToken !== "string" || connection.refreshToken === "") return false;
  const expiry = parseMs(connection.tokenExpiresAt) || parseMs(connection.expiresAt);
  if (expiry === 0) return false;
  return nowMs + REFRESH_SKEW_MS >= expiry;
}

/**
 * The expiry to persist after a refresh. An answer without a readable expiry
 * must neither keep the spent one (every later request would refresh again) nor
 * write nothing (a missing expiry means it never refreshes again), so a short
 * assumed lifetime is written instead.
 */
export function nextExpiry(expiresAt: string, nowMs: number, assumedMs = 30 * 60 * 1000): string {
  return expiresAt === "" ? new Date(nowMs + assumedMs).toISOString() : expiresAt;
}
