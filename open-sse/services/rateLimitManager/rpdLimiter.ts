/**
 * rateLimitManager/rpdLimiter — per-connection daily request (RPD) counting.
 *
 * Two reset modes read the same history, so switching between them keeps the count:
 * - "rolling" (default): the last 24 hours.
 * - "fixed": the UTC day that starts at `rpdResetTime` ("HH:MM", default "00:00").
 *
 * Requests are kept as one count per minute: at most 1,440 entries per connection
 * whatever the cap is, small enough to store and bring back after a restart. In
 * rolling mode a minute leaves the window together with its last request.
 *
 * Pure and Bottleneck-free so RPD exhaustion always fails fast without queueing.
 *
 * @module services/rateLimitManager/rpdLimiter
 */

import type { RpdUsageSnapshot } from "./rpdStore";

export const RPD_WINDOW_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
const RESET_TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

export type RpdResetMode = "rolling" | "fixed";

/** The daily-cap fields of a connection's `rateLimitOverrides`. */
export interface RpdOverrides {
  rpd?: number;
  rpdResetMode?: RpdResetMode;
  rpdResetTime?: string;
}

export interface DailyUtcWindow {
  periodStartAt: number;
  nextResetAt: number;
}

export type RpdConsumeResult =
  | {
      allowed: true;
      mode: RpdResetMode;
      limit: number;
      remaining: number;
      /** Give the slot back: the request never reached the provider. */
      release: () => void;
      untilMs?: undefined;
    }
  | {
      allowed: false;
      mode: RpdResetMode;
      limit: number;
      remaining: 0;
      /** Epoch ms when a slot frees up. */
      untilMs: number;
    };

interface MinuteCount {
  /** Time of the last request counted in this minute. */
  at: number;
  count: number;
}

interface ConnectionUsage {
  /** Oldest first. */
  minutes: MinuteCount[];
  /** The `rate_limited_until` the daily cap wrote, so only that value is ever cleared. */
  parkedUntil?: number;
}

/**
 * Compute the active UTC daily window `[periodStartAt, nextResetAt)` for a
 * given `"HH:MM"` reset time (defaults to `"00:00"` UTC).
 */
export function getDailyUtcWindow(resetTime = "00:00", now = Date.now()): DailyUtcWindow {
  const match = RESET_TIME_PATTERN.exec(resetTime.trim());
  const hours = match ? Number(match[1]) : 0;
  const minutes = match ? Number(match[2]) : 0;

  const candidate = new Date(now).setUTCHours(hours, minutes, 0, 0);
  if (now >= candidate) {
    return { periodStartAt: candidate, nextResetAt: candidate + RPD_WINDOW_MS };
  }
  return { periodStartAt: candidate - RPD_WINDOW_MS, nextResetAt: candidate };
}

function totalOf(minutes: MinuteCount[]): number {
  return minutes.reduce((total, minute) => total + minute.count, 0);
}

/** When enough of the oldest requests have left the window to free one slot. */
function rollingResetAt(minutes: MinuteCount[], requestsToFree: number, windowMs: number): number {
  let freed = 0;
  for (const minute of minutes) {
    freed += minute.count;
    if (freed >= requestsToFree) return minute.at + windowMs;
  }
  return 0;
}

function addRequest(minutes: MinuteCount[], now: number): MinuteCount {
  const last = minutes.at(-1);
  if (last && Math.floor(last.at / MINUTE_MS) === Math.floor(now / MINUTE_MS)) {
    last.at = now;
    last.count += 1;
    return last;
  }
  const minute = { at: now, count: 1 };
  minutes.push(minute);
  return minute;
}

function readStoredMinutes(raw: unknown, now: number): MinuteCount[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is [number, number] => {
      if (!Array.isArray(entry)) return false;
      const [at, count] = entry as unknown[];
      return (
        typeof at === "number" &&
        at > now - RPD_WINDOW_MS &&
        at <= now &&
        Number.isInteger(count) &&
        (count as number) > 0
      );
    })
    .map(([at, count]) => ({ at, count }));
}

