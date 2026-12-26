/**
 * Authenticated HTML embed for the quota tracker.
 *
 * The dashboard and the API stay on `frame-ancestors 'none'` + `X-Frame-Options: DENY`.
 * Only `/embed/quota` may be framed, and only by origins the operator lists in
 * QUOTA_WIDGET_EMBED_ORIGINS. The route still refuses to render session quota
 * unless that request has a dashboard session and its ancestor is on the list.
 * An empty, wildcard, or malformed list leaves the strict headers unchanged.
 *
 * Framing headers are fixed when Next compiles `headers()` (same as
 * DASHBOARD_ALLOW_EMBED). The route reads the variable again per request, so a
 * runtime value that is missing or narrower fails closed.
 */

import { STRICT_FRAME_ANCESTORS } from "./dashboardEmbed.mjs";

export const QUOTA_WIDGET_EMBED_ORIGINS_ENV = "QUOTA_WIDGET_EMBED_ORIGINS";
export const QUOTA_WIDGET_EMBED_PATH = "/embed/quota";

const EXCLUDE_TOKEN = "embed/quota$";
const UNAVAILABLE_COPY = "Authentication required - sign in to the dashboard";

const LOOPBACK_EMBED_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * @param {string | null | undefined} token
 * @returns {string | null}
 */
export function normalizeQuotaWidgetOrigin(token) {
  if (typeof token !== "string") return null;
  const value = token.trim();
  if (!value || value.includes("*") || value.includes("\\") || /\s/.test(value)) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  // Plain http lets a network attacker inject the embedding frame: only loopback may use it.
  if (url.protocol === "http:" && !LOOPBACK_EMBED_HOSTS.has(url.hostname)) return null;
  if (url.username || url.password) return null;
  if (url.pathname !== "/" && url.pathname !== "") return null;
  if (url.search || url.hash) return null;
  if (!url.hostname) return null;
  return url.origin;
}

/**
 * Comma-separated allowlist. Any invalid or repeated entry disables embedding.
 *
 * @param {string | null | undefined} raw
 * @returns {string[]}
 */
export function parseQuotaWidgetEmbedOrigins(raw) {
  if (typeof raw !== "string" || raw.trim() === "") return [];
  const origins = [];
  const seen = new Set();
  for (const part of raw.split(",")) {
    const origin = normalizeQuotaWidgetOrigin(part);
    if (!origin || seen.has(origin)) return [];
    seen.add(origin);
    origins.push(origin);
  }
  return origins;
}

/**
 * @param {Record<string, string | undefined>} [env]
 * @returns {string[]}
 */
export function configuredQuotaWidgetEmbedOrigins(env = process.env) {
  const raw =
    env === process.env ? process.env.QUOTA_WIDGET_EMBED_ORIGINS : env?.QUOTA_WIDGET_EMBED_ORIGINS;
  return parseQuotaWidgetEmbedOrigins(raw);
}

/**
 * @param {string} source
 * @returns {string}
 */
export function excludeQuotaWidgetSource(source) {
  if (source === "/:path*") return `/((?!${EXCLUDE_TOKEN}).*)`;
  const negative = source.match(/^\/\(\(\?!([\s\S]*)\)\.\*\)$/);
  if (!negative || negative[1].includes(EXCLUDE_TOKEN)) return source;
  return `/((?!${negative[1]}|${EXCLUDE_TOKEN}).*)`;
}

/**
 * @param {{ key: string, value: string }[]} securityHeaders
 * @param {string[]} allowedOrigins
 */
function quotaWidgetHeaders(securityHeaders, allowedOrigins) {
  const directive = `frame-ancestors ${allowedOrigins.join(" ")}`;
  return securityHeaders
    .filter((header) => header.key !== "X-Frame-Options")
    .map((header) => {
      if (header.key !== "Content-Security-Policy") return header;
      if (!header.value.includes(STRICT_FRAME_ANCESTORS)) return header;
      return { key: header.key, value: header.value.replace(STRICT_FRAME_ANCESTORS, directive) };
    });
}

/**
 * @param {{ source: string, headers: { key: string, value: string }[] }[]} rules
 * @param {{ allowedOrigins: string[], securityHeaders: { key: string, value: string }[] }} options
 */
