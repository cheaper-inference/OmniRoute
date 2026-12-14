"use client";

import { useTranslations } from "next-intl";
import Card from "@/shared/components/Card";
import Toggle from "@/shared/components/Toggle";
import { MCP_TOOL_GRANT_SCOPES } from "../apiManagerScopes";

export type McpToggleField = "mcpConnectEnabled" | "compressionReadEnabled";

export interface McpPermissionState {
  mcpConnectEnabled: boolean;
  compressionReadEnabled: boolean;
  mcpToolScopes: string[];
}

/** Explicit grants remain independent of broad management and of each other. */
export default function McpPermissionControls({
  state,
  onChange,
  onToolScopeChange,
  disabled = false,
}: {
  state: McpPermissionState;
  onChange: (field: McpToggleField, enabled: boolean) => void;
  onToolScopeChange: (scope: string, enabled: boolean) => void;
  disabled?: boolean;
}) {
  const t = useTranslations("apiManager");
  return (
    <Card.Section className="flex flex-col gap-3">
      {(
        ["mcpConnectEnabled", "compressionReadEnabled"] as const satisfies readonly McpToggleField[]
      ).map((field) => (
        <div key={field} className="flex items-start justify-between gap-3">
          <Toggle
            size="sm"
            label={t(field)}
            description={t(`${field}Desc`)}
            checked={state[field]}
            disabled={disabled}
            onChange={(checked) => onChange(field, checked)}
          />
        </div>
      ))}
      <details className="rounded-lg border border-border bg-surface/40 p-3">
        <summary className="cursor-pointer text-sm font-medium text-text-main">
          {t("mcpToolScopesTitle")}
          {state.mcpToolScopes.length > 0 ? ` (${state.mcpToolScopes.length})` : ""}
        </summary>
        <p className="mt-2 text-xs text-text-muted">{t("mcpToolScopesDesc")}</p>
        <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
          {MCP_TOOL_GRANT_SCOPES.map((scope) => (
            <label key={scope} className="flex items-center gap-2 text-xs text-text-main">
              <input
                type="checkbox"
                checked={state.mcpToolScopes.includes(scope)}
                disabled={disabled}
                onChange={(event) => onToolScopeChange(scope, event.target.checked)}
              />
              <code>{scope}</code>
            </label>
          ))}
        </div>
      </details>
    </Card.Section>
  );
}
