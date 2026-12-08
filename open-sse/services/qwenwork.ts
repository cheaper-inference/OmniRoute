import { z } from "zod";

import { QWENWORK_GATEWAY } from "../config/qwenwork.ts";
import type { ProviderCredentials } from "../executors/base.ts";
import { PROXY_FETCH_NO_REPLAY } from "../utils/proxyFetchTransportSupport.ts";
import { parseTokenExpiryMs } from "../utils/tokenExpiry.ts";
import { getRegisteredSafeOutboundFetch } from "../utils/registeredSafeOutboundFetch.ts";

export const QWENWORK_LOGIN_PATH = "/device/selectAccounts";
export const QWENWORK_ACCOUNT_PATH = "/api/v1/adapter/user/account-context?include=user,plan,quota";
export const QWENWORK_POLL_PATH = "/api/v1/deviceToken/poll";

export type QwenworkProvider = "qwenwork" | "qwenwork-enterprise";

export function isQwenworkProvider(provider: string): provider is QwenworkProvider {
  return provider === "qwenwork" || provider === "qwenwork-enterprise";
}

export const qwenworkEnterpriseDomainSchema = z
  .string()
  .trim()
  .toLowerCase()
  .transform((domain) => domain.replace(/^https:\/\//, "").replace(/\/$/, ""))
  .pipe(
    z
      .string()
      .max(253)
      .regex(/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/)
      .refine((domain) => !/\.(?:localhost|local|internal)$/.test(domain))
  );

export function qwenworkOrigin(
  provider: QwenworkProvider,
  enterpriseHost?: unknown
): string | null {
  if (provider === "qwenwork") return QWENWORK_GATEWAY;
  const domain = qwenworkEnterpriseDomainSchema.safeParse(enterpriseHost);
  return domain.success && domain.data === enterpriseHost ? `https://${domain.data}` : null;
}

export function fetchQwenwork(
  url: URL,
  init: RequestInit & { timeoutMs?: number } = {},
  proxyConfig?: unknown
) {
  // Guarded fetch from src/shared/network/safeOutboundFetch.ts, reached through its
  // registration (boundary ratchet). Without it the request is refused, never sent unguarded.
  const safeOutboundFetch = getRegisteredSafeOutboundFetch();
  if (!safeOutboundFetch) {
    throw new Error("QwenWork request refused: the guarded outbound fetch is not registered");
  }
  const options = {
    ...init,
    [PROXY_FETCH_NO_REPLAY]: true,
    guard: "public-only",
    pinDns: true,
    allowRedirect: false,
    retry: false,
    timeoutMs: init.timeoutMs ?? 15_000,
    proxyConfig,
  };
  return safeOutboundFetch(url, options);
}

const deviceTokenSchema = z.object({
  token: z.string().trim().min(1).optional(),
  device_token: z.string().trim().min(1).optional(),
  refresh_token: z.string().trim().min(1).optional(),
  user_id: z.union([z.string(), z.number()]).optional(),
  expires_at: z.union([z.string(), z.number()]).optional(),
  expires_in: z.coerce.number().nonnegative().optional(),
});

export async function readQwenworkDeviceToken(response: Response) {
  const parsed = deviceTokenSchema.safeParse(await response.json());
  if (!parsed.success) return null;
  const data = parsed.data;
  const accessToken = data.token ?? data.device_token;
  if (!accessToken) return null;
  const expiry =
    parseTokenExpiryMs(data.expires_at) || Date.now() + (data.expires_in ?? 2_592_000) * 1000;
  if (expiry <= Date.now()) return null;
  return {
    accessToken,
    refreshToken: data.refresh_token,
    userId: String(data.user_id ?? ""),
    expiresAt: new Date(expiry).toISOString(),
  };
}

export async function refreshQwenworkToken(
  provider: QwenworkProvider,
  credentials: Pick<ProviderCredentials, "refreshToken" | "providerSpecificData">,
  proxyConfig?: unknown
) {
  const origin = qwenworkOrigin(provider, credentials.providerSpecificData?.enterpriseHost);
  if (!origin || !credentials.refreshToken) return null;
  try {
    const response = await fetchQwenwork(
      new URL("/api/v1/deviceToken/refresh", origin),
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ refresh_token: credentials.refreshToken, target: "c" }),
      },
      proxyConfig
    );
    if (!response.ok) {
      await response.body?.cancel();
      return null;
    }
    const rotated = await readQwenworkDeviceToken(response);
    if (!rotated) return null;
    return {
      accessToken: rotated.accessToken,
      refreshToken: rotated.refreshToken ?? credentials.refreshToken,
      expiresAt: rotated.expiresAt,
      expiresIn: Math.max(0, Math.ceil((Date.parse(rotated.expiresAt) - Date.now()) / 1000)),
    };
  } catch {
    return null;
  }
}

const accountSchema = z.object({
  data: z.object({
    user: z
      .object({
        id: z.union([z.string(), z.number()]).optional(),
        name: z.string().optional(),
        email: z.string().optional(),
      })
      .optional(),
    plan: z
      .object({
        name: z.string().optional(),
        next_refresh_date: z.string().nullish(),
        next_due_date: z.string().nullish(),
      })
      .optional(),
    quota: z
      .object({
        total: z.coerce.number().finite().nullish(),
        used: z.coerce.number().finite().nullish(),
        remaining: z.coerce.number().finite().nullish(),
        exceeded: z.boolean().optional(),
      })
      .nullish(),
  }),
});

export async function getQwenworkAccount(
  origin: string,
  accessToken: string,
  proxyConfig?: unknown
) {
  const response = await fetchQwenwork(
    new URL(QWENWORK_ACCOUNT_PATH, origin),
    {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
    },
    proxyConfig
  );
  if (!response.ok) {
    await response.body?.cancel();
    return null;
  }
  const profile = accountSchema.safeParse(await response.json());
  return profile.success ? profile.data.data : null;
}
