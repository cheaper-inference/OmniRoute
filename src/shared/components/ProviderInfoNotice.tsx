"use client";

import { useTranslations } from "next-intl";

/** Providers whose page explains where the key comes from, with the title and text to show. */
const PROVIDER_INFO_NOTICES: Readonly<Record<string, { title: string; lines: readonly string[] }>> =
  {
    "qwen-cloud-token-plan": {
      title: "tokenPlanSharedNoticeTitle",
      lines: ["tokenPlanSharedNoticeDescription", "tokenPlanUsageRuleNotice"],
    },
  };

/** A short explanation on the page of a provider. It has no effect on the connection flow. */
export default function ProviderInfoNotice({ providerId }: { providerId: string }) {
  const t = useTranslations("providers");
  if (!Object.hasOwn(PROVIDER_INFO_NOTICES, providerId)) return null;
  const notice = PROVIDER_INFO_NOTICES[providerId];

  return (
    <aside className="rounded-lg border border-info/30 bg-info/10 p-4 text-sm">
      <p className="font-medium text-text-main">{t(notice.title)}</p>
      {notice.lines.map((line) => (
        <p key={line} className="mt-1 text-text-muted">
          {t(line)}
        </p>
      ))}
    </aside>
  );
}
