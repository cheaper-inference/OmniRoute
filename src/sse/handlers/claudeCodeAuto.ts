import { createBuiltinAutoCombo } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import { isClaudeCodeClient } from "@omniroute/open-sse/utils/cacheControlPolicy.ts";

/** Claude Code's default tier: plain "auto" from Claude Code is served from this family first. */
export const CLAUDE_CODE_AUTO_ROUTE = "auto/claude-sonnet";
const CLAUDE_CODE_AUTO_SUFFIX = "claude-sonnet";

function headerValue(headers: unknown, name: string): string | null {
  if (!headers || typeof headers !== "object") return null;
  const getter = (headers as { get?: unknown }).get;
  if (typeof getter === "function") {
    const value = (getter as (key: string) => unknown).call(headers, name);
    return typeof value === "string" ? value : null;
  }
  const record = headers as Record<string, unknown>;
  const key = Object.keys(record).find((k) => k.toLowerCase() === name);
  const value = key ? record[key] : null;
  if (typeof value === "string") return value;
  return Array.isArray(value) && typeof value[0] === "string" ? value[0] : null;
}

/**
 * KEA-9954: plain "auto" ranks the whole pool mostly by cost, so a Claude Code client could land
 * on an obscure cheap model. For Claude Code, try the Claude Sonnet family first; null (use the
 * normal pool) for other clients, or when no Sonnet model is connected.
 */
export async function resolveClaudeCodeAutoCombo(headers: unknown, apiKeyId?: string) {
  if (!isClaudeCodeClient(headerValue(headers, "user-agent"))) return null;
  try {
    const combo = await createBuiltinAutoCombo(
      CLAUDE_CODE_AUTO_ROUTE,
      CLAUDE_CODE_AUTO_SUFFIX,
      undefined,
      { route: "auto", apiKeyId }
    );
    return combo?.models?.length ? combo : null;
  } catch {
    return null;
  }
}
