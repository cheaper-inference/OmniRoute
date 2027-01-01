import { z } from "zod";
import { BYTEPLUS_ENDPOINT_MODES } from "@omniroute/open-sse/config/byteplus.ts";
import { AZURE_DEPLOYMENT_NAME_PATTERN } from "@/domain/azureDeployments";
import { CONNECTION_SCOPED_MEDIA_KINDS } from "@/shared/constants/serviceKinds";
import {
  OPENROUTER_PRESET_MAX_LENGTH,
  isOpenRouterPresetValue,
} from "@/shared/constants/openRouterPreset";
import {
  CODEX_TRANSPORT_VALUES,
  QODER_CLI_TRANSPORT_VALUES,
} from "@/shared/constants/connectionTransport";
import { isValidGitHubCreditLimit } from "@omniroute/open-sse/services/githubCreditLimit.ts";
import { hasUnsafeModelIdSyntax } from "@omniroute/open-sse/utils/modelIdSafety.ts";
import {
  isFixedVibeAcpLocation,
  isMistralVibeTransportMode,
} from "@omniroute/open-sse/config/mistralVibe.ts";

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const CODEX_REASONING_EFFORT_VALUES = new Set(["none", "low", "medium", "high", "xhigh", "max"]);
const REQUEST_DEFAULT_SERVICE_TIER_VALUES = new Set([
  "default",
  "priority",
  "fast",
  "flex",
  "ultrafast",
]);
const CODEX_FINGERPRINT_MODE_VALUES = new Set(["off", "device", "session", "full"]);
const CODEX_PROMPT_CACHE_KEY_SCOPE_VALUES = new Set(["client", "thread"]);
// Per-connection transport selectors exposed in the connection edit modal.
// Values live in src/shared/constants/connectionTransport.ts so the UI selectors,
// the Zod refinement and the executors cannot drift apart.
const CODEX_TRANSPORT_SET = new Set<string>(CODEX_TRANSPORT_VALUES);
const QODER_CLI_TRANSPORT_SET = new Set<string>(QODER_CLI_TRANSPORT_VALUES);
const CACHE_PASSTHROUGH_VALUES = new Set(["strip", "openai-format", "claude-format"]);
const REASONING_CONTROL_VALUES = new Set(["chat-template", "openai"]);
const PEAK_HOUR_PROTECTION_MODES = new Set(["block", "avoid"]);
const PEAK_HOUR_PROTECTION_DAYS = new Set(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
const endpointModeSchema = z.enum(BYTEPLUS_ENDPOINT_MODES).optional();
export const MAX_PROVIDER_SPECIFIC_TIMEOUT_MS = 86_400_000; // 24h — operator cap, anti-DoS

export const connectionMediaKindSchema = z.enum(CONNECTION_SCOPED_MEDIA_KINDS);
const disabledMediaKindsSchema = z
  .array(connectionMediaKindSchema)
  .max(CONNECTION_SCOPED_MEDIA_KINDS.length)
  .optional();

function validateDisabledMediaKinds(value: unknown, ctx: z.RefinementCtx): void {
  if (disabledMediaKindsSchema.safeParse(value).success) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: "disabledKinds must be an array of supported media service kinds",
    path: ["disabledKinds"],
  });
}

/** Shared guard for optional positive-number providerSpecificData knobs. */
function validatePositiveNumberField(value: unknown, key: string, ctx: z.RefinementCtx): void {
  if (value === undefined || value === null) return;
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `providerSpecificData.${key} must be a positive number`,
      path: [key],
    });
  }
}

/** Optional boolean providerSpecificData flag; any other type is refused at save. */
function validateBooleanField(value: unknown, key: string, ctx: z.RefinementCtx): void {
  if (value === undefined || typeof value === "boolean") return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: `providerSpecificData.${key} must be a boolean`,
    path: [key],
  });
}

