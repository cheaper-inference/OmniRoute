/**
 * Concrete media MIME types for remote URLs.
 *
 * Gemini's `fileData.mimeType` / `inlineData.mimeType` is an IANA media type, not a
 * wildcard: sending `image/*` for a remote image URL is rejected with
 * `400 Unsupported mime type: image/*` (#22148). The request translators are
 * synchronous and cannot sniff the URL with a HEAD request, so the concrete type is
 * inferred from the URL path extension, which covers the common case
 * (`…/File.jpg`, `…/screenshot.png`, a Chatwoot ActiveStorage attachment).
 *
 * An unrecognized extension keeps a concrete image fallback instead of the wildcard,
 * so the request is still well-formed for the image part that most callers carry.
 */

/**
 * Extension → concrete IANA media type. Keys are lowercase, without the dot.
 * A Map (not an object literal) so a URL ending in `.__proto__` / `.constructor`
 * cannot read an inherited property and put an object in `fileData.mimeType`.
 */
const MEDIA_MIME_BY_EXTENSION = new Map([
  // Images accepted by Gemini / Antigravity (and the common web formats).
  ["png", "image/png"],
  ["jpg", "image/jpeg"],
  ["jpeg", "image/jpeg"],
  ["webp", "image/webp"],
  ["gif", "image/gif"],
  ["heic", "image/heic"],
  ["heif", "image/heif"],
  ["avif", "image/avif"],
  // Non-image media sharing the same `fileData` mapping (documents, video, audio).
  ["pdf", "application/pdf"],
  ["mp4", "video/mp4"],
  ["webm", "video/webm"],
  ["mov", "video/quicktime"],
  ["m4v", "video/x-m4v"],
  ["mp3", "audio/mpeg"],
  ["wav", "audio/wav"],
  ["m4a", "audio/mp4"],
  ["ogg", "audio/ogg"],
  ["flac", "audio/flac"],
]);

/** Text documents Gemini reads by URL. Only a file part uses them: an image part stays an image. */
const TEXT_MIME_BY_EXTENSION = new Map([
  ["txt", "text/plain"],
  ["md", "text/plain"],
  ["csv", "text/csv"],
  ["html", "text/html"],
  ["htm", "text/html"],
  ["css", "text/css"],
  ["xml", "text/xml"],
  ["rtf", "text/rtf"],
  ["js", "text/javascript"],
  ["json", "application/json"],
]);

/** Last path segment's extension of an absolute URL, without query/fragment. */
function pathExtensionOf(url: string): string {
  let pathname: string;
  try {
    pathname = new URL(url).pathname;
  } catch {
    // Relative or malformed URL: fall back to a query/fragment-free path read.
    pathname = (url.split(/[?#]/, 1)[0] ?? "").split("?")[0].split("#")[0];
  }
  const slash = pathname.lastIndexOf("/");
  const filename = slash >= 0 ? pathname.slice(slash + 1) : pathname;
  const dot = filename.lastIndexOf(".");
  if (dot <= 0 || dot === filename.length - 1) return "";
  let extension = filename.slice(dot + 1);
  try {
    // `…/a%20file.webp` keeps a decodable extension; a bad escape keeps the raw one.
    extension = decodeURIComponent(extension);
  } catch {
    // Keep the raw extension.
  }
  return extension.toLowerCase();
}

/**
 * Concrete MIME type for a remote media URL, inferred from its path extension.
 * Never returns a wildcard: an unknown extension yields `fallback`.
 */
export function inferMediaMimeTypeFromUrl(
  url: string | null | undefined,
  fallback = "image/jpeg"
): string {
  if (typeof url !== "string" || url.length === 0) return fallback;
  const extension = pathExtensionOf(url);
  return MEDIA_MIME_BY_EXTENSION.get(extension) ?? fallback;
}

/** The same for a file part, which can also be a text document. */
export function inferFileMimeTypeFromUrl(url: string, fallback?: string): string {
  return (
    TEXT_MIME_BY_EXTENSION.get(pathExtensionOf(url)) ?? inferMediaMimeTypeFromUrl(url, fallback)
  );
}
