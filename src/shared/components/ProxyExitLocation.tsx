"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { proxyExitFlagCodes } from "@/shared/constants/proxyExitFlags";
import { withBasePath } from "@/shared/utils/basePath";

interface ProxyExitLocationProps {
  publicIp?: string | null;
  country?: string;
  observedAt?: string;
}

function regionName(country: string | undefined, locale: string) {
  if (!country || !/^[A-Z]{2}$/.test(country)) return null;
  try {
    return (
      new Intl.DisplayNames([locale], { type: "region", fallback: "none" }).of(country) ?? country
    );
  } catch {
    return country;
  }
}

export default function ProxyExitLocation({
  publicIp,
  country,
  observedAt,
}: ProxyExitLocationProps) {
  const locale = useLocale();
  const t = useTranslations("proxyConfigModal");
  if (!publicIp) return <span className="text-xs text-text-muted">{t("exitIpUnavailable")}</span>;
  const measured = observedAt ? new Date(observedAt) : null;
  const name = regionName(country, locale);
  return (
    <span className="flex min-w-0 max-w-xs flex-col gap-0.5 whitespace-normal text-xs text-text-muted">
      <span>
        {t("exitIp")}{" "}
        <bdi dir="ltr" className="select-all font-mono text-text-main [overflow-wrap:anywhere]">
          {publicIp}
        </bdi>
      </span>
      <span className="flex flex-wrap items-baseline gap-x-2">
        {name && (
          <span className="inline-flex items-center gap-1" title={t("exitCountryHint")}>
            {proxyExitFlagCodes.has(country) && (
              <Image
                key={country}
                src={withBasePath(`/flags/3x2/${country}.svg`)}
                alt=""
                width={21}
                height={14}
                unoptimized
                className="shrink-0 rounded-2xs shadow-2xs"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            )}
            {name}
          </span>
        )}
        {measured && Number.isFinite(measured.getTime()) && (
          <time dateTime={observedAt} title={measured.toLocaleString(locale)}>
            {measured.toLocaleTimeString(locale, { timeStyle: "short" })}
          </time>
        )}
      </span>
    </span>
  );
}
