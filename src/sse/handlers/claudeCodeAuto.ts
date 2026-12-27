import { detectModelFamily } from "@omniroute/open-sse/services/autoCombo/modelFamily.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { isClaudeCodeClient } from "@omniroute/open-sse/utils/keepaliveThreshold.ts";
import type { AutoRoutingState } from "./autoRouting";

/** Claude Code's default tier: its plain "auto" tries this family first. */
const CLAUDE_CODE_AUTO_FAMILY = "claude-sonnet";
/** What the dashboard shows as the default of plain "auto" until the operator picks one. */
const UNPICKED_AUTO_VARIANT = "lkgp";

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
 * on an obscure cheap model. For Claude Code, the pool's Claude Sonnet models go first and the rest
 * stays behind them, so a Sonnet account that is busy, out of quota or refuses the request does not
 * end it. Nothing changes when the pool has no Sonnet, or when the operator picked a default for
 * "auto".
 */
export function preferSonnetForClaudeCode(
  headers: unknown,
  { model, variant }: AutoRoutingState,
  route: VirtualAutoCombo | null
): void {
  if (model !== "auto" || (variant && variant !== UNPICKED_AUTO_VARIANT)) return;
  // Not the check of the same name in cacheControlPolicy.ts, which also takes the official Java, C#
  // and Ruby SDKs: their names hold "anthropic" and "cli".
  if (!isClaudeCodeClient({ get: (name) => headerValue(headers, name) })) return;
  if (!route?.models.some((entry) => detectModelFamily(entry.model) === CLAUDE_CODE_AUTO_FAMILY)) {
    return;
  }
  route.autoConfig.preferFamily = CLAUDE_CODE_AUTO_FAMILY;
  // "auto" remembers its last good provider by this id; the other clients keep their own.
  route.id = "auto:claude-code";
}
