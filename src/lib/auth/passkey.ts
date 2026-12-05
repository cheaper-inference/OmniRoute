/**
 * WebAuthn ceremony helpers for dashboard passkeys.
 *
 * Origin and RP ID come from the server, never from an unvalidated client header.
 * The challenge is single-use, lives for five minutes, and is looked up by an
 * httpOnly cookie (the cookie holds the lookup id, not the WebAuthn challenge).
 * Registration challenges are also bound to the dashboard session id.
 */
// Must stay the first import. @simplewebauthn/server reaches tsyringe through @peculiar/x509 2.x,
// which needs this polyfill loaded first. Turbopack's production scope hoisting can evaluate
// tsyringe ahead of the library's own polyfill import ("tsyringe requires a reflect polyfill").
import "reflect-metadata";
import { createHmac, randomBytes } from "node:crypto";
import net from "node:net";
import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
} from "@simplewebauthn/server";
import { sanitizeForwardedHost, trustsForwardedHeaders } from "@/server/origin/publicOrigin";
import { getLoginLockoutKey } from "@/server/auth/loginPeer";

export const PASSKEY_RP_NAME = "OmniRoute";
export const PASSKEY_USER_NAME = "admin";
export const PASSKEY_USER_DISPLAY = "OmniRoute admin";
export const PASSKEY_CHALLENGE_COOKIE = "passkey_challenge";
export const PASSKEY_CHALLENGE_TTL_MS = 5 * 60 * 1000;
export const PASSKEY_CHALLENGE_MAX_AGE_SECONDS = 300;
/** ES256 and RS256. v14's default list also includes EdDSA; pin these two. */
export const PASSKEY_SUPPORTED_ALGORITHMS = [-7, -257] as const;

const LOGIN_CHALLENGE_CAP = 1000;
const REGISTER_CHALLENGE_CAP = 100;
const PER_CLIENT_CHALLENGE_CAP = 5;
const SHARED_CLIENT_KEYS = new Set(["unknown", "__unknown_peer__"]);

const PUBLIC_BASE_URL_ENV = [
  "OMNIROUTE_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_APP_URL",
] as const;

const TRANSPORTS = new Set(["ble", "cable", "hybrid", "internal", "nfc", "smart-card", "usb"]);

export const passkeyCeremony = {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
};

export interface ResolvedPasskeyRp {
  origin: string;
  rpID: string;
}

export type PasskeyChallengeKind = "login" | "register";

interface ChallengeEntry {
  challenge: string;
  origin: string;
  rpID: string;
  expiresAt: number;
  clientKey: string | null;
  sessionJti?: string;
}

interface ChallengeStore {
  login: Map<string, ChallengeEntry>;
  register: Map<string, ChallengeEntry>;
}

const STORE_KEY = Symbol.for("omniroute.passkey.challenges");

export const passkeyChallengeInternals = {
  now: (): number => Date.now(),
};

function getStore(): ChallengeStore {
  const globalStore = globalThis as unknown as Record<symbol, ChallengeStore | undefined>;
  const existing = globalStore[STORE_KEY];
  if (existing) return existing;
  const created: ChallengeStore = { login: new Map(), register: new Map() };
  globalStore[STORE_KEY] = created;
  return created;
}

export function resetPasskeyChallengesForTests(): void {
  const store = getStore();
  store.login.clear();
  store.register.clear();
  passkeyChallengeInternals.now = () => Date.now();
}

