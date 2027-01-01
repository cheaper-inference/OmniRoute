import { errorResponse, unavailableResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
  extractApiKey,
  isValidApiKey,
} from "@/sse/services/auth";
import { handleEmbedding } from "@omniroute/open-sse/handlers/embeddings.ts";
import {
  getEmbeddingProvider,
  parseEmbeddingModel,
} from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { ownServerEndpoint } from "@/lib/providers/validation/savedAddress";
import {
  accountsWithoutOwnServer,
  isNotServed,
  notServedMessage,
} from "@/lib/providers/ownServerFallback";
import { ensureCopilotEmbeddingToken } from "@/lib/embeddings/copilotToken";
import * as log from "@/sse/utils/logger";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import {
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import { v1EmbeddingsSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * POST /v1/providers/{provider}/embeddings
 */
export async function POST(request, { params }) {
  const { provider: rawProvider } = await params;

  const providerEntry = getRegistryEntry(rawProvider);

  if (!providerEntry) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `Unknown provider: ${rawProvider}`);
  }

  const providerAlias = providerEntry.alias || providerEntry.id;

  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }
  const validation = validateBody(v1EmbeddingsSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;

  // Add provider prefix if missing
  if (body.model && !body.model.includes("/")) {
    body.model = `${providerAlias}/${body.model}`;
  }

  // Enforce API key policies (model restrictions + budget limits)
  const policy = await enforceApiKeyPolicy(request, body.model);
  if (policy.rejection) return policy.rejection;
  // GHSA-3w2r: credential selection stays inside the key's connection scope,
  // the same scope chat applies.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;

  // Validate provider match
  if (body.model) {
    const prefix = body.model.split("/")[0];
    if (prefix !== providerAlias && prefix !== rawProvider && prefix !== providerEntry.id) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Model "${body.model}" does not belong to provider "${rawProvider}"`
      );
    }
  }

  return sendEmbeddings(providerEntry.id, rawProvider, body, scope.allowedConnections);
}

async function sendEmbeddings(
  provider: string,
  rawProvider: string,
  body: Record<string, unknown> & { model: string },
  allowedConnections: string[] | null
): Promise<Response> {
  const credentials = await getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    allowedConnections,
    null,
    { serviceKind: "embedding" }
  );
  if (!credentials) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `No credentials for provider: ${rawProvider}`);
  }
  if (isKeyScopeBlockedCredentials(credentials)) {
    return keyScopeBlockedResponse(rawProvider, credentials);
  }
  if (credentials.allRateLimited) {
    return unavailableResponse(
      HTTP_STATUS.RATE_LIMITED,
      `[${rawProvider}] All accounts rate limited`,
      credentials.retryAfter,
      credentials.retryAfterHuman
    );
  }

  // The chat of a connection with its own base URL goes to that server, and so does this request.
  const config = getEmbeddingProvider(provider);
  const ownUrl = config
    ? ownServerEndpoint(
        provider,
        (credentials as { providerSpecificData?: Record<string, unknown> | null })
          .providerSpecificData,
        "embeddings"
      )
    : null;
  const result = await handleEmbedding({
    body,
    credentials: await ensureCopilotEmbeddingToken(config, provider, credentials),
    log,
    ...(config && ownUrl
      ? {
          resolvedProvider: { ...config, baseUrl: ownUrl },
          resolvedModel: parseEmbeddingModel(body.model).model,
          keepAccountState: true,
        }
      : {}),
    // #10347 — thread the selected connection id so a hard upstream failure cools
    // the account instead of re-hitting it on every request.
    connectionId: (credentials as { connectionId?: string } | null)?.connectionId ?? null,
  });

  if (result.success) {
    await clearRecoveredProviderState(credentials);
    return new Response(JSON.stringify(result.data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const payload = toJsonErrorPayload(result.error, "Embedding provider error");
  if (ownUrl && isNotServed(result.status)) {
    const accounts = await accountsWithoutOwnServer(provider, allowedConnections);
    if (accounts.length > 0) return sendEmbeddings(provider, rawProvider, body, accounts);
    payload.error.message = notServedMessage(String(payload.error.message), result.status);
  }
  return Response.json(payload, {
    status: result.status || 500,
    headers: { "Content-Type": "application/json" },
  });
}
