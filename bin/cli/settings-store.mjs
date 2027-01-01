import bcrypt from "bcryptjs";
import { MAX_MANAGEMENT_PASSWORD_LENGTH } from "../../src/shared/constants/managementPassword.mjs";

const MANAGEMENT_PASSWORD_SALT_ROUNDS = 12;

export async function hashManagementPassword(password) {
  // The login refuses anything longer, so whoever saved it could not sign in.
  if (password.length > MAX_MANAGEMENT_PASSWORD_LENGTH) {
    throw new Error(`Password must be at most ${MAX_MANAGEMENT_PASSWORD_LENGTH} characters.`);
  }
  return bcrypt.hash(password, MANAGEMENT_PASSWORD_SALT_ROUNDS);
}

const BCRYPT_HASH = /^\$2[aby]?\$\d{2}\$[./A-Za-z0-9]{53}$/;

/** Whether `password` is the one already stored. A stored value that is not a hash never matches. */
export async function isStoredPassword(password, stored) {
  return (
    typeof stored === "string" &&
    BCRYPT_HASH.test(stored) &&
    (await bcrypt.compare(password, stored))
  );
}

/**
 * Settings to write with a new password: the hash, and the cutoff (`sessionsValidAfter`, in
 * seconds) that ends the dashboard sessions and the sync tokens issued before it.
 */
export async function newPasswordSettings(password) {
  return {
    password: await hashManagementPassword(password),
    sessionsValidAfter: Math.floor(Date.now() / 1000),
  };
}

export function ensureSettingsSchema(db) {
  db.prepare(
    `CREATE TABLE IF NOT EXISTS key_value (
      namespace TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      PRIMARY KEY (namespace, key)
    )`
  ).run();
}

export function updateSettings(db, updates) {
  ensureSettingsSchema(db);
  const insert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  );
  const tx = db.transaction(() => {
    for (const [key, value] of Object.entries(updates)) {
      insert.run(key, JSON.stringify(value));
    }
  });
  tx();
}

export function getSettings(db) {
  ensureSettingsSchema(db);
  const rows = db.prepare("SELECT key, value FROM key_value WHERE namespace = 'settings'").all();
  const settings = {};
  for (const row of rows) {
    try {
      settings[row.key] = JSON.parse(row.value);
    } catch {
      settings[row.key] = row.value;
    }
  }
  return settings;
}
