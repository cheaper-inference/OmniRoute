import { randomUUID } from "node:crypto";
import { fetch as undiciFetch, type Dispatcher } from "undici";
import {
  CODEX_LIVE_MODEL,
  type CodexLiveModel,
  type CodexLiveVoice,
} from "../../config/codexLiveRegistry.ts";
import { createProxyDispatcher, getDefaultDispatcher } from "../../utils/proxyDispatcher.ts";
import { codexLiveAudioSdpSchema, readCodexLiveBody } from "./codexLiveSdp.ts";

export { CODEX_LIVE_MODEL };

const CODEX_LIVE_CALL_HOST = "chatgpt.com";
export const CODEX_LIVE_CALL_URL =
  "https://chatgpt.com/backend-api/codex/realtime/calls?intent=quicksilver&architecture=avas";

const CALL_SETUP_TIMEOUT_MS = 15_000;
const CALL_ID_PATTERN = /^(?:rtc_[a-z\d_-]{1,128}|[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12})$/i;
const CONVERSATION_INSTRUCTIONS =
  "Reply conversationally by voice in the user's language. Answer directly without delegating tasks or using tools.";

export interface CodexLiveAccount {
  accessToken: string;
  accountId: string;
  proxyConfig: string | null;
}

interface CodexLiveCallOptions {
  model?: CodexLiveModel;
  sdp: string;
  account: CodexLiveAccount;
  instructions?: string;
  voice?: CodexLiveVoice;
  initialItems?: CodexLiveInitialItem[];
  signal?: AbortSignal;
}

/** Native v3 startup conversation item. Assistant text is output_text; other roles use input_text. */
export interface CodexLiveInitialItem {
  type: "message";
  role: "developer" | "user" | "assistant";
  content: { type: "input_text" | "output_text"; text: string }[];
}

export interface CodexLiveCallIdentity {
  callId: string;
  sessionId: string;
}

type CodexLiveCallResult =
  ({ ok: true; sdp: string } & CodexLiveCallIdentity) | CodexLiveCallFailure;

type CodexLiveCallFailure = {
  ok: false;
  status: number;
  code: string;
  message: string;
  call?: CodexLiveCallIdentity;
};

type CodexLiveFetch = (
  url: string,
  init: RequestInit & { dispatcher: Dispatcher }
) => Promise<Response>;

const sendCall: CodexLiveFetch = undiciFetch as unknown as CodexLiveFetch;

function upstreamFailure(status: number): CodexLiveCallFailure {
  if (status === 401 || status === 403) {
    return {
      ok: false,
      status: 403,
      code: "codex_live_access_denied",
      message: "Codex Live denied access for this connection.",
    };
  }
  if (status === 429) {
    return {
      ok: false,
      status: 429,
      code: "codex_live_rate_limited",
      message: "Codex Live is rate limited for this connection.",
    };
  }
  return {
    ok: false,
    status: 502,
    code: "codex_live_upstream_error",
    message: "Codex Live could not set up the call.",
  };
}

function readCallId(location: string | null): string | undefined {
  if (!location) return undefined;
  try {
    // The upstream Location identifies the call. Its URL is never followed.
    const { pathname } = new URL(location, CODEX_LIVE_CALL_URL);
    return pathname
      .split("/")
      .reverse()
      .find((segment) => CALL_ID_PATTERN.test(segment));
  } catch {
    return undefined;
  }
}

export async function createCodexLiveCall(
  {
    sdp,
    account,
    model = CODEX_LIVE_MODEL,
    instructions = CONVERSATION_INSTRUCTIONS,
    voice,
    initialItems,
    signal,
  }: CodexLiveCallOptions,
  fetchCall: CodexLiveFetch = sendCall
): Promise<CodexLiveCallResult> {
  const sessionId = randomUUID();
  const timeout = AbortSignal.timeout(CALL_SETUP_TIMEOUT_MS);
  const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
  let call: CodexLiveCallIdentity | undefined;
  try {
    requestSignal.throwIfAborted();
    // Native Codex v3 sets up the audio session in the initial JSON POST.
    // https://github.com/openai/codex/blob/rust-v0.174.0/codex-rs/codex-api/src/endpoint/realtime_call.rs
    const response = await fetchCall(CODEX_LIVE_CALL_URL, {
      method: "POST",
      redirect: "error",
      dispatcher:
        account.proxyConfig === null
          ? getDefaultDispatcher(CODEX_LIVE_CALL_HOST)
          : createProxyDispatcher(account.proxyConfig),
      headers: {
        authorization: `Bearer ${account.accessToken}`,
        "chatgpt-account-id": account.accountId,
        "content-type": "application/json",
        "openai-alpha": "quicksilver=v2",
        "x-session-id": sessionId,
        "voice-session-id": sessionId,
      },
      body: JSON.stringify({
        sdp,
        session: {
          model,
          instructions,
          delegation: { type: "client" },
          ...(voice === undefined ? {} : { audio: { output: { voice } } }),
          // https://github.com/openai/codex/blob/2855ee11/codex-rs/codex-api/src/endpoint/realtime_websocket/methods_frameless_bidi.rs#L65-L86
          ...(initialItems?.length ? { initial_items: initialItems } : {}),
        },
      }),
      signal: requestSignal,
    });
    const callId = response.ok ? readCallId(response.headers.get("location")) : undefined;
    if (!callId) {
      void response.body?.cancel().catch(() => undefined);
      return upstreamFailure(response.status);
    }
    call = { callId, sessionId };
    const answer = await readCodexLiveBody(response.body, requestSignal);
    requestSignal.throwIfAborted();
    if (!codexLiveAudioSdpSchema.safeParse(answer).success) {
      return { ...upstreamFailure(response.status), call };
    }
    return { ok: true, sdp: answer, ...call };
  } catch {
    if (signal?.aborted) {
      return {
        ok: false,
        status: 499,
        code: "codex_live_cancelled",
        message: "The Codex Live call was cancelled.",
        call,
      };
    }
    if (timeout.aborted) {
      return {
        ok: false,
        status: 504,
        code: "codex_live_timeout",
        message: "Codex Live did not set up the call in time.",
        call,
      };
    }
    return { ...upstreamFailure(502), call };
  }
}
