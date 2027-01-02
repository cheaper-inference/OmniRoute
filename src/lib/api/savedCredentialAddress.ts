import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { isRelayProxyType, relayCredential } from "@/lib/db/proxies/relayNotes";
import type { ProxyPayload, ProxyRegistryRecord } from "@/lib/db/proxies/types";

/**
 * A saved credential is sent to the address stored next to it. An edit that changes the address
 * and keeps the credential needs an `admin` access token, like the edits under /api/providers.
 * Dashboard sessions, the local CLI and manage-scoped API keys are not affected, and an edit
 * that sends the credential again keeps the scope of its route.
 */
export function requireAdminForNewAddress(
  request: Request,
  options: { alwaysRequireAuth?: boolean } = {}
): Promise<Response | null> {
  return requireManagementAuth(request, { ...options, requiredAccessTokenScope: "admin" });
}

type Address = { host?: unknown; port?: unknown };

function normalized(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

/**
 * A field that is undefined keeps its stored value, so it does not count as a change. An edit that
 * replaces the whole entry passes null for the fields it leaves out.
 */
export function hasNewAddress(stored: Address, next: Address): boolean {
  return (["host", "port"] as const).some(
    (field) => next[field] !== undefined && normalized(next[field]) !== normalized(stored[field])
  );
}

/** Same rules as `updateProxy`: what the edit does not send stays, and a relay keeps its token. */
export function keepsProxyCredentialAtNewAddress(
  stored: ProxyRegistryRecord,
  changes: Partial<ProxyPayload>
): boolean {
  if (!hasNewAddress(stored, changes)) return false;
  if (isRelayProxyType(stored.type)) return relayCredential(stored.notes).state !== "missing";
  return (["username", "password"] as const).some(
    (field) => Boolean(stored[field]) && typeof changes[field] !== "string"
  );
}
