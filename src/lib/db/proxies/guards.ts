import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { getDbInstance } from "../core";
import { comboCoversProvider } from "./comboScope";

export const PROXY_ALIVE_PREDICATE =
  "(p.status IS NULL OR LOWER(p.status) NOT IN ('inactive','error','disabled','dead','down'))";

const PROXY_UNAVAILABLE_STATUSES = new Set(["inactive", "error", "disabled", "dead", "down"]);

/** Keep by-id account proxy resolution aligned with the pool alive predicate above. */
export function isProxyRegistryStatusAlive(status: unknown): boolean {
  return status == null || !PROXY_UNAVAILABLE_STATUSES.has(String(status).toLowerCase());
}

export function isGlobalProxyEnabled(
  db: ReturnType<typeof getDbInstance>,
  strict = false
): boolean {
  try {
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'proxyEnabled'")
      .get() as { value?: string } | undefined;
    if (!row?.value) return true;
    try {
      return JSON.parse(row.value) !== false;
    } catch (error) {
      if (strict) throw error;
      return true;
    }
  } catch (error) {
    if (strict) throw error;
    return true;
  }
}

/** Whether an unavailable proxy is assigned to a combo that uses `provider`. */
function hasUnavailableComboProxy(
  db: ReturnType<typeof getDbInstance>,
  provider: string | null
): boolean {
  if (!provider) return false;
  const combos = db
    .prepare(
      `SELECT DISTINCT c.data FROM proxy_assignments a
         JOIN proxy_registry p ON p.id = a.proxy_id
         JOIN combos c ON c.id = a.scope_id
        WHERE a.scope = 'combo' AND NOT ${PROXY_ALIVE_PREDICATE}`
    )
    .all() as Array<{ data?: unknown }>;
  return combos.some((combo) => comboCoversProvider(combo.data, provider));
}

/** Scoped image requests must not inherit another combo's proxy policy. */
function hasUnavailableInheritedComboProxy(
  db: ReturnType<typeof getDbInstance>,
  provider: string | null,
  hasConnection: boolean,
  strict: boolean,
  comboName: string | null | undefined
): boolean {
  return (
    hasConnection && (!strict || comboName === undefined) && hasUnavailableComboProxy(db, provider)
  );
}

function blockingProxyAssignmentQuery(strict: boolean): string {
  return `SELECT 1 FROM proxy_assignments a ${strict ? "LEFT JOIN" : "JOIN"} proxy_registry p ON p.id = a.proxy_id
           WHERE ((a.scope = 'account' AND a.scope_id = ?)
               OR (a.scope = 'provider' AND a.scope_id = ?)
               OR (a.scope = 'global')
               OR (a.scope = 'combo' AND a.scope_id = ?))
             AND ${strict ? `(p.id IS NULL OR NOT ${PROXY_ALIVE_PREDICATE})` : `NOT ${PROXY_ALIVE_PREDICATE}`}
           LIMIT 1`;
}

/**
 * #6246 fail-closed guard for a connection with an assigned dead proxy pool.
 * Explicitly disabling proxying globally or for the connection allows direct egress.
 */
export function hasBlockingProxyAssignment(
  connectionId: string,
  providerId?: string,
  comboName?: string | null,
  strict = false
): boolean {
  try {
    const db = getDbInstance();
    if (!isGlobalProxyEnabled(db, strict)) return false;

    const conn = db
      .prepare("SELECT provider, proxy_enabled FROM provider_connections WHERE id = ?")
      .get(connectionId) as { provider?: string | null; proxy_enabled?: number } | undefined;
    if (strict && !conn) throw new Error("Missing connection proxy policy");
    if (conn && conn.proxy_enabled === 0) return false;
    const provider = canonicalKimiProvider(conn?.provider ?? providerId ?? "") || null;
    // #13469: include combo scope — a fully dead combo-scoped pool must not
    // fall through to direct egress.
    const dead = db
      .prepare(blockingProxyAssignmentQuery(strict))
      .get(connectionId, provider, comboName ?? null);
    // Preserve upstream provider-wide combo guarding for legacy requests; scoped
    // strict image requests must not inherit an unrelated combo's proxy policy.
    return (
      !!dead || hasUnavailableInheritedComboProxy(db, provider, Boolean(conn), strict, comboName)
    );
  } catch (error) {
    if (strict) throw error;
    return false;
  }
}

/**
 * #7380 fail-closed guard for providers without a connection row. Returns true
 * when a provider/global proxy assignment exists but all assigned proxies are known dead.
 */
export function hasBlockingProxyAssignmentForProvider(providerId: string): boolean {
  providerId = canonicalKimiProvider(providerId);
  try {
    const db = getDbInstance();
    if (!isGlobalProxyEnabled(db)) return false;

    const assignments = db
      .prepare(
        `SELECT
           EXISTS(
             SELECT 1 FROM proxy_assignments a
             WHERE ((a.scope = 'provider' AND a.scope_id = ?)
                 OR a.scope = 'global')
           ) AS assigned,
           EXISTS(
             SELECT 1 FROM proxy_assignments a JOIN proxy_registry p ON p.id = a.proxy_id
             WHERE ((a.scope = 'provider' AND a.scope_id = ?)
                 OR a.scope = 'global')
               AND ${PROXY_ALIVE_PREDICATE}
           ) AS alive`
      )
      .get(providerId, providerId) as { assigned?: number; alive?: number } | undefined;
    return assignments?.assigned === 1 && assignments.alive === 0;
  } catch {
    return false;
  }
}
