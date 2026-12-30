/**
 * Dashboard passkeys. Credential material stays in this table.
 * `getSettings()`, `GET /api/settings` and settings export never read it.
 */
import { getDbInstance } from "./core";

export const PASSKEY_MAX = 20;

const CREDENTIAL_ID = /^[A-Za-z0-9_-]{1,1024}$/;

export type PasskeyDeviceType = "singleDevice" | "multiDevice";

export interface PublicPasskey {
  id: string;
  name: string;
  rpId: string;
  deviceType: PasskeyDeviceType;
  backedUp: boolean;
  createdAt: string;
  lastUsedAt: string | null;
}

export interface StoredPasskey extends PublicPasskey {
  publicKey: Uint8Array;
  counter: number;
  transports: string[];
}

export interface NewPasskey {
  id: string;
  name: string;
  publicKey: Uint8Array;
  counter: number;
  transports: string[];
  rpId: string;
  deviceType: PasskeyDeviceType;
  backedUp: boolean;
}

interface PasskeyRow {
  id: string;
  name: string;
  public_key: string;
  counter: number;
  transports: string;
  rp_id: string;
  device_type: string;
  backed_up: number;
  created_at: string;
  last_used_at: string | null;
}

/** A localhost (or `*.localhost`) passkey never counts as recovery for passkey-only mode. */
export function isRemotePasskeyRp(rpId: string): boolean {
  const host = rpId.trim().toLowerCase();
  return host.length > 0 && host !== "localhost" && !host.endsWith(".localhost");
}

function bytesToBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64url");
}

function base64UrlToBytes(value: string): Uint8Array {
  return new Uint8Array(Buffer.from(value, "base64url"));
}

function parseTransports(value: string): string[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function toDeviceType(value: string): PasskeyDeviceType {
  return value === "multiDevice" ? "multiDevice" : "singleDevice";
}

function toStored(row: PasskeyRow): StoredPasskey {
  return {
    id: row.id,
    name: row.name,
    publicKey: base64UrlToBytes(row.public_key),
    counter: Number(row.counter) || 0,
    transports: parseTransports(row.transports),
    rpId: row.rp_id,
    deviceType: toDeviceType(row.device_type),
    backedUp: row.backed_up === 1,
    createdAt: row.created_at,
    lastUsedAt: row.last_used_at,
  };
}

function toPublic(passkey: StoredPasskey): PublicPasskey {
  return {
    id: passkey.id,
    name: passkey.name,
    rpId: passkey.rpId,
    deviceType: passkey.deviceType,
    backedUp: passkey.backedUp,
    createdAt: passkey.createdAt,
    lastUsedAt: passkey.lastUsedAt,
  };
}

/** Ids already registered, so a new ceremony can exclude them. Not a public listing. */
export function getPasskeyExcludeCredentials(): { id: string; transports?: string[] }[] {
  const rows = getDbInstance().prepare("SELECT id, transports FROM passkeys").all() as Array<{
    id: string;
    transports: string;
  }>;
  return rows.map((row) => {
    const transports = parseTransports(row.transports);
    return transports.length > 0 ? { id: row.id, transports } : { id: row.id };
  });
}

export function getPasskeys(): PublicPasskey[] {
  const rows = getDbInstance()
    .prepare(
      "SELECT id, name, public_key, counter, transports, rp_id, device_type, backed_up, created_at, last_used_at FROM passkeys ORDER BY created_at ASC"
    )
    .all() as PasskeyRow[];
  return rows.map((row) => toPublic(toStored(row)));
}

export function getPasskeyById(id: string): StoredPasskey | null {
  if (!CREDENTIAL_ID.test(id)) return null;
  const row = getDbInstance()
    .prepare(
      "SELECT id, name, public_key, counter, transports, rp_id, device_type, backed_up, created_at, last_used_at FROM passkeys WHERE id = ?"
    )
    .get(id) as PasskeyRow | undefined;
  return row ? toStored(row) : null;
}

export function countPasskeys(): number {
  const row = getDbInstance().prepare("SELECT COUNT(*) AS n FROM passkeys").get() as
    { n?: number } | undefined;
  return Number(row?.n) || 0;
}

export function countRemotePasskeys(): number {
  const row = getDbInstance()
    .prepare(
      "SELECT COUNT(*) AS n FROM passkeys WHERE rp_id <> 'localhost' AND rp_id NOT LIKE '%.localhost'"
    )
    .get() as { n?: number } | undefined;
  return Number(row?.n) || 0;
}

export function createPasskey(input: NewPasskey): "ok" | "limit" | "invalid" | "exists" {
  if (!CREDENTIAL_ID.test(input.id)) return "invalid";
  if (input.publicKey.byteLength === 0 || input.publicKey.byteLength > 4096) return "invalid";
  const rpId = input.rpId.trim().toLowerCase();
  if (!rpId || rpId.length > 253) return "invalid";
  if (input.deviceType !== "singleDevice" && input.deviceType !== "multiDevice") return "invalid";

  const db = getDbInstance();
  const insert = db.transaction(() => {
    const count = db.prepare("SELECT COUNT(*) AS n FROM passkeys").get() as { n?: number };
    if ((Number(count?.n) || 0) >= PASSKEY_MAX) return "limit" as const;
    const result = db
      .prepare(
        `INSERT INTO passkeys (
           id, name, public_key, counter, transports, rp_id, device_type, backed_up, created_at, last_used_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)`
      )
      .run(
        input.id,
        input.name,
        bytesToBase64Url(input.publicKey),
        input.counter,
        JSON.stringify(input.transports),
        rpId,
        input.deviceType,
        input.backedUp ? 1 : 0,
        new Date().toISOString()
      );
    return result.changes === 1 ? ("ok" as const) : ("invalid" as const);
  });

  try {
    return insert();
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE") || message.includes("constraint")) return "exists";
    throw error;
  }
}

/**
 * Advance the signature counter. A lower counter is a cloned authenticator:
 * zero changed rows, and the caller must not issue a session.
 * An authenticator that stays at 0 still matches `counter <= newCounter`.
 */
export function updatePasskeyUsage(id: string, newCounter: number): boolean {
  if (!CREDENTIAL_ID.test(id) || !Number.isInteger(newCounter) || newCounter < 0) return false;
  const result = getDbInstance()
    .prepare("UPDATE passkeys SET counter = ?, last_used_at = ? WHERE id = ? AND counter <= ?")
    .run(newCounter, new Date().toISOString(), id, newCounter);
  return result.changes === 1;
}

export function renamePasskey(id: string, name: string): boolean {
  if (!CREDENTIAL_ID.test(id)) return false;
  const result = getDbInstance().prepare("UPDATE passkeys SET name = ? WHERE id = ?").run(name, id);
  return result.changes === 1;
}

export function deletePasskey(id: string): boolean {
  if (!CREDENTIAL_ID.test(id)) return false;
  const result = getDbInstance().prepare("DELETE FROM passkeys WHERE id = ?").run(id);
  return result.changes === 1;
}
