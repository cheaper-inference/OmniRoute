import { z } from "zod";
import { selectProviderNodeForConnection, type SelectableNode } from "./providerNodeSelect";
import {
  isOpenAICompatibleProvider,
  isAnthropicCompatibleProvider,
} from "@/shared/constants/providers";
export function isQuarantineNodeProvider(provider: string): boolean {
  return (
    isOpenAICompatibleProvider(provider) ||
    isAnthropicCompatibleProvider(provider) ||
    provider === "anthropic-compatible"
  );
}

const dataSchema = z.object({ baseUrl: z.unknown().optional() }).passthrough();

/** Reject the shapes a URL parser would silently repair or misread. */
function rejectsOriginShape(value: unknown): boolean {
  return (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length > 2048 ||
    value.trim() !== value ||
    /[\u0000-\u001f\u007f]/.test(value) ||
    /[?#]/.test(value)
  );
}

/** WHATWG parsing erases empty userinfo, so its authority syntax is rejected first. */
function carriesAuthorityUserinfo(value: string): boolean {
  const authority = /^[a-z][a-z0-9+.-]*:[/\\]*([^/\\]*)/i.exec(value)?.[1];
  return authority !== undefined && authority.includes("@");
}

function isPlainWebUrl(url: URL): boolean {
  const web = url.protocol === "http:" || url.protocol === "https:";
  return web && url.username === "" && url.password === "";
}

/** A trailing dot names the same host to DNS but not to a string compare. */
function withoutTrailingDot(hostname: string): string {
  return hostname.endsWith(".") ? hostname.replace(/\.+$/, "") : hostname;
}

export function normalizeQuarantineOrigin(value: unknown): string | null {
  if (rejectsOriginShape(value)) return null;
  const text = value as string;
  try {
    if (carriesAuthorityUserinfo(text)) return null;
    const url = new URL(text);
    if (!isPlainWebUrl(url)) return null;
    url.hostname = withoutTrailingDot(url.hostname);
    return url.origin;
  } catch {
    return null;
  }
}

export function resolveQuarantineOrigin(
  connection: { provider: string; providerSpecificData?: unknown },
  nodes: SelectableNode[]
): string | null {
  const parsed = dataSchema.safeParse(connection.providerSpecificData ?? {});
  if (!parsed.success) return null;
  const explicit = parsed.data.baseUrl;
  if (explicit !== undefined && explicit !== null && explicit !== "") {
    return normalizeQuarantineOrigin(explicit);
  }
  if (!isQuarantineNodeProvider(connection.provider)) return null;
  return normalizeQuarantineOrigin(
    selectProviderNodeForConnection(connection.provider, nodes)?.baseUrl
  );
}
