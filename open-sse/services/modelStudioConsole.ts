/**
 * Console login of Alibaba Cloud Model Studio, as the official CLI does it
 * (https://github.com/modelstudioai/cli, `bl auth login --oauth`). An API key cannot read what the
 * console shows, such as the quota of a personal Token Plan.
 *
 * Browser login (authorization code + PKCE) → access and refresh token → temporary signing key →
 * console token, which the console gateway takes as a Bearer token. The console token has no known
 * lifetime: a call answers "expired" when a new one is needed.
 */
import { createHash, createHmac, randomUUID } from "node:crypto";
import { resolvePublicCred } from "../utils/publicCreds.ts";

const SCOPE = "openid /internal/bailian/cli";
const REQUEST_TIMEOUT_MS = 10_000;
/** A token request uses its code or refresh token up, so a late answer must not be lost. */
const TOKEN_TIMEOUT_MS = 60_000;
/** A token is renewed this long before it ends. */
const EXPIRY_MARGIN_MS = 60_000;

interface ConsoleSite {
  clientId: string;
  signInUrl: string;
  oauthUrl: string;
  /** Signed OpenAPI host that issues the console token. */
  openApiHost: string;
  gatewayUrl: string;
  gatewayAction: string;
  regionId: string;
}

const CONSOLE_SITES = {
  "global-sg": {
    clientId: resolvePublicCred("model_studio_intl_id"),
    signInUrl: "https://signin.alibabacloud.com/oauth2/v1/auth",
    oauthUrl: "https://oauth.alibabacloud.com",
    openApiHost: "modelstudio.ap-southeast-1.aliyuncs.com",
    gatewayUrl: "https://bailian-singapore-cs.alibabacloud.com",
    gatewayAction: "IntlBroadScopeAspnGateway",
    regionId: "ap-southeast-1",
  },
  "china-beijing": {
    clientId: resolvePublicCred("model_studio_cn_id"),
    signInUrl: "https://signin.aliyun.com/oauth2/v1/auth",
    oauthUrl: "https://oauth.aliyun.com",
    openApiHost: "modelstudio.cn-beijing.aliyuncs.com",
    gatewayUrl: "https://bailian-cs.console.aliyun.com",
    gatewayAction: "BroadScopeAspnGateway",
    regionId: "cn-beijing",
  },
} satisfies Record<string, ConsoleSite>;

export type ConsoleRegion = keyof typeof CONSOLE_SITES;

/** Sends a request over the egress of the connection. Null means that it could not be sent. */
export type ConsoleFetch = (url: string, init: RequestInit) => Promise<Response | null>;

export interface ConsoleLogin {
  accessToken: string;
  refreshToken: string;
  /** Epoch milliseconds. */
  expiresAt: number;
}

/**
 * "refused": the request is not accepted. "unavailable": the service did not answer, or not now.
 */
export class ConsoleLoginError extends Error {
  constructor(
    readonly reason: "refused" | "unavailable",
    message: string,
    readonly code = ""
  ) {
    super(message);
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const unavailable = () =>
  new ConsoleLoginError("unavailable", "Alibaba Cloud does not answer right now");

function failureOf(status: number, body: Record<string, unknown>): ConsoleLoginError {
  const code = text(body.error) || text(body.Code) || text(body.code);
  // Alibaba Cloud also reports a rate limit as HTTP 400 with one of these codes.
  const isRateLimit = /^(?:Throttling|TooManyRequests)(?:\.|$)/i.test(code);
  if (isRateLimit || [408, 429].includes(status) || status >= 500) return unavailable();
  const detail = text(body.error_description) || text(body.Message) || text(body.message) || code;
  return new ConsoleLoginError("refused", detail || `HTTP ${status}`, code);
}

async function requestJson(
  fetcher: ConsoleFetch,
  url: string,
  init: RequestInit,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<Record<string, unknown>> {
  const signal = AbortSignal.timeout(timeoutMs);
  let response: Response | null;
  try {
    // A redirect is a failure, so a token never leaves the fixed hosts.
    response = await fetcher(url, { method: "POST", redirect: "error", signal, ...init });
  } catch {
    throw unavailable();
  }
  if (!response) throw unavailable();
  const body = asRecord(await response.json().catch(() => null));
  if (!response.ok || body.error || body.Success === false) throw failureOf(response.status, body);
  return body;
}

export function buildConsoleLoginUrl(
  region: ConsoleRegion,
  {
    redirectUri,
    state,
    codeChallenge,
  }: { redirectUri: string; state: string; codeChallenge: string }
): string {
  const { signInUrl, clientId } = CONSOLE_SITES[region];
  const url = new URL(signInUrl);
  url.search = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: SCOPE,
    redirect_uri: redirectUri,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  }).toString();
  return url.href;
}

async function requestLogin(
  region: ConsoleRegion,
  grant: Record<string, string>,
  fetcher: ConsoleFetch
): Promise<ConsoleLogin> {
  const { oauthUrl, clientId } = CONSOLE_SITES[region];
  const init = {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId, ...grant }).toString(),
  };
  const body = await requestJson(fetcher, `${oauthUrl}/v1/token`, init, TOKEN_TIMEOUT_MS);
  const accessToken = text(body.access_token);
  // A renewal may keep the refresh token that it was made with.
  const refreshToken = text(body.refresh_token) || grant.refresh_token || "";
  const seconds = Number(body.expires_in);
  if (!accessToken || !refreshToken || !(seconds > 0)) {
    throw new ConsoleLoginError("unavailable", "The login answer has no usable token");
  }
  return { accessToken, refreshToken, expiresAt: Date.now() + seconds * 1000 };
}

