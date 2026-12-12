import {
  getRealtimeAdapter,
  type RealtimeAdapter,
} from "@omniroute/open-sse/services/realtime/adapter.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { isWebSocketOriginAllowed } from "@/server/origin/wsOrigin";
import { authorizeRealtimeSession, type RealtimeSessionPolicy } from "./policy";

declare global {
  var __omniroutePrepareRealtimeSession: typeof prepareRealtimeSession | undefined;
}

function decodeRealtimeEvent(data: Buffer, isBinary: boolean): unknown {
  if (isBinary) return undefined;
  try {
    return JSON.parse(data.toString("utf8"));
  } catch {
    return undefined;
  }
}

export async function prepareRealtimeSession(request: Request) {
  if (!isWebSocketOriginAllowed(request)) {
    return Response.json(
      buildErrorBody(403, "WebSocket origin not allowed", undefined, {
        code: "ws_origin_forbidden",
      }),
      { status: 403 }
    );
  }
  const policy = await authorizeRealtimeSession(request);
  if (policy instanceof Response) return policy;
  const adapter = getRealtimeAdapter(policy.provider);
  if (!adapter) {
    policy.close();
    return Response.json(
      buildErrorBody(400, "The provider does not support native Realtime WebSocket sessions"),
      { status: 400 }
    );
  }
  return prepareRealtimeRelay(policy, adapter);
}

export function prepareRealtimeRelay(policy: RealtimeSessionPolicy, adapter: RealtimeAdapter) {
  let manualResponse = false;
  let pendingResponse = false;
  let meteringFailed = false;
  const { allowAutomaticResponses } = policy;
  function trackMetering(work: Promise<void>) {
    void work.catch(() => {
      meteringFailed = true;
    });
  }
  return {
    connect: ({ signal, maxPayload }: { signal: AbortSignal; maxPayload: number }) =>
      adapter.connect({
        model: policy.model,
        apiKey: policy.apiKey,
        proxy: policy.proxy,
        signal,
        maxPayload,
      }),
    async inspectClientMessage(data: Buffer, isBinary: boolean) {
      const event = decodeRealtimeEvent(data, isBinary);
      switch (adapter.classifyClientMessage(event, policy.model, { allowAutomaticResponses })) {
        case "response":
          // Auto and explicit responses can arrive interleaved. Account for
          // both at response.created when automatic generation is enabled.
          if (meteringFailed) return "Realtime usage accounting is unavailable";
          if (pendingResponse) return "Wait for response.done before creating another response";
          if (
            (await (allowAutomaticResponses
              ? policy.checkResponseAdmission()
              : policy.authorizeResponse())) !== null
          ) {
            return "Realtime response blocked by API key policy";
          }
          if (allowAutomaticResponses) return true;
          // Mark the response as possibly billed only once the transport starts
          // an actual send, after asynchronous policy and ready-state checks.
          return () => {
            pendingResponse = true;
          };
        case "audio":
          if (allowAutomaticResponses) {
            // An audio append can trigger provider VAD before we observe
            // response.created. Check revocation and tightened limits here.
            return (
              (!meteringFailed && (await policy.checkResponseAdmission()) === null) ||
              "Realtime audio blocked by API key policy"
            );
          }
          return (
            manualResponse ||
            "Set audio turn detection create_response to false and wait for session.updated before sending audio"
          );
        case "forward":
          return true;
        case "reject":
          return false;
      }
    },
    observeUpstreamMessage(data: Buffer, isBinary: boolean) {
      const event = decodeRealtimeEvent(data, isBinary);
      manualResponse = adapter.isSessionManualResponse(event) ?? manualResponse;
      const usage = adapter.getUsage(event);
      const completed = adapter.isResponseDone(event);
      if (usage) trackMetering(policy.recordUsage(usage));
      else if (pendingResponse && completed) {
        trackMetering(policy.recordMissingUsage());
      }
      if (completed) pendingResponse = false;
    },
    inspectUpstreamMessage: allowAutomaticResponses
      ? async (data: Buffer, isBinary: boolean) =>
          !adapter.isResponseCreated(decodeRealtimeEvent(data, isBinary)) ||
          (!meteringFailed && (await policy.authorizeAutomaticResponse()) === null) ||
          "Realtime response blocked by API key policy"
      : undefined,
    close() {
      if (pendingResponse) trackMetering(policy.recordMissingUsage());
      policy.close();
    },
  };
}
