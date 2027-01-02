import { parseBase64DataUrl } from "../../utils/dataUrl.ts";
import { inferMediaMimeTypeFromUrl } from "./mediaMime.ts";

function mediaData(part: Record<string, unknown>) {
  const inline = part.inlineData ?? part.inline_data;
  return { inline, rawData: inline ?? part.fileData ?? part.file_data };
}

/** Normalize Gemini media into the matching OpenAI-compatible carrier, never image-label a PDF/video. */
export function geminiMediaToOpenAI(part: Record<string, unknown>): Record<string, unknown> | null {
  const { inline, rawData } = mediaData(part);
  if (!rawData || typeof rawData !== "object") return null;
  const data = rawData as Record<string, unknown>;
  // Parameters ("; charset=utf-8", ";codecs=vp9") are not part of the type any carrier expects.
  const mime = String(data.mimeType ?? data.mime_type ?? "application/octet-stream")
    .split(";")[0]
    .trim()
    .toLowerCase();
  const ref = inline ? `data:${mime};base64,${data.data}` : (data.fileUri ?? data.file_uri);
  if (mime.startsWith("image/")) return { type: "image_url", image_url: { url: ref } };
  if (mime.startsWith("video/")) return { type: "video_url", video_url: { url: ref } };
  if (mime.startsWith("audio/"))
    return inline
      ? {
          type: "input_audio",
          input_audio: { data: data.data, format: mime === "audio/mpeg" ? "mp3" : mime.slice(6) },
        }
      : { type: "audio_url", audio_url: { url: ref } };
  return {
    type: "file",
    file: {
      filename: mime === "application/pdf" ? "attachment.pdf" : "attachment",
      file_data: ref,
    },
  };
}

/** Convert supported video carriers to Gemini parts without rewriting their source bytes. */
export function videoPartToGemini(part: Record<string, unknown>): Record<string, unknown> | null {
  if (part.type !== "video_url" && part.type !== "input_video") return null;
  const raw = part.video_url ?? part.url ?? part.input_video;
  const url = typeof raw === "string" ? raw : (raw as { url?: string } | undefined)?.url;
  if (!url) return null;
  const parsed = parseBase64DataUrl(url);
  const inferred = inferMediaMimeTypeFromUrl(url, "video/mp4");
  return parsed &&
    parsed.mediaType.startsWith("video/") &&
    parsed.mediaType.length > "video/".length
    ? { inlineData: { mimeType: parsed.mediaType, data: parsed.data } }
    : {
        fileData: {
          mimeType: inferred.startsWith("video/") ? inferred : "video/mp4",
          fileUri: url,
        },
      };
}
