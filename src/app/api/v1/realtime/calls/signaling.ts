import { z } from "zod";
import type { NextRequest } from "next/server";
import {
  CODEX_LIVE_SIGNALING_ENDPOINT,
  CODEX_LIVE_VOICES,
} from "@omniroute/open-sse/config/codexLiveRegistry.ts";
import type { createCodexLiveCall } from "@omniroute/open-sse/services/realtime/codexLive.ts";
import {
  CODEX_LIVE_MAX_SDP_BYTES,
  CodexLiveBodyTooLargeError,
  codexLiveAudioSdpSchema,
  readCodexLiveBody,
} from "@omniroute/open-sse/services/realtime/codexLiveSdp.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import type { CodexAgentCall } from "@/server/realtime/codexAgentHub";
import type { activateCodexLiveControl } from "@/server/realtime/codexLiveControl";
import type {
  CodexLiveControlGrant,
  authorizeCodexLiveCall,
} from "@/server/realtime/codexLivePolicy";
import { CORS_HEADERS } from "@/shared/utils/cors";

const SDP_MEDIA_TYPE = "application/sdp";
const AGENT_MEDIA_TYPE = "multipart/form-data";
const SDP_UPLOAD_TIMEOUT_MS = 5_000;
const MAX_AGENT_BODY_BYTES = 80 * 1024;
const MAX_INSTRUCTIONS_BYTES = 8 * 1024;
const SIGNALING_HEADERS = { ...CORS_HEADERS, "Cache-Control": "no-store" };

const MAX_INITIAL_ITEMS = 128;
// Codex caps startup items at 8192 estimated tokens in total (~4 bytes each).
const MAX_INITIAL_ITEMS_TEXT_BYTES = 32 * 1024;

const initialItemSchema = z
  .strictObject({
    type: z.literal("message"),
    role: z.enum(["developer", "user", "assistant"]),
    content: z
      .array(
        z.strictObject({
          type: z.enum(["input_text", "output_text"]),
          text: z.string().min(1),
        })
      )
      .min(1)
      .max(8),
  })
  .refine(({ role, content }) =>
    content.every(({ type }) => type === (role === "assistant" ? "output_text" : "input_text"))
  );

const initialItemsSchema = z
  .array(initialItemSchema)
  .max(MAX_INITIAL_ITEMS)
  .refine(
    (items) =>
      items.reduce(
        (total, item) =>
          total + item.content.reduce((sum, part) => sum + Buffer.byteLength(part.text), 0),
        0
      ) <= MAX_INITIAL_ITEMS_TEXT_BYTES
  );

const agentSessionSchema = z.strictObject({
  mode: z.literal("agent"),
  instructions: z.string().refine((value) => Buffer.byteLength(value) <= MAX_INSTRUCTIONS_BYTES),
  voice: z.enum(CODEX_LIVE_VOICES).optional(),
  initial_items: initialItemsSchema.optional(),
});

type SignalingOffer = { sdp: string; agent?: z.infer<typeof agentSessionSchema> };

function signalingError(status: number, code: string, message: string): Response {
  return Response.json(buildErrorBody(status, message, undefined, { code }), {
    status,
    headers: SIGNALING_HEADERS,
  });
}

function policyRejection(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SIGNALING_HEADERS)) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
}

function clientAborted(): Response {
  return signalingError(499, "client_closed_request", "The client canceled the signaling request");
}

function agentCallClosed(): Response {
  return signalingError(503, "agent_call_closed", "Agent call closed during signaling");
}

function sdpTooLarge(): Response {
  return signalingError(413, "sdp_too_large", "The SDP offer exceeds 64 KiB");
}

function agentBodyTooLarge(): Response {
  return signalingError(413, "agent_offer_too_large", "The agent offer exceeds 80 KiB");
}

function invalidSdp(): Response {
  return signalingError(
    400,
    "invalid_sdp_offer",
    "Expected a WebRTC SDP offer with one audio track"
  );
}

function invalidAgentOffer(): Response {
  return signalingError(
    400,
    "invalid_agent_offer",
    "Expected sdp and session text fields, with mode agent, up to 8 KiB of instructions, " +
      "an optional supported voice (" +
      CODEX_LIVE_VOICES.join(", ") +
      ") and optional initial_items (up to 128 messages, 32 KiB of text)"
  );
}

