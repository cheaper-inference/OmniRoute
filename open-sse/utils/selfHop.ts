// #13593: a combo that calls this process's own listener must not take a
// public admission slot. The token lives only in this process.
import { randomBytes, timingSafeEqual } from "node:crypto";
import type { Socket } from "node:net";
import { networkInterfaces } from "node:os";
import { isLoopbackHostname } from "./urlHost.ts";

export const SELF_HOP_HEADER = "x-omniroute-self-hop";
export const INTERNAL_TEST_HEADER = "x-internal-test";

// One token per process, never persisted or logged. It lives on globalThis, not in a
// module-level variable: Next bundles open-sse, so the instrumentation bundle (whose
// copy of proxyFetch patches global fetch and stamps the header) and the route bundles
// (whose copy of chatAdmissionIdentity verifies it) each load their own copy of this
// module. A module-level token gave the two sides different values (same split #14740
// fixed for the self-loop secret).
const SELF_HOP_TOKEN_KEY = Symbol.for("omniroute.selfHopToken");
const selfHopStore = globalThis as unknown as Record<symbol, string | undefined>;

export function ownListenerSelfHopToken(): string {
  selfHopStore[SELF_HOP_TOKEN_KEY] ??= randomBytes(32).toString("hex");
  return selfHopStore[SELF_HOP_TOKEN_KEY];
}

// Checked and removed at the server entry. Keep the header and the key in sync with
// scripts/dev/peer-stamp.mjs, which cannot import this file.
export const INTERNAL_CALL_HEADER = "x-omniroute-internal-call";
const INTERNAL_CALL_TOKEN_KEY = Symbol.for("omniroute.internalCallToken");

/** Loopback, the unspecified address (the server can be bound to it) or an address of this host. */
function isAddressOfThisMachine(hostname: string): boolean {
  const host = hostname.replace(/^\[|\]$/g, "");
  if (isLoopbackHostname(host) || host === "0.0.0.0" || host === "::") return true;
  return Object.values(networkInterfaces()).some((addresses) =>
    addresses?.some(({ address }) => address === host)
  );
}

/**
 * Headers for a call the app's own code makes to one of its own routes. A call from the server to
 * one of its own management routes needs this token. Never add it to a request whose address a
 * caller can set. The token stays on this machine: any other address gets no header.
 */
export function internalCallHeaders(url: string | URL): Record<string, string> {
  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return {};
  }
  if (!isAddressOfThisMachine(hostname)) return {};
  selfHopStore[INTERNAL_CALL_TOKEN_KEY] ??= randomBytes(32).toString("hex");
  return { [INTERNAL_CALL_HEADER]: selfHopStore[INTERNAL_CALL_TOKEN_KEY] };
}

/**
 * True when this process opened the other end of an accepted socket. The server entry keeps the
 * list (trackOwnConnections in scripts/dev/peer-stamp.mjs); without it the answer is false.
 */
export function isOwnConnection(socket: Socket): boolean {
  const store = globalThis as unknown as Record<symbol, ((socket: Socket) => boolean) | undefined>;
  return store[Symbol.for("omniroute.isOwnConnection")]?.(socket) === true;
}

export function listenPort(): string {
  return process.env.PORT || process.env.DASHBOARD_PORT || process.env.API_PORT || "20128";
}

/** The port a URL connects to. `URL.port` is empty on the default port of the protocol. */
export function effectivePort(url: URL): string {
  return url.port || (url.protocol === "https:" ? "443" : "80");
}

export function isOwnListenerUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  const loopback = host === "127.0.0.1" || host === "localhost" || host === "::1";
  return loopback && effectivePort(url) === listenPort();
}

export function isOwnListenerSelfHop(value: string | null | undefined): boolean {
  if (!value) return false;
  const got = Buffer.from(value.trim().toLowerCase());
  const expected = Buffer.from(ownListenerSelfHopToken().toLowerCase());
  if (got.length !== expected.length) return false;
  return timingSafeEqual(got, expected);
}

/**
 * The internal live-test mark, or null unless this process sent the request. The mark skips
 * cooldowns, breakers and quota policy, so only the process-local token can vouch for it: a
 * client can set any header, and an API key (the deployment env key included) is something
 * clients hold.
 */
export function trustedInternalTestMark(
  headers: Pick<Headers, "get"> | null | undefined
): string | null {
  if (!isOwnListenerSelfHop(headers?.get?.(SELF_HOP_HEADER))) return null;
  return headers?.get?.(INTERNAL_TEST_HEADER) ?? null;
}

export function stampOwnListenerSelfHop(
  input: RequestInfo | URL,
  options: { headers?: HeadersInit }
): void {
  const raw =
    typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
  if (!isOwnListenerUrl(raw)) return;
  const headers = new Headers(
    options.headers ??
      (typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined)
  );
  if (!headers.has(SELF_HOP_HEADER)) headers.set(SELF_HOP_HEADER, ownListenerSelfHopToken());
  options.headers = headers;
}
