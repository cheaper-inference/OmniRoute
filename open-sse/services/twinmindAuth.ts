import { resolvePublicCred } from "../utils/publicCreds.ts";

const FIREBASE_REFRESH_URL = "https://securetoken.googleapis.com/v1/token";
const ACCESS_TOKEN_REFRESH_LEAD_MS = 5 * 60 * 1000;

type JsonRecord = Record<string, unknown>;

export function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

export function toStringOrEmpty(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function stripBearerPrefix(token: string): string {
  return token.replace(/^Bearer\s+/i, "").trim();
}

export function looksLikeJwt(token: string): boolean {
  const raw = stripBearerPrefix(token);
  if (!raw.startsWith("eyJ")) return false;
  return raw.split(".").length === 3;
}

export function decodeJwtExpMs(token: string): number {
  try {
    const payload = JSON.parse(
      Buffer.from(stripBearerPrefix(token).split(".")[1] || "", "base64").toString("utf8")
    );
    return typeof payload.exp === "number" ? payload.exp * 1000 : 0;
  } catch {
    return 0;
  }
}

export function isTwinmindAccessTokenFresh(token: string, nowMs = Date.now()): boolean {
  if (!looksLikeJwt(token)) return false;
  const expMs = decodeJwtExpMs(token);
  return expMs === 0 ? true : expMs - nowMs > ACCESS_TOKEN_REFRESH_LEAD_MS;
}

export function resolveTwinmindFirebaseApiKey(): string {
  return resolvePublicCred("twinmind_fb", "TWINMIND_FIREBASE_API_KEY");
}

export type TwinmindParsedCredential = {
  accessToken: string;
  refreshToken: string;
  malformedJson: boolean;
};

function readStringField(record: JsonRecord, keys: readonly string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function parseNestedTwinmindRecord(
  nested: unknown,
  depth: number
): { accessToken: string; refreshToken: string } | null {
  if (typeof nested === "string" && nested.trim().startsWith("{")) {
    try {
      return extractTwinmindTokenPair(JSON.parse(nested) as JsonRecord, depth + 1);
    } catch {
      return null;
    }
  }
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return extractTwinmindTokenPair(nested as JsonRecord, depth + 1);
  }
  return null;
}

function extractTwinmindTokenPair(
  record: JsonRecord,
  depth = 0
): {
  accessToken: string;
  refreshToken: string;
} | null {
  if (depth > 3) return null;
  const accessToken = readStringField(record, [
    "accessToken",
    "access_token",
    "idToken",
    "id_token",
  ]);
  const refreshToken = readStringField(record, ["refreshToken", "refresh_token"]);
  if (accessToken || refreshToken) {
    return {
      accessToken: stripBearerPrefix(accessToken),
      refreshToken: stripBearerPrefix(refreshToken),
    };
  }
  for (const nested of [record.stsTokenManager, record.value]) {
    const pair = parseNestedTwinmindRecord(nested, depth);
    if (pair) return pair;
  }
  return null;
}

const malformedTwinmindJson = (): TwinmindParsedCredential => ({
  accessToken: "",
  refreshToken: "",
  malformedJson: true,
});

function parseTwinmindJsonCredential(text: string): TwinmindParsedCredential {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return malformedTwinmindJson();
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return malformedTwinmindJson();
  }
  const pair = extractTwinmindTokenPair(parsed as JsonRecord);
  if (!pair) return malformedTwinmindJson();
  return { ...pair, malformedJson: false };
}

function parseTwinmindKeyValueCredential(text: string): TwinmindParsedCredential | null {
  const accessMatch = text.match(/(?:^|[;\s&])accessToken=([^;\s&]+)/i);
  const refreshMatch = text.match(/(?:^|[;\s&])refreshToken=([^;\s&]+)/i);
  if (!accessMatch && !refreshMatch) return null;
  return {
    accessToken: stripBearerPrefix(accessMatch?.[1] || ""),
    refreshToken: stripBearerPrefix(refreshMatch?.[1] || ""),
    malformedJson: false,
  };
}

/**
 * Parse a pasted Twinmind credential. Accepts:
 *   - Firebase `stsTokenManager` JSON (direct, nested, or IndexedDB `value` wrapper)
 *   - a current accessToken JWT (raw or `Bearer …`)
 *   - `accessToken=…; refreshToken=…` pairs
 *   - a raw Firebase refresh token
 */
export function parseTwinmindCredentialInput(raw: unknown): TwinmindParsedCredential {
  const text = stripBearerPrefix(toStringOrEmpty(raw));
  if (!text) return { accessToken: "", refreshToken: "", malformedJson: false };
  if (text.startsWith("{")) return parseTwinmindJsonCredential(text);
  if (looksLikeJwt(text)) return { accessToken: text, refreshToken: "", malformedJson: false };
  const pairs = parseTwinmindKeyValueCredential(text);
  if (pairs) return pairs;
  if (text.includes("=") || text.includes(";")) {
    // Cookie headers and other key=value blobs are not Twinmind tokens.
    return { accessToken: "", refreshToken: "", malformedJson: false };
  }
  return { accessToken: "", refreshToken: text, malformedJson: false };
}

