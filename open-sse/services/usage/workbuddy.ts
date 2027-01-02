import { getWorkbuddyClientHeaders } from "../../config/providerHeaderProfiles.ts";
import {
  buildTencentAccountQuotas,
  type CodeBuddyUsageResult,
  type TencentAccount,
} from "./codebuddyShared.ts";

export const WORKBUDDY_USAGE_URL = "https://www.workbuddy.ai/v2/billing/meter/get-user-resource";

const LABEL = "WorkBuddy";

type WorkbuddyBillingResponse = {
  code?: number;
  msg?: string;
  data?: {
    Response?: {
      Data?: {
        Accounts?: TencentAccount[];
      };
    };
  };
};

function readProviderSpecificData(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : undefined;
}

function addAccountHeader(headers: Record<string, string>, name: string, value: unknown) {
  if (typeof value === "string" && value.trim()) headers[name] = value.trim();
  else if (typeof value === "number" && Number.isFinite(value)) headers[name] = String(value);
}

function workbuddyUsageHeaders(token: string, data: Record<string, unknown> | undefined) {
  const headers: Record<string, string> = {
    ...getWorkbuddyClientHeaders(),
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Product-Code": "workbuddy",
  };
  addAccountHeader(headers, "X-User-Id", data?.userId);
  addAccountHeader(headers, "X-Enterprise-Id", data?.enterpriseId);
  addAccountHeader(headers, "X-Tenant-Id", data?.enterpriseId);
  return headers;
}

function mapWorkbuddyBillingResponse(json: WorkbuddyBillingResponse | null): CodeBuddyUsageResult {
  if (json?.code !== 0) {
    return { message: `${LABEL} quota error: ${json?.msg || "unknown"}` };
  }

  const payload = json?.data?.Response?.Data || {};
  const accountsRaw: TencentAccount[] = Array.isArray(payload.Accounts) ? payload.Accounts : [];
  if (accountsRaw.length === 0) {
    return { message: `${LABEL} connected. No credit package found.` };
  }

  const { plan, quotas } = buildTencentAccountQuotas(accountsRaw, LABEL);
  return { plan, quotas };
}

/**
 * WorkBuddy (www.workbuddy.ai) credit balance.
 *
 * The billing route is the same Tencent `get-user-resource` family CodeBuddy
 * uses, but WorkBuddy's gateway is scoped by `X-Product-Code: workbuddy` in
 * addition to the shared desktop client identity from
 * `getWorkbuddyClientHeaders()`. Quota is only reported for the OAuth bearer
 * token; API-key connections have no billing endpoint here.
 */
export async function getWorkbuddyUsage(
  accessToken?: string,
  _apiKey?: string,
  providerSpecificData?: unknown
): Promise<CodeBuddyUsageResult> {
  const token = typeof accessToken === "string" ? accessToken.trim() : "";
  if (!token) {
    return {
      message:
        "WorkBuddy quota requires an OAuth connection. API-key connections do not report a credit balance.",
    };
  }

  const headers = workbuddyUsageHeaders(token, readProviderSpecificData(providerSpecificData));
  try {
    const response = await fetch(WORKBUDDY_USAGE_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ PageNumber: 1, PageSize: 100 }),
    });

    if (response.status === 401 || response.status === 403) {
      return { message: `${LABEL} credential invalid or expired.` };
    }
    if (!response.ok) {
      return { message: `${LABEL} quota API error (${response.status}).` };
    }

    const json = (await response.json()) as WorkbuddyBillingResponse | null;
    return mapWorkbuddyBillingResponse(json);
  } catch (_error: unknown) {
    return { message: `${LABEL} error: failed to fetch quota.` };
  }
}

export default getWorkbuddyUsage;