export function applyQuotaWidgetEmbedHeaders(rules, { allowedOrigins, securityHeaders }) {
  if (!Array.isArray(allowedOrigins) || allowedOrigins.length === 0) return rules;
  const rewritten = rules.map((rule) => ({
    ...rule,
    source: excludeQuotaWidgetSource(rule.source),
  }));
  rewritten.push({
    source: QUOTA_WIDGET_EMBED_PATH,
    headers: quotaWidgetHeaders(securityHeaders, allowedOrigins),
  });
  return rewritten;
}

function headerValue(headers, name) {
  if (!headers) return null;
  if (typeof headers.get === "function") {
    const value = headers.get(name);
    return value == null || value === "" ? null : String(value);
  }
  const key = Object.keys(headers).find((item) => item.toLowerCase() === name);
  if (!key) return null;
  const value = headers[key];
  return value == null || value === "" ? null : String(value);
}

function originOfReferer(referer) {
  if (!referer) return null;
  try {
    const url = new URL(referer);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * Ancestor of an embed request. Origin and Referer must agree when both are present.
 *
 * @param {Headers | Record<string, string | null | undefined> | null | undefined} headers
 * @returns {string | null}
 */
export function ancestorOriginFromHeaders(headers) {
  const origin = normalizeQuotaWidgetOrigin(headerValue(headers, "origin"));
  const referer = originOfReferer(headerValue(headers, "referer"));
  if (origin && referer && origin !== referer) return null;
  return origin || referer || null;
}

/**
 * @param {{ hasSession: boolean, ancestorOrigin: string | null, allowedOrigins: readonly string[] }} input
 */
export function decideQuotaWidgetEmbedAccess({ hasSession, ancestorOrigin, allowedOrigins }) {
  const origins = Array.isArray(allowedOrigins) ? allowedOrigins : [];
  if (origins.length === 0) return { allowed: false, reason: "embed-disabled" };
  if (!hasSession) return { allowed: false, reason: "no-session" };
  if (typeof ancestorOrigin !== "string" || !origins.includes(ancestorOrigin)) {
    return { allowed: false, reason: "origin-not-allowed" };
  }
  return { allowed: true, ancestor: ancestorOrigin };
}

/**
 * @param {string | null | undefined} cookieHeader
 * @param {string} name
 * @returns {string | null}
 */
export function readRequestCookie(cookieHeader, name) {
  if (!cookieHeader || !name) return null;
  for (const segment of String(cookieHeader).split(";")) {
    const eq = segment.indexOf("=");
    if (eq === -1) continue;
    if (segment.slice(0, eq).trim() !== name) continue;
    const value = segment.slice(eq + 1).trim();
    return value || null;
  }
  return null;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderDocument(title, main, state) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title><style>body{font:14px/1.4 system-ui,sans-serif;margin:16px;color:#111}h1{font-size:16px;margin:0 0 12px}li{margin:4px 0}</style></head><body data-omniroute-quota-widget="${state}"><h1>${escapeHtml(title)}</h1>${main}</body></html>`;
}

function renderAccounts(sessionData) {
  const accounts = Array.isArray(sessionData?.accounts) ? sessionData.accounts : [];
  if (accounts.length === 0) return "<p>No Providers Connected</p>";
  const items = accounts.map((account) => {
    const quotas = Array.isArray(account?.quotas) ? account.quotas : [];
    const quotaText = quotas
      .map((quota) => `${escapeHtml(quota?.name)} ${escapeHtml(quota?.remaining)}`)
      .join(", ");
    const label = escapeHtml(account?.label || account?.provider || "");
    const provider = escapeHtml(account?.provider || "");
    return `<li>${label} (${provider})${quotaText ? `: ${quotaText}` : ""}</li>`;
  });
  return `<ul>${items.join("")}</ul>`;
}

/**
 * @param {{ decision: { allowed: boolean, reason?: string }, sessionData: { accounts?: unknown[] } | null }} input
 */
export function buildQuotaWidgetEmbedResponse({ decision, sessionData }) {
  const headers = {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "private, no-store",
    "x-content-type-options": "nosniff",
  };
  if (!decision?.allowed) {
    return {
      status: 403,
      headers,
      body: renderDocument("Provider Quota", `<p>${escapeHtml(UNAVAILABLE_COPY)}</p>`, "blocked"),
    };
  }
  return {
    status: 200,
    headers,
    body: renderDocument("Provider Quota", renderAccounts(sessionData), "session"),
  };
}
