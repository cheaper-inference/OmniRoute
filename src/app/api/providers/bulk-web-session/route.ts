import { NextResponse } from "next/server";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import {
  getProviderAuditTarget,
  summarizeProviderConnectionForAudit,
} from "@/lib/compliance/providerAudit";
import { createProviderConnection, isCloudEnabled } from "@/models";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { syncToCloud } from "@/lib/cloudSync";
import { bulkWebSessionImportSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { sanitizeProviderSpecificDataForResponse } from "@/lib/providers/requestDefaults";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import {
  requiresWebSessionCredential,
  getWebSessionCredentialRequirement,
  hasUsableWebSessionCredential,
  resolveWebSessionImportApiKey,
  type WebSessionCredentialRequirement,
} from "@/shared/providers/webSessionCredentials";
import { rejectRetiredCommonChatGptWebProvider } from "@/lib/providers/chatgptWebRetirementResponse";
import { normalizeChatGptWebStorageState } from "@omniroute/open-sse/utils/chatgptWebExecutorAdapter.ts";
import { resolveProviderId } from "@/shared/constants/providers";
import { isProviderAlreadyExistsError, supportsAtomicProviderCreation } from "@/lib/db/providers";

type WebSessionImportEntry = { name: string; credential: string };
type ActiveWebSessionRequirement = Exclude<WebSessionCredentialRequirement, { kind: "none" }>;
type WebSessionErrorEntry = { index: number; name: string; message: string; code?: string };
type WebSessionCreateOptions = {
  provider: string;
  requirement: ActiveWebSessionRequirement;
  priority?: number;
  globalPriority?: number | null;
  createIfProviderAbsent: boolean;
};

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  return NextResponse.json({
    version: 1,
    atomicCreateIfProviderAbsent: supportsAtomicProviderCreation(),
    validation: false,
  });
}

function resolveWebSessionImportTarget(
  rawProvider: string,
  createIfProviderAbsent: boolean
): { provider: string; requirement: ActiveWebSessionRequirement } | { response: Response } {
  const provider = createIfProviderAbsent ? resolveProviderId(rawProvider) : rawProvider;

  const retirementResponse = rejectRetiredCommonChatGptWebProvider(provider);
  if (retirementResponse) return { response: retirementResponse };

  if (!requiresWebSessionCredential(provider)) {
    return {
      response: NextResponse.json(
        { error: `Provider '${provider}' does not require web-session credentials` },
        { status: 400 }
      ),
    };
  }

  const requirement = getWebSessionCredentialRequirement(provider);
  if (!requirement || requirement.kind === "none") {
    return {
      response: NextResponse.json(
        { error: `Provider '${provider}' has no credential requirement` },
        { status: 400 }
      ),
    };
  }

  return { provider, requirement };
}

async function createWebSessionConnection(
  entry: WebSessionImportEntry,
  options: WebSessionCreateOptions
) {
  const { provider, requirement, priority, globalPriority, createIfProviderAbsent } = options;
  const providerSpecificData = buildProviderSpecificData(requirement, entry.credential);

  if (!isUsableCredential(provider, providerSpecificData, entry.credential)) {
    throw new Error(`Credential does not match expected format for ${requirement.credentialName}`);
  }

  const newConnection = await createProviderConnection({
    provider,
    authType: "cookie",
    name: entry.name,
    // token-kind providers (deepseek-web, copilot-web, …) are read from apiKey
    // by both the validator and the executor; cookie-kind stays null and is read
    // from providerSpecificData.cookie. Without this, imported token connections
    // were never recognized.
    apiKey: resolveWebSessionImportApiKey(requirement, entry.credential),
    priority: priority || 1,
    globalPriority: globalPriority || null,
    defaultModel: null,
    providerSpecificData,
    isActive: !createIfProviderAbsent,
    testStatus: "unknown",
    createIfProviderAbsent,
  });

  const safe: Record<string, unknown> = { ...newConnection };
  delete safe.apiKey;
  if (safe.providerSpecificData) {
    safe.providerSpecificData = sanitizeProviderSpecificDataForResponse(
      safe.providerSpecificData as Record<string, unknown>
    );
  }
  return { newConnection, safe };
}