async function parseAgentOffer(
  raw: string,
  contentType: string
): Promise<SignalingOffer | Response> {
  const form = await new Response(raw, { headers: { "Content-Type": contentType } }).formData();
  const sdp = form.get("sdp");
  const session = form.get("session");
  if ([...form.keys()].length !== 2 || typeof sdp !== "string" || typeof session !== "string") {
    return invalidAgentOffer();
  }
  if (Buffer.byteLength(sdp) > CODEX_LIVE_MAX_SDP_BYTES) return sdpTooLarge();
  if (!codexLiveAudioSdpSchema.safeParse(sdp).success) return invalidSdp();
  const agent = agentSessionSchema.safeParse(JSON.parse(session));
  return agent.success ? { sdp, agent: agent.data } : invalidAgentOffer();
}

async function readOffer(
  request: Request,
  uploadTimeoutMs: number
): Promise<SignalingOffer | Response> {
  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  const encoding = request.headers.get("content-encoding")?.trim().toLowerCase();
  const isAgent = mediaType === AGENT_MEDIA_TYPE;
  if ((!isAgent && mediaType !== SDP_MEDIA_TYPE) || (encoding && encoding !== "identity")) {
    return signalingError(
      415,
      "unsupported_media_type",
      "Expected an application/sdp offer or a multipart/form-data agent offer"
    );
  }
  return readOfferBody(request, uploadTimeoutMs, contentType, isAgent);
}

async function readOfferBody(
  request: Request,
  uploadTimeoutMs: number,
  contentType: string,
  isAgent: boolean
): Promise<SignalingOffer | Response> {
  const maxBytes = isAgent ? MAX_AGENT_BODY_BYTES : CODEX_LIVE_MAX_SDP_BYTES;
  const tooLarge = isAgent ? agentBodyTooLarge : sdpTooLarge;
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return tooLarge();
  }

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), uploadTimeoutMs);
  const signal = AbortSignal.any([request.signal, timeout.signal]);
  try {
    const raw = await readCodexLiveBody(request.body, signal, maxBytes);
    if (isAgent) return await parseAgentOffer(raw, contentType);
    const sdp = codexLiveAudioSdpSchema.safeParse(raw);
    if (sdp.success) return { sdp: sdp.data };
  } catch (error) {
    if (request.signal.aborted) return clientAborted();
    if (timeout.signal.aborted) {
      return signalingError(
        408,
        "sdp_upload_timeout",
        "The signaling offer did not arrive in time"
      );
    }
    if (error instanceof CodexLiveBodyTooLargeError) {
      return tooLarge();
    }
  } finally {
    clearTimeout(timer);
  }
  return isAgent ? invalidAgentOffer() : invalidSdp();
}

type SignalingDependencies = {
  authorize: typeof authorizeCodexLiveCall;
  createCall: typeof createCodexLiveCall;
  activateControl: typeof activateCodexLiveControl;
  registerAgentCall: (
    ownerBearer: string,
    model: string,
    grant: CodexLiveControlGrant
  ) => CodexAgentCall | null;
  uploadTimeoutMs?: number;
};

type AuthorizedCall = Extract<Awaited<ReturnType<typeof authorizeCodexLiveCall>>, { ok: true }>;
type CallResult = Awaited<ReturnType<typeof createCodexLiveCall>>;
type CallResources = {
  release?: () => void;
  control?: ReturnType<typeof activateCodexLiveControl>;
  agentCall?: CodexAgentCall;
};

function releaseCallResources(authorization: AuthorizedCall, resources: CallResources): void {
  authorization.releaseSignaling();
  resources.agentCall?.end("call_closed");
  resources.control?.close();
  resources.release?.();
}

function registerController(
  request: Request,
  authorization: AuthorizedCall,
  register: SignalingDependencies["registerAgentCall"]
) {
  const bearer = request.headers.get("authorization")?.match(/^Bearer ([^,\s]+)$/i)?.[1];
  if (!bearer) return signalingError(401, "invalid_api_key", "A Bearer API key is required");
  return (
    register(bearer, `codex/${authorization.model}`, authorization.controlGrant) ??
    signalingError(429, "agent_call_capacity", "Agent call capacity is unavailable")
  );
}