function hostnameOf(host: string | null): string | null {
  const sanitized = sanitizeForwardedHost(host);
  if (!sanitized) return null;
  try {
    return new URL(`http://${sanitized}`).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function configuredHostnames(): Set<string> {
  const hosts = new Set<string>();
  for (const name of PUBLIC_BASE_URL_ENV) {
    const value = process.env[name]?.trim();
    if (!value) continue;
    try {
      hosts.add(new URL(value).hostname.toLowerCase());
    } catch {
      continue;
    }
  }
  return hosts;
}

/**
 * RP ID is the hostname (no port) of an origin this server is willing to assert.
 * HTTPS always, HTTP only for `localhost` / `*.localhost`. IP literals are refused.
 * The hostname must be the Host header, a configured public base URL, or a
 * forwarded host when `trustsForwardedHeaders` already says the peer is a proxy
 * we trust. The forwarded host cannot widen trust on its own.
 */
export function resolvePasskeyRp(request: Request): ResolvedPasskeyRp | null {
  const url = parseAssertableOrigin(request.headers.get("origin"));
  if (!url) return null;
  const hostname = url.hostname.toLowerCase();
  if (!trustedRpHostnames(request).has(hostname)) return null;
  return { origin: url.origin, rpID: hostname };
}

/** The Origin header as a URL when it is an exact origin this server may assert, else null. */
function parseAssertableOrigin(originHeader: string | null): URL | null {
  if (!originHeader) return null;
  let url: URL;
  try {
    url = new URL(originHeader);
  } catch {
    return null;
  }
  if (url.origin !== originHeader || url.username || url.password) return null;
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const hostname = url.hostname.toLowerCase();
  if (!hostname || net.isIP(hostname)) return null;
  const localhost = hostname === "localhost" || hostname.endsWith(".localhost");
  if (url.protocol === "http:" && !localhost) return null;
  return url;
}

/** Configured public base URLs, the Host header, and a forwarded host only from a trusted proxy. */
function trustedRpHostnames(request: Request): Set<string> {
  const trusted = configuredHostnames();
  const hostHeader = hostnameOf(request.headers.get("host"));
  if (hostHeader) trusted.add(hostHeader);
  if (trustsForwardedHeaders(request)) {
    const forwarded = hostnameOf(request.headers.get("x-forwarded-host"));
    if (forwarded) trusted.add(forwarded);
  }
  return trusted;
}

export function passkeyUserIdBytes(): Uint8Array | null {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) return null;
  return new Uint8Array(createHmac("sha256", secret).update("omniroute-passkey-user-id").digest());
}

export function sanitizePasskeyName(name: unknown): string {
  const raw = typeof name === "string" ? name : "";
  const stripped = raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, 64);
  return stripped || "Passkey";
}

export function sanitizeTransports(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && TRANSPORTS.has(item));
}

function isSharedClient(clientKey: string | null): boolean {
  if (clientKey === null) return true;
  const trimmed = clientKey.trim();
  return trimmed.length === 0 || SHARED_CLIENT_KEYS.has(trimmed);
}

function sweep(store: Map<string, ChallengeEntry>, now: number): void {
  for (const [id, entry] of store) {
    if (entry.expiresAt <= now) store.delete(id);
  }
}

function clientCount(store: Map<string, ChallengeEntry>, clientKey: string): number {
  let count = 0;
  for (const entry of store.values()) {
    if (entry.clientKey === clientKey) count += 1;
  }
  return count;
}

export function passkeyClientKey(request: Request, forwardedIp: string | null): string | null {
  return getLoginLockoutKey(request, forwardedIp);
}

/**
 * Mint a challenge. Login and register use separate maps so public login traffic
 * cannot evict a registration ceremony. Returns null when this client is already
 * at the per-client cap (the shared "unknown" bucket is not capped that way).
 */
export function issuePasskeyChallenge(input: {
  kind: PasskeyChallengeKind;
  challenge: string;
  origin: string;
  rpID: string;
  clientKey: string | null;
  sessionJti?: string;
}): { id: string } | null {
  const store = getStore()[input.kind];
  const now = passkeyChallengeInternals.now();
  sweep(store, now);
  if (!isSharedClient(input.clientKey) && input.clientKey) {
    if (clientCount(store, input.clientKey) >= PER_CLIENT_CHALLENGE_CAP) return null;
  }
  const cap = input.kind === "login" ? LOGIN_CHALLENGE_CAP : REGISTER_CHALLENGE_CAP;
  while (store.size >= cap) {
    const oldest = store.keys().next().value;
    if (!oldest) break;
    store.delete(oldest);
  }
  const id = randomBytes(16).toString("base64url");
  store.set(id, {
    challenge: input.challenge,
    origin: input.origin,
    rpID: input.rpID,
    expiresAt: now + PASSKEY_CHALLENGE_TTL_MS,
    clientKey: input.clientKey,
    sessionJti: input.sessionJti,
  });
  return { id };
}

/**
 * Single-use. The entry is deleted on read, including when it is expired or the
 * registration session id does not match, so a replay cannot succeed later.
 */
export function consumePasskeyChallenge(
  kind: PasskeyChallengeKind,
  id: string | null | undefined,
  sessionJti?: string
): ChallengeEntry | null {
  if (!id) return null;
  const store = getStore()[kind];
  const entry = store.get(id);
  if (entry) store.delete(id);
  if (!entry) return null;
  if (entry.expiresAt <= passkeyChallengeInternals.now()) return null;
  if (kind === "register" && (!entry.sessionJti || entry.sessionJti !== sessionJti)) return null;
  return entry;
}
