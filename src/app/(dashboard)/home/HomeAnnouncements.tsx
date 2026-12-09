"use client";

import { useCallback, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { brandTintVars } from "@omniroute/ui-kit/brand-tint";
import { Button as KitButton } from "@omniroute/ui-kit/button";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import ProviderIcon from "@/shared/components/ProviderIcon";
import { APP_CONFIG } from "@/shared/constants/appConfig";
import { shouldShowKimiSponsorBanner } from "../dashboard/kimiSponsorBannerGate";
import {
  CHEAPERINFERENCE_BRAND_COLOR,
  KIMI_BRAND_COLOR,
} from "../dashboard/providers/featuredProviders";

// Official Kimi partnership tracking link — keep in sync with README.md's
// Open Source Friends section and the aff links wired in the providers
// onboarding UI (ProviderPageHeader.tsx). Retargeted 2026-08 from the coding
// plan (kimi.com/code) to the API platform at Moonshot's request: coding plan
// subscriptions are closed to most new users, so that traffic could not
// convert. The tracked link carries the 15% first-top-up bonus campaign
// (valid through 2026-09-30 — revisit the copy in the i18n
// `kimiSponsorBanner.description` strings after that date if not renewed).
const KIMI_PLATFORM_AFF_URL =
  "https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute";

// The URL in README.md's Open Source Friends section. This used to go through
// our own link.omniroute.online shortener for click metrics, but that domain no
// longer resolves (every slug 404s) after the move to omniskill.online, so the
// CTA points straight at the destination again.
const CHEAPER_INFERENCE_URL = "https://cheaperinference.com/?utm_source=omniroute";

// Marketplace listing is the primary CTA; Open VSX (Cursor/Windsurf/VSCodium/…)
// is called out in the note under it instead of a second button.
const VSCODE_MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot";

/** VS Code's brand blue, the extension row's tile tint. */
const VSCODE_BRAND_COLOR = "#007ACC";

// Versioned dismissal keys — bump a suffix (e.g. `-v3`) if that row's
// offer/copy ever changes materially enough to warrant re-showing it to users
// who already dismissed the previous version.
const KIMI_DISMISS = {
  key: "omniroute-kimi-sponsor-banner-dismissed-v2",
  event: "omniroute:kimi-sponsor-banner-dismissed",
} as const;
const CHEAPER_INFERENCE_DISMISS = {
  key: "omniroute-cheaperinference-sponsor-banner-dismissed-v1",
  event: "omniroute:cheaperinference-sponsor-banner-dismissed",
} as const;
const VSCODE_DISMISS = {
  key: "omniroute-vscode-copilot-banner-dismissed-v1",
  event: "omniroute:vscode-copilot-banner-dismissed",
} as const;

interface Dismissal {
  key: string;
  event: string;
}

function isNotDismissed(key: string): boolean {
  try {
    return !localStorage.getItem(key);
  } catch {
    return true;
  }
}

/**
 * Per-row permanent dismissal. SSR has no localStorage, so the server snapshot
 * is always "visible"; useSyncExternalStore reconciles it right after hydration
 * (no hydration mismatch, no setState-in-effect, no extra render pass).
 */
function useDismissal({ key, event }: Dismissal) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      window.addEventListener(event, onChange);
      return () => window.removeEventListener(event, onChange);
    },
    [event]
  );
  const getSnapshot = useCallback(() => isNotDismissed(key), [key]);
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => true);

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(key, "true");
    } catch {
      // ignore — worst case the row reappears next visit
    }
    // Writing localStorage does not fire a "storage" event in the writing tab.
    window.dispatchEvent(new Event(event));
  }, [key, event]);

  return [visible, dismiss] as const;
}

interface AnnouncementRow {
  id: string;
  brandColor: string;
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  cta: string;
  note: string;
  dismissLabel: string;
  onDismiss: () => void;
}

