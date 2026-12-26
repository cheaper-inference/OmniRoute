/**
 * Service kind — declarative tag for what a provider can do beyond basic LLM chat.
 * Used by provider metadata, the media dashboard and credential selection.
 *
 * This is a dependency-free leaf module to avoid circular imports between
 * providers.ts and providerSchema.ts.
 */

export type ServiceKind =
  | "llm"
  | "embedding"
  | "image"
  | "imageToText"
  | "tts"
  | "stt"
  | "webSearch"
  | "webFetch"
  | "video"
  | "music"
  | "ocr";

export const SERVICE_KIND_VALUES: readonly ServiceKind[] = [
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

/** Media endpoints that honor per-connection opt-outs. */
export const CONNECTION_SCOPED_MEDIA_KINDS = [
  "embedding",
  "image",
  "tts",
  "stt",
  "webSearch",
  "webFetch",
  "video",
] as const satisfies readonly ServiceKind[];

export type ConnectionMediaKind = (typeof CONNECTION_SCOPED_MEDIA_KINDS)[number];

export function isConnectionMediaKind(kind: unknown): kind is ConnectionMediaKind {
  return (CONNECTION_SCOPED_MEDIA_KINDS as readonly unknown[]).includes(kind);
}

export function getDisabledMediaKinds(providerSpecificData: unknown): ConnectionMediaKind[] {
  const disabledKinds = readDisabledMediaKinds(providerSpecificData);
  return disabledKinds?.filter(isConnectionMediaKind) ?? [];
}

function readDisabledMediaKinds(providerSpecificData: unknown): unknown[] | undefined {
  if (!providerSpecificData || typeof providerSpecificData !== "object") return undefined;
  const { disabledKinds } = providerSpecificData as Record<string, unknown>;
  return Array.isArray(disabledKinds) ? disabledKinds : undefined;
}

export function isMediaServiceEnabled(
  providerSpecificData: unknown,
  kind: ConnectionMediaKind | undefined
): boolean {
  return !kind || !readDisabledMediaKinds(providerSpecificData)?.includes(kind);
}

/** Provider forms can save older metadata snapshots while the media page updates its switches. */
export function omitMediaServiceSettings(data: Record<string, unknown>): Record<string, unknown> {
  const { disabledKinds: _disabledKinds, ...settings } = data;
  return settings;
}
