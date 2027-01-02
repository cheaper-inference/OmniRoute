/**
 * Header constants used by the authz pipeline.
 *
 * Middleware adds these headers to the upstream request after a successful
 * auth decision. Route handlers and downstream services read them through
 * the assertAuth() helper instead of re-running auth logic.
 *
 * All header names are lowercase to match Next.js / fetch semantics.
 *
 * IMPORTANT: these headers are stripped from incoming client requests
 * before classification (see pipeline.ts) so a remote caller cannot
 * pre-populate them and impersonate a privileged subject.
 */

export const AUTHZ_HEADER_REQUEST_ID = "x-request-id";

export const AUTHZ_HEADER_ROUTE_CLASS = "x-omniroute-route-class";

export const AUTHZ_HEADER_AUTH_KIND = "x-omniroute-auth-kind";
export const AUTHZ_HEADER_AUTH_ID = "x-omniroute-auth-id";
export const AUTHZ_HEADER_AUTH_LABEL = "x-omniroute-auth-label";
export const AUTHZ_HEADER_AUTH_SCOPES = "x-omniroute-auth-scopes";

/** CLI sends this header so the local process can call management APIs without login. */
export const CLI_TOKEN_HEADER = "x-omniroute-cli-token";

/**
 * Client-supplied one-shot fresh-install bootstrap token (#14296). Unlike the
 * PEER_IP_HEADER/VIA_PROXY_HEADER family this is NOT server-trusted/stamped —
 * it is compared against the in-memory value `src/lib/auth/bootstrapToken.ts`
 * generated and printed to the container/process log, so it is safe to leave
 * on the forwarded request (not in AUTHZ_TRUSTED_HEADERS) for the route
 * handler to consume after a successful bootstrap write.
 */
export const BOOTSTRAP_TOKEN_HEADER = "x-omniroute-bootstrap-token";

/**
 * The real TCP peer IP, stamped by the custom Node server BEFORE Next runs
 * (scripts/dev/peer-stamp.mjs), formatted as `<token>|<ip>`. The middleware has
 * no socket, so this is the only trustworthy locality signal — but ONLY when the
 * token matches this process's OMNIROUTE_PEER_STAMP_TOKEN (see
 * policies/management.ts → resolveStampedPeer). Any client-supplied value is
 * deleted by the server before stamping, and this header is stripped from the
 * forwarded request in pipeline.ts so it never reaches route handlers/upstream.
 * NEVER decide locality from the Host header — it is fully client-controlled.
 * Keep in sync with PEER_IP_HEADER in scripts/dev/peer-stamp.mjs.
 */
export const PEER_IP_HEADER = "x-omniroute-peer-ip";

/**
 * Trusted "request arrived via a reverse proxy" marker stamped by the custom
 * Node server alongside PEER_IP_HEADER, formatted as `<token>|1` when the
 * inbound TCP request came from a peer that may be a proxy (this host, a
 * private-network address, a Cloudflare edge or an address named in
 * OMNIROUTE_TRUSTED_PROXIES) and carried forwarding headers (`x-forwarded-for` /
 * `x-real-ip`), or came from a Cloudflare edge with `cf-connecting-ip`, and
 * `<token>|0` otherwise. The middleware combines this with
 * the stamped peer IP so a loopback / private-LAN socket that is actually the
 * proxy hop (e.g. OmniRoute behind nginx / Caddy / Cloudflare Tunnel) is NOT
 * trusted as local — closing the upstream da667836 vulnerability that would
 * otherwise let a leaked JWT over a public tunnel reach LOCAL_ONLY routes
 * that spawn child processes. Token-validated like PEER_IP_HEADER, so a
 * remote caller cannot forge it. Stripped from forwarded headers before
 * route handlers see it.
 * Keep in sync with VIA_PROXY_HEADER in scripts/dev/peer-stamp.mjs.
 */
export const VIA_PROXY_HEADER = "x-omniroute-via-proxy";

