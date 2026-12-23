const LOG_INTERVAL_MS = 60_000;

/** True at most once a minute per level, combo and code. */
export function createLogLimiter(): (
  level: "warn" | "error",
  comboName: string,
  code: string
) => boolean {
  const loggedAt = new Map<string, number>();
  return (level, comboName, code) => {
    const now = Date.now();
    for (const [key, at] of loggedAt) {
      if (now - at >= LOG_INTERVAL_MS) loggedAt.delete(key);
    }
    const key = JSON.stringify([level, comboName, code]);
    if (loggedAt.has(key)) return false;
    loggedAt.set(key, now);
    return true;
  };
}
