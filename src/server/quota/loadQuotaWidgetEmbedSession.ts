import { maskEmail } from "@/shared/utils/maskEmail";
import { supportsProviderQuota } from "@/shared/utils/providerQuotaVisibility";

export interface QuotaWidgetEmbedQuotaLine {
  name: string;
  remaining: string;
}

export interface QuotaWidgetEmbedAccount {
  provider: string;
  label: string;
  quotas: QuotaWidgetEmbedQuotaLine[];
}

export interface QuotaWidgetEmbedSession {
  accounts: QuotaWidgetEmbedAccount[];
}

export interface QuotaWidgetEmbedConnection {
  id?: unknown;
  provider?: unknown;
  authType?: unknown;
  name?: unknown;
  displayName?: unknown;
  email?: unknown;
  isActive?: unknown;
  providerSpecificData?: unknown;
}

type ReadQuotas = (provider: string, cache: unknown) => QuotaWidgetEmbedQuotaLine[];

export interface QuotaWidgetEmbedLoadDeps {
  listConnections: () => Promise<QuotaWidgetEmbedConnection[]>;
  listCaches: () => Promise<Record<string, unknown>>;
  readQuotas: ReadQuotas;
}

const CONNECTION_COLUMNS = [
  "id",
  "provider",
  "auth_type",
  "name",
  "display_name",
  "email",
  "is_active",
  "provider_specific_data",
];

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Embedded label: masked whatever branch supplies it, since importers store the e-mail as the
 * connection name. maskEmail leaves text without "@" unchanged.
 */
export function quotaWidgetAccountLabel(connection: QuotaWidgetEmbedConnection): string {
  const label =
    asString(connection.name) ||
    asString(connection.displayName) ||
    asString(connection.provider) ||
    asString(connection.email);
  return maskEmail(label) || "account";
}

function isInactive(connection: QuotaWidgetEmbedConnection): boolean {
  return connection.isActive === false || connection.isActive === 0;
}

function isEligible(connection: QuotaWidgetEmbedConnection): boolean {
  const provider = asString(connection.provider);
  const authType = asString(connection.authType);
  if (!provider || isInactive(connection)) return false;
  if (authType !== "oauth" && authType !== "apikey") return false;
  return supportsProviderQuota(provider, {
    provider,
    providerSpecificData: connection.providerSpecificData,
  });
}

async function defaultListConnections(): Promise<QuotaWidgetEmbedConnection[]> {
  const { getRawProviderConnections } = await import("@/lib/db/providers");
  const rows = await getRawProviderConnections({}, undefined, undefined, CONNECTION_COLUMNS);
  return rows as QuotaWidgetEmbedConnection[];
}

async function defaultListCaches(): Promise<Record<string, unknown>> {
  const { getSanitizedCachedProviderLimitsMap } = await import("@/lib/usage/providerLimits");
  return getSanitizedCachedProviderLimitsMap();
}

async function defaultReadQuotas(): Promise<ReadQuotas> {
  const { parseQuotaData } =
    await import("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing");
  const { getQuotaRemainingPercentage } =
    await import("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils");
  return (provider, cache) => {
    const quotas = parseQuotaData(provider, cache).slice(0, 8);
    return quotas.map((quota) => ({
      name: asString(quota.displayName) || asString(quota.name) || "quota",
      remaining: quota.unlimited
        ? "unlimited"
        : `${Math.round(getQuotaRemainingPercentage(quota))}%`,
    }));
  };
}

function toAccount(
  connection: QuotaWidgetEmbedConnection,
  caches: Record<string, unknown>,
  readQuotas: ReadQuotas
): QuotaWidgetEmbedAccount {
  const provider = asString(connection.provider);
  const id = asString(connection.id);
  return {
    provider,
    label: quotaWidgetAccountLabel(connection),
    quotas: readQuotas(provider, id ? caches[id] : undefined),
  };
}

export async function loadQuotaWidgetEmbedSession(
  deps: Partial<QuotaWidgetEmbedLoadDeps> = {}
): Promise<QuotaWidgetEmbedSession> {
  const listConnections = deps.listConnections ?? defaultListConnections;
  const listCaches = deps.listCaches ?? defaultListCaches;
  const readQuotas = deps.readQuotas ?? (await defaultReadQuotas());
  const [connections, caches] = await Promise.all([listConnections(), listCaches()]);
  const rows = Array.isArray(connections) ? connections : [];
  const accounts = rows
    .filter((connection) => isEligible(connection))
    .map((connection) => toAccount(connection, caches ?? {}, readQuotas));
  return { accounts };
}
