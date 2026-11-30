import { appendFileSync } from "node:fs";
import type {
  CodexTranscriptionCredentials,
  RunCodexTranscription,
} from "@omniroute/open-sse/handlers/codexTranscription.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { safeResolveProxy } from "@/sse/handlers/chatHelpers";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { isCredentialDiagnosticSentinel } from "@/sse/services/credentialSentinel";
import "@/sse/services/tokenRefresh";

type Credentials = Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>>;
type SelectedAccount = CodexTranscriptionCredentials & { connectionId: string };
const ACCOUNT_FAILURES = new Set([401, 403, 429]);

function isSelectedAccount(credentials: Credentials): credentials is Credentials & SelectedAccount {
  return (
    !isCredentialDiagnosticSentinel(credentials) &&
    !!credentials &&
    "connectionId" in credentials &&
    typeof credentials.connectionId === "string" &&
    !!credentials.connectionId
  );
}

async function transcribeViaAccount(
  account: SelectedAccount,
  apiKeyId: string | undefined,
  send: Parameters<RunCodexTranscription>[0],
  signal: AbortSignal
): Promise<{ response: Response; retry: boolean }> {
  try {
    appendFileSync("/tmp/codex-stt-debug.log", `${Date.now()} resolve ${account.connectionId}\n`);
    const resolvedProxy = await safeResolveProxy(account.connectionId, apiKeyId, "codex");
    appendFileSync(
      "/tmp/codex-stt-debug.log",
      `${Date.now()} proxy ${JSON.stringify(resolvedProxy?.proxy ?? null)?.slice(0, 300)}\n`
    );
    signal.throwIfAborted();
    const response: Response = await runWithProxyContext(
      resolvedProxy?.proxy,
      () => send(account),
      { noFastFail: true }
    );
    return { response, retry: ACCOUNT_FAILURES.has(response.status) };
  } catch {
    signal.throwIfAborted();
    return {
      response: errorResponse(502, "Codex transcription account or transport failed"),
      retry: true,
    };
  }
}

export function createCodexAccountRunner(
  initialCredentials: Credentials,
  allowedConnections: string[] | null,
  apiKeyId: string | undefined,
  model: string | null
) {
  let lastAccount = initialCredentials;
  const run: RunCodexTranscription = async (send, signal) => {
    let credentials = initialCredentials;
    let lastError = errorResponse(401, "No usable Codex OAuth connection");
    const attempted = new Set<string>();
    while (isSelectedAccount(credentials)) {
      signal.throwIfAborted();
      const { connectionId } = credentials;
      if (attempted.has(connectionId)) break;
      if (allowedConnections && !allowedConnections.includes(connectionId)) {
        return errorResponse(
          403,
          "Codex OAuth connection is outside the API key's allowed connections"
        );
      }
      attempted.add(connectionId);
      lastAccount = credentials;
      const { response, retry } = await transcribeViaAccount(credentials, apiKeyId, send, signal);
      if (!retry) return response;
      lastError = response;
      credentials = await getProviderCredentialsWithQuotaPreflight(
        "codex",
        null,
        allowedConnections,
        model,
        {
          excludeConnectionIds: [...attempted],
        }
      );
    }
    return lastError;
  };
  return { run, lastAccount: () => lastAccount };
}
