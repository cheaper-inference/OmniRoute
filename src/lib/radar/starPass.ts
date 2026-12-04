import { z } from "zod";

import { decodePublicCred, resolvePublicCred } from "@omniroute/open-sse/utils/publicCreds.ts";
import { readResponseTextWithinCap } from "@omniroute/open-sse/utils/responseBodyCap.ts";
import { beginRadarStarVerification, getRadarStarState } from "@/lib/db/radarStar";

export const GITHUB_DEVICE_CODE_URL = "https://github.com/login/device/code";
export const GITHUB_DEVICE_TOKEN_URL = "https://github.com/login/oauth/access_token";
export const STAR_PASS_RENEW_BEFORE_MS = 7 * 24 * 60 * 60 * 1000;
export const STAR_DEVICE_FLOW_SCOPE = "";

const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";
const REQUEST_TIMEOUT_MS = 30_000;
const MAX_RESPONSE_BYTES = 4 * 1024;

export interface StarDeps {
  fetchImpl?: typeof fetch;
  now?: () => Date;
  clientId?: string;
}

export interface DeviceFlowStart {
  deviceCode: string;
  userCode: string;
  verificationUri: string;
  expiresInSeconds: number;
  intervalSeconds: number;
}

export type DevicePoll =
  | { state: "pending" }
  | { state: "slow_down"; intervalSeconds: number }
  | { state: "expired" }
  | { state: "denied" }
  | { state: "token"; githubToken: string }
  | { state: "github_unavailable" };

export type StarVerify =
  | { state: "unlocked"; pass: string; login: string; expiresAt: string }
  | { state: "not_starred" }
  | { state: "token_invalid" }
  | { state: "rate_limited"; retryAfterSeconds: number }
  | { state: "unavailable" };

const OAuthValue = z.string().min(1).max(255);
const DeviceCodeResponse = z.object({
  device_code: OAuthValue,
  user_code: OAuthValue,
  verification_uri: z.literal("https://github.com/login/device"),
  expires_in: z.int().positive(),
  interval: z.int().positive(),
});
const DevicePollResponse = z.union([
  z
    .object({ error: z.literal("authorization_pending") })
    .transform(() => ({ state: "pending" }) as const),
  z
    .object({ error: z.literal("slow_down"), interval: z.int().positive() })
    .transform(({ interval }) => ({ state: "slow_down", intervalSeconds: interval }) as const),
  z.object({ error: z.literal("expired_token") }).transform(() => ({ state: "expired" }) as const),
  z.object({ error: z.literal("access_denied") }).transform(() => ({ state: "denied" }) as const),
  z
    .object({ access_token: OAuthValue, token_type: z.literal("bearer") })
    .transform(({ access_token }) => ({ state: "token", githubToken: access_token }) as const),
]);
const RadarPassResponse = z.object({
  pass: z.string().regex(/^osp1\.[\w-]+\.[\w-]+$/),
  login: z.string().regex(/^[a-z\d][a-z\d-]{0,38}$/i),
  expiresAt: z.iso.datetime({ offset: true }),
});

export function getRadarStarClientId(env: NodeJS.ProcessEnv = process.env): string | null {
  if (env === process.env) {
    return resolvePublicCred("radar_star_github_id", "RADAR_STAR_GITHUB_CLIENT_ID").trim() || null;
  }
  const override = env.RADAR_STAR_GITHUB_CLIENT_ID?.trim();
  return (
    (override ? decodePublicCred(override) : resolvePublicCred("radar_star_github_id")).trim() ||
    null
  );
}

async function postDeviceFlow(
  url: string,
  form: Record<string, string>,
  fetchImpl = fetch
): Promise<unknown> {
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const response = await fetchImpl(url, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new URLSearchParams(form),
    redirect: "error",
    signal,
  });
  if (!response.ok) {
    await response.body?.cancel();
    return null;
  }
  return JSON.parse(await readResponseTextWithinCap(response, MAX_RESPONSE_BYTES, signal));
}

// The device code and token are for the local authorization flow only.
export async function startDeviceFlow(
  deps: StarDeps = {}
): Promise<DeviceFlowStart | { error: "not_configured" | "github_unavailable" }> {
  const clientId = deps.clientId?.trim() ?? getRadarStarClientId();
  if (!clientId) return { error: "not_configured" };

  try {
    const body = await postDeviceFlow(
      GITHUB_DEVICE_CODE_URL,
      {
        client_id: clientId,
        scope: STAR_DEVICE_FLOW_SCOPE,
      },
      deps.fetchImpl
    );
    const parsed = DeviceCodeResponse.safeParse(body);
    if (!parsed.success) return { error: "github_unavailable" };
    return {
      deviceCode: parsed.data.device_code,
      userCode: parsed.data.user_code,
      verificationUri: parsed.data.verification_uri,
      expiresInSeconds: parsed.data.expires_in,
      intervalSeconds: parsed.data.interval,
    };
  } catch {
    return { error: "github_unavailable" };
  }
}

