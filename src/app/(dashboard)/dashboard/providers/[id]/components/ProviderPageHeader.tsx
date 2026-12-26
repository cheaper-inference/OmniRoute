"use client";

import Icon from "@/shared/components/Icon";

// Phase 1t.1 extraction — Issue #3501
import Link from "next/link";
import type { ComponentProps } from "react";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Button } from "@/shared/components";
import ProviderIcon from "@/shared/components/ProviderIcon";
import { flowColorAlpha } from "@/shared/components/flow/edgeStyles";
import { ReferralDisclosure } from "@/shared/components/referral/ReferralDisclosure";
import { getHeaderIconProviderId, providerText } from "../providerPageHelpers";
import type { ProviderMessageTranslator } from "../providerPageHelpers";
import { resolveProviderApiKeyUrl, type ProviderNotice } from "@/lib/providers/catalog";
import { isKimiPartnerProviderId } from "../../featuredProviders";

interface ProviderInfo {
  id: string;
  name: string;
  website?: string;
  apiKeyUrl?: string;
  color?: string;
  apiType?: string;
  /** Optional operator-supplied remote icon URL (#2166) for compatible provider nodes. */
  iconUrl?: string;
  /** Short text-badge fallback (e.g. "OC"/"AC"/"CC") shown if `iconUrl` fails to load. */
  textIcon?: string;
  /** Optional registration/API-key URL hints rendered as links (#9270). */
  notice?: ProviderNotice;
}

interface ProviderPageHeaderProps {
  providerId: string;
  providerInfo: ProviderInfo;
  connectionsCount: number;
  isOpenAICompatible: boolean;
  isAnthropicProtocolCompatible: boolean;
  onOpenTutorial: () => void;
  t: ProviderMessageTranslator;
  referral?: ComponentProps<typeof ReferralDisclosure>["referral"];
}

export default function ProviderPageHeader({
  providerId,
  providerInfo,
  connectionsCount,
  isOpenAICompatible,
  isAnthropicProtocolCompatible,
  onOpenTutorial,
  t,
  referral,
}: ProviderPageHeaderProps) {
  const { website } = providerInfo;
  const partnerNote = isKimiPartnerProviderId(providerInfo.id)
    ? providerText(
        t,
        "kimiPartnerLinkNote",
        "Partner link — supports OmniRoute at no extra cost to you"
      )
    : undefined;

  // Resolve the API-key registration link: prefer notice.apiKeyUrl, fall back to
  // top-level apiKeyUrl or notice.signupUrl, hide when none is set (#9270).
  const noticeUrl = resolveProviderApiKeyUrl(providerInfo);
  const apiKeyLink = noticeUrl ? (
    <a
      href={noticeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-medium text-primary underline underline-offset-2 hover:text-text-main transition-colors inline-flex items-center gap-1"
    >
      <Icon name="open_in_new" size={16} />
      {t("getApiKey")}
    </a>
  ) : null;

  return (
    <PageHeader
      compact
      breadcrumbs={
        <Link
          href="/dashboard/providers"
          className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary transition-colors"
        >
          <Icon name="arrow_back" size={18} />
          {t("backToProviders")}
        </Link>
      }
      title={
        <ProviderHeaderTitle
          providerInfo={providerInfo}
          isOpenAICompatible={isOpenAICompatible}
          isAnthropicProtocolCompatible={isAnthropicProtocolCompatible}
          partnerNote={partnerNote}
        />
      }
      description={
        <span className="flex flex-wrap items-center gap-2">
          <span>{t("connectionCountLabel", { count: connectionsCount })}</span>
          {partnerNote !== undefined && website && (
            <span className="ci-eyebrow" data-size="3xs" data-weight="medium">
              {partnerNote}
            </span>
          )}
          {apiKeyLink}
          {providerId === "adapta-web" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenTutorial}
              className="h-auto min-h-0 px-0 text-sm text-primary underline underline-offset-2 hover:bg-transparent hover:text-text-main"
            >
              Tutorial
            </Button>
          )}
        </span>
      }
      actions={
        website && referral ? (
          <ReferralDisclosure officialUrl={website} referral={referral} primary="official" />
        ) : undefined
      }
    />
  );
}

type ProviderHeaderTitleProps = Pick<
  ProviderPageHeaderProps,
  "providerInfo" | "isOpenAICompatible" | "isAnthropicProtocolCompatible"
> & { partnerNote?: string };

function ProviderHeaderTitle({
  providerInfo,
  isOpenAICompatible,
  isAnthropicProtocolCompatible,
  partnerNote,
}: ProviderHeaderTitleProps) {
  const brandTint = providerInfo.color ? flowColorAlpha(providerInfo.color, 8) : undefined;

  return (
    <span className="inline-flex items-center gap-4">
      {/* The brand colour is only a tint behind the icon; text uses neutral/primary tokens. */}
      <span
        className="inline-flex items-center justify-center rounded-lg"
        style={{ backgroundColor: brandTint }}
      >
        <ProviderIcon
          providerId={getHeaderIconProviderId(
            isOpenAICompatible,
            isAnthropicProtocolCompatible,
            providerInfo.id,
            providerInfo.apiType
          )}
          size={48}
          type="color"
          src={providerInfo.iconUrl}
          alt={providerInfo.name}
          fallbackText={providerInfo.textIcon}
          fallbackColor={providerInfo.color}
        />
      </span>
      {providerInfo.website ? (
        <a
          href={providerInfo.website}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:text-primary inline-flex items-center gap-2"
          title={partnerNote}
          aria-label={
            partnerNote !== undefined ? `${providerInfo.name} — ${partnerNote}` : undefined
          }
        >
          {providerInfo.name}
          <Icon name="open_in_new" size={18} className="opacity-60" />
        </a>
      ) : (
        providerInfo.name
      )}
    </span>
  );
}
