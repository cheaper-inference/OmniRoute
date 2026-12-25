// Poll timing comes from the request body, so the server bounds it: a caller must not make
// the gateway poll a provider at network speed or hold a request open for hours. pollBounds.ts
// caps the high side (interval and window) at the handlers that use it; this adds the low
// side (an interval floor) everywhere, and the window cap at the handlers that still read the
// raw value (Adobe Firefly, Stability creative upscale, SYNTX), by clamping the body once at
// each dispatcher entry.
const MIN_INTERVAL_MS = 500;
export const MAX_POLL_TIMEOUT_MS = 600_000;
// Video jobs run longer; this matches the ceiling the xAI video handler already enforces and
// stays above the 900 s RenderHour video window that pollBounds.ts keeps reachable.
export const MAX_VIDEO_POLL_TIMEOUT_MS = 1_800_000;

function wholeMs(value: unknown): number | null {
  // Only numbers and numeric strings: Number() on an arbitrary JSON object can throw.
  if (typeof value !== "number" && typeof value !== "string") return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
}

/** A copy of the body with its poll interval floored and its timeouts capped. */
export function clampPollBody<T>(body: T, maxTimeoutMs = MAX_POLL_TIMEOUT_MS): T {
  if (!body || typeof body !== "object") return body;
  const input = body as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  // Junk (zero, negative, non-numeric) stays as sent: every handler falls back to its default.
  const interval = wholeMs(input.poll_interval_ms);
  if (interval !== null) out.poll_interval_ms = Math.max(MIN_INTERVAL_MS, interval);
  for (const key of ["timeout_ms", "poll_timeout_ms"]) {
    const value = wholeMs(input[key]);
    if (value !== null) out[key] = Math.min(maxTimeoutMs, value);
  }
  const changed = Object.keys(out).some((key) => out[key] !== input[key]);
  return changed ? ({ ...input, ...out } as T) : body;
}
