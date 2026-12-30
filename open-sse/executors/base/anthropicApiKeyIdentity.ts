import { CLAUDE_SYSTEM_PROMPT } from "../../config/constants.ts";
import { isOfficialAnthropicBaseUrl } from "../../utils/anthropicHost.ts";

const CLAUDE_IDENTITY_LINES = new Set([
  CLAUDE_SYSTEM_PROMPT,
  "You are a Claude agent, built on Anthropic's Claude Agent SDK.",
]);
const CLAUDE_BILLING_LINE = /^x-anthropic-billing-header:/i;

export function isOfficialAnthropicApiKeyRequest(
  provider: string,
  url: string,
  apiKey: string | undefined,
  accessToken: string | undefined
): boolean {
  if (provider !== "anthropic" && !provider?.startsWith("anthropic-compatible-")) return false;
  return Boolean(
    apiKey &&
    !accessToken &&
    !apiKey.startsWith("sk-ant-oat") &&
    url &&
    isOfficialAnthropicBaseUrl(url)
  );
}

function stripLeadingIdentityLines(text: string): string {
  let offset = 0;
  while (offset < text.length) {
    const newline = text.indexOf("\n", offset);
    const end = newline === -1 ? text.length : newline;
    const line = text.slice(offset, end).trim();
    if (!CLAUDE_IDENTITY_LINES.has(line) && !CLAUDE_BILLING_LINE.test(line)) break;
    offset = newline === -1 ? end : end + 1;
  }
  return text.slice(offset);
}

function stripLeadingIdentityBlocks(system: unknown[]): unknown[] {
  for (const [index, entry] of system.entries()) {
    const block = entry as { type?: unknown; text?: unknown } | null | undefined;
    if (block?.type === "text" && typeof block.text === "string") {
      const text = stripLeadingIdentityLines(block.text);
      if (text !== block.text) {
        if (text === "") continue;
        return [{ ...block, text }, ...system.slice(index + 1)];
      }
    }
    return index === 0 ? system : system.slice(index);
  }
  return system.length === 0 ? system : [];
}

/** Clean the executor's body without mutating system blocks shared with a retry or combo leg. */
export function stripClaudeCodeSystemIdentity(body: unknown): void {
  if (!body || typeof body !== "object") return;
  const record = body as Record<string, unknown>;
  const { system } = record;
  if (typeof system !== "string" && !Array.isArray(system)) return;

  const cleaned =
    typeof system === "string"
      ? stripLeadingIdentityLines(system)
      : stripLeadingIdentityBlocks(system);
  if (cleaned === system) return;
  if (cleaned.length > 0) record.system = cleaned;
  else delete record.system;
}
