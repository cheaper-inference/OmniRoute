import { randomBytes } from "crypto";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { createErrorResponse, createErrorResponseFromUnknown } from "@/lib/api/errorResponse";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { vercelDeploySchema } from "@/shared/validation/freeProxySchemas";
import { createProxy } from "@/lib/db/proxies";
import { encrypt } from "@/lib/db/encryption";
// Shared SSRF-safe relay-path resolver — the same pure guard embedded in the
// Deno Deploy worker. Both relays must enforce identical path validation,
// so they import one source of truth rather than diverging copies.
import { resolveRelayTarget } from "../deno-deploy/route";
import { isPrivateRelayHostname } from "@/lib/proxyRelay/privateHostname";
import { VERCEL_RELAY_MAX_MS } from "@omniroute/open-sse/utils/relayProxyTypes.ts";

const VERCEL_API_BASE = process.env.VERCEL_API_BASE || "https://api.vercel.com";
const POLL_INTERVAL_MS = 3000;
const POLL_MAX_ATTEMPTS = 40; // ~2 min

function buildRelayFunction(relayAuth: string): string {
  // relayAuth is a random hex string generated server-side — no user input.
  // The standalone deployment cannot import OmniRoute's source tree.
  // Its inline destination guard blocks RFC1918, loopback,
  // link-local, IPv6 ULA, and embedded credentials on the x-relay-target host.
  // `resolveRelayTarget` (shared with the Deno worker) closes the x-relay-path
  // host-confusion hole and is embedded verbatim via Function#toString. It is
  // bound to a LITERAL const name (not a bare declaration) so the hardcoded
  // call site below resolves even when the SWC-minified standalone build mangles
  // the source function's own name in `.toString()` output (#6149).
  // Undici otherwise times out after 300 seconds waiting for headers or a chunk.
  return `import { timingSafeEqual } from "node:crypto";
import { lookup as dnsLookup } from "node:dns/promises";
import { Agent, fetch } from "undici";

const upstreamAgent = new Agent({
  headersTimeout: ${VERCEL_RELAY_MAX_MS},
  bodyTimeout: ${VERCEL_RELAY_MAX_MS},
});

const EXPECTED_AUTH = Buffer.from("${relayAuth}", "utf8");

function isAuthorized(headerValue) {
  if (typeof headerValue !== "string") return false;
  const candidate = Buffer.from(headerValue, "utf8");
  return candidate.length === EXPECTED_AUTH.length && timingSafeEqual(candidate, EXPECTED_AUTH);
}

const resolveRelayTarget = ${resolveRelayTarget.toString()};

const isPrivateHostname = ${isPrivateRelayHostname.toString()};

async function handler(req) {
  if (!isAuthorized(req.headers.get("x-relay-auth"))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const target = req.headers.get("x-relay-target");
  if (!target) return new Response("missing x-relay-target", { status: 400 });
  let targetUrl;
  try { targetUrl = new URL(target); } catch { return new Response("invalid x-relay-target", { status: 400 }); }
  if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
    return new Response("forbidden x-relay-target protocol", { status: 403 });
  }
  if (targetUrl.username || targetUrl.password) {
    return new Response("forbidden x-relay-target (embedded credentials)", { status: 403 });
  }
  if (isPrivateHostname(targetUrl.hostname)) {
    return new Response("forbidden x-relay-target (private/loopback host)", { status: 403 });
  }
  const relayPath = req.headers.get("x-relay-path") || "/";
  const resolved = resolveRelayTarget(target, relayPath);
  if (resolved.ok === false) {
    return new Response(resolved.reason, { status: resolved.status });
  }
  const resolvedHost = new URL(resolved.url).hostname;
  let addresses;
  try {
    addresses = await dnsLookup(resolvedHost, { all: true });
  } catch {
    return new Response("forbidden x-relay-target (dns lookup failed)", { status: 403 });
  }
  if (
    !Array.isArray(addresses) ||
    addresses.length === 0 ||
    addresses.some((entry) => isPrivateHostname(entry.address))
  ) {
    return new Response("forbidden x-relay-target (private/loopback resolved address)", { status: 403 });
  }
  const headers = new Headers(req.headers);
  [
    "host", "connection", "content-length", "keep-alive", "proxy-connection",
    "proxy-authenticate", "proxy-authorization", "transfer-encoding", "te", "trailer", "upgrade",
    "x-relay-target", "x-relay-path", "x-relay-auth", "x-relay-redirect",
  ].forEach(h => headers.delete(h));
  // A client that announces it checks each hop itself gets the 3xx. Any other client would follow
  // it outside the relay, x-relay-auth included, so the relay follows it.
  const redirect = req.headers.get("x-relay-redirect") === "manual" ? "manual" : "follow";
  const upstream = await fetch(resolved.url, {
    dispatcher: upstreamAgent,
    signal: req.signal,
    method: req.method,
    headers,
    body: req.method !== "GET" && req.method !== "HEAD" ? req.body : undefined,
    duplex: "half",
    redirect,
  });
  const responseHeaders = new Headers(upstream.headers);
  for (const name of ["connection", "keep-alive", "transfer-encoding"]) responseHeaders.delete(name);
  // Undici decodes the entire chain only if every coding is supported.
  const codings = responseHeaders.get("content-encoding")?.split(",");
  if (upstream.body && codings?.every((coding) => /^(x-gzip|gzip|deflate|br|zstd)$/i.test(coding.trim()))) {
    responseHeaders.delete("content-encoding");
    responseHeaders.delete("content-length");
  }
  return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
}

export default { fetch: handler };`;
}

