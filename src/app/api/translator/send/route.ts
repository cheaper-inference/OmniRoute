import { NextResponse } from "next/server";
import {
  buildProviderUrl,
  buildProviderHeaders,
  detectFormat,
  followsCustomAddress,
  getTargetFormat,
  hasProviderAddress,
} from "@omniroute/open-sse/services/provider.ts";
import { getProviderConnections } from "@/lib/db/providers";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { logTranslationEvent } from "@/lib/translatorEvents";
import { translatorSendSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

function getProviderBaseUrl(providerSpecificData: unknown): string | undefined {
  if (!providerSpecificData || typeof providerSpecificData !== "object") return undefined;
  const baseUrl = (providerSpecificData as Record<string, unknown>).baseUrl;
  return typeof baseUrl === "string" && baseUrl.trim().length > 0 ? baseUrl : undefined;
}

/** Why the send cannot go to this connection, or null when it can. */
function getSendRefusal(
  provider: string,
  connection: { providerSpecificData?: unknown } | undefined,
  available: number
): string | null {
  if (!connection) {
    return `No active connection found for provider: ${provider}. Available connections: ${available}`;
  }
  const baseUrl = getProviderBaseUrl(connection.providerSpecificData);
  if (!hasProviderAddress(provider, baseUrl)) {
    return `The translator cannot send to this provider: ${provider}`;
  }
  if (baseUrl && !followsCustomAddress(provider, baseUrl)) {
    return `The translator cannot send to the custom address of this connection: ${provider}`;
  }
  return null;
}

export async function POST(request) {
  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          message: "Invalid request",
          details: [{ field: "body", message: "Invalid JSON body" }],
        },
      },
      { status: 400 }
    );
  }

  try {
    const startedAt = Date.now();
    const validation = validateBody(translatorSendSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }
    const { provider, body, sourceFormat: declaredSourceFormat } = validation.data;

    const sourceFormat = declaredSourceFormat ?? detectFormat(body);
    let targetFormat = getTargetFormat(provider);

    // Get provider credentials from database
    const connections = await getProviderConnections({ provider });
    const connection = (
      await Promise.all(
        connections.map(async (candidate) => ({
          candidate,
          blocked: await isConnectionUnavailableToAuxiliaryActivity(candidate.id),
        }))
      )
    ).find(({ candidate, blocked }) => candidate.isActive !== false && !blocked)?.candidate;

    const refusal = getSendRefusal(provider, connection, connections.length);
    if (refusal) {
      logTranslationEvent({
        provider,
        model: body.model || "test-model",
        sourceFormat,
        targetFormat,
        status: "error",
        statusCode: 400,
        latency: Date.now() - startedAt,
        endpoint: "/api/translator/send",
      });
      return NextResponse.json({ success: false, error: refusal }, { status: 400 });
    }

    const credentials = {
      apiKey: connection.apiKey,
      accessToken: connection.accessToken,
      refreshToken: connection.refreshToken,
      copilotToken: connection.copilotToken,
      projectId: connection.projectId,
      providerSpecificData: connection.providerSpecificData,
    };
    targetFormat = getTargetFormat(provider, connection.providerSpecificData);

    // Build URL and headers using provider service
    const url = buildProviderUrl(provider, body.model || "test-model", true, {
      baseUrlIndex: 0,
      baseUrl: getProviderBaseUrl(connection.providerSpecificData),
      providerSpecificData: connection.providerSpecificData,
    });
    const headers = buildProviderHeaders(provider, credentials, true, body);

    // Send request to provider
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      const normalizedUpstreamError = toJsonErrorPayload(
        errorText,
        `Provider error: ${response.status} ${response.statusText}`
      );
      logTranslationEvent({
        provider,
        model: body.model || "test-model",
        sourceFormat,
        targetFormat,
        status: "error",
        statusCode: response.status,
        latency: Date.now() - startedAt,
        endpoint: "/api/translator/send",
      });
      return NextResponse.json(
        {
          success: false,
          error:
            normalizedUpstreamError.error?.message ||
            `Provider error: ${response.status} ${response.statusText}`,
          details: normalizedUpstreamError,
        },
        { status: response.status }
      );
    }

    logTranslationEvent({
      provider,
      model: body.model || "test-model",
      sourceFormat,
      targetFormat,
      status: "success",
      statusCode: 200,
      latency: Date.now() - startedAt,
      endpoint: "/api/translator/send",
    });

    // Return streaming response
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error sending request:", error);
    return NextResponse.json({ success: false, error: "Failed to send request" }, { status: 500 });
  }
}
