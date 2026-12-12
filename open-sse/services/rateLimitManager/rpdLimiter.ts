/**
 * rateLimitManager/rpdLimiter — per-connection daily request (RPD) enforcement.
 *
 * Supports two reset modes:
 * - "rolling" (default): trailing 24h window via SlidingWindowLimiter.
 * - "fixed": fixed daily UTC window resetting at `rpdResetTime` ("HH:MM", default "00:00").
 *
 * Pure and Bottleneck-free so RPD exhaustion always fails fast without queueing.
 *
 * @module services/rateLimitManager/rpdLimiter
 */

import type { ConnectionRateLimitOverrides, RpdResetMode } from "@/lib/db/providers/columns";
import {
  RPD_RESET_TIME_REGEX,
  RPD_WINDOW_HOURS_MAX,
  RPD_WINDOW_HOURS_MIN,
} from "@/lib/db/providers/columns";
import { SlidingWindowLimiter } from "../slidingWindowLimiter";

export const HOUR_MS = 60 * 60 * 1000;
export const RPD_WINDOW_MS = 24 * HOUR_MS;

export interface DailyUtcWindow {
  periodStartAt: number;
  nextResetAt: number;
}

export interface FixedRpdSnapshot {
  periodStartAt: number;
  resetTime: string;
  windowHours?: number;
  count: number;
}

export type RpdConsumeResult =
  | {
      allowed: true;
      mode: RpdResetMode;
      limit: number;
      remaining?: number;
      untilMs?: undefined;
      retryAfterMs?: undefined;
    }
  | {
      allowed: false;
      mode: RpdResetMode;
      limit: number;
      remaining: 0;
      untilMs: number;
      retryAfterMs: number;
    };

/**
 * Compute the active UTC daily window `[periodStartAt, nextResetAt)` for a
 * given `"HH:MM"` reset time (defaults to `"00:00"` UTC).
 */
export function getDailyUtcWindow(resetTime = "00:00", now = Date.now()): DailyUtcWindow {
  const valid = RPD_RESET_TIME_REGEX.test(resetTime) ? resetTime : "00:00";
  const [hoursStr, minutesStr] = valid.split(":");
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);

  const d = new Date(now);
  const candidate = Date.UTC(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate(),
    hours,
    minutes,
    0,
    0
  );

  if (now >= candidate) {
    return { periodStartAt: candidate, nextResetAt: candidate + RPD_WINDOW_MS };
  }
  return { periodStartAt: candidate - RPD_WINDOW_MS, nextResetAt: candidate };
}

export function normalizeRpdResetTime(resetTime: unknown): string {
  if (typeof resetTime !== "string") return "00:00";
  const trimmed = resetTime.trim();
  return RPD_RESET_TIME_REGEX.test(trimmed) ? trimmed : "00:00";
}

export function normalizeRpdWindowHours(windowHours: unknown): number {
  if (
    typeof windowHours === "number" &&
    Number.isInteger(windowHours) &&
    windowHours >= RPD_WINDOW_HOURS_MIN &&
    windowHours <= RPD_WINDOW_HOURS_MAX
  ) {
    return windowHours;
  }
  return RPD_WINDOW_HOURS_MAX;
}

/**
 * Compute the active UTC window `[periodStartAt, nextResetAt)` for a given
 * `"HH:MM"` anchor time and `windowHours` (1..24, defaulting to 24).
 */
export function getFixedUtcWindow(
  resetTime = "00:00",
  windowHours = RPD_WINDOW_HOURS_MAX,
  now = Date.now()
): DailyUtcWindow {
  const hours = normalizeRpdWindowHours(windowHours);
  const daily = getDailyUtcWindow(resetTime, now);
  if (hours === RPD_WINDOW_HOURS_MAX) return daily;

  const windowMs = hours * HOUR_MS;
  const slotIndex = Math.max(0, Math.floor((now - daily.periodStartAt) / windowMs));
  const periodStartAt = daily.periodStartAt + slotIndex * windowMs;
  return { periodStartAt, nextResetAt: periodStartAt + windowMs };
}

export class ConnectionRpdLimiter {
  private readonly now: () => number;
  private readonly rollingLimiter: SlidingWindowLimiter;
  private readonly fixedWindows = new Map<string, FixedRpdSnapshot>();

