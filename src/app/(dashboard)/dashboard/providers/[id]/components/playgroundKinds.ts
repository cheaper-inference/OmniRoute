import type { ServiceKind } from "@/shared/constants/providers";
import { AI_PROVIDERS } from "@/shared/constants/providers";
import { getProviderServiceKinds } from "@/lib/providers/serviceKindIndex";
import { getVideoProvider } from "@omniroute/open-sse/config/videoRegistry.ts";

const ALL_VALID_KINDS: readonly string[] = [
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
  "ocr",
];

/**
 * Kinds the provider-page Playground shows, in tab order. Resolved the same way the
 * media-providers pages and the provider filter do: declared kinds unioned with the
 * registry-derived media kinds. Media-only providers (fal-ai, stability-ai,
 * elevenlabs, ...) declare `serviceKinds: []`, so reading only the declared list made
 * them fall back to the LLM chat card, which then sent the media key to a chat
 * endpoint. Providers with no kinds at all (most LLM providers) still default to
 * "llm". `imageToText` has no playground yet. A video provider the registry flags
 * `unsupported` (#10285: together, pollinations, nanogpt, ...) must not be advertised,
 * so it gets no video card: that card would only reach a 400 or a 404.
 */
export function resolvePlaygroundKinds(providerId: string): ServiceKind[] {
  const providerEntry = AI_PROVIDERS[providerId as keyof typeof AI_PROVIDERS] as
    { serviceKinds?: string[] } | undefined;
  const rawKinds = getProviderServiceKinds(providerId, providerEntry?.serviceKinds);
  const kinds: ServiceKind[] =
    rawKinds.length > 0
      ? rawKinds.filter((k): k is ServiceKind => ALL_VALID_KINDS.includes(k))
      : ["llm"];
  const videoUnsupported = getVideoProvider(providerId)?.unsupported === true;
  return kinds.filter((k) => k !== "imageToText" && !(k === "video" && videoUnsupported));
}
