"use client";

import { useTranslations } from "next-intl";
import { Checkbox, CheckboxGroup } from "@omniroute/ui-kit/checkbox";
import { ENGINE_IDS, engineMeta } from "@omniroute/open-sse/services/compression/engineCatalog.ts";
import type { CompressionEngineId } from "@omniroute/open-sse/services/compression/types.ts";
import Card from "@/shared/components/Card";
import Toggle from "@/shared/components/Toggle";

export function KeyCompressionEnginePicker({
  enabled,
  selection,
  onChange,
}: {
  enabled: boolean;
  selection: CompressionEngineId[] | null;
  onChange: (selection: CompressionEngineId[] | null) => void;
}) {
  const t = useTranslations("apiManager");
  const selected = selection ?? [];

  return (
    <Card.Section className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-text-main">{t("overrideCompressionEngines")}</p>
          <p className="text-xs text-text-muted">{t("overrideCompressionEnginesDesc")}</p>
        </div>
        <Toggle
          size="sm"
          className="shrink-0"
          disabled={!enabled}
          checked={selection !== null}
          onChange={(checked) => onChange(checked ? [] : null)}
          ariaLabel={t("overrideCompressionEngines")}
        />
      </div>
      {selection !== null && (
        <CheckboxGroup
          aria-label={t("overrideCompressionEngines")}
          className="[&_.ci-checkbox-group__items]:grid [&_.ci-checkbox-group__items]:gap-2 sm:[&_.ci-checkbox-group__items]:grid-cols-2"
        >
          {(ENGINE_IDS as CompressionEngineId[]).map((engine) => (
            <Checkbox
              key={engine}
              label={engineMeta(engine).label}
              checked={selected.includes(engine)}
              disabled={!enabled}
              onCheckedChange={(checked) =>
                onChange(checked ? [...selected, engine] : selected.filter((id) => id !== engine))
              }
            />
          ))}
        </CheckboxGroup>
      )}
    </Card.Section>
  );
}
