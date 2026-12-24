import { NextResponse } from "next/server";

import { getApiKeySelfServiceSettings } from "@/lib/db/apiKeySelfServiceSettings";
import { buildApiKeySelfServiceStatus } from "@/lib/usage/apiKeySelfService";
import { resolveSsoSelfServiceSecret } from "@/server/selfService/auth";
import { hasSelfUsageScope } from "@/shared/constants/selfServiceScopes";

function extractBearerToken(request: Request): string | null {
  const authorization = request.headers.get("Authorization") ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  return token ? token : null;
}

function extractXApiKey(request: Request): string | null {
  const token = request.headers.get("x-api-key")?.trim();
  return token ? token : null;
}

function authError(status = 401) {
  return NextResponse.json({ error: status === 401 ? "Unauthorized" : "Forbidden" }, { status });
}

function optionalUsd(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/**
 * An Entra SSO request (stamped `sso_user` by the authz pipeline) reads its shadow key and
 * nothing else: its bearer is the Entra token, not a key. Other requests use the header key.
 */
async function resolveCredential(request: Request): Promise<string | null> {
  const ssoSecret = await resolveSsoSelfServiceSecret(request);
  if (ssoSecret !== undefined) return ssoSecret;
  return extractBearerToken(request) ?? extractXApiKey(request);
}

export async function GET(request: Request) {
  let apiKey: string | null;
  try {
    apiKey = await resolveCredential(request);
  } catch {
    return NextResponse.json({ error: "Failed to build API key status" }, { status: 500 });
  }
  if (!apiKey) return authError(401);

  const { validateApiKey, getApiKeyMetadata } = await import("@/lib/db/apiKeys");

  const valid = await validateApiKey(apiKey);
  if (!valid) return authError(401);

  const metadata = await getApiKeyMetadata(apiKey);
  if (!metadata || metadata.id === "env-key") return authError(401);

  if (!hasSelfUsageScope(metadata.scopes)) return authError(403);

  try {
    const settings = getApiKeySelfServiceSettings(metadata.id);
    const status = await buildApiKeySelfServiceStatus({
      id: metadata.id,
      name: metadata.name,
      scopes: metadata.scopes,
      allowedConnections: metadata.allowedConnections,
      usageLimitEnabled: metadata.usageLimitEnabled === true,
      dailyUsageLimitUsd: optionalUsd(metadata.dailyUsageLimitUsd),
      weeklyUsageLimitUsd: optionalUsd(metadata.weeklyUsageLimitUsd),
      sharedQuotaProviders: settings.sharedQuotaProviders,
    });

    return NextResponse.json(status);
  } catch (error) {
    if (error instanceof Error && error.message === "missing_self_usage_scope") {
      return authError(403);
    }
    return NextResponse.json({ error: "Failed to build API key status" }, { status: 500 });
  }
}