// #6880 — per-connection prompt-cache capability override, extracted so
// validateProviderSpecificData() stays under the complexity gate.
// Per-connection model mapping: exact ids or trailing-star patterns -> a safe upstream model id.
// Split out so validateProviderSpecificData() stays under the complexity gate.
function validateModelMappingBlock(value: unknown, ctx: z.RefinementCtx): void {
  const fail = (message: string, extra: Array<string | number> = []) =>
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `providerSpecificData.modelMapping ${message}`,
      path: ["modelMapping", ...extra],
    });
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    fail("must be an object of model id -> upstream model id");
    return;
  }
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length > 100) fail("supports at most 100 entries");
  for (const [key, target] of entries) {
    if (key.length === 0 || key.length > 200) fail("keys must be 1-200 characters", [key]);
    if (typeof target !== "string" || target.trim() === "" || target.length > 200) {
      fail("targets must be non-empty strings up to 200 characters", [key]);
    } else if (hasUnsafeModelIdSyntax(target.trim())) {
      fail("targets must not contain path or query syntax", [key]);
    }
  }
}

function validatePeakHourProtectionBlock(value: unknown, ctx: z.RefinementCtx): void {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.peakHourProtection must be an object",
      path: ["peakHourProtection"],
    });
    return;
  }
  const record = value as Record<string, unknown>;
  if (record.enabled !== undefined && typeof record.enabled !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.peakHourProtection.enabled must be a boolean",
      path: ["peakHourProtection", "enabled"],
    });
  }
  if (record.mode !== undefined && !PEAK_HOUR_PROTECTION_MODES.has(String(record.mode))) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.peakHourProtection.mode must be block or avoid",
      path: ["peakHourProtection", "mode"],
    });
  }
  if (!Array.isArray(record.windows)) return;
  if (record.windows.length > 16) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.peakHourProtection.windows supports at most 16 windows",
      path: ["peakHourProtection", "windows"],
    });
  }
  record.windows.slice(0, 16).forEach((window, index) => {
    if (!window || typeof window !== "object" || Array.isArray(window)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "peak-hour windows must be objects",
        path: ["peakHourProtection", "windows", index],
      });
      return;
    }
    const entry = window as Record<string, unknown>;
    for (const key of ["startUtc", "endUtc"] as const) {
      if (typeof entry[key] !== "string" || !/^\d{1,2}:\d{2}$/.test(entry[key])) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `providerSpecificData.peakHourProtection.windows.${key} must be HH:MM UTC`,
          path: ["peakHourProtection", "windows", index, key],
        });
      }
    }
    if (entry.days !== undefined) {
      if (!Array.isArray(entry.days)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "providerSpecificData.peakHourProtection.windows.days must be an array",
          path: ["peakHourProtection", "windows", index, "days"],
        });
      } else if (entry.days.some((day) => !PEAK_HOUR_PROTECTION_DAYS.has(String(day)))) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "providerSpecificData.peakHourProtection.windows.days contains an invalid day",
          path: ["peakHourProtection", "windows", index, "days"],
        });
      }
    }
  });
}

function validateCacheBlock(data: Record<string, unknown>, ctx: z.RefinementCtx): void {
  const cache = data.cache;
  if (cache === undefined) return;
  if (!cache || typeof cache !== "object" || Array.isArray(cache)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.cache must be an object",
      path: ["cache"],
    });
    return;
  }
  const cacheRecord = cache as Record<string, unknown>;
  const supportsPromptCaching = cacheRecord.supportsPromptCaching;
  if (supportsPromptCaching !== undefined && typeof supportsPromptCaching !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.cache.supportsPromptCaching must be a boolean",
      path: ["cache", "supportsPromptCaching"],
    });
  }
  const cacheControlPassthrough = cacheRecord.cacheControlPassthrough;
  if (
    cacheControlPassthrough !== undefined &&
    (typeof cacheControlPassthrough !== "string" ||
      !CACHE_PASSTHROUGH_VALUES.has(cacheControlPassthrough))
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        'providerSpecificData.cache.cacheControlPassthrough must be one of "strip", "openai-format", "claude-format"',
      path: ["cache", "cacheControlPassthrough"],
    });
  }
}

/**
 * Path appended to a compatible node's base URL for the "Quota check" preset. It must stay
 * on the node's own host: a leading single `/`, no scheme, no `//` authority, no backslash
 * (some URL parsers read it as `/`) and no whitespace.
 */
