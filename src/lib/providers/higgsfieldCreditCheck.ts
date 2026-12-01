import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { normalizeHiggsfieldApiKey } from "@omniroute/open-sse/handlers/imageGeneration/providers/higgsfield.ts";
import { HIGGSFIELD_OAUTH_CONFIG } from "@/lib/oauth/constants/oauth";

export const HIGGSFIELD_CREDIT_CHECK_PROVIDERS = new Set(["higgsfield", "higgsfield-oauth"]);

export const HIGGSFIELD_CREDIT_CHECK_MODEL_SUFFIX = "account-credits";

/** Public model prefix: API = hfld-api, Plan MCP = hfld-mcp. */
export function higgsfieldCreditCheckAlias(provider: string): string {
  return provider === "higgsfield-oauth" ? "hfld-mcp" : "hfld-api";
}

export function higgsfieldCreditCheckModelId(provider: string): string {
  return `${higgsfieldCreditCheckAlias(provider)}/${HIGGSFIELD_CREDIT_CHECK_MODEL_SUFFIX}`;
}

export function isHiggsfieldCreditCheckProvider(provider: string | null | undefined): boolean {
  return typeof provider === "string" && HIGGSFIELD_CREDIT_CHECK_PROVIDERS.has(provider);
}

export function higgsfieldCreditCheckPrompt(provider: string): string {
  if (provider === "higgsfield-oauth") {
    return "Fetch Plan MCP remaining credits and subscription plan for this account.";
  }
  return "Fetch API-key usage/balance summary for this account (remaining prepaid balance is not exposed by Higgsfield Key API).";
}

export function higgsfieldCreditCheckModelLabel(provider: string): string {
  return provider === "higgsfield-oauth" ? "Plan MCP credits" : "API usage / balance";
}

function parseMcpJsonBody(contentType: string | null, text: string): unknown {
  if ((contentType || "").includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((line) => line.startsWith("data:"));
    const last = lines.length ? lines[lines.length - 1]!.slice(5).trim() : text;
    try {
      return JSON.parse(last);
    } catch {
      return { raw: last.slice(0, 800) };
    }
  }
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text.slice(0, 800) };
  }
}

function mcpContentToText(result: unknown): string {
  if (!result || typeof result !== "object") return String(result ?? "");
  const content = (result as { content?: unknown }).content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (
          part &&
          typeof part === "object" &&
          typeof (part as { text?: unknown }).text === "string"
        ) {
          return (part as { text: string }).text;
        }
        return typeof part === "string" ? part : JSON.stringify(part);
      })
      .filter(Boolean)
      .join("\n")
      .trim();
  }
  if (typeof (result as { text?: unknown }).text === "string") {
    return (result as { text: string }).text.trim();
  }
  return JSON.stringify(result);
}

/**
 * Parse remaining Plan MCP credits from balance tool text.
 * Accepts `Credits: N | Plan: …` and common JSON shapes (`credits` / `remaining` / `balance`).
 */
export function parseHiggsfieldMcpCreditBalance(text: string): number | null {
  const labeled = text.match(/\bCredits:\s*([0-9]+(?:\.[0-9]+)?)\b/i);
  if (labeled) {
    const n = Number(labeled[1]);
    return Number.isFinite(n) ? n : null;
  }
  try {
    const obj = JSON.parse(text) as Record<string, unknown>;
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
    for (const key of ["credits", "remaining", "balance", "credit_balance", "remainingCredits"]) {
      const v = obj[key];
      if (typeof v === "number" && Number.isFinite(v)) return v;
      if (typeof v === "string" && /^-?\d+(?:\.\d+)?$/.test(v.trim())) {
        const n = Number(v.trim());
        if (Number.isFinite(n)) return n;
      }
    }
  } catch {
    // not JSON — fall through
  }
  return null;
}

