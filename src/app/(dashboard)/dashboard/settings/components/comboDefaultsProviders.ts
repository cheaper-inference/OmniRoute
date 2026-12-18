interface ProviderConnection {
  provider?: unknown;
  isActive?: unknown;
}

/**
 * Provider ids offered by the Combo Defaults "Select provider..." override picker: each
 * provider with at least one active connection, sorted. Reads the body of
 * `GET /api/providers`, which is `{ connections, total }`, not a bare array.
 */
export function providersWithActiveConnection(body: unknown): string[] {
  const connections = (body as { connections?: unknown } | null)?.connections;
  if (!Array.isArray(connections)) return [];
  const active = new Set<string>();
  for (const connection of connections as ProviderConnection[]) {
    if (typeof connection?.provider !== "string" || !connection.provider) continue;
    if (connection.isActive !== false) active.add(connection.provider);
  }
  return [...active].sort((a, b) => a.localeCompare(b));
}