export const compatibleQuotaPathSchema = z
  .string()
  .trim()
  .max(200)
  .regex(/^\/(?![/\\])[^\s\\]*$/, "Quota path must be a path starting with a single /");

const quotaMappingPathSchema = z.string().max(500).optional();

/** `providerSpecificData.quotaEndpoint` — see open-sse/services/usage/openaiCompatible.ts. */
const quotaEndpointSchema = z.object({
  url: z.string().max(2000).refine(isHttpUrl, "quotaEndpoint.url must be an http(s) URL"),
  method: z
    .string()
    .regex(/^(GET|POST)$/i)
    .optional(),
  auth: z.enum(["bearer", "x-api-key", "none"]).optional(),
  headers: z.record(z.string(), z.string().max(4000)).optional(),
  plan: quotaMappingPathSchema,
  quotas: z
    .record(
      z.string().max(100),
      z.object({
        used: quotaMappingPathSchema,
        total: quotaMappingPathSchema,
        remaining: quotaMappingPathSchema,
        resetAt: quotaMappingPathSchema,
        currency: z.string().max(20).optional(),
        displayName: z.string().max(100).optional(),
      })
    )
    .optional(),
  preset: z.string().max(64).optional(),
  quotaPath: compatibleQuotaPathSchema.optional(),
});

function validateQuotaEndpointField(value: unknown, ctx: z.RefinementCtx): void {
  if (value === undefined || value === null) return;
  const result = quotaEndpointSchema.safeParse(value);
  if (result.success) return;
  for (const issue of result.error.issues) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `providerSpecificData.quotaEndpoint: ${issue.message}`,
      path: ["quotaEndpoint", ...issue.path.map((segment) => String(segment))],
    });
  }
}

/**
 * gheUrl must parse and use HTTPS. Shared by the Zod refinement above and by the
 * OAuth route's raw entry points (searchParams / device-flow extraData), so a
 * malformed or non-HTTPS enterprise URL is rejected before any upstream fetch.
 */
export function isValidGheUrl(raw: string): boolean {
  try {
    return new URL(raw).protocol === "https:";
  } catch {
    return false;
  }
}

const azureDeploymentListSchema = z
  .array(z.string().trim().min(1).max(200).regex(AZURE_DEPLOYMENT_NAME_PATTERN))
  .max(100)
  .optional();

function validateAzureDeployments(value: unknown, ctx: z.RefinementCtx): void {
  if (azureDeploymentListSchema.safeParse(value).success) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message:
      "Use up to 100 Azure deployment names containing letters, numbers, dots, underscores or hyphens",
    path: ["azureDeployments"],
  });
}

/**
 * Zod refinement for `providerSpecificData`: reports an issue on `ctx` for each field with an
 * invalid shape (GHE URL, `nativeJsonSchema` that is not a boolean, ...).
 */
