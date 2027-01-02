/**
 * Modal has no shared endpoint: every account runs its own app, so a connection must carry the
 * address of that app. The connection test and the executor refuse one without it with this text.
 */
export const MODAL_BASE_URL_REQUIRED =
  "Modal requires a Base URL pointing to your OpenAI-compatible Modal app " +
  "(e.g. https://<workspace>--<app>.modal.run/v1). " +
  'Fill in the "Base URL override" field.';

/** Whether the connection carries the address of its own Modal app. */
export function hasModalBaseUrl(providerSpecificData: unknown): boolean {
  const baseUrl = (providerSpecificData as { baseUrl?: unknown } | null | undefined)?.baseUrl;
  return typeof baseUrl === "string" && baseUrl.trim().length > 0;
}

/**
 * Modal accounts without an address cannot serve, so they step aside while a sibling has one.
 * When none has, all stay and the executor refuses the request with MODAL_BASE_URL_REQUIRED.
 * The account a request pins always stays, so pinning one without an address says why it fails.
 */
export function preferModalConnectionsWithBaseUrl<
  T extends { id?: string; providerSpecificData?: unknown },
>(provider: string, connections: T[], pinnedId: string | null): T[] {
  if (provider !== "modal") return connections;
  if (!connections.some((conn) => hasModalBaseUrl(conn.providerSpecificData))) return connections;
  return connections.filter(
    (conn) => conn.id === pinnedId || hasModalBaseUrl(conn.providerSpecificData)
  );
}
