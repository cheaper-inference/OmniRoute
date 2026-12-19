"use client";

import Card from "@/shared/components/Card";
import Toggle from "@/shared/components/Toggle";

export function ApiKeyPermissionToggle({
  title,
  description,
  enabled,
  onToggle,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <Card.Section className="flex items-start justify-between gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-text-main">{title}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>
      <Toggle
        size="sm"
        className="shrink-0"
        checked={enabled}
        onChange={() => onToggle()}
        ariaLabel={title}
      />
    </Card.Section>
  );
}