export class ConnectionRpdLimiter {
  private readonly now: () => number;
  private readonly usage = new Map<string, ConnectionUsage>();

  constructor(opts: { now?: () => number } = {}) {
    this.now = opts.now ?? Date.now;
  }

  /**
   * Check and take one daily request slot for `connectionId` when
   * `overrides.rpd > 0`. Returns immediately without queueing; `null` = no cap.
   */
  tryConsume(connectionId: string, overrides: RpdOverrides | undefined): RpdConsumeResult | null {
    const limit = overrides?.rpd;
    if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0) {
      return null;
    }

    const now = this.now();
    const mode: RpdResetMode = overrides?.rpdResetMode === "fixed" ? "fixed" : "rolling";
    const fixedWindow = mode === "fixed" ? getDailyUtcWindow(overrides?.rpdResetTime, now) : null;
    const usage = this.usageOf(connectionId, now);
    const counted = fixedWindow
      ? usage.minutes.filter((minute) => minute.at >= fixedWindow.periodStartAt)
      : usage.minutes;
    const used = totalOf(counted);

    if (used >= limit) {
      const resetAt =
        fixedWindow?.nextResetAt ?? rollingResetAt(counted, used - limit + 1, RPD_WINDOW_MS);
      return { allowed: false, mode, limit, remaining: 0, untilMs: Math.max(now + 1000, resetAt) };
    }

    const minute = addRequest(usage.minutes, now);
    let released = false;
    return {
      allowed: true,
      mode,
      limit,
      remaining: limit - used - 1,
      release: () => {
        if (released) return;
        released = true;
        minute.count -= 1;
        if (minute.count > 0) return;
        const index = usage.minutes.indexOf(minute);
        if (index !== -1) usage.minutes.splice(index, 1);
      },
    };
  }

  setParkedUntil(connectionId: string, untilMs: number): void {
    const usage = this.usage.get(connectionId);
    if (usage) usage.parkedUntil = untilMs;
  }

  /** Read and forget the pause the daily cap wrote on this connection. */
  takeParkedUntil(connectionId: string): number | undefined {
    const usage = this.usage.get(connectionId);
    const untilMs = usage?.parkedUntil;
    if (usage) delete usage.parkedUntil;
    return untilMs;
  }

  /** Forget one connection (true when there was something to forget), or all of them. */
  clear(connectionId?: string): boolean {
    if (connectionId !== undefined) return this.usage.delete(connectionId);
    const hadUsage = this.usage.size > 0;
    this.usage.clear();
    return hadUsage;
  }

  /** State to store for one connection; `null` when nothing is left worth keeping. */
  snapshot(connectionId: string): RpdUsageSnapshot | null {
    const usage = this.usage.get(connectionId);
    if (!usage || (usage.minutes.length === 0 && usage.parkedUntil === undefined)) return null;
    return {
      minutes: usage.minutes.map(({ at, count }): [number, number] => [at, count]),
      ...(usage.parkedUntil === undefined ? {} : { parkedUntil: usage.parkedUntil }),
    };
  }

  /** Bring back a stored state. False when it is malformed or older than the window. */
  restore(connectionId: string, stored: unknown): boolean {
    const record = (stored && typeof stored === "object" ? stored : {}) as Record<string, unknown>;
    const now = this.now();
    const usage: ConnectionUsage = { minutes: readStoredMinutes(record.minutes, now) };
    if (typeof record.parkedUntil === "number" && record.parkedUntil > now) {
      usage.parkedUntil = record.parkedUntil;
    }
    if (usage.minutes.length === 0 && usage.parkedUntil === undefined) return false;
    this.usage.set(connectionId, usage);
    return true;
  }

  private usageOf(connectionId: string, now: number): ConnectionUsage {
    let usage = this.usage.get(connectionId);
    if (!usage) {
      usage = { minutes: [] };
      this.usage.set(connectionId, usage);
    }
    const firstLive = usage.minutes.findIndex((minute) => minute.at > now - RPD_WINDOW_MS);
    usage.minutes.splice(0, firstLive === -1 ? usage.minutes.length : firstLive);
    return usage;
  }
}
