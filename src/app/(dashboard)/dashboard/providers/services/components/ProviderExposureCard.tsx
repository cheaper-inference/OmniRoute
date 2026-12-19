import type { ReactNode } from "react";
import { InlineCode } from "@omniroute/ui-kit/inline-code";
import { Card, Toggle, IconChip } from "@/shared/components";
import Icon from "@/shared/components/Icon";

export function renderPrefix(chunks: ReactNode) {
  return <InlineCode>{chunks}</InlineCode>;
}

export default function ProviderExposureCard({
  title,
  description,
  label,
  hint,
  msg,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: ReactNode;
  label: ReactNode;
  hint: string;
  msg: { ok: boolean; text: string } | null;
  checked: boolean;
  disabled: boolean;
  onChange: (enabled: boolean) => void;
}) {
  return (
    <Card padding="md">
      <div className="flex items-center gap-3 mb-3">
        <IconChip size="sm">
          <Icon name="hub" />
        </IconChip>
        <div>
          <h3 className="ci-heading" data-size="sm">
            {title}
          </h3>
          <p className="text-xs text-text-muted">{description}</p>
        </div>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-1.5 mb-3 px-2 py-1.5 rounded text-xs ${
            msg.ok ? "bg-success/10 text-success" : "bg-error/10 text-error"
          }`}
        >
          <Icon name={msg.ok ? "check_circle" : "error"} size={12} />
          {msg.text}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm">{label}</p>
          <p className="text-xs text-text-muted mt-0.5">{hint}</p>
        </div>
        <Toggle ariaLabel={title} checked={checked} onChange={onChange} disabled={disabled} />
      </div>
    </Card>
  );
}
