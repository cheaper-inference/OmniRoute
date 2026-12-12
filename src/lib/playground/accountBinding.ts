import { createHmac } from "node:crypto";
import { getDbInstance } from "@/lib/db/core";
import { decrypt } from "@/lib/db/encryption";
import {
  DASHBOARD_SESSION_COOKIE,
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";

// Read identity and availability in one snapshot. Only dispatch ever reads credential fields.
const columns = `
 c.id, c.provider, c.name, c.is_active, c.test_status, c.rate_limited_until,
 json_array_length(CASE WHEN json_valid(c.provider_specific_data) THEN c.provider_specific_data ELSE '{}' END, '$.extraApiKeys') AS additional_keys,
 CASE WHEN c.provider='codex' THEN f.owner_epoch ELSE p.revision END AS revision,
 CASE WHEN c.provider='codex' THEN f.credential_revision ELSE 0 END AS generation`;
const tables = `
 FROM provider_connections c
 LEFT JOIN codex_connection_fences f ON f.connection_id=c.id
 LEFT JOIN playground_connection_revisions p ON p.connection_id=c.id`;
type Account = {
  id: string;
  provider: string;
  name: string | null;
  is_active: number;
  additional_keys: number | null;
  test_status: string | null;
  rate_limited_until: string | null;
  revision: string | null;
  generation: number | null;
};
type DispatchRow = Account & {
  access_token: string | null;
  api_key: string | null;
  refresh_token: string | null;
  auth_type: string;
  email: string | null;
  project_id: string | null;
  provider_specific_data: string | null;
};
type Attempt = {
  connectionId?: unknown;
  email?: unknown;
  projectId?: unknown;
  providerSpecificData?: Record<string, unknown> | null;
  apiKey?: unknown;
  accessToken?: unknown;
  refreshToken?: unknown;
};
const unavailable = new Set([
  "banned",
  "expired",
  "credits_exhausted",
  "disabled",
  "invalid",
  "error",
]);
function available(row: Account) {
  return (
    row.is_active === 1 &&
    !row.additional_keys &&
    !unavailable.has(row.test_status ?? "") &&
    !(Date.parse(row.rate_limited_until ?? "") > Date.now())
  );
}
function current(connectionId: string) {
  return getDbInstance()
    .prepare(
      `SELECT ${columns}, c.auth_type, c.email, c.project_id, c.provider_specific_data, c.access_token, c.api_key, c.refresh_token ${tables} WHERE c.id=?`
    )
    .get(connectionId) as DispatchRow | undefined;
}
function samePrincipal(row: DispatchRow, attempt: Attempt) {
  const source = row.provider_specific_data ? JSON.parse(row.provider_specific_data) : {};
  const data = attempt.providerSpecificData;
  if (Array.isArray(data?.extraApiKeys) && data.extraApiKeys.length) return false;
  if (
    (row.email ?? null) !== (attempt.email ?? null) ||
    (row.project_id ?? null) !== (attempt.projectId ?? null)
  )
    return false;
  return ["workspaceId", "chatgptUserId", "accountId", "organizationId", "userId"].every(
    (key) => (source?.[key] ?? null) === (data?.[key] ?? null)
  );
}
function exactCredential(row: DispatchRow, attempt: Attempt) {
  const field = row.auth_type === "oauth" ? "accessToken" : "apiKey";
  const value = attempt[field];
  if (typeof value !== "string" || !value) return false;
  const check = (encrypted: string | null, selected: unknown) =>
    !selected || decrypt(encrypted, { quiet: true }) === selected;
  return (
    samePrincipal(row, attempt) &&
    check(row.access_token, attempt.accessToken) &&
    check(row.api_key, attempt.apiKey) &&
    check(row.refresh_token, attempt.refreshToken)
  );
}

export async function queuePrincipal(token: string | undefined) {
  const secret = getDashboardJwtSecret();
  const session = await verifyDashboardSessionToken(token, secret);
  if (!secret || !session?.jti) return null;
  const bind = (values: unknown[]) =>
    createHmac("sha256", secret).update(JSON.stringify(values)).digest("hex");
  const login =
    typeof session.inboxScope === "string" && session.inboxScope.trim()
      ? session.inboxScope
      : session.jti;
  const ownerId = bind(["playground", login]);
  const accountId = (row: Account) =>
    row.revision && row.generation !== null
      ? bind(["queue", ownerId, row.provider, row.id, row.revision, row.generation])
      : null;
  return { ownerId, accountId };
}
type Principal = NonNullable<Awaited<ReturnType<typeof queuePrincipal>>>;
export function queueChoices(principal: Principal, provider: string) {
  const rows = getDbInstance()
    .prepare(
      `SELECT ${columns} ${tables}
 WHERE c.provider=? AND c.is_active=1 AND (c.provider<>'codex' OR c.auth_type='oauth')
 ORDER BY c.priority ASC,c.updated_at DESC`
    )
    .all(provider) as Account[];
  return rows.flatMap((row) => {
    const accountId = principal.accountId(row);
    return accountId
      ? [{ connectionId: row.id, accountId, name: row.name || row.id, available: available(row) }]
      : [];
  });
}
function denied() {
  return Response.json(
    { error: { message: "The selected Playground account changed. Review the queued turn." } },
    { status: 409, headers: { "Cache-Control": "private, no-store" } }
  );
}
function matches(principal: Principal, expected: string, row?: DispatchRow) {
  return !!row && available(row) && principal.accountId(row) === expected;
}
function guard(principal: Principal, expected: string, id: string) {
  const accepts = (provider: string, attempt: Attempt) => {
    try {
      const row = current(id);
      return (
        !!row &&
        attempt?.connectionId === id &&
        row.provider === provider &&
        matches(principal, expected, row) &&
        exactCredential(row, attempt)
      );
    } catch {
      return false;
    }
  };
  return {
    denied,
    accepts,
    beforeAttempt<T extends Attempt>(provider: string, previous?: ((attempt: T) => void) | null) {
      return (attempt: T) => {
        if (!accepts(provider, attempt)) throw Error("Playground account changed before dispatch.");
        previous?.(attempt);
      };
    },
  };
}
export type QueueDispatch = ReturnType<typeof guard>;
export async function queueDispatch(request: Request, connectionId: string | null) {
  const expected = request.headers.get("x-omniroute-playground-account");
  if (expected == null) return null;
  // This header is for the dashboard gateway only. Remove it before request logging and forwarding.
  request.headers.delete("x-omniroute-playground-account");
  if (!connectionId || !/^[0-9a-f]{64}$/.test(expected)) return denied();
  try {
    const cookie = request.headers
      .get("cookie")
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(DASHBOARD_SESSION_COOKIE + "="));
    const principal = await queuePrincipal(cookie?.slice(DASHBOARD_SESSION_COOKIE.length + 1));
    if (!principal || !matches(principal, expected, current(connectionId))) return denied();
    return guard(principal, expected, connectionId);
  } catch {
    return denied();
  }
}