export async function pollDeviceFlow(deviceCode: string, deps: StarDeps = {}): Promise<DevicePoll> {
  const clientId = deps.clientId?.trim() ?? getRadarStarClientId();
  if (!clientId || !OAuthValue.safeParse(deviceCode).success)
    return { state: "github_unavailable" };

  try {
    const body = await postDeviceFlow(
      GITHUB_DEVICE_TOKEN_URL,
      {
        client_id: clientId,
        device_code: deviceCode,
        grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      },
      deps.fetchImpl
    );
    const parsed = DevicePollResponse.safeParse(body);
    return parsed.success ? parsed.data : { state: "github_unavailable" };
  } catch {
    return { state: "github_unavailable" };
  }
}

const RadarVerificationResponse = z.discriminatedUnion("status", [
  z.object({ status: z.literal(200), body: RadarPassResponse }),
  z.object({ status: z.literal(403), body: z.object({ error: z.literal("not_starred") }) }),
  z.object({
    status: z.literal(401),
    body: z.object({ error: z.literal("github_token_invalid") }),
  }),
  z.object({
    status: z.literal(429),
    body: z.object({ error: z.literal("rate_limited"), retryAfterSeconds: z.int().nonnegative() }),
  }),
]);

function parseStarVerification(status: number, body: unknown): StarVerify {
  const parsed = RadarVerificationResponse.safeParse({ status, body });
  if (!parsed.success) return { state: "unavailable" };
  switch (parsed.data.status) {
    case 200:
      return { state: "unlocked", ...parsed.data.body };
    case 403:
      return { state: "not_starred" };
    case 401:
      return { state: "token_invalid" };
    case 429:
      return { state: "rate_limited", retryAfterSeconds: parsed.data.body.retryAfterSeconds };
  }
}

export async function verifyStarWithRadar(
  githubToken: string,
  deps: StarDeps = {}
): Promise<StarVerify> {
  if (!OAuthValue.safeParse(githubToken).success) return { state: "unavailable" };
  const baseUrl = (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);

  try {
    const response = await (deps.fetchImpl ?? fetch)(`${baseUrl}/api/star/verify`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ githubToken }),
      redirect: "error",
      signal,
    });
    const body: unknown = JSON.parse(
      await readResponseTextWithinCap(response, MAX_RESPONSE_BYTES, signal)
    );
    return parseStarVerification(response.status, body);
  } catch {
    return { state: "unavailable" };
  }
}

/** Apply the verification result to the local credentials. */
export async function verifyAndStore(
  githubToken: string,
  deps: StarDeps = {}
): Promise<StarVerify> {
  try {
    const store = beginRadarStarVerification();
    const result = await verifyStarWithRadar(githubToken, deps);
    switch (result.state) {
      case "unlocked":
        return store({
          login: result.login,
          pass: result.pass,
          passExpiresAt: result.expiresAt,
          githubToken,
        })
          ? result
          : { state: "unavailable" };
      case "not_starred":
      case "token_invalid":
        return store({
          login: null,
          pass: null,
          passExpiresAt: null,
          githubToken: result.state === "not_starred" ? githubToken : null,
        })
          ? result
          : { state: "unavailable" };
      default:
        return result;
    }
  } catch {
    return { state: "unavailable" };
  }
}

export function starAuthHeader(): Record<string, string> {
  const { pass } = getRadarStarState();
  return pass ? { Authorization: `Bearer ${pass}` } : {};
}

export async function ensureFreshStarPass(
  deps: StarDeps & { force?: boolean } = {}
): Promise<"none" | "fresh" | "renewed" | "locked" | "unavailable"> {
  try {
    const { pass, passExpiresAt, githubToken } = getRadarStarState();
    if (!pass) return "none";
    const now = (deps.now ?? (() => new Date()))();
    if (
      !deps.force &&
      passExpiresAt &&
      Date.parse(passExpiresAt) - now.getTime() >= STAR_PASS_RENEW_BEFORE_MS
    ) {
      return "fresh";
    }
    if (!githubToken) return "none";

    const result = await verifyAndStore(githubToken, deps);
    switch (result.state) {
      case "unlocked":
        return "renewed";
      case "not_starred":
      case "token_invalid":
        return "locked";
      default:
        return "unavailable";
    }
  } catch {
    return "unavailable";
  }
}
