"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";

interface ToolBackupsProps {
  backups: readonly { id: string; originalFile?: string; createdAt: string }[];
  expanded: boolean;
  onToggle: () => void;
  restoringBackup: string | null;
  onRestore: (id: string) => void;
}

export default function ToolBackups({
  backups,
  expanded,
  onToggle,
  restoringBackup,
  onRestore,
}: Readonly<ToolBackupsProps>) {
  const t = useTranslations("cliTools");
  return (
    <div className="border-t border-border pt-3 mt-1">
      <Button
        variant="ghost"
        size="sm"
        tone="muted"
        aria-expanded={expanded}
        onClick={onToggle}
        className="gap-2 px-0 text-sm"
      >
        <Icon
          name="chevron_right"
          size={16}
          className={cn("transition-transform", expanded && "rotate-90")}
        />
        <Icon name="backup" size={16} />
        {t("backups")} {backups.length > 0 && `(${backups.length})`}
      </Button>
      {expanded && backups.length > 0 && (
        <div className="mt-2 flex flex-col gap-1.5 pl-6">
          {backups.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between gap-2 p-2 rounded bg-bg-subtle/50 text-xs"
            >
              <div className="flex flex-col">
                <span className="font-medium">{b.originalFile}</span>
                <span className="text-text-muted">{new Date(b.createdAt).toLocaleString()}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRestore(b.id)}
                loading={restoringBackup === b.id}
              >
                {t("restore")}
              </Button>
            </div>
          ))}
        </div>
      )}
      {expanded && backups.length === 0 && (
        <p className="mt-2 pl-6 text-xs text-text-muted">{t("noBackupsAvailable")}</p>
      )}
    </div>
  );
}