/** Call Plan MCP `balance` with the stored OAuth bearer (oat_…). */
export async function fetchHiggsfieldMcpBalance(accessToken: string): Promise<{
  text: string;
  latencyMs: number;
}> {
  const mcpUrl = HIGGSFIELD_OAUTH_CONFIG.resource || "https://mcp.higgsfield.ai/mcp";
  const started = Date.now();
  const commonHeaders = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };

  const initRes = await safeOutboundFetch(mcpUrl, {
    ...SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
    method: "POST",
    timeoutMs: 45_000,
    headers: commonHeaders,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "omniroute-higgsfield-credit-check", version: "1.0.0" },
      },
    }),
  });
  const initText = await initRes.text();
  const initJson = parseMcpJsonBody(initRes.headers.get("content-type"), initText) as {
    error?: { message?: string };
    result?: unknown;
  };
  if (!initRes.ok || initJson?.error) {
    throw new Error(initJson?.error?.message || `MCP initialize failed (HTTP ${initRes.status})`);
  }
  const session = initRes.headers.get("mcp-session-id");

  const callRes = await safeOutboundFetch(mcpUrl, {
    ...SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
    method: "POST",
    timeoutMs: 45_000,
    headers: {
      ...commonHeaders,
      ...(session ? { "Mcp-Session-Id": session } : {}),
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "balance", arguments: {} },
    }),
  });
  const callText = await callRes.text();
  const callJson = parseMcpJsonBody(callRes.headers.get("content-type"), callText) as {
    error?: { message?: string };
    result?: unknown;
  };
  if (!callRes.ok || callJson?.error) {
    throw new Error(callJson?.error?.message || `MCP balance failed (HTTP ${callRes.status})`);
  }
  const text = mcpContentToText(callJson.result);
  if (!text) throw new Error("MCP balance returned empty content");
  return { text, latencyMs: Date.now() - started };
}

/** Summarize Key-API spend; Higgsfield does not expose remaining prepaid balance over Key auth. */
export async function fetchHiggsfieldApiKeyUsageSummary(apiKey: string): Promise<{
  text: string;
  latencyMs: number;
}> {
  const key = normalizeHiggsfieldApiKey(apiKey);
  if (!key || !key.includes(":")) {
    throw new Error("Higgsfield API key must be KEY_ID:KEY_SECRET");
  }
  const started = Date.now();
  const end = new Date();
  const start = new Date(Date.now() - 30 * 24 * 3600 * 1000);
  const qs = new URLSearchParams({
    start: start.toISOString(),
    end: end.toISOString(),
    timeframe: "day",
  });
  qs.append("expand", "time_series");

  const res = await safeOutboundFetch(`https://api.higgsfield.ai/models/usage?${qs.toString()}`, {
    ...SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
    method: "GET",
    timeoutMs: 30_000,
    headers: {
      Authorization: `Key ${key}`,
      Accept: "application/json",
    },
  });
  const bodyText = await res.text();
  if (!res.ok) {
    throw new Error(`Higgsfield usage failed (HTTP ${res.status}): ${bodyText.slice(0, 200)}`);
  }
  let body: {
    time_series?: Array<{
      results?: Array<{ cost?: number; quantity?: number; currency?: string }>;
    }>;
  };
  try {
    body = JSON.parse(bodyText);
  } catch {
    throw new Error("Higgsfield usage returned non-JSON");
  }

  let totalCost = 0;
  let totalQty = 0;
  let currency = "USD";
  for (const bucket of body.time_series || []) {
    for (const row of bucket.results || []) {
      totalCost += Number(row.cost || 0);
      totalQty += Number(row.quantity || 0);
      if (typeof row.currency === "string" && row.currency.trim()) currency = row.currency.trim();
    }
  }

  const text = [
    `API spend (30d): ${totalCost.toFixed(4)} ${currency} across ${totalQty} generations`,
    "Remaining prepaid balance is not exposed by api.higgsfield.ai Key auth (check console.higgsfield.ai).",
  ].join("\n");
  return { text, latencyMs: Date.now() - started };
}