function recordWebSessionConnection(
  created: Array<Record<string, unknown>>,
  newConnection: unknown,
  safe: Record<string, unknown>,
  provider: string,
  auditContext: ReturnType<typeof getAuditRequestContext>
) {
  created.push(safe);
  logAuditEvent({
    action: "provider.credentials.created",
    actor: "admin",
    target: getProviderAuditTarget(newConnection),
    resourceType: "provider_credentials",
    status: "success",
    ipAddress: auditContext.ipAddress || undefined,
    requestId: auditContext.requestId,
    metadata: {
      provider,
      via: "bulk_web_session",
      connection: summarizeProviderConnectionForAudit(newConnection),
    },
  });
}

function pushWebSessionError(
  errors: WebSessionErrorEntry[],
  index: number,
  entry: WebSessionImportEntry,
  err: unknown
) {
  errors.push({
    index,
    name: entry.name,
    message: sanitizeErrorMessage(err) || "Failed to create connection",
    ...(isProviderAlreadyExistsError(err) ? { code: "PROVIDER_ALREADY_EXISTS" } : {}),
  });
}

function logWebSessionSummaryAudit(
  total: number,
  success: number,
  failed: number,
  provider: string,
  auditContext: ReturnType<typeof getAuditRequestContext>
) {
  logAuditEvent({
    action: "provider.credentials.bulk_imported",
    actor: "admin",
    resourceType: "provider_credentials",
    status: failed === total ? "failure" : "success",
    ipAddress: auditContext.ipAddress || undefined,
    requestId: auditContext.requestId,
    metadata: {
      provider,
      via: "bulk_web_session",
      total,
      success,
      failed,
    },
  });
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const auditContext = getAuditRequestContext(request);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = validateBody(bulkWebSessionImportSchema, body);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { entries, priority, globalPriority, createIfProviderAbsent = false } = validation.data;
  const target = resolveWebSessionImportTarget(validation.data.provider, createIfProviderAbsent);
  if ("response" in target) return target.response;

  const created: Array<Record<string, unknown>> = [];
  const errors: WebSessionErrorEntry[] = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    try {
      const { newConnection, safe } = await createWebSessionConnection(entry, {
        provider: target.provider,
        requirement: target.requirement,
        priority,
        globalPriority,
        createIfProviderAbsent,
      });
      recordWebSessionConnection(created, newConnection, safe, target.provider, auditContext);
    } catch (err) {
      pushWebSessionError(errors, i, entry, err);
    }
  }

  if (created.length > 0 && !createIfProviderAbsent) {
    await syncToCloudIfEnabled();
  }

  logWebSessionSummaryAudit(
    entries.length,
    created.length,
    errors.length,
    target.provider,
    auditContext
  );

  return NextResponse.json(
    {
      success: created.length,
      failed: errors.length,
      total: entries.length,
      created,
      errors,
    },
    { status: 200 }
  );
}

// The executor reads a chatgpt-web credential as Playwright storage-state JSON only, so a raw
// Cookie header (or any text it cannot parse) would give a connection that answers 401 on every call.
function isUsableCredential(
  provider: string,
  providerSpecificData: Record<string, unknown>,
  credential: string
): boolean {
  if (!hasUsableWebSessionCredential(provider, providerSpecificData)) return false;
  if (provider !== "chatgpt-web") return true;
  try {
    return normalizeChatGptWebStorageState(JSON.parse(credential)).cookies.length > 0;
  } catch {
    return false;
  }
}

function buildProviderSpecificData(
  requirement: ReturnType<typeof getWebSessionCredentialRequirement>,
  credential: string
): Record<string, unknown> {
  if (!requirement || requirement.kind === "none") {
    return {};
  }

  const data: Record<string, unknown> = {};

  if (requirement.kind === "cookie") {
    data.cookie = credential;
    for (const key of requirement.storageKeys) {
      if (key !== "cookie") {
        data[key] = credential;
      }
    }
  } else if (requirement.kind === "token") {
    for (const key of requirement.storageKeys) {
      data[key] = credential;
    }
  }

  return data;
}

async function syncToCloudIfEnabled() {
  try {
    const cloudEnabled = await isCloudEnabled();
    if (!cloudEnabled) return;
    const machineId = await getConsistentMachineId();
    await syncToCloud(machineId);
  } catch (error) {
    // cloud sync is best-effort — ignore errors
  }
}
