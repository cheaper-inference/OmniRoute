"use client";

// Phase 1g extraction — Issue #3501
// Renders a playground section on the individual provider page.
// Shows ServiceKindTabs if the provider declares multiple kinds; falls back to
// a single-kind panel or the LlmChatCard for standard LLM providers.

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LlmChatCard } from "@/app/(dashboard)/dashboard/media-providers/components/LlmChatCard";
import { ServiceKindTabs } from "@/app/(dashboard)/dashboard/media-providers/components/ServiceKindTabs";
import { SegmentedPanel, SegmentedTabs } from "@/shared/components/SegmentedControl";
import { EmbeddingExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/EmbeddingExampleCard";
import { ImageExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/ImageExampleCard";
import { TtsExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/TtsExampleCard";
import { SttExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/SttExampleCard";
import { WebSearchExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/WebSearchExampleCard";
import { WebFetchExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/WebFetchExampleCard";
import { VideoExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/VideoExampleCard";
import { MusicExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/MusicExampleCard";
import type { ServiceKind } from "@/shared/constants/providers";
import { AI_PROVIDERS } from "@/shared/constants/providers";
import { getProviderServiceKinds } from "@/lib/providers/serviceKindIndex";
import { providerText } from "../providerPageHelpers";
import type { JSX } from "react";

export const MEDIA_SERVICE_KINDS: ServiceKind[] = [
  "embedding",
  "image",
  "tts",
  "stt",
  "webSearch",
  "webFetch",
  "video",
  "music",
];

export function renderKindPanel(kind: ServiceKind, providerId: string): JSX.Element | null {
  switch (kind) {
    case "llm":
      return <LlmChatCard providerId={providerId} />;
    case "embedding":
      return <EmbeddingExampleCard providerId={providerId} />;
    case "image":
      return <ImageExampleCard providerId={providerId} />;
    case "tts":
      return <TtsExampleCard providerId={providerId} />;
    case "stt":
      return <SttExampleCard providerId={providerId} />;
    case "webSearch":
      return <WebSearchExampleCard providerId={providerId} />;
    case "webFetch":
      return <WebFetchExampleCard providerId={providerId} />;
    case "video":
      return <VideoExampleCard providerId={providerId} />;
    case "music":
      return <MusicExampleCard providerId={providerId} />;
    default:
      return null;
  }
}

export default function ProviderPlaygroundPanel({ providerId }: { providerId: string }) {
  const t = useTranslations("providers");
  // Resolve serviceKinds the same way the media-providers pages and the
  // provider filter do: declared kinds unioned with the registry-derived media
  // kinds. Media-only providers (fal-ai, stability-ai, elevenlabs, ...) declare
  // `serviceKinds: []`, so reading only the declared list made them fall back
  // to the LLM chat card, which then sent the media key to a chat endpoint.
  // Providers with no kinds at all (most LLM providers) still default to "llm".
  const providerEntry = AI_PROVIDERS[providerId as keyof typeof AI_PROVIDERS] as
    (Record<string, unknown> & { serviceKinds?: string[] }) | undefined;

  const rawKinds = getProviderServiceKinds(providerId, providerEntry?.serviceKinds);

  const ALL_VALID_KINDS = [
    "llm",
    "embedding",
    "image",
    "imageToText",
    "tts",
    "stt",
    "webSearch",
    "webFetch",
    "video",
    "music",
  ] as const;

  const kinds: ServiceKind[] =
    rawKinds.length > 0
      ? rawKinds.filter((k): k is ServiceKind => (ALL_VALID_KINDS as readonly string[]).includes(k))
      : ["llm"];

  // Filter out kinds that have no playground implementation yet
  const playgroundableKinds = kinds.filter((k) => k !== "imageToText");

  // useState must be called unconditionally (Rules of Hooks)
  const [activeKind, setActiveKind] = useState<ServiceKind>(playgroundableKinds[0] ?? "llm");

  if (playgroundableKinds.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg">{providerText(t, "playgroundTitle", "Playground")}</h2>
      {playgroundableKinds.length > 1 ? (
        <SegmentedTabs
          value={activeKind}
          onChange={(next) => setActiveKind(next as ServiceKind)}
          className="gap-3"
        >
          <ServiceKindTabs kinds={playgroundableKinds} />
          <SegmentedPanel value={activeKind}>
            {renderKindPanel(activeKind, providerId)}
          </SegmentedPanel>
        </SegmentedTabs>
      ) : (
        renderKindPanel(activeKind, providerId)
      )}
    </div>
  );
}
