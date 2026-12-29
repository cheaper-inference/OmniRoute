import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import LegalPage from "@/app/_components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal");
  return {
    title: t("termsMetadataTitle"),
    description: t("termsMetadataDescription"),
  };
}

export default function TermsPage() {
  const t = useTranslations("legal");

  return (
    <LegalPage title={t("termsOfService")}>
      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection1Title")}</h2>
        <p>{t("termsSection1Text")}</p>
      </section>

      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection2Title")}</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>{t("termsResponsibilityApiKeys")}</li>
          <li>{t("termsResponsibilityCompliance")}</li>
          <li>{t("termsResponsibilitySecurity")}</li>
        </ul>
      </section>

      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection3Title")}</h2>
        <p>{t("termsSection3Text")}</p>
      </section>

      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection4Title")}</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>{t("termsDataStoredLocally")}</li>
          <li>{t("termsNoTransmission")}</li>
          <li>
            {t("termsDataLocationText")}{" "}
            <code className="font-mono text-sm text-text-main">~/.omniroute/</code>.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection5Title")}</h2>
        <p>{t("termsSection5Text")}</p>
      </section>

      <section>
        <h2 className="ci-heading text-lg mb-3">{t("termsSection6Title")}</h2>
        <p>{t("termsSection6Text")}</p>
      </section>
    </LegalPage>
  );
}
