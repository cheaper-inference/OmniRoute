/**
 * usage/groq.ts — Groq rate-limit sample for Provider Limits.
 *
 * Groq has no quota endpoint. Every API response carries x-ratelimit-* headers.
 * The models list is the same probe the connection test uses, so reading the
 * headers does not spend tokens.
 *
 *   x-ratelimit-limit-requests / remaining-requests / reset-requests  → requests per day
 *   x-ratelimit-limit-tokens   / remaining-tokens   / reset-tokens    → tokens per minute
 *   reset values are duration strings ("2m59.56s", "7.66s"), not timestamps.
 *
 * A missing header is the absence of a sample. It must not become remaining 0.
 */

import { createQuotaFromUsage, type UsageQuota } from "./quota.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";

const GROQ_MODELS_URL = "https://api.groq.com/openai/v1/models";
const FETCH_TIMEOUT_MS = 8_000;
const NO_SAMPLE_MESSAGE = "Groq connected. No rate-limit data reported for this key yet.";
const AUTH_MESSAGE = "Groq authentication failed. Check the API key.";

const DURATION_PART = /(\d+(?:\.\d+)?)(ms|s|m|h)/g;

function durationUnitMs(unit: string): number {
  if (unit === "h") return 3_600_000;
  if (unit === "m") return 60_000;
  if (unit === "ms") return 1;
  return 1_000;
}

/** Sum of a Groq duration string in milliseconds, or null when nothing matched. */
export function parseGroqDurationMs(value: string | null | undefined): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const matches = value.matchAll(new RegExp(DURATION_PART.source, "g"));
  let total = 0;
  let matched = false;
  for (const match of matches) {
    matched = true;
    total += Number(match[1]) * durationUnitMs(match[2]);
  }
  return matched ? total : null;
}

function resetAtFromGroqDuration(value: string | null): string | null {
  const ms = parseGroqDurationMs(value);
  return ms === null ? null : new Date(Date.now() + ms).toISOString();
}

function readFiniteHeader(headers: Headers, name: string): number | null {
  const raw = headers.get(name);
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

function buildGroqWindow(
  headers: Headers,
  limitKey: string,
  remainingKey: string,
  resetKey: string,
  displayName: string
): UsageQuota | null {
  const limit = readFiniteHeader(headers, limitKey);
  const remaining = readFiniteHeader(headers, remainingKey);
  // limit <= 0 is not a usable bucket. Treating it as "0 remaining" would
  // mark the connection exhausted without a real sample.
  if (limit === null || remaining === null || limit <= 0) return null;
  const boundedRemaining = Math.max(0, remaining);
  const used = Math.max(0, limit - boundedRemaining);
  return {
    ...createQuotaFromUsage(used, limit, resetAtFromGroqDuration(headers.get(resetKey))),
    displayName,
  };
}

function collectGroqQuotas(headers: Headers): Record<string, UsageQuota> {
  const quotas: Record<string, UsageQuota> = {};
  const requests = buildGroqWindow(
    headers,
    "x-ratelimit-limit-requests",
    "x-ratelimit-remaining-requests",
    "x-ratelimit-reset-requests",
    "Requests per day"
  );
  const tokens = buildGroqWindow(
    headers,
    "x-ratelimit-limit-tokens",
    "x-ratelimit-remaining-tokens",
    "x-ratelimit-reset-tokens",
    "Tokens per minute"
  );
  if (requests) quotas.requests_per_day = requests;
  if (tokens) quotas.tokens_per_minute = tokens;
  return quotas;
}

function groqFailureMessage(status: number, quotas: Record<string, UsageQuota>) {
  if (Object.keys(quotas).length > 0) return null;
  if (status === 429) {
    return "Groq rate limit reached, and no rate-limit sample was reported.";
  }
  if (status !== 200) return `Groq usage API error (${status})`;
  return NO_SAMPLE_MESSAGE;
}

export async function getGroqUsage(apiKey: string) {
  const key = typeof apiKey === "string" ? apiKey.trim() : "";
  if (!key) return { message: "Groq API key not available. Add a key to view usage." };

  try {
    const response = await fetch(GROQ_MODELS_URL, {
      method: "GET",
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (response.status === 401 || response.status === 403) {
      await response.text().catch(() => "");
      return { message: AUTH_MESSAGE };
    }

    const quotas = collectGroqQuotas(response.headers);
    await response.text().catch(() => "");
    const failure = groqFailureMessage(response.status, quotas);
    if (failure) return { plan: "Groq", message: failure };
    return { plan: "Groq", quotas };
  } catch (error: unknown) {
    return {
      message: `Groq error: ${sanitizeErrorMessage(
        error instanceof Error ? error.message : String(error)
      )}`,
    };
  }
}
