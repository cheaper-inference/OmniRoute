import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import Icon from "@/shared/components/Icon";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const t = useTranslations("legal");
  return (
    <main className="min-h-screen text-text-main">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary transition-colors mb-8"
        >
          <Icon name="arrow_back" size={18} />
          {t("backToHome")}
        </Link>

        <h1 className="ci-heading text-3xl mb-2">{title}</h1>
        <p className="text-sm text-text-muted mb-10">
          {t("lastUpdated", { date: t("policyLastUpdatedDate") })}
        </p>

        <div className="space-y-8 text-text-muted leading-relaxed">{children}</div>

        <div className="mt-12 pt-8 border-t border-border text-sm text-text-muted">
          <p>
            {t("questionsVisit")}{" "}
            <a
              href="https://github.com/cheaper-inference/OmniRoute"
              className="text-primary underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("githubRepository")}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
