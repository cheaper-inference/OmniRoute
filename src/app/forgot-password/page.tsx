"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useDataDir, useIsElectron } from "@/shared/hooks/useElectron";
// Direct module imports, not the "@/shared/components" barrel (it ships the dashboard shell).
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import { OmniRouteLockup } from "@/shared/components/OmniRouteLogo";

const NPM_COMMAND = "npx omniroute reset-password";
const DOCKER_COMMAND = "docker exec -it omniroute node bin/reset-password.mjs";

interface ResetCardProps {
  icon: string;
  title: string;
  description: string;
  command: string;
  children: ReactNode;
}

function ResetCard({ icon, title, description, command, children }: ResetCardProps) {
  const t = useTranslations("auth");
  return (
    <Card className="mb-4">
      <div className="flex items-start gap-4 p-2">
        <div className="flex items-center justify-center size-10 rounded-lg bg-bg-subtle text-text-muted shrink-0 mt-0.5">
          <Icon name={icon} size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg mb-1">{title}</h2>
          <p className="text-sm text-text-muted mb-3">{description}</p>
          <div className="bg-bg-subtle rounded-lg p-3 mb-3 font-mono text-sm text-text-main border border-border break-words">
            <code data-reset-command>{command}</code>
          </div>
          <p className="text-xs text-text-muted mb-2">{t("resetAppliesSoon")}</p>
          <div className="text-xs text-text-muted">{children}</div>
        </div>
      </div>
    </Card>
  );
}

/**
 * Forgot Password page: the commands that change the saved password.
 *
 * The visitor is signed out, so nothing about the server is shown. The data folder comes from the
 * desktop app itself and appears only there; an app connected to a remote server has none to show.
 */
export default function ForgotPasswordPage() {
  const t = useTranslations("auth");
  const isElectron = useIsElectron();
  const { dataDir, loading } = useDataDir();
  const isLocalDesktopApp = isElectron && (loading || Boolean(dataDir));

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="mb-6 flex justify-center">
            <OmniRouteLockup />
          </div>
          <h1 className="ci-heading text-3xl mb-2">{t("resetPassword")}</h1>
          <p className="text-text-muted">{t("resetDescription")}</p>
        </div>

        {isLocalDesktopApp ? (
          <ResetCard
            icon="terminal"
            title={t("resetDesktopTitle")}
            description={t("resetDesktopDescription")}
            command={NPM_COMMAND}
          >
            {dataDir && (
              <>
                <p>{t("resetDesktopDataDir")}</p>
                <p className="mt-1 font-mono text-text-main break-all">{dataDir}</p>
              </>
            )}
          </ResetCard>
        ) : (
          <>
            <ResetCard
              icon="terminal"
              title={t("resetNpmTitle")}
              description={t("resetNpmDescription")}
              command={NPM_COMMAND}
            >
              <p>{t("resetNpmDataDir")}</p>
            </ResetCard>
            <ResetCard
              icon="deployed_code"
              title={t("resetDockerTitle")}
              description={t("resetDockerDescription")}
              command={DOCKER_COMMAND}
            >
              <p>{t("resetDockerContainerName")}</p>
            </ResetCard>
          </>
        )}

        <div className="text-center mt-6">
          <Link
            href="/login"
            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
          >
            <Icon name="arrow_back" size={16} />
            {t("backToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}
