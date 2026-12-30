"use client";

import { useTranslations } from "next-intl";
import ServiceFlagToggle from "./ServiceFlagToggle";

interface AutoStartToggleProps {
  name: string;
  label?: string;
  description?: string;
}

export function AutoStartToggle({ name, label, description }: AutoStartToggleProps) {
  const t = useTranslations("embeddedServices");
  return (
    <ServiceFlagToggle
      name={name}
      flag="autoStart"
      label={label ?? t("autoStart")}
      description={description ?? t("autoStartDescription", { name })}
    />
  );
}
