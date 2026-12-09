import { useTranslations } from "next-intl";
import {
  resolveByteplusEndpointMode,
  type ByteplusEndpointMode,
} from "@omniroute/open-sse/config/byteplus.ts";
import { Select } from "@/shared/components";

export function ByteplusEndpointModeField({
  value,
  onChange,
}: {
  value: ByteplusEndpointMode;
  onChange: (mode: ByteplusEndpointMode) => void;
}) {
  const t = useTranslations("providers");
  return (
    <Select
      native
      label={t("byteplusEndpointModeLabel")}
      hint={t("byteplusEndpointModeHint")}
      value={value}
      onChange={(event) => onChange(resolveByteplusEndpointMode(event.target.value))}
      options={[
        {
          value: "standard",
          label: t("byteplusEndpointModeStandard"),
        },
        { value: "coding", label: t("byteplusEndpointModeCoding") },
      ]}
    />
  );
}
