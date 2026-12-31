import { Buffer } from "node:buffer";

export const CONNECTION_BREAKER_MIGRATION_VERSION = "20261216152100";
export const CONNECTION_BREAKER_MIGRATION_NAME = "connection_breaker_keys_v2";

// These migrations already shipped in 3.8.56, despite their dates being later
// than the breaker migration. An unfamiliar name at a known date is not safe.
const SHARED_WITH_3856 = new Map([
  ["20261216183000", "persistent_responses"],
  ["20261217172717", "retire_logfare_provider"],
  ["20261219020800", "usage_account_label_latest"],
  ["20261219162617", "retire_tencent_aistudio_web"],
  ["20261221123643", "retire_tinycms_web"],
]);

function checkLaterMigrations(db, targetVersion) {
  const newer = db.prepare(
    "SELECT version, name FROM main._omniroute_migrations WHERE length(version) = 14 AND version NOT GLOB '*[^0-9]*' AND version > ?"
  );
  for (const { version, name } of newer.iterate(CONNECTION_BREAKER_MIGRATION_VERSION)) {
    if (targetVersion !== "3.8.56" || SHARED_WITH_3856.get(version) !== name) {
      throw new Error("Database contains a later migration outside the rollback boundary");
    }
  }
}

const PREFIX = "v2:conn:";
const CODEC = `${PREFIX}u16:`;
const LEGACY_SEPARATOR = "::conn::";
const BASE64URL = /^[A-Za-z0-9_-]+$/;

function decodeUnit(field) {
  if (!BASE64URL.test(field) || field.length > 534) return null;
  const bytes = Buffer.from(field, "base64url");
  if (bytes.length % 2 !== 0) return null;
  const value = bytes.toString("utf16le");
  if (!value || value.length > 200 || Buffer.from(value, "utf16le").toString("base64url") !== field)
    return null;
  return value;
}

function decode(name) {
  if (!name.startsWith(CODEC)) return null;
  const parts = name.slice(CODEC.length).split(":");
  if (parts.length !== 2) return null;
  const provider = decodeUnit(parts[0]);
  const id = decodeUnit(parts[1]);
  return provider && id ? { provider, id } : null;
}

function fitsLegacyText(value) {
  // SQLite's UTF-8 TEXT boundary cannot represent isolated UTF-16 units.
  // Embedded NUL is also incompatible with existing SQLite TEXT readers.
  return !value.includes("\0") && Buffer.from(value, "utf8").toString("utf8") === value;
}

function requireSchema(db) {
  const definition = db.prepare("SELECT type FROM main.sqlite_schema WHERE name = ?");
  for (const table of [
    "_omniroute_migrations",
    "domain_circuit_breakers",
    "provider_connections",
    "provider_nodes",
  ]) {
    if (definition.get(table)?.type !== "table") {
      throw new Error("Cannot verify circuit-breaker rollback schema");
    }
  }
  // Prepare the exact persisted fields as a schema check. They stay on their
  // original rows; the reversal never deserializes or replaces these values.
  db.prepare(
    "SELECT name, state, failure_count, last_failure_time, options FROM main.domain_circuit_breakers"
  );
}

function findAlternativeConnection(legacy, intended, findId) {
  for (
    let at = legacy.indexOf(LEGACY_SEPARATOR);
    at >= 0;
    at = legacy.indexOf(LEGACY_SEPARATOR, at + 1)
  ) {
    if (at === intended.provider.length) continue;
    const otherId = legacy.slice(at + LEGACY_SEPARATOR.length);
    // All aliases cannot be resolved offline. The existence of another live
    // split candidate is enough to refuse an ambiguous collapse.
    if (at > 0 && otherId && findId.get(otherId)) return true;
  }
  return false;
}

function planReverse(db, marker) {
  const provider = db.prepare("SELECT 1 FROM main.provider_connections WHERE provider = ? LIMIT 1");
  const node = db.prepare("SELECT 1 FROM main.provider_nodes WHERE id = ?");
  const row = db.prepare("SELECT 1 FROM main.domain_circuit_breakers WHERE name = ?");
  const findId = db.prepare("SELECT 1 FROM main.provider_connections WHERE id = ?");
  const names = db
    .prepare("SELECT name FROM main.domain_circuit_breakers WHERE substr(name, 1, ?) = ?")
    .all(PREFIX.length, PREFIX);
  const targets = new Set();
  const plan = [];
  for (const { name } of names) {
    const decoded = decode(name);
    const ownProvider = provider.get(name) || node.get(name);
    if (!decoded && ownProvider) continue;
    if (!marker) throw new Error("Unversioned v2 connection breaker data; refusing rollback");
    if (!decoded) throw new Error("Invalid v2 connection breaker key; refusing rollback");
    if (ownProvider) throw new Error("v2 breaker source also belongs to a provider");
    if (!fitsLegacyText(decoded.provider) || !fitsLegacyText(decoded.id)) {
      throw new Error("Connection breaker key cannot be represented by the old version");
    }
    const legacy = `${decoded.provider}${LEGACY_SEPARATOR}${decoded.id}`;
    if (targets.has(legacy) || row.get(legacy) || provider.get(legacy) || node.get(legacy)) {
      throw new Error("Connection breaker rollback would overwrite another state");
    }
    if (findAlternativeConnection(legacy, decoded, findId)) {
      throw new Error("Connection breaker rollback has an ambiguous legacy owner");
    }
    targets.add(legacy);
    plan.push({ name, legacy });
  }
  return plan;
}

/**
 * Reverse the exact connection-breaker data migration in-place while writers
 * are stopped. The caller must verify the source and target artifacts, take a
 * snapshot, and open the existing database without creating a replacement.
 */
export function reverseConnectionBreakerKeys(db, { allowVersionPair, targetVersion } = {}) {
  if (allowVersionPair !== true)
    throw new Error("Unverified circuit-breaker rollback version pair");

  db.exec("BEGIN IMMEDIATE");
  try {
    requireSchema(db);
    const versions = db
      .prepare("SELECT name FROM main._omniroute_migrations WHERE version = ?")
      .all(CONNECTION_BREAKER_MIGRATION_VERSION);
    if (
      versions.length > 1 ||
      (versions.length === 1 && versions[0].name !== CONNECTION_BREAKER_MIGRATION_NAME)
    ) {
      throw new Error("Unexpected circuit-breaker migration ledger marker");
    }
    const marker = versions.length === 1;
    checkLaterMigrations(db, targetVersion);
    const plan = planReverse(db, marker);
    const rename = db.prepare("UPDATE main.domain_circuit_breakers SET name = ? WHERE name = ?");
    for (const { name, legacy } of plan) {
      if (Number(rename.run(legacy, name).changes) !== 1) {
        throw new Error("Connection breaker changed during rollback");
      }
    }
    if (marker) {
      const clean = db.prepare(
        "DELETE FROM main._omniroute_migrations WHERE version = ? AND name = ?"
      );
      if (
        Number(
          clean.run(CONNECTION_BREAKER_MIGRATION_VERSION, CONNECTION_BREAKER_MIGRATION_NAME).changes
        ) !== 1
      ) {
        throw new Error("Circuit-breaker migration ledger changed during rollback");
      }
    }
    db.exec("COMMIT");
    return marker ? { status: "reversed", rows: plan.length } : { status: "not-applied", rows: 0 };
  } catch (cause) {
    try {
      db.exec("ROLLBACK");
    } catch (rollbackError) {
      throw new AggregateError(
        [cause, rollbackError],
        "Circuit-breaker rollback could not be undone"
      );
    }
    throw cause;
  }
}