export function validateProviderSpecificData(
  data: Record<string, unknown> | undefined,
  ctx: z.RefinementCtx
): void {
  if (!data) return;

  validateAzureDeployments(data.azureDeployments, ctx);
  validateQuotaEndpointField(data.quotaEndpoint, ctx);
  validateDisabledMediaKinds(data.disabledKinds, ctx);
  if (!endpointModeSchema.safeParse(data.endpointMode).success) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.endpointMode must be standard or coding",
      path: ["endpointMode"],
    });
  }

  const gheUrl = data.gheUrl;
  if (gheUrl !== undefined) {
    if (typeof gheUrl !== "string") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.gheUrl must be a string",
        path: ["gheUrl"],
      });
    } else {
      try {
        const parsed = new URL(gheUrl);
        if (parsed.protocol !== "https:") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "providerSpecificData.gheUrl must use HTTPS",
            path: ["gheUrl"],
          });
        }
      } catch {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "providerSpecificData.gheUrl must be a valid HTTPS URL",
          path: ["gheUrl"],
        });
      }
    }
  }

  const baseUrl = data.baseUrl;
  if (baseUrl !== undefined && (typeof baseUrl !== "string" || !isHttpUrl(baseUrl))) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.baseUrl must be a valid http(s) URL",
      path: ["baseUrl"],
    });
  }

  const toolNameMaxLength = data.toolNameMaxLength;
  if (
    toolNameMaxLength !== undefined &&
    toolNameMaxLength !== null &&
    (!Number.isInteger(toolNameMaxLength) ||
      (toolNameMaxLength as number) < 1 ||
      (toolNameMaxLength as number) > 1024)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.toolNameMaxLength must be an integer from 1 to 1024",
      path: ["toolNameMaxLength"],
    });
  }

  const customUserAgent = data.customUserAgent;
  if (
    customUserAgent !== undefined &&
    customUserAgent !== null &&
    (typeof customUserAgent !== "string" || customUserAgent.length > 500)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.customUserAgent must be a string up to 500 chars",
      path: ["customUserAgent"],
    });
  }

  for (const key of ["guardrailIdentifier", "guardrailVersion", "guardrailTrace"]) {
    const value = data[key];
    if (
      value !== undefined &&
      value !== null &&
      (typeof value !== "string" || value.length > 256)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be a string up to 256 chars`,
        path: [key],
      });
    }
  }

  const githubCreditLimit = data.githubCreditLimit;
  if (githubCreditLimit !== undefined && !isValidGitHubCreditLimit(githubCreditLimit)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.githubCreditLimit must be a non-negative number or null",
      path: ["githubCreditLimit"],
    });
  }

  const cx = data.cx;
  if (cx !== undefined && cx !== null && (typeof cx !== "string" || cx.length > 500)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.cx must be a string up to 500 chars",
      path: ["cx"],
    });
  }

  const region = data.region;
  if (
    region !== undefined &&
    region !== null &&
    (typeof region !== "string" || region.length > 64)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.region must be a string up to 64 chars",
      path: ["region"],
    });
  }

  validateBooleanField(data.blockClientTierFields, "blockClientTierFields", ctx);

  const openaiStoreEnabled = data.openaiStoreEnabled;
  if (openaiStoreEnabled !== undefined && typeof openaiStoreEnabled !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.openaiStoreEnabled must be a boolean",
      path: ["openaiStoreEnabled"],
    });
  }

  const codexFingerprintMode = data.codexFingerprintMode;
  if (codexFingerprintMode !== undefined && codexFingerprintMode !== null) {
    const normalized =
      typeof codexFingerprintMode === "string" ? codexFingerprintMode.trim().toLowerCase() : "";
    if (normalized && !CODEX_FINGERPRINT_MODE_VALUES.has(normalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "providerSpecificData.codexFingerprintMode must be one of off, device, session, full",
        path: ["codexFingerprintMode"],
      });
    }
  }

  const codexPromptCacheKeyScope = data.codexPromptCacheKeyScope;
  if (codexPromptCacheKeyScope !== undefined && codexPromptCacheKeyScope !== null) {
    const normalized =
      typeof codexPromptCacheKeyScope === "string"
        ? codexPromptCacheKeyScope.trim().toLowerCase()
        : "";
    if (!CODEX_PROMPT_CACHE_KEY_SCOPE_VALUES.has(normalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.codexPromptCacheKeyScope must be one of client, thread",
        path: ["codexPromptCacheKeyScope"],
      });
    }
  }

  const codexTransport = data.codexTransport;
  if (codexTransport !== undefined && codexTransport !== null) {
    const normalized =
      typeof codexTransport === "string" ? codexTransport.trim().toLowerCase() : "";
    if (!CODEX_TRANSPORT_SET.has(normalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.codexTransport must be one of http, websocket, app-server",
        path: ["codexTransport"],
      });
    }
  }

  const qoderCliTransport = data.qoderCliTransport;
  if (qoderCliTransport !== undefined && qoderCliTransport !== null) {
    const normalized =
      typeof qoderCliTransport === "string" ? qoderCliTransport.trim().toLowerCase() : "";
    if (!QODER_CLI_TRANSPORT_SET.has(normalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.qoderCliTransport must be one of print, acp",
        path: ["qoderCliTransport"],
      });
    }
  }

  if (data.nativeJsonSchema !== undefined && typeof data.nativeJsonSchema !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.nativeJsonSchema must be a boolean",
      path: ["nativeJsonSchema"],
    });
  }

  const preserveEncryptedReasoning = data.preserveEncryptedReasoning;
  if (preserveEncryptedReasoning !== undefined && typeof preserveEncryptedReasoning !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.preserveEncryptedReasoning must be a boolean",
      path: ["preserveEncryptedReasoning"],
    });
  }

  const reasoningControl = data.reasoningControl;
  if (
    reasoningControl !== undefined &&
    reasoningControl !== null &&
    (typeof reasoningControl !== "string" || !REASONING_CONTROL_VALUES.has(reasoningControl))
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.reasoningControl must be chat-template, openai, or null",
      path: ["reasoningControl"],
    });
  }

  if (data.zdrEnabled !== undefined && typeof data.zdrEnabled !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.zdrEnabled must be a boolean",
      path: ["zdrEnabled"],
    });
  }

  if (data.noLog !== undefined && typeof data.noLog !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.noLog must be a boolean",
      path: ["noLog"],
    });
  }

  const blockExtraUsage = data.blockExtraUsage;
  if (data.allowPaidCredits !== undefined && typeof data.allowPaidCredits !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.allowPaidCredits must be a boolean",
      path: ["allowPaidCredits"],
    });
  }
  if (blockExtraUsage !== undefined && typeof blockExtraUsage !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.blockExtraUsage must be a boolean",
      path: ["blockExtraUsage"],
    });
  }

  const peakHourProtection = data.peakHourProtection;
  if (peakHourProtection !== undefined && peakHourProtection !== null) {
    validatePeakHourProtectionBlock(peakHourProtection, ctx);
  }

  const modelMapping = data.modelMapping;
  if (modelMapping !== undefined && modelMapping !== null) {
    validateModelMappingBlock(modelMapping, ctx);
  }

  const autoFetchModels = data.autoFetchModels;
  if (autoFetchModels !== undefined && typeof autoFetchModels !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.autoFetchModels must be a boolean",
      path: ["autoFetchModels"],
    });
  }

  const requireUserLastMessage = data.requireUserLastMessage;
  if (requireUserLastMessage !== undefined && typeof requireUserLastMessage !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.requireUserLastMessage must be a boolean",
      path: ["requireUserLastMessage"],
    });
  }

  const keepMidConversationSystem = data.keepMidConversationSystem;
  if (keepMidConversationSystem !== undefined && typeof keepMidConversationSystem !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.keepMidConversationSystem must be a boolean",
      path: ["keepMidConversationSystem"],
    });
  }

  const disableStreamOptions = data.disableStreamOptions;
  if (disableStreamOptions !== undefined && typeof disableStreamOptions !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.disableStreamOptions must be a boolean",
      path: ["disableStreamOptions"],
    });
  }

  const strictChatHistory = data.strictChatHistory;
  if (strictChatHistory !== undefined && typeof strictChatHistory !== "boolean") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.strictChatHistory must be a boolean",
      path: ["strictChatHistory"],
    });
  }

  const preset = data.preset;
  if (preset !== undefined && preset !== null && !isOpenRouterPresetValue(preset)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `providerSpecificData.preset must be a string up to ${OPENROUTER_PRESET_MAX_LENGTH} chars`,
      path: ["preset"],
    });
  }

  const requestDefaults = data.requestDefaults;
  if (requestDefaults !== undefined) {
    if (!requestDefaults || typeof requestDefaults !== "object" || Array.isArray(requestDefaults)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.requestDefaults must be an object",
        path: ["requestDefaults"],
      });
    } else {
      const requestDefaultsRecord = requestDefaults as Record<string, unknown>;
      const reasoningEffort = requestDefaultsRecord.reasoningEffort;
      if (
        reasoningEffort !== undefined &&
        reasoningEffort !== null &&
        (typeof reasoningEffort !== "string" ||
          !CODEX_REASONING_EFFORT_VALUES.has(reasoningEffort.trim().toLowerCase()))
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "providerSpecificData.requestDefaults.reasoningEffort must be one of none, low, medium, high, xhigh, max",
          path: ["requestDefaults", "reasoningEffort"],
        });
      }

      const serviceTier = requestDefaultsRecord.serviceTier;
      if (
        serviceTier !== undefined &&
        serviceTier !== null &&
        (typeof serviceTier !== "string" ||
          !REQUEST_DEFAULT_SERVICE_TIER_VALUES.has(serviceTier.trim().toLowerCase()))
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "providerSpecificData.requestDefaults.serviceTier must be one of default, priority, fast, flex, ultrafast when provided",
          path: ["requestDefaults", "serviceTier"],
        });
      }

      for (const booleanKey of ["context1m", "redactThinking", "summarizeThinking"] as const) {
        const value = requestDefaultsRecord[booleanKey];
        if (value === undefined || value === null || typeof value === "boolean") continue;
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `providerSpecificData.requestDefaults.${booleanKey} must be a boolean`,
          path: ["requestDefaults", booleanKey],
        });
      }
    }
  }

  validateCacheBlock(data, ctx);

  const consoleApiKey = data.consoleApiKey;
  if (consoleApiKey !== undefined && consoleApiKey !== null && typeof consoleApiKey !== "string") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.consoleApiKey must be a string",
      path: ["consoleApiKey"],
    });
  }
  if (typeof consoleApiKey === "string" && consoleApiKey.length > 10000) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.consoleApiKey must be at most 10000 characters",
      path: ["consoleApiKey"],
    });
  }

  // Zed Hosted: the optional Orb billing portal link (or bare portal token).
  // A bare token is accepted, so no URL shape is enforced here; the usage
  // fetcher validates it before any request and treats the whole value as a
  // credential.
  const billingPortalUrl = data.billingPortalUrl;
  if (
    billingPortalUrl !== undefined &&
    billingPortalUrl !== null &&
    typeof billingPortalUrl !== "string"
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.billingPortalUrl must be a string",
      path: ["billingPortalUrl"],
    });
  }
  if (typeof billingPortalUrl === "string" && billingPortalUrl.length > 4096) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.billingPortalUrl must be at most 4096 characters",
      path: ["billingPortalUrl"],
    });
  }

  const newApiUserId = data.newApiUserId;
  if (newApiUserId !== undefined && newApiUserId !== null && typeof newApiUserId !== "string") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.newApiUserId must be a string",
      path: ["newApiUserId"],
    });
  }
  if (typeof newApiUserId === "string" && newApiUserId.length > 256) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.newApiUserId must be at most 256 characters",
      path: ["newApiUserId"],
    });
  }

  for (const key of ["openCodeGoWorkspaceId", "opencodeGoWorkspaceId", "workspaceId"] as const) {
    const value = data[key];
    if (value !== undefined && value !== null && typeof value !== "string") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be a string`,
        path: [key],
      });
    }
    if (typeof value === "string" && value.length > 1000) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be at most 1000 characters`,
        path: [key],
      });
    }
  }

  for (const key of [
    "openCodeGoAuthCookie",
    "opencodeGoAuthCookie",
    "authCookie",
    "ollamaUsageCookie",
    "ollamaCloudUsageCookie",
    "ollamaCloudCookie",
    "usageCookie",
    "alibabaConsoleCookie",
    "alibabaConsoleSecToken",
    "qwenCloudCookie",
    "qwenCloudSecToken",
    "volcConsoleCookie",
    "xiaomiMimoConsoleCookie",
    "museConsoleSession",
  ] as const) {
    const value = data[key];
    if (value !== undefined && value !== null && typeof value !== "string") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be a string`,
        path: [key],
      });
    }
    if (typeof value === "string" && value.length > 10000) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be at most 10000 characters`,
        path: [key],
      });
    }
  }

  const museTeamId = data.museTeamId;
  if (museTeamId !== undefined && museTeamId !== null && typeof museTeamId !== "string") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.museTeamId must be a string",
      path: ["museTeamId"],
    });
  }
  if (typeof museTeamId === "string" && museTeamId.length > 1000) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.museTeamId must be at most 1000 characters",
      path: ["museTeamId"],
    });
  }

  for (const key of [
    "glmOrganizationId",
    "bigmodelOrganization",
    "glmOrganization",
    "glmProjectId",
    "bigmodelProject",
    "glmProject",
  ] as const) {
    const value = data[key];
    if (value !== undefined && value !== null && typeof value !== "string") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be a string`,
        path: [key],
      });
    }
    if (typeof value === "string" && value.length > 200) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be at most 200 characters`,
        path: [key],
      });
    }
  }

  const glmOrganizationId =
    (typeof data.glmOrganizationId === "string" && data.glmOrganizationId.trim()) ||
    (typeof data.bigmodelOrganization === "string" && data.bigmodelOrganization.trim()) ||
    (typeof data.glmOrganization === "string" && data.glmOrganization.trim()) ||
    "";
  const glmProjectId =
    (typeof data.glmProjectId === "string" && data.glmProjectId.trim()) ||
    (typeof data.bigmodelProject === "string" && data.bigmodelProject.trim()) ||
    (typeof data.glmProject === "string" && data.glmProject.trim()) ||
    "";
  if (Boolean(glmOrganizationId) !== Boolean(glmProjectId)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        "providerSpecificData.glmOrganizationId and glmProjectId must both be set for GLM team plan quota",
      path: glmOrganizationId ? ["glmProjectId"] : ["glmOrganizationId"],
    });
  }

  const groupTag = data.tag;
  if (
    groupTag !== undefined &&
    groupTag !== null &&
    (typeof groupTag !== "string" || groupTag.length > 100)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.tag must be a string up to 100 chars",
      path: ["tag"],
    });
  }

  const routingTags = data.tags;
  if (routingTags !== undefined && routingTags !== null) {
    if (!Array.isArray(routingTags) || routingTags.length > 50) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.tags must be an array with at most 50 items",
        path: ["tags"],
      });
    } else if (
      routingTags.some(
        (tag) => typeof tag !== "string" || tag.trim().length === 0 || tag.trim().length > 64
      )
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "providerSpecificData.tags must contain non-empty strings up to 64 characters each",
        path: ["tags"],
      });
    }
  }

  const excludedModels = data.excludedModels ?? data.excluded_models;
  if (excludedModels !== undefined && excludedModels !== null) {
    if (typeof excludedModels === "string") {
      if (excludedModels.length > 5000) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "providerSpecificData.excludedModels string must be up to 5000 chars",
          path: ["excludedModels"],
        });
      }
    } else if (!Array.isArray(excludedModels) || excludedModels.length > 100) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.excludedModels must be an array with at most 100 items",
        path: ["excludedModels"],
      });
    } else if (
      excludedModels.some(
        (pattern) =>
          typeof pattern !== "string" ||
          pattern.trim().length === 0 ||
          pattern.trim().length > 200 ||
          pattern.trim() === "**"
      )
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "providerSpecificData.excludedModels must contain non-empty patterns up to 200 characters",
        path: ["excludedModels"],
      });
    }
  }

  const clientProfile = data.clientProfile;
  if (clientProfile !== undefined && clientProfile !== null) {
    const normalized = typeof clientProfile === "string" ? clientProfile.trim().toLowerCase() : "";
    if (typeof clientProfile !== "string" || !["ide", "cli"].includes(normalized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.clientProfile must be ide or cli",
        path: ["clientProfile"],
      });
    }
  }

  const hasArgonOverride = data.hasArgonOverride;
  if (
    hasArgonOverride !== undefined &&
    hasArgonOverride !== null &&
    typeof hasArgonOverride !== "boolean"
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.hasArgonOverride must be a boolean",
      path: ["hasArgonOverride"],
    });
  }

  const newApiAggregatorBalance = data.newApiAggregatorBalance;
  if (
    newApiAggregatorBalance !== undefined &&
    newApiAggregatorBalance !== null &&
    typeof newApiAggregatorBalance !== "boolean"
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.newApiAggregatorBalance must be a boolean",
      path: ["newApiAggregatorBalance"],
    });
  }

  // Mistral Vibe CLI connection switches (registry/mistral-vibe).
  // `transportMode` selects the official ACP harness (`vibe-acp`) or plain HTTP
  // calls to api.mistral.ai; `httpCallSourceAttribution` opts one connection
  // into stamping `metadata.call_source = "vibe_code"` (see the executor).
  const transportMode = data.transportMode;
  if (
    transportMode !== undefined &&
    transportMode !== null &&
    (typeof transportMode !== "string" || !isMistralVibeTransportMode(transportMode))
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.transportMode must be acp or http",
      path: ["transportMode"],
    });
  }

  for (const key of ["acpBinary", "vibeHome"] as const) {
    const value = data[key];
    if (value !== undefined && value !== null && typeof value !== "string") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be a string`,
        path: [key],
      });
    }
    if (typeof value === "string" && value.length > 4096) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.${key} must be at most 4096 characters`,
        path: [key],
      });
    }
    if (
      key === "acpBinary" &&
      typeof value === "string" &&
      value.trim() &&
      !isFixedVibeAcpLocation(value)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "providerSpecificData.acpBinary must be vibe-acp or one of its standard install locations; write a location under the home directory with ~ (for example ~/.local/bin/vibe-acp), not as a full path; set VIBE_ACP_BIN on the server for another path",
        path: [key],
      });
    }
  }

  const httpCallSourceAttribution = data.httpCallSourceAttribution;
  if (
    httpCallSourceAttribution !== undefined &&
    httpCallSourceAttribution !== null &&
    typeof httpCallSourceAttribution !== "boolean"
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "providerSpecificData.httpCallSourceAttribution must be a boolean",
      path: ["httpCallSourceAttribution"],
    });
  }

  const quotaPerUnit = data.quotaPerUnit;
  if (quotaPerUnit !== undefined && quotaPerUnit !== null) {
    if (typeof quotaPerUnit !== "number" || !Number.isFinite(quotaPerUnit) || quotaPerUnit <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "providerSpecificData.quotaPerUnit must be a positive number",
        path: ["quotaPerUnit"],
      });
    }
  }

  // #15753 — self-tracked Xiaomi MiMo monthly budget override (tokens per month).
  validatePositiveNumberField(data.monthlyTokenLimit, "monthlyTokenLimit", ctx);

  // Per-connection operator timeout tier: a slow model must not monopolize an
  // executor slot indefinitely. Bounded to 24h (anti-DoS); below 1ms is
  // meaningless.
  const timeoutMs = data.timeoutMs;
  if (timeoutMs !== undefined && timeoutMs !== null) {
    if (
      typeof timeoutMs !== "number" ||
      !Number.isInteger(timeoutMs) ||
      timeoutMs < 1 ||
      timeoutMs > MAX_PROVIDER_SPECIFIC_TIMEOUT_MS
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `providerSpecificData.timeoutMs must be an integer between 1 and ${MAX_PROVIDER_SPECIFIC_TIMEOUT_MS}`,
        path: ["timeoutMs"],
      });
    }
  }

  validateStreamReadinessTimeout(data.streamReadinessTimeoutMs, ctx);
}

function isBoundedTimeoutMs(value: unknown): boolean {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= MAX_PROVIDER_SPECIFIC_TIMEOUT_MS
  );
}

// First-event window for this connection: one integer for every model, or a map
// keyed by `provider/model`, `model` or `*` (open-sse resolveConnectionStreamReadinessTimeoutMs).
function validateStreamReadinessTimeout(value: unknown, ctx: z.RefinementCtx): void {
  if (value === undefined || value === null) return;
  const isMap = typeof value === "object" && !Array.isArray(value);
  const valid = isMap
    ? Object.entries(value as Record<string, unknown>).every(
        ([key, ms]) => key.trim().length > 0 && isBoundedTimeoutMs(ms)
      )
    : isBoundedTimeoutMs(value);
  if (valid) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: `providerSpecificData.streamReadinessTimeoutMs must be an integer between 1 and ${MAX_PROVIDER_SPECIFIC_TIMEOUT_MS}, or an object mapping model ids (or "*") to such integers`,
    path: ["streamReadinessTimeoutMs"],
  });
}
