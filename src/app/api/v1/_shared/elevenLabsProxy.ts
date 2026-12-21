import {
  clearRecoveredProviderState,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
} from "@/app/api/v1/_shared/rateLimit";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import type { ApiKeyPolicyResult } from "@/shared/utils/apiKeyPolicy";
import { enforceApiKeyPolicyWithScope } from "./keyScopedRoute";
import {
  priceMediaRequest,
  recordMediaRequest,
  safelyRecordMedia,
  type MediaBillingUnit,
} from "@/lib/usage/mediaRequestAccounting";
import { generateRequestId } from "@/shared/utils/requestId";
import {
  recordSpecialtyCallLog,
  recordUnpricedSpecialtyRequest,
} from "@/lib/usage/specialtyRequestAccounting";
import type { ConnectionMediaKind } from "@/shared/constants/serviceKinds";
import {
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
} from "@/sse/services/keyConnectionScope";

const ELEVENLABS_API_BASE = "https://api.elevenlabs.io/v1";
const ALLOWED_RESPONSE_HEADERS = [
  "content-type",
  "content-disposition",
  "request-id",
  "retry-after",
  "character-cost",
  "song-id",
] as const;

type ElevenLabsCredentials = {
  apiKey?: string | null;
  accessToken?: string | null;
  allExpired?: boolean;
  connectionId?: string | null;
};

export function elevenLabsOptionsResponse(): Response {
  return handleCorsOptions();
}

export function isSafeElevenLabsVoiceId(value: string): boolean {
  return /^[A-Za-z0-9_-]+$/.test(value);
}

function proxyResponseHeaders(upstream: Response): Headers {
  const headers = new Headers(CORS_HEADERS);
  for (const name of ALLOWED_RESPONSE_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }
  return headers;
}

type ElevenLabsProxyOptions = {
  model?: string;
  contentType?: string;
  serviceKind?: ConnectionMediaKind;
  /** Internal combo dispatch already performed policy + connection-scope checks. */
  preauthorizedConnections?: string[] | null;
  apiKeyInfo?: ApiKeyPolicyResult["apiKeyInfo"];
};

async function resolveProxyScope(request: Request, options: ElevenLabsProxyOptions) {
  if (options.preauthorizedConnections !== undefined) {
    return {
      allowedConnections: options.preauthorizedConnections,
      apiKeyInfo: options.apiKeyInfo,
      rejection: null,
    };
  }
  const scope = await enforceApiKeyPolicyWithScope(request, options.model ?? null);
  return { ...scope, apiKeyInfo: scope.policy.apiKeyInfo };
}

/** Seconds of audio in a speech-to-text reply: the reported length, else the last word end. */
function transcriptSeconds(text: string): number | null {
  try {
    const reply = JSON.parse(text) as {
      audio_duration_secs?: unknown;
      words?: { end?: unknown }[];
    };
    if (typeof reply.audio_duration_secs === "number") return reply.audio_duration_secs;
    const ends = (reply.words ?? [])
      .map((word) => word.end)
      .filter((end) => typeof end === "number");
    return ends.length ? Math.max(...(ends as number[])) : null;
  } catch {
    return null;
  }
}

type ElevenLabsCall = {
  pathname: string;
  method?: string;
  model?: string;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  connectionId?: string | null;
};

/** Accounting off: the unpriced usage row and call log every successful POST has always written. */
async function recordUnpricedElevenLabsCall(call: ElevenLabsCall, startTime: number) {
  await recordUnpricedSpecialtyRequest({
    endpoint: `/v1${call.pathname}`,
    provider: "elevenlabs",
    model: call.model ?? call.pathname,
    apiKeyId: call.apiKeyId,
    apiKeyName: call.apiKeyName,
    connectionId: call.connectionId,
    startTime,
  });
}

/**
 * Usage and spend of one successful paid call, so a key's budget fills from these routes. Opt-in:
 * only with OMNIROUTE_ELEVENLABS_ACCOUNTING=1; without it the call keeps the unpriced usage row and
 * call log, and the key's budget is left alone. Text, sound and music are priced from the
 * `character-cost` header, speech-to-text from the audio seconds in its JSON reply (that body is
 * small, so it is read and handed on). A call with nothing measurable is recorded unpriced and the
 * key's budget fails closed for the period. Returns the body to send on to the client.
 */
