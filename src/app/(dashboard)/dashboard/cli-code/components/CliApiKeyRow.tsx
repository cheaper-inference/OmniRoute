"use client";

import { useTranslations } from "next-intl";
import Icon from "@/shared/components/Icon";
import Select from "@/shared/components/Select";

interface CliApiKeyRowProps {
  apiKeys: readonly { id: string; key: string }[];
  value: string;
  onChange: (id: string) => void;
  cloudEnabled: boolean;
}

export default function CliApiKeyRow({
  apiKeys,
  value,
  onChange,
  cloudEnabled,
}: Readonly<CliApiKeyRowProps>) {
  const t = useTranslations("cliTools");
  return (
    <div className="flex items-center gap-2">
      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
        {t("apiKey")}
      </span>
      <Icon name="arrow_forward" size={14} className="text-text-muted" />
      {apiKeys.length > 0 ? (
        <Select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={t("apiKey")}
          className="min-w-0 w-auto flex-1"
          nativeSize="xs"
        >
          {apiKeys.map((key) => (
            <option key={key.id} value={key.id}>
              {key.key}
            </option>
          ))}
        </Select>
      ) : (
        <span className="flex-1 text-xs text-text-muted px-2 py-1.5">
          {cloudEnabled ? t("noApiKeysCreateOne") : t("defaultOmnirouteKey")}
        </span>
      )}
    </div>
  );
}
