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
import { RPD_RESET_TIME_REGEX } from "@/lib/db/providers/columns";
import { SlidingWindowLimiter } from "../slidingWindowLimiter";

export const RPD_WINDOW_MS = 24 * 60 * 60 * 1000;

export interface DailyUtcWindow {
  periodStartAt: number;
  nextResetAt: number;
}

export interface FixedRpdSnapshot {
  periodStartAt: number;
  resetTime: string;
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

export class ConnectionRpdLimiter {
  private readonly now: () => number;
  private readonly rollingLimiter: SlidingWindowLimiter;
  private readonly fixedWindows = new Map<string, FixedRpdSnapshot>();

  constructor(opts: { now?: () => number } = {}) {
    this.now = opts.now ?? Date.now;
    this.rollingLimiter = new SlidingWindowLimiter({ now: this.now });
  }

  /**
   * Check and consume one daily request slot for `connectionId` when
   * `overrides.rpd > 0`. Returns immediately without queueing.
   */
  tryConsume(
    connectionId: string,
    overrides:
      Pick<ConnectionRateLimitOverrides, "rpd" | "rpdResetMode" | "rpdResetTime"> | undefined
  ): RpdConsumeResult | null {
    const limit = overrides?.rpd;
    if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0) {
      return null;
    }

    const mode: RpdResetMode = overrides?.rpdResetMode === "fixed" ? "fixed" : "rolling";
    const now = this.now();

    if (mode === "fixed") {
      const resetTime = normalizeRpdResetTime(overrides?.rpdResetTime);
      const window = getDailyUtcWindow(resetTime, now);
      let entry = this.fixedWindows.get(connectionId);
      if (!entry || entry.periodStartAt !== window.periodStartAt || entry.resetTime !== resetTime) {
        entry = { periodStartAt: window.periodStartAt, resetTime, count: 0 };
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
      windowMs: RPD_WINDOW_MS,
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
      const current = getDailyUtcWindow(entry.resetTime, now);
      if (entry.periodStartAt === current.periodStartAt && entry.count > 0) {
        out[connectionId] = { ...entry };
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
      const periodStartAt = typeof record.periodStartAt === "number" ? record.periodStartAt : -1;
      const count =
        typeof record.count === "number" && record.count > 0 ? Math.floor(record.count) : 0;
      if (count <= 0) continue;
      const current = getDailyUtcWindow(resetTime, now);
      if (periodStartAt === current.periodStartAt) {
        this.fixedWindows.set(connectionId, { periodStartAt, resetTime, count });
      }
    }
  }
}
