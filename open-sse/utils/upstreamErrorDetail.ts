import { sanitizeErrorMessage } from "./error.ts";

export const MAX_UPSTREAM_ERROR_MESSAGE_LENGTH = 512;

function isDetailObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function detailCandidates(details: unknown): readonly unknown[] {
  if (!isDetailObject(details)) return [];
  const nested = isDetailObject(details.error) ? details.error : null;
  return [details.detail, nested?.message, details.message];
}

export function withUpstreamErrorDetail(message: string, upstreamDetails: unknown): string {
  const base = sanitizeErrorMessage(message) || "Upstream stream failed before completion.";
  const parts: string[] = [];
  for (const candidate of detailCandidates(upstreamDetails)) {
    if (typeof candidate !== "string") continue;
    const safe = sanitizeErrorMessage(candidate);
    if (!safe || base.includes(safe) || parts.includes(safe)) continue;
    parts.push(safe);
  }
  const full = parts.length ? `${base} (${parts.join("; ")})` : base;
  return full.length > MAX_UPSTREAM_ERROR_MESSAGE_LENGTH
    ? `${full.slice(0, MAX_UPSTREAM_ERROR_MESSAGE_LENGTH - 3)}...`
    : full;
}