function AnnouncementItem({ row }: { row: AnnouncementRow }) {
  // The brand is a tint, never the text or the CTA fill: the kit derives an AA ink and border for
  // it in every look, so the tile holds contrast in light and dark alike.
  const tileStyle = {
    ...(brandTintVars(row.brandColor) ?? {}),
    background: "var(--ci-brand-subtle)",
    borderColor: "var(--ci-brand-border)",
    color: "var(--ci-brand-ink)",
  } as CSSProperties;

  return (
    <li className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div
          className="ci-brand-tint flex size-9 shrink-0 items-center justify-center rounded-lg border"
          style={tileStyle}
        >
          {row.icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-text-main">{row.title}</p>
          <p className="mt-0.5 text-xs text-text-muted">{row.description}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 self-end sm:self-auto">
        <div className="flex flex-col items-end gap-0.5">
          <KitButton asChild size="sm">
            <a
              href={row.href}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap"
            >
              {row.cta}
              <Icon name="open_in_new" size={14} />
            </a>
          </KitButton>
          <span className="text-xs text-text-muted">{row.note}</span>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          icon="close"
          onClick={row.onDismiss}
          aria-label={`${row.dismissLabel}: ${row.title}`}
          className="text-text-muted hover:text-text-main"
        />
      </div>
    </li>
  );
}

/**
 * The dashboard home's outbound announcements (Open Source Friends + the
 * OmniCopilot extension) as one card of divided rows, instead of three stacked
 * full-width banners. Every row keeps its own permanent dismissal; the card
 * disappears once the last visible row is gone.
 */
export default function HomeAnnouncements() {
  const tKimi = useTranslations("kimiSponsorBanner");
  const tCheaperInference = useTranslations("cheaperInferenceSponsorBanner");
  const tVscode = useTranslations("vscodeCopilotBanner");

  const [kimiVisible, dismissKimi] = useDismissal(KIMI_DISMISS);
  const [cheaperInferenceVisible, dismissCheaperInference] =
    useDismissal(CHEAPER_INFERENCE_DISMISS);
  const [vscodeVisible, dismissVscode] = useDismissal(VSCODE_DISMISS);

  const rows: AnnouncementRow[] = [];
  if (kimiVisible && shouldShowKimiSponsorBanner(APP_CONFIG.version)) {
    rows.push({
      id: "kimi",
      brandColor: KIMI_BRAND_COLOR,
      icon: <ProviderIcon providerId="moonshot" size={24} type="color" />,
      title: tKimi("foundingFriendTitle"),
      description: tKimi("description"),
      href: KIMI_PLATFORM_AFF_URL,
      cta: tKimi("cta"),
      note: tKimi("partnerLinkNote"),
      dismissLabel: tKimi("dismissAriaLabel"),
      onDismiss: dismissKimi,
    });
  }
  if (cheaperInferenceVisible) {
    rows.push({
      id: "cheaperinference",
      brandColor: CHEAPERINFERENCE_BRAND_COLOR,
      icon: <ProviderIcon providerId="cheaperinference" size={24} type="color" />,
      title: tCheaperInference("title"),
      description: tCheaperInference("description"),
      href: CHEAPER_INFERENCE_URL,
      cta: tCheaperInference("cta"),
      note: tCheaperInference("partnerLinkNote"),
      dismissLabel: tCheaperInference("dismissAriaLabel"),
      onDismiss: dismissCheaperInference,
    });
  }
  if (vscodeVisible) {
    rows.push({
      id: "vscode",
      brandColor: VSCODE_BRAND_COLOR,
      icon: <Icon name="extension" size={22} />,
      title: tVscode("title"),
      description: tVscode("description"),
      href: VSCODE_MARKETPLACE_URL,
      cta: tVscode("cta"),
      note: tVscode("secondaryNote"),
      dismissLabel: tVscode("dismissAriaLabel"),
      onDismiss: dismissVscode,
    });
  }

  if (rows.length === 0) {
    return null;
  }

  return (
    <Card padding="none" role="complementary" className="mb-4 overflow-hidden">
      <ul className="divide-y divide-border">
        {rows.map((row) => (
          <AnnouncementItem key={row.id} row={row} />
        ))}
      </ul>
    </Card>
  );
}
