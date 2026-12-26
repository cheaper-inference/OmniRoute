"use client";

import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";

interface Props {
  title: string;
  subtitle: string;
  collapsed: boolean;
  onToggle: () => void;
}

export default function ConceptCardHeader({ title, subtitle, collapsed, onToggle }: Props) {
  const t = useTranslations("common");
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="info" size={20} className="text-accent" />
          <span className="font-semibold text-sm text-text-main">{title}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          tone="muted"
          className="gap-1 text-xs"
          aria-expanded={!collapsed}
        >
          {t("batchConceptHowItWorks")}
          <Icon name={collapsed ? "expand_more" : "expand_less"} size={14} />
        </Button>
      </div>

      {/* Subtitle — always visible */}
      <p className="text-sm text-text-muted">{subtitle}</p>
    </>
  );
}
