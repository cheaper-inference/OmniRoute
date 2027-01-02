/**
 * quota-scraping credential fields rendered by QuotaScrapingFields.tsx.
 *
 * Kept in a UI-free module on purpose: importing the .tsx pulls in
 * `@/shared/components`, whose barrel reaches untranspiled ESM deps
 * (@lobehub/icons) that the node:test runner cannot parse. Unit tests import
 * this file instead; the component re-exports it for existing callers.
 */

import { MISTRAL_PROVIDERS } from "@/lib/providers/mistralPayAsYouGo";
import { getProviderConnectionFamilyIds } from "@/shared/constants/providers";

/** Providers whose quota lives behind the Qwen/Model Studio console gateway (#9603). */
export const QWEN_TOKEN_PLAN_PROVIDERS = new Set(["qwen-cloud-token-plan"]);

/**
 * The plan is sold through two consoles. Each one has its own portal, gateway host and login ticket,
 * and the quota reader takes the console from the ticket in the cookie.
 */
export const qwenCloudCookieHint = (isEdit: boolean) =>
  (isEdit ? "Leave blank to keep the stored cookie. " : "") +
  "Copy it from the console where you bought the plan: log in, press F12 › Network, reload the " +
  "page, filter by api.json and copy the WHOLE Cookie value from Request Headers. At " +
  "modelstudio.console.alibabacloud.com, take it from a request to " +
  "bailian-singapore-cs.alibabacloud.com (it contains login_aliyunid_ticket). At " +
  "home.qwencloud.com, take it from a request to cs-data.qwencloud.com (it contains " +
  "login_qwencloud_ticket). It expires with the browser session.";

/** Providers whose quota lives behind the Volcano Engine console gateway. */
export const VOLCENGINE_PLAN_PROVIDERS = new Set([
  "volcengine-coding-plan",
  "volcengine-agent-plan",
]);

/** Providers whose Token Plan quota lives behind the Xiaomi MiMo console (#15753). */
export const XIAOMI_MIMO_PROVIDERS = new Set(["xiaomi-mimo", "xiaomi-mimo-token-plan"]);

/** Providers whose quota lives behind the Muse Code console (dev.meta.ai). */
export const MUSE_CODE_PROVIDERS = new Set(["muse-code"]);

export type QuotaScrapingFieldValues = {
  ollamaCloudUsageCookie: string;
  alibabaConsoleCookie: string;
  alibabaConsoleSecToken: string;
  qwenCloudCookie: string;
  qwenCloudSecToken: string;
  volcConsoleCookie: string;
  xiaomiMimoConsoleCookie: string;
  museConsoleSession: string;
  museTeamId: string;
  billingPortalUrl: string;
  allowPaidCredits?: boolean;
};

export const EMPTY_QUOTA_SCRAPING_FIELDS: QuotaScrapingFieldValues = {
  ollamaCloudUsageCookie: "",
  alibabaConsoleCookie: "",
  alibabaConsoleSecToken: "",
  qwenCloudCookie: "",
  qwenCloudSecToken: "",
  volcConsoleCookie: "",
  xiaomiMimoConsoleCookie: "",
  museConsoleSession: "",
  museTeamId: "",
  billingPortalUrl: "",
  allowPaidCredits: false,
};

/**
 * Starting values of the edit form. Credentials are stripped from API responses, so they start
 * blank and blank keeps them. The Muse team id is not a secret: the form shows the stored one.
 */
export function storedQuotaScrapingFields(
  providerSpecificData?: Record<string, unknown>
): QuotaScrapingFieldValues {
  const teamId = providerSpecificData?.museTeamId;
  return { ...EMPTY_QUOTA_SCRAPING_FIELDS, museTeamId: typeof teamId === "string" ? teamId : "" };
}

export function assignQuotaScrapingProviderData(
  provider: string | undefined,
  values: QuotaScrapingFieldValues,
  target: Record<string, unknown>
) {
  if (provider === "zed-hosted") {
    assignZedHostedBillingPortalUrl(values, target);
    return;
  }
  if (MUSE_CODE_PROVIDERS.has(provider ?? "")) {
    assignMuseConsoleSession(values, target);
    return;
  }
  if (MISTRAL_PROVIDERS.has(provider ?? "")) {
    target.allowPaidCredits = values.allowPaidCredits === true;
    return;
  }
  assignConsoleSessionProviderData(provider, values, target);
}

function assignMuseConsoleSession(
  values: QuotaScrapingFieldValues,
  target: Record<string, unknown>
) {
  // Optional access: callers may pass a partial form object without the newer
  // fields. The team id is independent of the session, so editing one alone
  // still saves. An empty session leaves the stored one alone, like every
  // credential the API response strips.
  if (values.museConsoleSession?.trim()) {
    target.museConsoleSession = values.museConsoleSession.trim();
  }
  const teamId = values.museTeamId?.trim();
  if (teamId) {
    target.museTeamId = teamId;
  } else if (teamId === "" && target.museTeamId) {
    // The form shows the stored id, so emptying it is a request to remove it.
    // Explicit `null`: the PUT route merges { ...existing, ...incoming }, so
    // leaving the key out would keep the old id.
    target.museTeamId = null;
  }
}

function assignZedHostedBillingPortalUrl(
  values: QuotaScrapingFieldValues,
  target: Record<string, unknown>
) {
  // Empty/absent leaves the stored link alone on the edit round-trip.
  const link = values.billingPortalUrl?.trim();
  if (link) target.billingPortalUrl = link;
}

function assignConsoleSessionProviderData(
  provider: string | undefined,
  values: QuotaScrapingFieldValues,
  target: Record<string, unknown>
) {
  if (provider === "ollama-cloud" && values.ollamaCloudUsageCookie.trim()) {
    target.ollamaCloudUsageCookie = values.ollamaCloudUsageCookie.trim();
  } else if (
    getProviderConnectionFamilyIds("alibaba").includes(provider) &&
    values.alibabaConsoleCookie.trim()
  ) {
    target.alibabaConsoleCookie = values.alibabaConsoleCookie.trim();
    if (values.alibabaConsoleSecToken.trim()) {
      target.alibabaConsoleSecToken = values.alibabaConsoleSecToken.trim();
    }
  } else if (QWEN_TOKEN_PLAN_PROVIDERS.has(provider ?? "") && values.qwenCloudCookie?.trim()) {
    // Optional access: callers (AddApiKeyModal/EditConnectionModal form state, and
    // existing tests) may pass a partial form object without the newer fields —
    // the Token Plan previously matched no branch here at all.
    target.qwenCloudCookie = values.qwenCloudCookie.trim();
    if (values.qwenCloudSecToken?.trim()) {
      target.qwenCloudSecToken = values.qwenCloudSecToken.trim();
    }
  } else if (VOLCENGINE_PLAN_PROVIDERS.has(provider ?? "") && values.volcConsoleCookie?.trim()) {
    target.volcConsoleCookie = values.volcConsoleCookie.trim();
  } else if (XIAOMI_MIMO_PROVIDERS.has(provider ?? "") && values.xiaomiMimoConsoleCookie?.trim()) {
    // Optional access: callers may pass a partial form object without the newer
    // fields (same contract as the qwen branch above).
    target.xiaomiMimoConsoleCookie = values.xiaomiMimoConsoleCookie.trim();
  }
}
