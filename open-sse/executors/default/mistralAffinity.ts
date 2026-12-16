// Mistral prompt-cache affinity. Mistral sends requests that carry the same `x-affinity` value to
// the server that holds the conversation's cached prefix (Pi sets it to its session id on every
// chat call when prompt caching is on). Forward the client's own value; with none, derive one from
// the session identity OmniRoute already reads (session headers, then request metadata). That id is
// hashed with the connection, so the client's raw identifier never leaves OmniRoute and two
// accounts never share a value. No session identity -> no header.
import { createHash } from "node:crypto";
import { resolveOpencodeSessionIdentity } from "../../utils/opencodeSessionIdentity.ts";

const AFFINITY_HEADER = "x-affinity";
const MAX_AFFINITY_LENGTH = 128;
const HEADER_SAFE = /^[\u0021-\u007e]+$/;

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
  if (!clientHeaders) return;
  const explicit = clientAffinity(clientHeaders);
  if (explicit) {
    headers[AFFINITY_HEADER] = explicit;
    return;
  }
  const session = resolveOpencodeSessionIdentity(clientHeaders, body);
  if (!session) return;
  headers[AFFINITY_HEADER] = createHash("sha256")
    .update(`mistral:${connectionId ?? ""}:${session}`)
    .digest("hex")
    .slice(0, 32);
}