  constructor(opts: { now?: () => number } = {}) {
    this.now = opts.now ?? Date.now;
    this.rollingLimiter = new SlidingWindowLimiter({ now: this.now });
  }

  /**
   * Check and consume one window request slot for `connectionId` when
   * `overrides.rpd > 0`. Returns immediately without queueing.
   */
  tryConsume(
    connectionId: string,
    overrides:
      | Pick<
          ConnectionRateLimitOverrides,
          "rpd" | "rpdResetMode" | "rpdResetTime" | "rpdWindowHours"
        >
      | undefined
  ): RpdConsumeResult | null {
    const limit = overrides?.rpd;
    if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0) {
      return null;
    }

    const mode: RpdResetMode = overrides?.rpdResetMode === "fixed" ? "fixed" : "rolling";
    const windowHours = normalizeRpdWindowHours(overrides?.rpdWindowHours);
    const windowMs = windowHours * HOUR_MS;
    const now = this.now();

    if (mode === "fixed") {
      const resetTime = normalizeRpdResetTime(overrides?.rpdResetTime);
      const window = getFixedUtcWindow(resetTime, windowHours, now);
      let entry = this.fixedWindows.get(connectionId);
      if (
        !entry ||
        entry.periodStartAt !== window.periodStartAt ||
        entry.resetTime !== resetTime ||
        normalizeRpdWindowHours(entry.windowHours) !== windowHours
      ) {
        entry = { periodStartAt: window.periodStartAt, resetTime, windowHours, count: 0 };
        this.fixedWindows.set(connectionId, entry);
      }

      if (entry.count >= limit) {
        return {
          allowed: false,
          mode,
          limit,
          remaining: 0,
          untilMs: window.nextResetAt,
          retryAfterMs: Math.max(1000, window.nextResetAt - now),
        };
      }

      entry.count += 1;
      return {
        allowed: true,
        mode,
        limit,
        remaining: Math.max(0, limit - entry.count),
      };
    }

    const result = this.rollingLimiter.tryAcquire(connectionId, {
      requests: limit,
      windowMs,
    });
    if (!result.allowed) {
      const retryAfterMs = Math.max(1000, result.retryAfterMs);
      return {
        allowed: false,
        mode,
        limit,
        remaining: 0,
        untilMs: now + retryAfterMs,
        retryAfterMs,
      };
    }

    return {
      allowed: true,
      mode,
      limit,
    };
  }

  /** Clear tracked RPD state for a connection (or all connections when omitted). */
  clear(connectionId?: string): void {
    if (connectionId === undefined) {
      this.fixedWindows.clear();
      this.rollingLimiter.reset();
      return;
    }
    this.fixedWindows.delete(connectionId);
    this.rollingLimiter.reset(connectionId);
  }

  /** Export active fixed-window counters for persistence across restarts. */
  exportFixedSnapshots(): Record<string, FixedRpdSnapshot> {
    const now = this.now();
    const out: Record<string, FixedRpdSnapshot> = {};
    for (const [connectionId, entry] of this.fixedWindows) {
      const windowHours = normalizeRpdWindowHours(entry.windowHours);
      const current = getFixedUtcWindow(entry.resetTime, windowHours, now);
      if (entry.periodStartAt === current.periodStartAt && entry.count > 0) {
        out[connectionId] = { ...entry, windowHours };
      }
    }
    return out;
  }

  /** Restore fixed-window counters whose UTC window is still active. */
  importFixedSnapshots(snapshots: Record<string, unknown>): void {
    const now = this.now();
    for (const [connectionId, raw] of Object.entries(snapshots)) {
      if (!raw || typeof raw !== "object") continue;
      const record = raw as Record<string, unknown>;
      const resetTime = normalizeRpdResetTime(record.resetTime);
      const windowHours = normalizeRpdWindowHours(record.windowHours);
      const periodStartAt = typeof record.periodStartAt === "number" ? record.periodStartAt : -1;
      const count =
        typeof record.count === "number" && record.count > 0 ? Math.floor(record.count) : 0;
      if (count <= 0) continue;
      const current = getFixedUtcWindow(resetTime, windowHours, now);
      if (periodStartAt === current.periodStartAt) {
        this.fixedWindows.set(connectionId, { periodStartAt, resetTime, windowHours, count });
      }
    }
  }
}
