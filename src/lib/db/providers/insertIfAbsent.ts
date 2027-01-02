/**
 * db/providers/insertIfAbsent.ts — Insert-only provider creation.
 *
 * Extracted from db/providers.ts (file-size limit): the `createIfProviderAbsent` option,
 * the drivers that support it, and the transaction that checks for the provider and inserts.
 */

import { resolveProviderId } from "@/shared/constants/providers";
import { getDbInstance } from "../core";

type JsonRecord = Record<string, unknown>;

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => { all: (...params: unknown[]) => TRow[] };
  immediate: (fn: () => void) => void;
}

/** sql.js keeps private process images and cannot serialize competing file writers. */
export function supportsAtomicProviderCreation(): boolean {
  const { driver } = getDbInstance();
  return driver === "better-sqlite3" || driver === "node:sqlite" || driver === "bun:sqlite";
}

export function isProviderAlreadyExistsError(error: unknown): boolean {
  return (
    !!error &&
    typeof error === "object" &&
    "code" in error &&
    (error as { code?: unknown }).code === "PROVIDER_ALREADY_EXISTS"
  );
}

/** Split the option from the connection fields. When it is on, the provider id is canonical. */
export function readCreateIfProviderAbsent(data: JsonRecord): {
  createIfProviderAbsent: boolean;
  connectionData: JsonRecord;
} {
  const { createIfProviderAbsent, ...connectionData } = data;
  if (createIfProviderAbsent !== undefined && typeof createIfProviderAbsent !== "boolean") {
    throw new Error("createIfProviderAbsent must be a boolean");
  }
  if (!createIfProviderAbsent) return { createIfProviderAbsent: false, connectionData };
  if (!supportsAtomicProviderCreation()) {
    throw Object.assign(
      new Error("Atomic provider creation is unsupported by this database driver"),
      { code: "ATOMIC_PROVIDER_CREATION_UNSUPPORTED" }
    );
  }
  const provider = resolveProviderId(String(connectionData.provider));
  return { createIfProviderAbsent: true, connectionData: { ...connectionData, provider } };
}

/**
 * Run `insert` only when no stored connection belongs to `providerId`.
 *
 * Acquires SQLite's write lock BEFORE reading, including across DB connections. The absence
 * check and the insert are synchronous in the same transaction.
 */
export function insertIfProviderAbsent(
  db: DbLike,
  providerId: string | null,
  insert: () => void
): void {
  db.immediate(() => {
    // Legacy imports may have stored aliases. Compare canonical identities without
    // decrypting, updating, or reordering any existing connection.
    const storedProviders = db
      .prepare<{ provider: string }>("SELECT DISTINCT provider FROM provider_connections")
      .all();
    if (storedProviders.some((row) => resolveProviderId(row.provider) === providerId)) {
      throw Object.assign(new Error("A connection for this provider already exists"), {
        code: "PROVIDER_ALREADY_EXISTS",
      });
    }
    insert();
  });
}
