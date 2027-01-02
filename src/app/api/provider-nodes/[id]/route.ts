import { NextResponse } from "next/server";
import { syncCompatibleHeaders } from "@/lib/providers/compatibleNodeHeaders";
import {
  deleteModelAliasesForProvider,
  deleteProviderConnectionsByProvider,
  deleteProviderNode,
  getProviderConnections,
  getProviderNodeById,
  updateProviderConnection,
  updateProviderNode,
} from "@/models";
import { canGrandfatherProviderPrefix } from "@/lib/providers/providerPrefixCollision";
import { isClaudeCodeCompatibleProvider } from "@/shared/constants/providers";
import {
  applyCompatibleQuotaCheck,
  compatibleQuotaAuthFor,
  isCompatibleQuotaProvider,
} from "@/shared/utils/compatibleQuotaCheck";
import {
  updateProviderNodeFieldsSchema,
  updateProviderNodeSchema,
} from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { validateProviderNodeBaseUrl } from "../urlGuard";
import { resolveCustomJsonNodeConfig } from "../customJsonNode";
import { SYSTEM_ONE_NODE_TYPE } from "@/shared/constants/systemOneProvider";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { updateSystemOneNode } from "../systemOneNode";

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function sanitizeAnthropicBaseUrl(baseUrl: string) {
  return (baseUrl || "")
    .trim()
    .replace(/\/$/, "")
    .replace(/\/messages(?:\?[^#]*)?$/i, "");
}

function sanitizeClaudeCodeCompatibleBaseUrl(baseUrl: string) {
  return (baseUrl || "")
    .trim()
    .replace(/\/$/, "")
    .replace(/\/(?:v\d+\/)?messages(?:\?[^#]*)?$/i, "");
}

function sanitizeNodeBaseUrl(nodeType: unknown, id: string, baseUrl: string): string {
  if (nodeType !== "anthropic-compatible") return baseUrl;
  return isClaudeCodeCompatibleProvider(id)
    ? sanitizeClaudeCodeCompatibleBaseUrl(baseUrl)
    : sanitizeAnthropicBaseUrl(baseUrl);
}

function isMissingRequiredApiType(nodeType: unknown, apiType: string | undefined): boolean {
  return nodeType === "openai-compatible" && !apiType;
}

async function reregisterMoonshotFetcher(
  updated: JsonRecord | null | undefined,
  id: string,
  prefix: string,
  baseUrl: string
) {
  try {
    const { registerMoonshotFetchersForNodes } =
      await import("@omniroute/open-sse/services/moonshotQuotaFetcher.ts");
    registerMoonshotFetchersForNodes([
      { id: typeof updated?.id === "string" ? updated.id : id, prefix, baseUrl },
    ]);
  } catch (error) {
    console.warn("Moonshot fetcher re-register after node update skipped:", error);
  }
}

type StandardNodeUpdate = {
  name: string;
  prefix: string;
  apiType?: string;
  baseUrl: string;
  chatPath?: string;
  modelsPath?: string;
  customHeaders?: Record<string, string> | null;
  customJson?: unknown;
  iconUrl?: string | null;
  dailyQuotaResetTimezone?: string | null;
  dailyQuotaResetHour?: number | null;
  quotaCheck?: Parameters<typeof applyCompatibleQuotaCheck>[1]["setting"];
};

type StandardNodeRecord = {
  type?: string;
  customJsonConfig?: unknown;
  customHeaders?: unknown;
};

/** OpenAI and Anthropic compatible nodes. System One updates never reach this helper. */
async function updateStandardProviderNode(
  id: string,
  node: StandardNodeRecord,
  data: StandardNodeUpdate
): Promise<Response> {
  const {
    name,
    prefix,
    apiType,
    baseUrl,
    chatPath,
    modelsPath,
    customHeaders,
    customJson,
    iconUrl,
    dailyQuotaResetTimezone,
    dailyQuotaResetHour,
    quotaCheck,
  } = data;
  if (isMissingRequiredApiType(node.type, apiType)) {
    return NextResponse.json({ error: "Invalid OpenAI compatible API type" }, { status: 400 });
  }

  const sanitizedBaseUrl = sanitizeNodeBaseUrl(node.type, id, baseUrl.trim());
  const baseUrlError = validateProviderNodeBaseUrl(sanitizedBaseUrl);
  if (baseUrlError) return baseUrlError;
  const customJsonNode = resolveCustomJsonNodeConfig(
    node.type === "openai-compatible" ? apiType : null,
    customJson,
    sanitizedBaseUrl,
    node.customJsonConfig
  );
  if (customJsonNode.error) return customJsonNode.error;

  const updates: Record<string, unknown> = {
    name: name.trim(),
    prefix: prefix.trim(),
    baseUrl: sanitizedBaseUrl,
    chatPath: chatPath || null,
    modelsPath: isClaudeCodeCompatibleProvider(id) ? null : modelsPath || null,
    // #2166: explicit null (not omission) so an empty submission clears a
    // previously stored custom icon.
    iconUrl: iconUrl?.trim() || null,
    // #21227: the Edit node modal has no header editor and omits the field; omission keeps
    // the stored headers (updateProviderNode preserves them), only null or a value replaces them.
    ...(customHeaders !== undefined ? { customHeaders } : {}),
    dailyQuotaResetTimezone: dailyQuotaResetTimezone?.trim() || null,
    dailyQuotaResetHour:
      dailyQuotaResetHour === 0 || dailyQuotaResetHour != null ? dailyQuotaResetHour : null,
  };

  if (node.type === "openai-compatible") {
    updates.apiType = apiType;
    updates.customJsonConfig = customJsonNode.config;
  }

  const updated = await updateProviderNode(id, updates);
  await reregisterMoonshotFetcher(updated, id, prefix.trim(), sanitizedBaseUrl);
  await syncNodeConnections(id, updated, {
    prefix: prefix.trim(),
    baseUrl: sanitizedBaseUrl,
    apiType: node.type === "openai-compatible" ? apiType : undefined,
    customJsonConfig: customJsonNode.config,
    quotaCheck,
    headerUpdate:
      customHeaders === undefined
        ? undefined
        : { previous: node.customHeaders, next: customHeaders },
  });
  return NextResponse.json({ node: updated });
}

/** Every existing connection follows the node's settings, custom JSON config included. */
async function syncNodeConnections(
  id: string,
  updated: JsonRecord,
  node: {
    prefix: string;
    baseUrl: string;
    apiType?: string;
    customJsonConfig: unknown;
    quotaCheck?: Parameters<typeof applyCompatibleQuotaCheck>[1]["setting"];
    headerUpdate?: { previous: unknown; next: Record<string, string> | null };
  }
) {
  const connections = await getProviderConnections({ provider: id });
  await Promise.all(
    connections.flatMap((connectionRaw) => {
      const connection = asRecord(connectionRaw);
      const connectionId = typeof connection.id === "string" ? connection.id : "";
      if (!connectionId) return [];

      const providerSpecificData = {
        ...asRecord(connection.providerSpecificData),
        prefix: node.prefix,
        baseUrl: node.baseUrl,
        nodeName: updated.name,
        chatPath: updated.chatPath || undefined,
      } as JsonRecord;
      if (node.headerUpdate) {
        syncCompatibleHeaders(
          providerSpecificData,
          node.headerUpdate.previous,
          node.headerUpdate.next
        );
      }
      if (updated.modelsPath) {
        providerSpecificData.modelsPath = updated.modelsPath;
      } else {
        delete providerSpecificData.modelsPath;
      }
      if (node.apiType !== undefined) {
        providerSpecificData.apiType = node.apiType;
        if (node.customJsonConfig) providerSpecificData.customJson = node.customJsonConfig;
        else delete providerSpecificData.customJson;
      }

      return [
        updateProviderConnection(connectionId, {
          providerSpecificData: isCompatibleQuotaProvider(id)
            ? applyCompatibleQuotaCheck(providerSpecificData, {
                setting: node.quotaCheck,
                baseUrl: node.baseUrl,
                auth: compatibleQuotaAuthFor(id),
              })
            : providerSpecificData,
        }),
      ];
    })
  );
}

/** True when the body leaves a built-in's name that this provider had first and keeps in chat. */
async function keepsBuiltinPrefix(node: JsonRecord | null, rawBody: unknown): Promise<boolean> {
  const prefix = asRecord(rawBody).prefix;
  return (
    typeof prefix === "string" &&
    node?.prefix === prefix.trim() &&
    (await canGrandfatherProviderPrefix(prefix.trim()))
  );
}

// PUT /api/provider-nodes/[id] - Update provider node
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      },
      { status: 400 }
    );
  }

  try {
    const { id } = await params;
    const node = await getProviderNodeById(id);
    const schema = (await keepsBuiltinPrefix(node, rawBody))
      ? updateProviderNodeFieldsSchema
      : updateProviderNodeSchema;
    const validation = validateBody(schema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    if (!node) {
      return NextResponse.json({ error: "Provider node not found" }, { status: 404 });
    }

    if (node.type === SYSTEM_ONE_NODE_TYPE) {
      return await updateSystemOneNode(request, id, validation.data);
    }

    return await updateStandardProviderNode(id, node, validation.data);
  } catch (error) {
    console.log("Error updating provider node:", error);
    return NextResponse.json({ error: "Failed to update provider node" }, { status: 500 });
  }
}

// DELETE /api/provider-nodes/[id] - Delete provider node and its connections
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const node = await getProviderNodeById(id);

    if (!node) {
      return NextResponse.json({ error: "Provider node not found" }, { status: 404 });
    }

    if (node.type === SYSTEM_ONE_NODE_TYPE) {
      const authError = await requireManagementAuth(request, { requiredAccessTokenScope: "admin" });
      if (authError) return authError;
    }

    await deleteProviderConnectionsByProvider(id);
    await deleteProviderNode(id);
    // #1409: drop orphaned model-alias rows (key=<alias>, value="<providerId>/<model>")
    // so re-importing the same provider isn't blocked by stale "already exists" aliases.
    // #24129: the node's prefix is a second valid alias form (`<prefix>/<model>`) —
    // sweep it too or its aliases survive as unreachable ghost aliases.
    await deleteModelAliasesForProvider(
      id,
      [node.prefix].filter((p): p is string => !!p)
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.log("Error deleting provider node:", error);
    return NextResponse.json({ error: "Failed to delete provider node" }, { status: 500 });
  }
}
