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

export function normalizeQuarantineOrigin(value: unknown): string | null {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length > 2048 ||
    value.trim() !== value ||
    /[\u0000-\u001f\u007f]/.test(value) ||
    /[?#]/.test(value)
  )
    return null;
  try {
    // WHATWG parsing erases empty userinfo, so reject its authority syntax first.
    const authority = /^[a-z][a-z0-9+.-]*:[/\\]*([^/\\]*)/i.exec(value)?.[1];
    if (authority?.includes("@")) return null;
    const url = new URL(value);
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password) {
      return null;
    }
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
