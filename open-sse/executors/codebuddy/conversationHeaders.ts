import {
  buildCorrelationHeaders,
  type CodeBuddyOperationContext,
} from "../codebuddy-intl/context.ts";

export function readHeader(
  headers: Record<string, string> | Headers | unknown,
  name: string
): string {
  if (typeof (headers as Headers)?.get === "function") {
    const value = (headers as Headers).get(name);
    return typeof value === "string" ? value.trim() : "";
  }
  if (!headers || typeof headers !== "object") return "";
  const obj = headers as Record<string, string>;
  const key = Object.keys(obj).find((k) => k.toLowerCase() === name.toLowerCase());
  const value = key ? obj[key] : undefined;
  return typeof value === "string" ? value.trim() : "";
}

export function writeHeader(
  headers: Record<string, string> | Headers | unknown,
  name: string,
  value: string
): void {
  if (typeof (headers as Headers)?.set === "function") {
    (headers as Headers).set(name, value);
    return;
  }
  if (!headers || typeof headers !== "object") return;
  const obj = headers as Record<string, string>;
  const key = Object.keys(obj).find((k) => k.toLowerCase() === name.toLowerCase());
  obj[key || name] = value;
}

const CONVERSATION_HEADERS = [
  "X-Conversation-ID",
  "X-Conversation-Request-ID",
  "X-Conversation-Message-ID",
] as const;

export interface ConversationHeaderOptions {
  /** The inbound client request headers; their non-empty `X-Conversation-*` ids are kept. */
  clientHeaders?: Record<string, string> | Headers | null;
  /** The upstream account the request goes to; scopes session-derived conversation ids. */
  connectionId?: string | null;
}

export function applyCorrelationHeaders<T extends Record<string, string> | Headers>(
  headers: T,
  op: CodeBuddyOperationContext
): T {
  for (const [name, value] of Object.entries(buildCorrelationHeaders(op))) {
    writeHeader(headers, name, value);
  }
  return headers;
}

/** Forward the non-empty `X-Conversation-*` ids the client sent, unless already set. */
export function adoptClientConversationHeaders(
  headers: Record<string, string> | Headers | unknown,
  clientHeaders: unknown
): void {
  for (const name of CONVERSATION_HEADERS) {
    const supplied = readHeader(clientHeaders, name);
    if (supplied && !readHeader(headers, name)) writeHeader(headers, name, supplied);
  }
}
