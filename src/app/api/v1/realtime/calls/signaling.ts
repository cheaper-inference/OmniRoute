import type { createCodexLiveCall } from "@omniroute/open-sse/services/realtime/codexLive.ts";
import {
  CODEX_LIVE_MAX_SDP_BYTES,
  CodexLiveSdpTooLargeError,
  codexLiveAudioSdpSchema,
  readCodexLiveSdpBody,
} from "@omniroute/open-sse/services/realtime/codexLiveSdp.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import type { activateCodexLiveControl } from "@/server/realtime/codexLiveControl";
import type { authorizeCodexLiveCall } from "@/server/realtime/codexLivePolicy";
import { CORS_HEADERS } from "@/shared/utils/cors";

const SDP_MEDIA_TYPE = "application/sdp";
const SDP_UPLOAD_TIMEOUT_MS = 5_000;
const SIGNALING_HEADERS = { ...CORS_HEADERS, "Cache-Control": "no-store" };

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

function sdpTooLarge(): Response {
  return signalingError(413, "sdp_too_large", "The SDP offer exceeds 64 KiB");
}

async function readSdpOffer(request: Request, uploadTimeoutMs: number): Promise<string | Response> {
  const mediaType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  const encoding = request.headers.get("content-encoding")?.trim().toLowerCase();
  if (mediaType !== SDP_MEDIA_TYPE || (encoding && encoding !== "identity")) {
    return signalingError(415, "unsupported_media_type", "Expected an application/sdp offer");
  }
  if (Number(request.headers.get("content-length")) > CODEX_LIVE_MAX_SDP_BYTES) {
    return sdpTooLarge();
  }

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), uploadTimeoutMs);
  const signal = AbortSignal.any([request.signal, timeout.signal]);
  try {
    const raw = await readCodexLiveSdpBody(request.body, signal);
    const sdp = codexLiveAudioSdpSchema.safeParse(raw);
    if (sdp.success) return sdp.data;
  } catch (error) {
    if (request.signal.aborted) return clientAborted();
    if (timeout.signal.aborted) {
      return signalingError(408, "sdp_upload_timeout", "The SDP offer did not arrive in time");
    }
    if (error instanceof CodexLiveSdpTooLargeError) return sdpTooLarge();
  } finally {
    clearTimeout(timer);
  }
  return signalingError(
    400,
    "invalid_sdp_offer",
    "Expected a WebRTC SDP offer with one audio track"
  );
}

type SignalingDependencies = {
  authorize: typeof authorizeCodexLiveCall;
  createCall: typeof createCodexLiveCall;
  activateControl: typeof activateCodexLiveControl;
  uploadTimeoutMs?: number;
};

export async function handleCodexLiveSignaling(
  request: Request,
  dependencies: SignalingDependencies
): Promise<Response> {
  let release: (() => void) | undefined;
  let releaseSignaling: (() => void) | undefined;
  let control: ReturnType<typeof activateCodexLiveControl> | undefined;
  try {
    if (request.signal.aborted) return clientAborted();
    const authorization = await dependencies.authorize(request);
    if (authorization.ok === false) return policyRejection(authorization.response);
    const { account } = authorization;
    release = authorization.release;
    releaseSignaling = authorization.releaseSignaling;

    const sdp = await readSdpOffer(request, dependencies.uploadTimeoutMs ?? SDP_UPLOAD_TIMEOUT_MS);
    if (sdp instanceof Response) return sdp;
    const dispatchRejection = await authorization.checkBeforeDispatch();
    if (request.signal.aborted) return clientAborted();
    if (dispatchRejection) return policyRejection(dispatchRejection);

    const result = await dependencies.createCall({ sdp, account, signal: request.signal });
    const call = result.ok === true ? result : result.call;
    if (call) {
      // The WebRTC peer may need the SDP before sideband can attach. Activate without waiting.
      control = dependencies.activateControl({
        callId: call.callId,
        sessionId: call.sessionId,
        account: { ...account, proxyConfig: account.sidebandProxyConfig },
        onClose: release,
      });
      release = undefined;
    }
    if (request.signal.aborted) return clientAborted();
    if (result.ok === false) return signalingError(result.status, result.code, result.message);

    // The upstream exchange can outlast the caller's authorization or account fence.
    const handoffRejection = await authorization.checkBeforeDispatch();
    if (request.signal.aborted) return clientAborted();
    if (handoffRejection) return policyRejection(handoffRejection);

    const answer = new Response(result.sdp, {
      headers: { ...SIGNALING_HEADERS, "Content-Type": SDP_MEDIA_TYPE },
    });
    // At handoff the sideband lifecycle owns the reservation and is independent of HTTP.
    control = undefined;
    return answer;
  } catch {
    if (request.signal.aborted) return clientAborted();
    return signalingError(500, "codex_live_signaling_failed", "Codex Live signaling failed");
  } finally {
    releaseSignaling?.();
    control?.close();
    release?.();
    if (!request.bodyUsed) void request.body?.cancel().catch(() => {});
  }
}
