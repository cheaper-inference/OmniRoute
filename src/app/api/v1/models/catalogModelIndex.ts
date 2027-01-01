/**
 * Index the first row for each ID while preserving append order and intentional
 * duplicates (such as distinct audio subtypes). During this build phase all new
 * rows must go through append, and existing IDs must remain unchanged.
 */
export function createAppendOnlyCatalogModelIndex<T extends { id: string }>(rows: T[]) {
  const byId = new Map<string, T>();
  function remember(row: T) {
    const id = row.id;
    if (!byId.has(id)) byId.set(id, row);
  }
  rows.forEach(remember);
  return {
    get: (id: string) => byId.get(id),
    has: (id: string) => byId.has(id),
    append(row: T) {
      rows.push(row);
      remember(row);
    },
  };
}