function startSideband(
  result: CallResult,
  request: Request,
  { account, release }: AuthorizedCall,
  activate: SignalingDependencies["activateControl"],
  resources: CallResources
): Response | null {
  const call = result.ok === true ? result : result.call;
  if (!call) return null;

  // The WebRTC peer may need the SDP before sideband can attach. Activate without waiting.
  const agent = result.ok && !request.signal.aborted ? resources.agentCall : undefined;
  const control = activate({
    callId: call.callId,
    sessionId: call.sessionId,
    account: { ...account, proxyConfig: account.sidebandProxyConfig },
    onClose: release,
    ...(agent ? { agent } : {}),
  });
  resources.release = undefined;
  resources.control = control;
  if (!agent) return null;
  const attached = agent.attachProvider(control);
  resources.control = undefined;
  return attached ? null : agentCallClosed();
}

function sdpAnswer(request: Request, sdp: string, agentCall?: CodexAgentCall): Response {
  const headers = new Headers({ ...SIGNALING_HEADERS, "Content-Type": SDP_MEDIA_TYPE });
  if (agentCall) {
    const basePath = (request as Partial<NextRequest>).nextUrl?.basePath ?? "";
    headers.set("Location", `${basePath}${CODEX_LIVE_SIGNALING_ENDPOINT.path}/${agentCall.handle}`);
    headers.set("Access-Control-Expose-Headers", "Location");
  }
  return new Response(sdp, { headers });
}

async function exchangeOffer(
  request: Request,
  authorization: AuthorizedCall,
  dependencies: SignalingDependencies
): Promise<Response> {
  const resources: CallResources = { release: authorization.release };
  try {
    const offer = await readOffer(request, dependencies.uploadTimeoutMs ?? SDP_UPLOAD_TIMEOUT_MS);
    if (offer instanceof Response) return offer;
    const dispatchRejection = await authorization.checkBeforeDispatch();
    if (request.signal.aborted) return clientAborted();
    if (dispatchRejection) return policyRejection(dispatchRejection);

    if (offer.agent) {
      const registration = registerController(
        request,
        authorization,
        dependencies.registerAgentCall
      );
      if (registration instanceof Response) return registration;
      resources.agentCall = registration;
    }

    const { instructions, voice, initial_items: initialItems } = offer.agent ?? {};
    const result = await dependencies.createCall({
      sdp: offer.sdp,
      account: authorization.account,
      model: authorization.model,
      instructions,
      voice,
      initialItems,
      signal: request.signal,
    });
    const interrupted = startSideband(
      result,
      request,
      authorization,
      dependencies.activateControl,
      resources
    );
    if (interrupted) return interrupted;
    if (request.signal.aborted) return clientAborted();
    if (result.ok === false) return signalingError(result.status, result.code, result.message);

    // The upstream exchange can outlast the caller's authorization or account fence.
    const handoffRejection = await authorization.checkBeforeDispatch();
    if (request.signal.aborted) return clientAborted();
    if (handoffRejection) return policyRejection(handoffRejection);
    // The provider may have ended the call while the final authorization was in flight.
    if (resources.agentCall?.isActive === false) return agentCallClosed();

    const answer = sdpAnswer(request, result.sdp, resources.agentCall);
    // At handoff the sideband lifecycle owns the reservation and is independent of HTTP.
    resources.control = undefined;
    resources.agentCall = undefined;
    return answer;
  } finally {
    releaseCallResources(authorization, resources);
  }
}

export async function handleCodexLiveSignaling(
  request: Request,
  dependencies: SignalingDependencies
): Promise<Response> {
  try {
    if (request.signal.aborted) return clientAborted();
    const authorization = await dependencies.authorize(request);
    if (authorization.ok === false) return policyRejection(authorization.response);
    return await exchangeOffer(request, authorization, dependencies);
  } catch {
    if (request.signal.aborted) return clientAborted();
    return signalingError(500, "codex_live_signaling_failed", "Codex Live signaling failed");
  } finally {
    if (!request.bodyUsed) void request.body?.cancel().catch(() => {});
  }
}