function extractTwinmindTokenField(raw: unknown, field: "accessToken" | "refreshToken"): string {
  const text = stripBearerPrefix(toStringOrEmpty(raw));
  if (!text) return "";
  if (!text.startsWith("{")) return text;
  const parsed = parseTwinmindCredentialInput(text);
  return parsed.malformedJson ? "" : parsed[field];
}

export function resolveTwinmindRefreshToken(credentials: {
  apiKey?: string;
  accessToken?: string;
  refreshToken?: string;
  providerSpecificData?: unknown;
}): string {
  const fromCreds = extractTwinmindTokenField(credentials.refreshToken, "refreshToken");
  if (fromCreds) return fromCreds;
  const psd = asRecord(credentials.providerSpecificData);
  const fromPsd =
    extractTwinmindTokenField(psd.refreshToken, "refreshToken") ||
    extractTwinmindTokenField(psd.refresh_token, "refreshToken") ||
    extractTwinmindTokenField(psd.firebaseRefreshToken, "refreshToken");
  if (fromPsd) return fromPsd;
  const parsed = parseTwinmindCredentialInput(credentials.apiKey);
  return parsed.refreshToken;
}

export function resolveTwinmindAccessToken(credentials: {
  apiKey?: string;
  accessToken?: string;
  providerSpecificData?: unknown;
}): string {
  const fromAccess = extractTwinmindTokenField(credentials.accessToken, "accessToken");
  if (fromAccess && looksLikeJwt(fromAccess)) return fromAccess;
  const fromKey = extractTwinmindTokenField(credentials.apiKey, "accessToken");
  if (fromKey && looksLikeJwt(fromKey)) return fromKey;
  const parsed = parseTwinmindCredentialInput(credentials.apiKey);
  if (parsed.accessToken && looksLikeJwt(parsed.accessToken)) return parsed.accessToken;
  const psd = asRecord(credentials.providerSpecificData);
  const fromPsd =
    extractTwinmindTokenField(psd.accessToken, "accessToken") ||
    extractTwinmindTokenField(psd.access_token, "accessToken");
  if (fromPsd && looksLikeJwt(fromPsd)) return fromPsd;
  return "";
}

export type TwinmindFirebaseRefreshResult = {
  idToken: string;
  refreshToken: string;
};

export async function refreshTwinmindIdToken(
  refreshToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<TwinmindFirebaseRefreshResult | null> {
  const key = resolveTwinmindFirebaseApiKey();
  if (!refreshToken || !key) return null;
  const url = `${FIREBASE_REFRESH_URL}?key=${encodeURIComponent(key)}`;
  const response = await fetchImpl(url, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`,
  });
  const json = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  const idToken = toStringOrEmpty(json.id_token) || toStringOrEmpty(json.access_token);
  if (!response.ok || !idToken || !looksLikeJwt(idToken)) return null;
  const rotated = toStringOrEmpty(json.refresh_token) || refreshToken;
  return { idToken, refreshToken: rotated };
}

export type TwinmindCredentialPatch = {
  apiKey?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
  providerSpecificData?: JsonRecord;
};

export async function ensureTwinmindAccessToken(options: {
  apiKey?: string;
  accessToken?: string;
  refreshToken?: string;
  providerSpecificData?: unknown;
  fetchImpl?: typeof fetch;
  onCredentialsRefreshed?: (patch: TwinmindCredentialPatch) => Promise<void> | void;
}): Promise<{ token: string; refreshToken: string }> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const refreshToken = resolveTwinmindRefreshToken(options);
  const current = resolveTwinmindAccessToken(options);
  if (current && isTwinmindAccessTokenFresh(current)) {
    return { token: current, refreshToken };
  }
  if (refreshToken) {
    const refreshed = await refreshTwinmindIdToken(refreshToken, fetchImpl).catch(() => null);
    if (refreshed?.idToken) {
      const expMs = decodeJwtExpMs(refreshed.idToken);
      const patch: TwinmindCredentialPatch = {
        apiKey: refreshed.idToken,
        accessToken: refreshed.idToken,
        refreshToken: refreshed.refreshToken,
        expiresAt: expMs ? new Date(expMs).toISOString() : undefined,
        providerSpecificData: {
          ...asRecord(options.providerSpecificData),
          refreshToken: refreshed.refreshToken,
        },
      };
      try {
        await options.onCredentialsRefreshed?.(patch);
      } catch {
        // Chat can still proceed with the in-memory token.
      }
      return { token: refreshed.idToken, refreshToken: refreshed.refreshToken };
    }
    // Do not send an expired JWT (or the refresh token itself) as Bearer.
    return { token: "", refreshToken };
  }
  return { token: looksLikeJwt(current) ? current : "", refreshToken };
}
