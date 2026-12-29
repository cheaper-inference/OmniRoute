import { SELF_ACCOUNT_QUOTA_SCOPE, SELF_USAGE_SCOPE } from "@/shared/constants/selfServiceScopes";
import { API_KEY_BYPASS_PROVIDER_QUOTA_SCOPE } from "@/shared/constants/apiKeyPolicyScopes";
import { MCP_CONNECT_SCOPE } from "@/shared/constants/managementScopes";
import { COMPRESSION_READ_SCOPE, MCP_SCOPE_LIST } from "@/shared/constants/mcpScopes";

const MANAGEMENT_SCOPE = "manage";

/** MCP tool scopes a key can be granted one by one (read:compression keeps its own switch). */
export const MCP_TOOL_GRANT_SCOPES: readonly string[] = MCP_SCOPE_LIST.filter(
  (scope) => scope !== COMPRESSION_READ_SCOPE
);
const MCP_TOOL_GRANT_SET: ReadonlySet<string> = new Set(MCP_TOOL_GRANT_SCOPES);

export function isMcpToolGrantScope(scope: string): boolean {
  return MCP_TOOL_GRANT_SET.has(scope);
}

/** Keep only grantable MCP tool scopes, in the canonical MCP_SCOPE_LIST order. */
export function canonicalMcpToolScopes(scopes: readonly string[]): string[] {
  const wanted = new Set(scopes);
  return MCP_TOOL_GRANT_SCOPES.filter((scope) => wanted.has(scope));
}

/** Return `scopes` with `scope` added or removed, always in canonical order. */
export function toggleMcpToolScope(
  scopes: readonly string[],
  scope: string,
  enabled: boolean
): string[] {
  const rest = scopes.filter((item) => item !== scope);
  return canonicalMcpToolScopes(enabled && MCP_TOOL_GRANT_SET.has(scope) ? [...rest, scope] : rest);
}

export interface CreateScopeOptions {
  mcpConnectEnabled?: boolean;
  compressionReadEnabled?: boolean;
  mcpToolScopes?: readonly string[];
  manageEnabled: boolean;
  selfUsageEnabled?: boolean;
  selfAccountQuotaEnabled?: boolean;
  bypassProviderQuotaPolicyEnabled?: boolean;
}

export interface PermissionScopeOptions {
  mcpConnectEnabled?: boolean;
  compressionReadEnabled?: boolean;
  mcpToolScopes?: readonly string[];
  manageEnabled: boolean;
  selfUsageEnabled: boolean;
  selfAccountQuotaEnabled: boolean;
  bypassProviderQuotaPolicyEnabled: boolean;
}

/** Build explicit grants for a new key, defaulting self-usage on and gating quota access on it. */
export function buildApiKeyCreateScopes(options: CreateScopeOptions): string[] {
  const scopes: string[] = [];
  const selfUsageEnabled = options.selfUsageEnabled ?? true;
  if (options.manageEnabled) scopes.push(MANAGEMENT_SCOPE);
  if (options.mcpConnectEnabled === true) scopes.push(MCP_CONNECT_SCOPE);
  if (options.compressionReadEnabled === true) scopes.push(COMPRESSION_READ_SCOPE);
  for (const scope of options.mcpToolScopes ?? []) {
    if (MCP_TOOL_GRANT_SET.has(scope) && !scopes.includes(scope)) scopes.push(scope);
  }
  if (selfUsageEnabled) scopes.push(SELF_USAGE_SCOPE);
  if (selfUsageEnabled && options.selfAccountQuotaEnabled === true) {
    scopes.push(SELF_ACCOUNT_QUOTA_SCOPE);
  }
  if (options.bypassProviderQuotaPolicyEnabled === true) {
    scopes.push(API_KEY_BYPASS_PROVIDER_QUOTA_SCOPE);
  }
  return scopes;
}

/** Update owned permission toggles while preserving unrelated scopes and unspecified MCP grants. */
export function mergeApiKeyPermissionScopes(
  currentScopes: readonly string[] | null | undefined,
  options: PermissionScopeOptions
): string[] {
  const scopes = new Set((currentScopes ?? []).filter((scope) => typeof scope === "string"));

  setScope(scopes, MANAGEMENT_SCOPE, options.manageEnabled);
  // Older consumers that do not own these controls must preserve explicit grants.
  if (options.mcpConnectEnabled !== undefined)
    setScope(scopes, MCP_CONNECT_SCOPE, options.mcpConnectEnabled);
  if (options.compressionReadEnabled !== undefined)
    setScope(scopes, COMPRESSION_READ_SCOPE, options.compressionReadEnabled);
  if (options.mcpToolScopes !== undefined) {
    const wanted = new Set(options.mcpToolScopes);
    for (const scope of MCP_TOOL_GRANT_SCOPES) setScope(scopes, scope, wanted.has(scope));
  }
  setScope(scopes, SELF_USAGE_SCOPE, options.selfUsageEnabled);
  setScope(
    scopes,
    SELF_ACCOUNT_QUOTA_SCOPE,
    options.selfUsageEnabled && options.selfAccountQuotaEnabled
  );
  setScope(scopes, API_KEY_BYPASS_PROVIDER_QUOTA_SCOPE, options.bypassProviderQuotaPolicyEnabled);

  return [...scopes];
}

/** Mutate a scope set to match one explicitly controlled permission toggle. */
function setScope(scopes: Set<string>, scope: string, enabled: boolean): void {
  if (enabled) {
    scopes.add(scope);
  } else {
    scopes.delete(scope);
  }
}