/**
 * Test-only hook exposing the generated Vercel worker source so the SSRF
 * regression test can assert it no longer string-concatenates the relay path
 * and embeds the shared `resolveRelayTarget` guard. Not part of the route
 * contract.
 */
export const __buildRelayFunctionForTest = buildRelayFunction;

/**
 * Disable Vercel project SSO/Deployment Protection so the relay is publicly
 * reachable. The PATCH response was previously fired-and-forgotten
 * (`.catch(() => {})`, no `res.ok` check) — if Vercel rejects or no-ops the
 * request (plan does not allow disabling protection, an under-scoped token,
 * etc.), the relay still got saved and activated as a healthy proxy pool,
 * and later requests through it failed with an undiagnosed
 * `403 Access denied` from Vercel's own deployment protection. Callers must
 * now check `.ok` and surface the failure instead of assuming success.
 */
async function disableSsoProtection(
  vercelApiBase: string,
  projectId: string,
  token: string
): Promise<{ ok: boolean; status?: number }> {
  try {
    const res = await fetch(`${vercelApiBase}/v9/projects/${projectId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ssoProtection: null }),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}

/**
 * Test-only hook exposing `disableSsoProtection` so the regression test can
 * assert the PATCH response is checked instead of silently swallowed. Not
 * part of the route contract.
 */
export const __disableSsoProtectionForTest = disableSsoProtection;

/**
 * Builds the sanitized error response for a rejected Vercel deployment
 * request. Extracted from POST to keep the handler's cognitive complexity
 * within the ratchet — parses the canonical `{ error: { message } } }` shape
 * and never forwards raw upstream error text (may contain project IDs, team
 * slugs, deployment hashes or internal Vercel error strings).
 */
async function buildDeployErrorResponse(deployRes: Response) {
  let upstreamMessage = "Vercel API rejected the deployment";
  try {
    const parsed = (await deployRes.json().catch(() => null)) as {
      error?: { message?: string };
    } | null;
    const candidate = parsed?.error?.message;
    if (typeof candidate === "string" && candidate.trim()) {
      upstreamMessage = candidate.trim().slice(0, 200);
    }
  } catch {
    /* fall through to generic message */
  }
  return createErrorResponse({
    status: deployRes.status,
    message: `Vercel deployment failed: ${upstreamMessage}`,
    type: "upstream_error",
  });
}

/**
 * Disables Vercel SSO/Deployment Protection for the deployed project and
 * returns a caller-facing warning when it could not be disabled. Extracted
 * from POST to keep the handler's cognitive complexity within the ratchet.
 * See `disableSsoProtection` doc comment for the bug this guards against.
 */
async function resolveSsoProtectionWarning(
  projectId: string | undefined,
  vercelApiBase: string,
  token: string
): Promise<string | undefined> {
  if (!projectId) return undefined;
  const ssoResult = await disableSsoProtection(vercelApiBase, projectId, token);
  if (ssoResult.ok) return undefined;
  return (
    "Could not disable Vercel Deployment Protection (SSO) for this project" +
    (ssoResult.status ? ` (status ${ssoResult.status})` : "") +
    ". Requests through this relay may fail with a 403 Access denied from " +
    "Vercel until protection is disabled manually in the Vercel dashboard."
  );
}

async function pollDeployment(deploymentApiUrl: string, token: string): Promise<"READY" | "ERROR"> {
  for (let i = 0; i < POLL_MAX_ATTEMPTS; i++) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    try {
      const res = await fetch(deploymentApiUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) continue;
      const data = (await res.json()) as { readyState?: string };
      if (data.readyState === "READY") return "READY";
      if (data.readyState === "ERROR") return "ERROR";
    } catch {}
  }
  return "ERROR";
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown = {};
  try {
    rawBody = await request.json();
  } catch {
    return createErrorResponse({
      status: 400,
      message: "Invalid JSON body",
      type: "invalid_request",
    });
  }

  const validation = validateBody(vercelDeploySchema, rawBody);
  if (isValidationFailure(validation)) {
    return createErrorResponse({
      status: 400,
      message: validation.error.message,
      type: "invalid_request",
    });
  }

  const { token, projectName } = validation.data;
  // Generate random auth secret for the relay — stored in proxy notes, never returned to client
  const relayAuth = randomBytes(24).toString("hex");
  const relayCode = buildRelayFunction(relayAuth);

  try {
    const deployRes = await fetch(`${VERCEL_API_BASE}/v13/deployments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: projectName,
        files: [
          { file: "api/relay.js", data: relayCode },
          {
            file: "package.json",
            data: JSON.stringify({
              name: projectName,
              version: "1.0.0",
              type: "module",
              engines: { node: "24.x" },
              dependencies: { undici: "8.12.4" },
            }),
          },
          {
            file: "vercel.json",
            data: JSON.stringify({
              fluid: true,
              // Vercel resolves "max" against the project's plan at deploy time.
              functions: { "api/relay.js": { maxDuration: "max", supportsCancellation: true } },
              rewrites: [{ source: "/(.*)", destination: "/api/relay" }],
            }),
          },
        ],
        projectSettings: { framework: null },
        target: "production",
      }),
    });

    if (deployRes.ok === false) {
      // Avoid forwarding raw Vercel error text — it may contain project IDs,
      // team slugs, deployment hashes or internal Vercel error strings.
      return buildDeployErrorResponse(deployRes);
    }

    const deployment = (await deployRes.json()) as {
      id?: string;
      url?: string;
      projectId?: string;
    };

    if (!deployment.url) {
      return createErrorResponse({
        status: 502,
        message: "Vercel returned no deployment URL",
        type: "upstream_error",
      });
    }

    // Disable Vercel SSO protection so the relay is publicly accessible.
    // The PATCH response is checked — if Vercel rejects/no-ops it (plan
    // doesn't allow disabling protection, under-scoped token, etc.) the
    // relay is still deployed and saved, but the caller is warned so a
    // later `403 Access denied` can be diagnosed as Vercel-side deployment
    // protection rather than an upstream provider rejection.
    const ssoProtectionWarning = await resolveSsoProtectionWarning(
      deployment.projectId,
      VERCEL_API_BASE,
      token
    );

    // Poll until READY
    const deploymentApiUrl = `${VERCEL_API_BASE}/v13/deployments/${deployment.id}`;
    const readyState = await pollDeployment(deploymentApiUrl, token);

    if (readyState !== "READY") {
      return createErrorResponse({
        status: 504,
        message:
          "Deployment did not reach READY state within 2 minutes. Check your Vercel dashboard.",
        type: "timeout",
      });
    }

    // Store as proxy pool entry — token is NOT stored. relayAuth is encrypted
    // at rest when STORAGE_ENCRYPTION_KEY is configured (encrypt() is a no-op
    // in passthrough mode); the redactor strips both shapes from API responses.
    const encryptedRelayAuth = encrypt(relayAuth);
    const notesPayload =
      encryptedRelayAuth && encryptedRelayAuth !== relayAuth
        ? { relayAuthEnc: encryptedRelayAuth }
        : { relayAuth };
    const poolProxy = await createProxy({
      name: `Vercel Relay (${projectName})`,
      type: "vercel",
      host: deployment.url,
      port: 443,
      notes: JSON.stringify(notesPayload),
      source: "vercel-relay",
    });

    return Response.json({
      success: true,
      relayUrl: `https://${deployment.url}`,
      poolProxyId: poolProxy?.id,
      ...(ssoProtectionWarning ? { ssoProtectionWarning } : {}),
    });
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Vercel deploy failed");
  }
}
