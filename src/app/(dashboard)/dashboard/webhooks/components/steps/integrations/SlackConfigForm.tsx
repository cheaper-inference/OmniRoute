"use client";

import { Disclosure, DisclosureContent, DisclosureTrigger } from "@omniroute/ui-kit/disclosure";
import { WebhookUrlField } from "./WebhookUrlField";

export interface SlackConfig {
  webhookUrl: string;
}

interface SlackConfigFormProps {
  value: SlackConfig;
  onChange: (v: SlackConfig) => void;
  t: (key: string) => string;
  /** Set by a refused Next: an untouched form is not flagged for being empty. */
  showRequired?: boolean;
}

export function SlackConfigForm({ value, onChange, t, showRequired }: SlackConfigFormProps) {
  return (
    <div className="space-y-4">
      <WebhookUrlField
        value={value.webhookUrl}
        onChange={(webhookUrl) => onChange({ webhookUrl })}
        label={t("slack.webhookUrl")}
        placeholder={t("slack.webhookUrlPlaceholder")}
        hint={t("slack.webhookUrlHint")}
        showRequired={showRequired}
        t={t}
      />
      <Disclosure className="rounded-lg border border-border bg-bg-subtle">
        <DisclosureTrigger>{t("slack.tutorial")}</DisclosureTrigger>
        {/* keepMounted: the steps stay mounted while closed, as in a native details element. */}
        <DisclosureContent keepMounted className="px-3 pb-3">
          <ol className="space-y-1.5 text-xs text-text-muted">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex gap-2">
                <span className="font-semibold text-primary">{n}.</span>
                {t(`slack.tutorialStep${n}`)}
              </li>
            ))}
          </ol>
        </DisclosureContent>
      </Disclosure>
    </div>
  );
}