/**
 * The address the IP allow/deny list judges, stamped by the custom Node server as
 * `<token>|<ip>`: the TCP peer, or the client a trusted proxy reported for it. Token-validated
 * like PEER_IP_HEADER and stripped from forwarded headers in pipeline.ts.
 * Keep in sync with CLIENT_IP_HEADER in scripts/dev/peer-stamp.mjs.
 */
export const CLIENT_IP_HEADER = "x-omniroute-client-ip";

/**
 * `<token>|1` when the request came from this same process without the internal mark that the app
 * adds to its own calls (INTERNAL_CALL_HEADER in open-sse/utils/selfHop.ts). Stamped by the
 * custom Node server, token-validated like PEER_IP_HEADER and stripped from forwarded headers in
 * pipeline.ts.
 * Keep in sync with OWN_PROCESS_HEADER in scripts/dev/peer-stamp.mjs.
 */
export const OWN_PROCESS_HEADER = "x-omniroute-own-process";

/**
 * "1" on a request that OWN_PROCESS_HEADER marked, for the handlers that start a local process
 * from a client API route. Set by the pipeline, stripped from client input.
 */
export const AUTHZ_HEADER_OWN_PROCESS_CALL = "x-omniroute-own-process-call";

/**
 * Trusted locality verdict ("loopback" | "lan" | "remote") that the pipeline
 * computes from the stamped real peer IP and forwards to route handlers. Route
 * code (e.g. cliTokenAuth) reads THIS instead of re-deriving locality from the
 * spoofable Host header. Like the other trusted headers it is stripped from
 * client input and re-set by the pipeline, so a remote caller cannot forge it.
 */
export const AUTHZ_HEADER_PEER_LOCALITY = "x-omniroute-peer-locality";

/**
 * Whether the LOCAL_ONLY gate sees a dashboard page request as local or remote.
 * The pipeline sets this for the layout after stripping caller-supplied values.
 */
export const AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS = "x-omniroute-dashboard-local-access";

/**
 * The resolved real peer IP, stamped by the pipeline AFTER verifying the
 * token-stamped PEER_IP_HEADER. This is the trusted, non-spoofable IP that
 * route handlers (e.g. login rate-limit key) should use instead of re-deriving
 * from X-Forwarded-For / X-Real-IP. Set only when the stamp token is configured
 * and the HMAC signature validates; absent when the stamp is not in use.
 * Stripped from incoming requests like all other trusted headers.
 */
export const AUTHZ_HEADER_TRUSTED_PEER_IP = "x-omniroute-trusted-peer-ip";

/**
 * The resolved client address, stamped by the pipeline AFTER verifying the
 * token-stamped CLIENT_IP_HEADER: the TCP peer on a direct connection, or the
 * client a trusted proxy reported for it (loopback / private-network /
 * Cloudflare proxies and OMNIROUTE_TRUSTED_PROXIES — see peer-stamp.mjs). This
 * is what the IP allow/deny list judges, and what route handlers that key a
 * per-client control on "who is calling" (e.g. the relay throttle) must read
 * instead of X-Forwarded-For / X-Real-IP, which a direct caller controls.
 * Unlike AUTHZ_HEADER_TRUSTED_PEER_IP it does not collapse every client behind
 * a reverse proxy into the proxy's address. Set only when the stamp token is
 * configured and validates; absent otherwise. Stripped from incoming requests
 * like all other trusted headers.
 */
export const AUTHZ_HEADER_TRUSTED_CLIENT_IP = "x-omniroute-trusted-client-ip";

/**
 * Headers the pipeline must NEVER trust on incoming requests. They are
 * stripped before route classification to prevent header-spoofing attacks.
 */
export const AUTHZ_TRUSTED_HEADERS: ReadonlyArray<string> = [
  AUTHZ_HEADER_ROUTE_CLASS,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_LABEL,
  AUTHZ_HEADER_AUTH_SCOPES,
  AUTHZ_HEADER_PEER_LOCALITY,
  AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS,
  AUTHZ_HEADER_TRUSTED_PEER_IP,
  AUTHZ_HEADER_TRUSTED_CLIENT_IP,
  AUTHZ_HEADER_OWN_PROCESS_CALL,
];