async function accountElevenLabsCall(
  upstream: Response,
  call: ElevenLabsCall,
  startTime: number
): Promise<BodyInit | null> {
  if (call.method !== "POST") return upstream.body;
  if (process.env.OMNIROUTE_ELEVENLABS_ACCOUNTING !== "1") {
    await recordUnpricedElevenLabsCall(call, startTime);
    return upstream.body;
  }
  // shortcut: /music/plan is treated as free (it reports no character-cost); confirm with the
  // ElevenLabs price list, and drop this test if composition plans turn out to be billed.
  if (call.pathname === "/music/plan") return upstream.body;
  const route = call.pathname.split("/")[1] ?? "elevenlabs";
  const model = call.model ?? route;
  let unit: MediaBillingUnit = "character";
  let quantity: number | null = Number(upstream.headers.get("character-cost") ?? Number.NaN);
  let body: BodyInit | null = upstream.body;
  if (route === "speech-to-text") {
    const text = await upstream.text();
    body = text;
    unit = "second";
    quantity = transcriptSeconds(text);
  }
  await safelyRecordMedia(async () => {
    const bill = await priceMediaRequest({
      provider: "elevenlabs",
      model,
      unit,
      quantity: Number.isFinite(quantity) ? quantity : null,
    });
    const identity = {
      provider: "elevenlabs",
      model,
      endpoint: `/v1${call.pathname}`,
      apiKeyId: call.apiKeyId,
      apiKeyName: call.apiKeyName,
      connectionId: call.connectionId,
      startTime,
      requestId: generateRequestId(),
    };
    await recordMediaRequest(identity, bill);
    // Keep the per-key call-log row the unpriced path wrote (8781bf3fe2).
    await recordSpecialtyCallLog(identity);
  });
  return body;
}

export async function proxyElevenLabsRequest(
  request: Request,
  pathname: string,
  init: Omit<RequestInit, "headers"> & { duplex?: "half" } = {},
  options: ElevenLabsProxyOptions = {}
): Promise<Response> {
  const startTime = Date.now();
  const { allowedConnections, apiKeyInfo, rejection } = await resolveProxyScope(request, options);
  if (rejection) return rejection;

  const selection = await getProviderCredentialsWithQuotaPreflight(
    "elevenlabs",
    null,
    allowedConnections,
    null,
    { serviceKind: options.serviceKind }
  );
  if (isKeyScopeBlockedCredentials(selection)) {
    return keyScopeBlockedResponse("elevenlabs", selection);
  }
  const credentials = selection as ElevenLabsCredentials | null;
  if (credentials && isAllRateLimitedCredentials(credentials)) {
    return rateLimitedProviderResponse("elevenlabs", credentials);
  }
  const apiKey = credentials?.apiKey || credentials?.accessToken;
  if (!apiKey || credentials?.allExpired) {
    return new Response(
      JSON.stringify(buildErrorBody(401, "No credentials for provider: elevenlabs")),
      {
        status: 401,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      }
    );
  }

  const incomingUrl = new URL(request.url);
  const upstreamUrl = new URL(`${ELEVENLABS_API_BASE}${pathname}`);
  upstreamUrl.search = incomingUrl.search;
  const headers = new Headers();
  headers.set("xi-api-key", apiKey);
  const contentType = options.contentType ?? request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const accept = request.headers.get("accept");
  if (accept) headers.set("accept", accept);

  try {
    const upstream = await fetch(upstreamUrl, { ...init, headers, signal: request.signal });
    let body: BodyInit | null = upstream.body;
    if (upstream.ok) {
      await clearRecoveredProviderState(credentials as Record<string, unknown>);
      body = await accountElevenLabsCall(
        upstream,
        {
          pathname,
          method: init.method,
          model: options.model,
          apiKeyId: apiKeyInfo?.id,
          apiKeyName: apiKeyInfo?.name,
          connectionId: credentials.connectionId,
        },
        startTime
      );
    }
    return new Response(body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: proxyResponseHeaders(upstream),
    });
  } catch (error) {
    return new Response(
      JSON.stringify(
        buildErrorBody(
          502,
          sanitizeErrorMessage(error instanceof Error ? error.message : "ElevenLabs request failed")
        )
      ),
      {
        status: 502,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      }
    );
  }
}
