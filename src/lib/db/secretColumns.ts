/**
 * Secret TEXT columns that the dispatchers read back as plaintext (proxy passwords,
 * webhook signing secrets): same `enc:v1:` envelope as provider
 * credentials. With STORAGE_ENCRYPTION_KEY unset the value stays plaintext (passthrough).
 * Rows written before encryption was on stay readable: a value without the envelope
 * prefix is returned unchanged.
 */
import { decrypt, encrypt, isEncryptionEnabled } from "./encryption";

/** Value to store: the envelope, or the plaintext when no key is set. Idempotent. */
export function encryptSecretColumn(value: string | null | undefined): string | null | undefined {
  if (!value || !isEncryptionEnabled()) return value;
  return encrypt(value) ?? value;
}

/** Plaintext of a stored value; null when an envelope cannot be decrypted (changed key). */
export function decryptSecretColumn(stored: unknown): string | null {
  if (typeof stored !== "string") return null;
  return decrypt(stored) ?? null;
}
