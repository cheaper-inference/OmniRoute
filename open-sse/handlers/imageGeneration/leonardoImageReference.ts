import { CompactEncrypt, compactDecrypt } from "jose";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";

const PREFIX = "leonardo:";
const PURPOSE = "omniroute:leonardo-image-ref:v1";
const ENCRYPTION = { alg: "dir", enc: "A256GCM", typ: PURPOSE };
const UUID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

type Reference = {
  imageId: string;
  connectionId: string;
  apiKeyId: string;
  credentialDigest: string;
};

function imageReferenceKey(): Uint8Array | null {
  // API_KEY_SECRET is generated and persisted at startup when it is not configured.
  // Derive a separate key for this purpose; never use database encryption's passthrough.
  const secret = process.env.API_KEY_SECRET;
  return secret?.trim()
    ? Buffer.from(opaqueTokenFingerprint(PURPOSE, { key: secret }), "hex")
    : null;
}

function connectionOf(
  credentials: unknown
): { connectionId: string; credentialDigest: string } | null {
  if (!credentials || typeof credentials !== "object") return null;
  const { connectionId, apiKey } = credentials as { connectionId?: unknown; apiKey?: unknown };
  if (typeof connectionId !== "string" || !connectionId || typeof apiKey !== "string" || !apiKey) {
    return null;
  }
  return {
    connectionId,
    credentialDigest: opaqueTokenFingerprint(apiKey),
  };
}

export async function issueLeonardoImageReference(
  imageId: unknown,
  credentials: unknown,
  apiKeyId: string | null
): Promise<string | null> {
  // Persisted OmniRoute API keys have UUID ids. Anonymous and synthetic identities
  // are shared labels, not caller-specific keys, so they cannot issue or use refs.
  if (!apiKeyId || !UUID.test(apiKeyId) || typeof imageId !== "string" || !UUID.test(imageId)) {
    return null;
  }
  const key = imageReferenceKey();
  const connection = connectionOf(credentials);
  if (!key || !connection) return null;
  const payload: Reference = { ...connection, imageId, apiKeyId };
  const token = await new CompactEncrypt(new TextEncoder().encode(JSON.stringify(payload)))
    .setProtectedHeader(ENCRYPTION)
    .encrypt(key);
  return PREFIX + token;
}

export async function readLeonardoImageReference(
  input: unknown,
  apiKeyId: string | null
): Promise<Reference | null> {
  if (!apiKeyId || !UUID.test(apiKeyId)) return null;
  if (typeof input !== "string" || !input.startsWith(PREFIX) || input.length > 768) return null;
  const key = imageReferenceKey();
  if (!key) return null;
  try {
    const { plaintext, protectedHeader } = await compactDecrypt(input.slice(PREFIX.length), key, {
      keyManagementAlgorithms: [ENCRYPTION.alg],
      contentEncryptionAlgorithms: [ENCRYPTION.enc],
    });
    if (protectedHeader.typ !== PURPOSE) return null;
    const reference: Reference = JSON.parse(new TextDecoder().decode(plaintext));
    return reference.apiKeyId === apiKeyId &&
      typeof reference.imageId === "string" &&
      UUID.test(reference.imageId) &&
      typeof reference.connectionId === "string" &&
      reference.connectionId &&
      typeof reference.credentialDigest === "string"
      ? reference
      : null;
  } catch {
    return null;
  }
}

export function matchesLeonardoImageReference(reference: Reference, credentials: unknown): boolean {
  const connection = connectionOf(credentials);
  return (
    connection?.connectionId === reference.connectionId &&
    connection.credentialDigest === reference.credentialDigest
  );
}
