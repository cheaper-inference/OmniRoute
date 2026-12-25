import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

import {
  fetchQwenwork,
  getQwenworkAccount,
  QWENWORK_LOGIN_PATH,
  QWENWORK_POLL_PATH,
  qwenworkEnterpriseDomainSchema,
  qwenworkOrigin,
  readQwenworkDeviceToken,
  type QwenworkProvider,
} from "@omniroute/open-sse/services/qwenwork.ts";
import { QWENWORK_CONFIG, QWENWORK_ENTERPRISE_CONFIG } from "../constants/oauth";

const FLOW_SECONDS = 300;
const MAX_PENDING_FLOWS = 1024;

type DeviceFlow = {
  provider: QwenworkProvider;
  origin: string;
  verifier: string;
  machineId: string;
  expiresAt: number;
};

const runtime = globalThis as typeof globalThis & {
  __qwenworkDeviceFlows?: Map<string, DeviceFlow>;
};
const flows = (runtime.__qwenworkDeviceFlows ??= new Map());

function pruneFlows() {
  const now = Date.now();
  for (const [nonce, flow] of flows) {
    if (flow.expiresAt <= now) flows.delete(nonce);
  }
}

function startDeviceFlow(
  provider: QwenworkProvider,
  config: { clientId: string; redirectUri: string | null },
  enterpriseDomain: unknown
) {
  const domain = qwenworkEnterpriseDomainSchema.safeParse(enterpriseDomain);
  const origin = qwenworkOrigin(provider, domain.data);
  if (!origin) throw new Error("Enter a valid HTTPS enterprise hostname.");
  pruneFlows();
  if (flows.size >= MAX_PENDING_FLOWS) throw new Error("Too many pending QwenWork logins.");

  const nonce = randomUUID();
  const machineId = randomUUID();
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const login = new URL(QWENWORK_LOGIN_PATH, origin);
  login.search = new URLSearchParams({
    challenge,
    challenge_method: "S256",
    client_id: config.clientId,
    machine_id: machineId,
    nonce,
  }).toString();
  if (config.redirectUri) login.searchParams.set("redirect_uri", config.redirectUri);
  flows.set(nonce, {
    provider,
    origin,
    verifier,
    machineId,
    expiresAt: Date.now() + FLOW_SECONDS * 1000,
  });
  return {
    device_code: nonce,
    user_code: nonce.slice(0, 8).toUpperCase(),
    verification_uri: `${origin}${QWENWORK_LOGIN_PATH}`,
    verification_uri_complete: login.href,
    expires_in: FLOW_SECONDS,
    interval: 2,
    codeVerifier: verifier,
  };
}

function getDeviceFlow(provider: QwenworkProvider, nonce: string, verifier: unknown) {
  pruneFlows();
  const flow = flows.get(nonce);
  if (flow?.provider !== provider || typeof verifier !== "string") return null;
  const received = Buffer.from(verifier);
  const expected = Buffer.from(flow.verifier);
  return received.length === expected.length && timingSafeEqual(received, expected) ? flow : null;
}

function pollError(error: string, error_description?: string) {
  return { ok: false as const, data: { error, error_description } };
}

async function pollDeviceFlow(provider: QwenworkProvider, nonce: string, verifier: string) {
  const flow = getDeviceFlow(provider, nonce, verifier);
  if (!flow) return pollError("invalid_request", "QwenWork login is invalid or expired.");

  const url = new URL(QWENWORK_POLL_PATH, flow.origin);
  url.search = new URLSearchParams({ nonce, verifier, challenge_method: "S256" }).toString();
  try {
    const response = await fetchQwenwork(url, { headers: { Accept: "application/json" } });
    if (!response.ok || response.status === 202) {
      await response.body?.cancel();
      return response.status === 404 || response.status === 202
        ? pollError("authorization_pending")
        : pollError("poll_failed", `QwenWork sign-in returned HTTP ${response.status}.`);
    }
    const token = await readQwenworkDeviceToken(response);
    if (!token) return pollError("poll_failed", "QwenWork returned an invalid device token.");
    return await completeDeviceFlow(nonce, flow, token);
  } catch {
    return pollError("poll_failed", "Unable to complete QwenWork sign-in.");
  }
}

async function completeDeviceFlow(
  nonce: string,
  flow: DeviceFlow,
  token: NonNullable<Awaited<ReturnType<typeof readQwenworkDeviceToken>>>
) {
  if (flows.get(nonce) !== flow)
    return pollError("invalid_request", "QwenWork login has already completed.");
  flows.delete(nonce);
  const account = await getQwenworkAccount(flow.origin, token.accessToken).catch(() => null);
  const userId = token.userId || String(account?.user?.id ?? "");
  if (!userId) return pollError("poll_failed", "QwenWork returned no account ID.");
  return {
    ok: true as const,
    data: { access_token: token.accessToken, token, userId, flow, user: account?.user },
  };
}

function mapTokens({
  token,
  flow,
  userId,
  user,
}: Partial<Extract<Awaited<ReturnType<typeof pollDeviceFlow>>, { ok: true }>["data"]>) {
  if (!token?.accessToken || !flow || !userId)
    throw new Error("QwenWork token response is invalid.");
  const enterpriseHost =
    flow.provider === "qwenwork-enterprise" ? new URL(flow.origin).hostname : undefined;
  const email = user?.email?.trim() || `qwenwork-user-${userId}`;
  const name = user?.name?.trim() || email;
  return {
    accessToken: token.accessToken,
    refreshToken: token.refreshToken ?? null,
    expiresIn: Math.max(0, Math.ceil((Date.parse(token.expiresAt) - Date.now()) / 1000)),
    email,
    displayName: enterpriseHost ? `${name} (${enterpriseHost})` : name,
    providerSpecificData: {
      userId,
      machineId: flow.machineId,
      ...(enterpriseHost && { enterpriseHost }),
    },
  };
}

export function createQwenworkProvider(provider: QwenworkProvider) {
  const config = provider === "qwenwork" ? QWENWORK_CONFIG : QWENWORK_ENTERPRISE_CONFIG;
  return {
    config,
    flowType: "device_code" as const,
    requestDeviceCode: (options: object) =>
      startDeviceFlow(
        provider,
        config,
        "enterpriseDomain" in options ? options.enterpriseDomain : undefined
      ),
    pollToken: (_config: unknown, nonce: string, verifier: string) =>
      pollDeviceFlow(provider, nonce, verifier),
    mapTokens,
  };
}
