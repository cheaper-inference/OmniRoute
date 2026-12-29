import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { isStoreEdition } from "@/lib/env/storeEdition";
import { source } from "@/lib/source";
import LanguageSelector from "@/shared/components/LanguageSelector";
import { StoreEditionProvider } from "@/shared/hooks/useStoreEdition";
import DocsThemeSwitch, { DocsThemeHotKey } from "./DocsThemeSwitch";
import { docsGithubLink } from "./docsGithubLink";

export async function generateMetadata() {
  const t = await getTranslations("docs");
  return {
    title: {
      template: t("metadataTitleTemplate"),
      default: t("metadataDefaultTitle"),
    },
    description: t("metadataDescription"),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Layout({ children }: { children: ReactNode }) {
  const t = await getTranslations("docs");
  const docsLayoutOptions: BaseLayoutProps = {
    nav: {
      title: t("layoutNavTitle"),
      url: "/docs",
      children: (
        <Suspense fallback={<div className="w-24 h-8" />}>
          <StoreEditionProvider value={isStoreEdition()}>
            <LanguageSelector />
          </StoreEditionProvider>
        </Suspense>
      ),
    },
    links: [
      {
        text: t("layoutHomeLink"),
        url: "/docs",
      },
      {
        text: t("layoutDashboardLink"),
        url: "/dashboard",
        secondary: true,
      },
      // Instead of `githubUrl`, whose generated glyph is an unnamed svg role="img" (#18078).
      docsGithubLink,
    ],
    slots: { themeSwitch: DocsThemeSwitch },
  };

  return (
    <RootProvider
      // The root ThemeProvider and the pre-hydration script in src/app/layout.tsx own the <html>
      // class. next-themes would use the same "theme" storage key as themeStore.
      theme={{ enabled: false }}
      search={{
        options: {
          api: "/docs/api/search",
        },
      }}
    >
      <DocsThemeHotKey />
      <DocsLayout tree={source.pageTree} {...docsLayoutOptions}>
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