export function exchangeConsoleCode(
  region: ConsoleRegion,
  { code, codeVerifier, redirectUri }: { code: string; codeVerifier: string; redirectUri: string },
  fetcher: ConsoleFetch
): Promise<ConsoleLogin> {
  return requestLogin(
    region,
    {
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      code_verifier: codeVerifier,
    },
    fetcher
  );
}

export const isConsoleLoginFresh = ({ expiresAt }: ConsoleLogin): boolean =>
  expiresAt - EXPIRY_MARGIN_MS > Date.now();

export function renewConsoleLogin(
  region: ConsoleRegion,
  refreshToken: string,
  fetcher: ConsoleFetch
): Promise<ConsoleLogin> {
  return requestLogin(
    region,
    { grant_type: "refresh_token", refresh_token: refreshToken },
    fetcher
  );
}

export async function revokeConsoleLogin(
  region: ConsoleRegion,
  refreshToken: string,
  fetcher: ConsoleFetch
): Promise<void> {
  const { oauthUrl, clientId } = CONSOLE_SITES[region];
  await fetcher(`${oauthUrl}/v1/revoke`, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId, token: refreshToken }).toString(),
  });
}

const sha256 = (value: string) => createHash("sha256").update(value, "utf8").digest("hex");

/** Headers of a signed Alibaba Cloud OpenAPI call (ACS3-HMAC-SHA256) without query and body. */
function signedHeaders(
  { host, path, action }: { host: string; path: string; action: string },
  key: { id: string; secret: string; token: string }
): Record<string, string> {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    host,
    "x-acs-action": action,
    "x-acs-content-sha256": sha256(""),
    "x-acs-date": new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    "x-acs-security-token": key.token,
    "x-acs-signature-nonce": randomUUID(),
    "x-acs-version": "2026-02-10",
  };
  const names = Object.keys(headers).sort();
  const signed = names.join(";");
  const canonical = names.map((name) => `${name}:${headers[name]}\n`).join("");
  const request = ["POST", path, "", canonical, signed, headers["x-acs-content-sha256"]].join("\n");
  const signature = createHmac("sha256", key.secret)
    .update(`ACS3-HMAC-SHA256\n${sha256(request)}`, "utf8")
    .digest("hex");
  // fetch sets the host by itself.
  delete headers.host;
  headers.authorization = `ACS3-HMAC-SHA256 Credential=${key.id},SignedHeaders=${signed},Signature=${signature}`;
  return headers;
}

/** The token for the console gateway, issued for a login that is still fresh. */
export async function issueConsoleToken(
  region: ConsoleRegion,
  accessToken: string,
  fetcher: ConsoleFetch
): Promise<string> {
  const { oauthUrl, openApiHost: host } = CONSOLE_SITES[region];
  const exchange = await requestJson(fetcher, `${oauthUrl}/v1/exchange`, {
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
  });
  const key = {
    id: text(exchange.accessKeyId) || text(exchange.AccessKeyId),
    secret: text(exchange.accessKeySecret) || text(exchange.AccessKeySecret),
    token: text(exchange.securityToken) || text(exchange.SecurityToken),
  };
  if (!key.id || !key.secret || !key.token) {
    throw new ConsoleLoginError("unavailable", "The login answer has no signing key");
  }
  const path = "/modelstudio/cli/generateAccessToken";
  const { cliAccessToken } = await requestJson(fetcher, `https://${host}${path}`, {
    headers: signedHeaders({ host, path, action: "GenerateCLIAccessToken" }, key),
  });
  if (!text(cliAccessToken)) {
    throw new ConsoleLoginError("unavailable", "The login answer has no console token");
  }
  return text(cliAccessToken);
}

export type ConsoleAnswer =
  { status: "ok"; payload: unknown } | { status: "expired" } | { status: "unavailable" };

const isNotLoggedIn = (layer: Record<string, unknown>) =>
  [layer.errorCode, layer.code].some((code) => /(?:^|\.)NotLogined$/.test(text(code)));

/** Calls one console API. The console answers HTTP 200 for most failures. */
export async function callConsole(
  region: ConsoleRegion,
  consoleToken: string,
  api: string,
  data: Record<string, unknown>,
  fetcher: ConsoleFetch
): Promise<ConsoleAnswer> {
  const { gatewayUrl, gatewayAction: action, regionId } = CONSOLE_SITES[region];
  const query = new URLSearchParams({ action, product: "sfm_bailian", api });
  const cornerstoneParam = {
    protocol: "V2",
    console: "ONE_CONSOLE",
    productCode: "p_efm",
    switchUserType: 3,
    consoleSite: "BAILIAN_ALIYUN",
  };
  let response: Response | null;
  try {
    response = await fetcher(`${gatewayUrl}/cli/api.json?${query}`, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${consoleToken}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        params: JSON.stringify({ Api: api, V: "1.0", Data: { ...data, cornerstoneParam } }),
        region: regionId,
      }).toString(),
    });
  } catch {
    return { status: "unavailable" };
  }
  if (!response) return { status: "unavailable" };
  if (response.status === 401) return { status: "expired" };
  const gateway = asRecord(asRecord(await response.json().catch(() => null)).data);
  const transport = asRecord(gateway.DataV2);
  const result = asRecord(transport.data);
  if ([gateway, transport, result].some(isNotLoggedIn)) return { status: "expired" };
  if (!response.ok || gateway.success === false || result.success !== true) {
    return { status: "unavailable" };
  }
  return { status: "ok", payload: result.data ?? null };
}
