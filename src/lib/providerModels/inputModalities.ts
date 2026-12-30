import { z } from "zod";

const list = z.array(z.string()).max(100);
const supported = new Set(["text", "image", "audio", "video", "pdf", "file"]);

/** Coarse type of a MIME entry. OpenCode catalogs list `image/png`, `video/mp4`, `application/pdf`. */
function mimeInputType(value: string): string | undefined {
  const mime = value.trim().toLowerCase();
  if (mime === "application/pdf") return "pdf";
  return /^(image|audio|video)\/[a-z0-9][a-z0-9.+-]*$/.exec(mime)?.[1];
}

function winningInputList(record: Record<string, unknown>) {
  const architecture = record.architecture as Record<string, unknown> | undefined;
  const modalities = record.modalities as Record<string, unknown> | undefined;
  const legacy =
    record.supportedInputTypes ?? record.input_modalities ?? architecture?.input_modalities;
  return { parsed: list.safeParse(legacy ?? modalities?.input), nested: legacy == null };
}

/** New vision evidence only: MIME entries or an otherwise-unrepresented nested input list. */
export function hasNewImageInputDeclaration(record: Record<string, unknown>): boolean {
  const { parsed, nested } = winningInputList(record);
  return (
    parsed.success &&
    parsed.data.some(
      (value) =>
        mimeInputType(value) === "image" || (nested && normalizeInputModality(value) === "image")
    )
  );
}

/** Coarse input type, including explicit MIME types from provider catalogs. */
export function normalizeInputModality(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.toLowerCase();
  return mimeInputType(value) ?? (supported.has(normalized) ? normalized : undefined);
}

/** Explicit upstream declarations only; no model-name inference. */
export function declaredInputModalities(
  record: Record<string, unknown>,
  providerId?: string
): string[] | undefined {
  const { parsed } = winningInputList(record);
  if (parsed.success)
    return [
      ...new Set(
        parsed.data.map(normalizeInputModality).filter((v): v is string => v !== undefined)
      ),
    ];
  if (providerId !== "cheaperinference" && providerId !== "cinf") return undefined;
  const features = list.safeParse(record.features);
  if (!features.success) return undefined;
  const values = new Set(features.data);
  // CI's file-input contract is PDF on Chat Completions. Generic file support
  // must be declared explicitly via supportedInputTypes, never guessed here.
  return [
    "text",
    ...[
      ["image-input", "image"],
      ["audio-input", "audio"],
      ["video-input", "video"],
      ["file-input", "pdf"],
    ]
      .filter(([f]) => values.has(f))
      .map(([, kind]) => kind),
  ];
}
