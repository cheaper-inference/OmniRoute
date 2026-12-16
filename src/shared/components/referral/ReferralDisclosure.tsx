"use client";

import { buttonVariants } from "@omniroute/ui-kit/button";
import { useTranslations } from "next-intl";
import { useId } from "react";

interface ReferralDisclosureProps {
  officialUrl: string;
  referral: { url: string; termsUrl: string | null } | null;
  primary: "official" | "referral";
}

export function ReferralDisclosure({ officialUrl, referral, primary }: ReferralDisclosureProps) {
  const t = useTranslations("referralDisclosure");
  const labelId = useId();
  const referralIsPrimary = referral !== null && primary === "referral";
  const officialLink = (
    <a
      href={officialUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant: referralIsPrimary ? "outline" : "default", size: "sm" })}
    >
      {t("officialLink")}
    </a>
  );
  const referralLink = referral && (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={referral.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-describedby={labelId}
        className={buttonVariants({
          variant: referralIsPrimary ? "default" : "outline",
          size: "sm",
        })}
      >
        {t("referralLink")}
      </a>
      <span id={labelId} className="text-xs text-text-main">
        {t("label")}
      </span>
    </div>
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      {referralIsPrimary ? (
        <>
          {referralLink}
          {officialLink}
        </>
      ) : (
        <>
          {officialLink}
          {referralLink}
        </>
      )}
      {referral?.termsUrl && (
        <a
          href={referral.termsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline"
        >
          {t("terms")}
        </a>
      )}
    </div>
  );
}
