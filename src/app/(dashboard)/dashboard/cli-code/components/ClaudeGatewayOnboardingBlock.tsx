"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Icon from "@/shared/components/Icon";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import NumberInput from "@/shared/components/NumberInput";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { buildClaudeDiscoverySettingsSnippet } from "@/shared/services/claudeCliConfig";

/**
 * ClaudeGatewayOnboardingBlock — the copy-paste `settings.json` fragment that points
 * Claude Code at this OmniRoute with gateway model discovery enabled.
 *
 * Sits next to ClaudeCcDiscoveryInfoButton on the Claude tool card: that button explains
 * the discovery-alias gate and links to the flag, this block gives the operator the exact
 * config to paste. The key is never rendered — a placeholder goes in its slot, because
 * this card is shown before a key is necessarily chosen and a real key in copyable text
 * is an easy way to leak one into a screenshot or a pasted snippet.
 */
export default function ClaudeGatewayOnboardingBlock({ baseUrl }: { baseUrl: string }) {
  const t = useTranslations("cliTools");
  const { copied, copy } = useCopyToClipboard();
  // null means "not set": an empty field has no number.
  const [compactWindow, setCompactWindow] = useState<number | null>(null);

  // Only a positive whole number is a usable window; anything else (0) is flagged and left out.
  const windowValid =
    compactWindow !== null && Number.isInteger(compactWindow) && compactWindow > 0;
  const windowInvalid = compactWindow !== null && !windowValid;

  const snippet = buildClaudeDiscoverySettingsSnippet({
    baseUrl,
    apiKeyPlaceholder: t("ccOnboardingKeyPlaceholder"),
    autoCompactWindow: windowValid ? compactWindow : undefined,
  });

  // The copied id is the snippet itself, so "Copied" shows only while it is still the preview.
  const showCopied = copied === snippet;

  return (
    <Card.Section>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-text-main">{t("ccOnboardingTitle")}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void copy(snippet, snippet)}
          className="gap-1"
        >
          <Icon name={showCopied ? "check" : "content_copy"} size={14} />
          {showCopied ? t("ccOnboardingCopied") : t("ccOnboardingCopy")}
        </Button>
      </div>

      <NumberInput
        label={t("ccOnboardingWindowLabel")}
        min={0}
        value={compactWindow}
        onValueChange={setCompactWindow}
        error={windowInvalid ? t("ccOnboardingWindowInvalid") : undefined}
        className="mb-2"
      />

      <pre className="overflow-x-auto rounded-md bg-bg-subtle p-2 font-mono text-xs leading-relaxed text-text-main">
        {snippet}
      </pre>

      <p className="mt-2 text-xs text-text-muted">{t("ccOnboardingWindowNote")}</p>
    </Card.Section>
  );
}
