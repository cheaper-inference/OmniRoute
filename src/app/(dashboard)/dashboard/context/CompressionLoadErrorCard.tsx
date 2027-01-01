"use client";

import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";

// Shown in place of the controls while the settings load has failed: a save built from the
// defaults would write over the stored engines row.
export default function CompressionLoadErrorCard(props: { onRetry: () => void }) {
  const t = useTranslations("settings");
  const tCommon = useTranslations("common");
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4">
        <p role="alert" className="text-sm text-error">
          {t("compressionTitle")}: {tCommon("failedToLoad")}
        </p>
        <Button size="sm" variant="secondary" onClick={props.onRetry}>
          {t("retry")}
        </Button>
      </div>
    </Card>
  );
}
