export function getWarmupBackoffUntil(streak: number): string {
  const baseMs = 5 * 60 * 1000;
  const capMs = 240 * 60 * 1000;
  const backoffMs = Math.min(baseMs * Math.pow(2, streak - 1), capMs);
  return new Date(Date.now() + backoffMs).toISOString();
}

export function nextWarmupBackoff(previousStreak: number | undefined, retryAfterSeconds?: number) {
  const streak = (previousStreak ?? 0) + 1;
  const until =
    retryAfterSeconds && Number.isFinite(retryAfterSeconds)
      ? new Date(Date.now() + retryAfterSeconds * 1000).toISOString()
      : getWarmupBackoffUntil(streak);
  return { streak, until };
}
