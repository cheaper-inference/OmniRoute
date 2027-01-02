import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { canonicalMergedProvider } from "@omniroute/open-sse/config/mergedProviders.ts";
import { decryptSecretColumn } from "../secretColumns";
import { decodeUserinfo } from "@/shared/utils/decodeUserinfo";
import { REDACTED_SECRET } from "@/shared/utils/proxySecrets";
import { extractRelayAuth, isRelayProxyType, publicProxyNotes } from "./relayNotes";
import type {
  JsonRecord,
  ProxyScope,
  ProxyRegistryRecord,
  ProxyAssignmentRecord,
  ProxyPayload,
} from "./types";

export {
  extractRelayAuth,
  isRelayAuthMissing,
  isRelayProxyType,
  relayRepairMode,
} from "./relayNotes";

export function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" ? (value as JsonRecord) : {};
}

export function mapProxyRow(row: unknown): ProxyRegistryRecord {
  const r = toRecord(row);
  return {
    id: typeof r.id === "string" ? r.id : "",
    name: typeof r.name === "string" ? r.name : "",
    type: typeof r.type === "string" ? r.type : "http",
    host: typeof r.host === "string" ? r.host : "",
    port: Number(r.port) || 0,
    username: typeof r.username === "string" ? r.username : "",
    password: decryptSecretColumn(r.password) ?? "",
    region: typeof r.region === "string" ? r.region : null,
    notes: typeof r.notes === "string" ? r.notes : null,
    status: typeof r.status === "string" ? r.status : "active",
    source: typeof r.source === "string" ? r.source : "manual",
    family: typeof r.family === "string" ? r.family : "auto",
    subscriptionId: typeof r.subscription_id === "string" ? r.subscription_id : null,
    rotatingEgress: Number(r.rotating_egress) === 1,
    createdAt: typeof r.created_at === "string" ? r.created_at : "",
    updatedAt: typeof r.updated_at === "string" ? r.updated_at : "",
  };
}

export function mapAssignmentRow(row: unknown): ProxyAssignmentRecord {
  const r = toRecord(row);
  const scope = (typeof r.scope === "string" ? r.scope : "global") as ProxyScope;
  const rawScopeId = typeof r.scope_id === "string" ? r.scope_id : null;
  return {
    id: Number(r.id) || 0,
    proxyId: typeof r.proxy_id === "string" ? r.proxy_id : "",
    scope,
    scopeId: scope === "global" && rawScopeId === "__global__" ? null : rawScopeId,
    position: Number(r.position) || 0,
    createdAt: typeof r.created_at === "string" ? r.created_at : "",
    updatedAt: typeof r.updated_at === "string" ? r.updated_at : "",
  };
}

export function toRegistryProxyResolution(row: unknown, level: ProxyScope, levelId: string | null) {
  const record = toRecord(row);
  const relayAuth = isRelayProxyType(record.type) ? extractRelayAuth(record.notes) : undefined;
  return {
    proxy: {
      ...(typeof record.id === "string" ? { proxyId: record.id } : {}),
      type: record.type,
      host: record.host,
      port: record.port,
      username: record.username,
      password: record.password,
      family: typeof record.family === "string" ? record.family : "auto",
      ...(typeof record.name === "string" && record.name ? { name: record.name } : {}),
      ...(relayAuth !== undefined ? { relayAuth } : {}),
    },
    level,
    levelId,
    source: "registry",
  };
}

export function normalizeScope(scope: string): ProxyScope {
  const value = String(scope || "").toLowerCase();
  if (value === "key") return "account";
  if (value === "provider") return "provider";
  if (value === "account") return "account";
  if (value === "combo") return "combo";
  return "global";
}

export function normalizeAssignmentScopeId(scope: ProxyScope, scopeId?: string | null) {
  return scope === "global"
    ? "__global__"
    : scope === "provider" && scopeId
      ? canonicalMergedProvider(canonicalKimiProvider(scopeId))
      : scopeId || null;
}

// Shared guard: a non-global scope requires a non-blank scopeId. Takes the
// scope RAW (no normalizeScope inside): unknown scopes are never "global".
// DB call-sites pass an already-normalized scope — see their 1-line contract.
export function isScopeIdMissing(scope: string, scopeId: string | null | undefined): boolean {
  return scope !== "global" && !scopeId?.trim();
}

export function toLegacyProxyLevel(scope: ProxyScope) {
  return scope === "account" ? "key" : scope;
}

export function coerceProxyPayload(value: unknown, fallbackName: string): ProxyPayload | null {
  if (!value) return null;

  if (typeof value === "string") {
    try {
      const parsed = new URL(value);
      return {
        name: fallbackName,
        type: parsed.protocol.replace(":", "") || "http",
        host: parsed.hostname,
        port: Number(parsed.port || (parsed.protocol === "https:" ? "443" : "8080")),
        username: parsed.username ? decodeUserinfo(parsed.username) : "",
        password: parsed.password ? decodeUserinfo(parsed.password) : "",
        status: "active",
      };
    } catch {
      return null;
    }
  }

  if (typeof value !== "object" || Array.isArray(value)) return null;
  const record = toRecord(value);
  const host = typeof record.host === "string" ? record.host.trim() : "";
  if (!host) return null;
  const port = Number(record.port) || 8080;

  return {
    name: fallbackName,
    type: typeof record.type === "string" ? record.type : "http",
    host,
    port,
    username: typeof record.username === "string" ? record.username : "",
    password: typeof record.password === "string" ? record.password : "",
    status: "active",
  };
}

export function redactProxySecrets(proxy: ProxyRegistryRecord): ProxyRegistryRecord {
  return {
    ...proxy,
    username: proxy.username ? REDACTED_SECRET : "",
    password: proxy.password ? REDACTED_SECRET : "",
    notes: publicProxyNotes(proxy),
  };
}
