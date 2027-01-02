// `x-affinity` for Mistral. Mistral's own CLI (mistral-vibe) sends its session id in this header, and
// its changelog ties the header to KV cache warming; the API docs do not describe it. Forward the
// client's own value; with none, derive one from the session identity OmniRoute already reads
// (session headers, then the request body). The derived value is a hash that includes the
// connection, so two accounts never share one. No session identity -> no header.
import { isMistralProvider } from "../../config/mistralProvider.ts";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { resolveOpencodeSessionIdentity } from "../../utils/opencodeSessionIdentity.ts";

const AFFINITY_HEADER = "x-affinity";
const MAX_AFFINITY_LENGTH = 128;
const HEADER_SAFE = /^[\u0021-\u007e]+$/;

/**
 * Internal per-request carrier for a session id that only the request body has. The translation
 * deletes `metadata` before the executor builds its headers. Never sent upstream, and a client
 * cannot set it (buildExecutorClientHeaders drops an incoming copy).
 */
export const MISTRAL_BODY_SESSION_HEADER = "x-omniroute-mistral-session";

export function preserveMistralSessionIdentity(
  headers: Record<string, string>,
  request?: { provider?: string; body?: unknown }
): void {
  if (!isMistralProvider(request?.provider)) return;
  const session = resolveOpencodeSessionIdentity(headers, request.body);
  if (session) headers[MISTRAL_BODY_SESSION_HEADER] = session;
}

function clientAffinity(clientHeaders: Record<string, string>): string | null {
  for (const [name, value] of Object.entries(clientHeaders)) {
    if (name.toLowerCase() !== AFFINITY_HEADER || typeof value !== "string") continue;
    const trimmed = value.trim();
    if (trimmed.length <= MAX_AFFINITY_LENGTH && HEADER_SAFE.test(trimmed)) return trimmed;
  }
  return null;
}

export function applyMistralAffinity(
  headers: Record<string, string>,
  clientHeaders: Record<string, string> | null | undefined,
  body: unknown,
  connectionId: string | null | undefined
): void {
  const client = clientHeaders ?? {};
  const explicit = clientAffinity(client);
  if (explicit) {
    headers[AFFINITY_HEADER] = explicit;
    return;
  }
  const session =
    client[MISTRAL_BODY_SESSION_HEADER] || resolveOpencodeSessionIdentity(client, body);
  if (!session) return;
  headers[AFFINITY_HEADER] = opaqueTokenFingerprint(`mistral:${connectionId ?? ""}:${session}`, {
    length: 32,
  });
}
