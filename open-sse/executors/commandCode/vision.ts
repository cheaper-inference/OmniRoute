import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { isVisionModelId } from "@/shared/constants/visionModels";
import { REGISTRY } from "../../config/providerRegistry.ts";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asRecordArray(value: unknown): JsonRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/**
 * Command Code serves most models under a vendor-prefixed wire id (e.g.
 * `xiaomi/mimo-v2.5`, `deepseek/deepseek-v4-pro`, `moonshotai/Kimi-K2.6`).
 * The command-code registry ids already carry the vendor prefix, so a bare id
 * reaching the executor is an operator-set custom model (e.g. the Vision Bridge
 * picker, #10809). Map the small set of documented bare ids to their
 * vendor-prefixed wire form; anything with an explicit `/` (or already wired)
 * passes through untouched. Kept minimal and doc-backed.
 */
const COMMAND_CODE_BARE_MODEL_VENDOR_PREFIX: Readonly<Record<string, string>> = {
  "mimo-v2.5": "xiaomi/mimo-v2.5",
  "mimo-v2.5-pro": "xiaomi/mimo-v2.5-pro",
};

export function normalizeCommandCodeWireModel(model: string): string {
  const trimmed = String(model || "").trim();
  if (!trimmed) return trimmed;
  // Strip repeated own provider/alias prefixes (e.g. `cmd/cmd/deepseek/...`
  // or `command-code/cmd/...`) so wire payloads and capability lookups agree.
  const bare = trimmed.replace(/^(?:(?:command-code|cmd)\/)+/i, "");
  if (bare.includes("/")) return bare;
  return COMMAND_CODE_BARE_MODEL_VENDOR_PREFIX[bare] ?? bare;
}

const CC_TEXT_ONLY_PATTERNS: readonly RegExp[] = [
  /(?:^|\/)mimo-v2\.5-pro$/i,
  /(?:^|\/)mimo-v2-pro$/i,
  /^gpt-5\.3-codex(?:-|$)/i,
];

// Conservative fallback patterns ONLY for future/unregistered Command Code
// models when neither resolved capabilities nor the static registry declare
// a boolean `supportsVision`. Broad family regexes (e.g. `qwen3.\d`, `step-?3`,
// `kimi-k2`, `gpt-5`) are intentionally omitted because they misclassify
// documented text-only models like `Qwen3.6-Max-Preview`, `Step-3.5-Flash`,
// and `gpt-5.3-codex`.
const CC_FALLBACK_VISION_PATTERNS: readonly RegExp[] = [
  /(?:^|\/)mimo-v2\.5$/i,
  /(?:^|\/)mimo-v2-omni$/i,
  /claude-fable/i,
  /(?:^|\/)fugu(?:[-_]|$)/i,
];

const EFFORT_SUFFIX_RE = /-(?:none|minimal|low|medium|high|xhigh|max)$/i;

function buildVisionLookupCandidates(wireModel: string): string[] {
  const candidates = new Set<string>([wireModel]);
  const withoutFree = wireModel.replace(/:free$/i, "");
  const withoutEffort = wireModel.replace(EFFORT_SUFFIX_RE, "");
  const withoutBoth = withoutFree.replace(EFFORT_SUFFIX_RE, "");
  candidates.add(withoutFree);
  candidates.add(withoutEffort);
  candidates.add(withoutBoth);
  return [...candidates];
}

function findStaticVisionFlag(
  models: ReadonlyArray<{ id: string; supportsVision?: boolean }>,
  candidates: readonly string[],
  caseInsensitive: boolean
): boolean | null {
  for (const candidate of candidates) {
    const target = caseInsensitive ? candidate.toLowerCase() : candidate;
    const match = models.find((m) =>
      caseInsensitive ? m.id.toLowerCase() === target : m.id === target
    );
    if (typeof match?.supportsVision === "boolean") return match.supportsVision;
  }
  return null;
}

function lookupStaticCommandCodeVision(wireModel: string): boolean | null {
  const models = REGISTRY["command-code"]?.models;
  if (!Array.isArray(models) || models.length === 0) return null;
  const candidates = buildVisionLookupCandidates(wireModel);
  return (
    findStaticVisionFlag(models, candidates, false) ??
    findStaticVisionFlag(models, candidates, true)
  );
}

function getResolvedCommandCodeVision(wireModel: string): boolean | null {
  try {
    const caps = getResolvedModelCapabilities({
      provider: "command-code",
      model: wireModel,
    });
    return typeof caps.supportsVision === "boolean" ? caps.supportsVision : null;
  } catch {
    // Fall back to static registry + conservative heuristics when DB/runtime
    // state is unavailable.
    return null;
  }
}

/**
 * Determine whether a Command Code model accepts image parts on the
 * `/alpha/generate` CLI fallback surface.
 *
 * Consults `getResolvedModelCapabilities` first so operator overrides, synced
 * catalog data, `KNOWN_TEXT_ONLY_DESPITE_SYNC` (#10703), effort-suffixed
 * variants, `:free` aliases, and registry `supportsVision` flags are honored
 * consistently with the rest of OmniRoute (#22620).
 */
export function isCommandCodeVisionModel(model?: string | null): boolean {
  const normalized = normalizeCommandCodeWireModel(model || "");
  if (!normalized) return false;

  const resolvedVerdict = getResolvedCommandCodeVision(normalized);
  if (resolvedVerdict !== null) return resolvedVerdict;

  if (CC_TEXT_ONLY_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return false;
  }

  const staticVerdict = lookupStaticCommandCodeVision(normalized);
  if (staticVerdict !== null) return staticVerdict;

  if (CC_FALLBACK_VISION_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return true;
  }

  return isVisionModelId(normalized);
}

function isTextPartType(type: unknown): boolean {
  return type === "text" || type === "input_text" || type === "output_text";
}

export function normalizeContentText(content: unknown): string {
  if (typeof content === "string") return content;
  return asRecordArray(content)
    .filter((part) => isTextPartType(part.type))
    .map((part) => stringValue(part.text) || "")
    .join("\n");
}

/**
 * Error raised when image content reaches the text-only `/alpha/generate`
 * surface unconverted. The CLI endpoint has no image part, so silently
 * dropping the image answered a question about a picture the model never saw.
 * Vision Bridge is the only converter: when it ran, the image is already a
 * text description by the time the executor sees the body.
 */
export class CommandCodeUnsupportedImageError extends Error {
  constructor(model: string, imageCount: number) {
    super(
      `Command Code CLI endpoint does not support image input for model "${model}" ` +
        `(${imageCount} image part(s)). Connect a vision-capable model, or enable ` +
        `Vision Bridge to describe the images first.`
    );
    this.name = "CommandCodeUnsupportedImageError";
  }
}

function countImageParts(content: unknown): number {
  return asRecordArray(content).filter((part) => extractImageUrl(part) !== undefined).length;
}

/**
 * Text projection for a non-vision request, with the CLI's one hard limit: an
 * image this endpoint cannot carry must be rejected, never stripped. Ordinary
 * text (plain strings and text parts) stays valid, and non-image attachments
 * (audio, files) keep the previous filter behavior.
 */
export function normalizeCliTextContent(content: unknown, model = ""): string {
  const imageCount = countImageParts(content);
  if (imageCount > 0) throw new CommandCodeUnsupportedImageError(model, imageCount);
  return normalizeContentText(content);
}

function extractAnthropicImageUrl(part: JsonRecord): string | undefined {
  const direct = stringValue(part.image);
  if (direct) return direct;
  if (!isRecord(part.source)) return undefined;

  const source = part.source;
  if (source.type === "url") return stringValue(source.url);
  if (source.type !== "base64") return undefined;

  const data = stringValue(source.data);
  if (!data) return undefined;
  const mediaType = stringValue(source.media_type) || "image/png";
  return `data:${mediaType};base64,${data}`;
}

function extractUrlField(value: unknown): string | undefined {
  return isRecord(value) ? stringValue(value.url) : stringValue(value);
}

export function extractImageUrl(part: JsonRecord): string | undefined {
  if (part.type === "image") return extractAnthropicImageUrl(part);
  if (part.type === "image_url") return extractUrlField(part.image_url);
  // OpenAI Responses API image blocks projected onto CLI messages
  // (`projectResponsesForCli` forwards Responses `item.content` verbatim).
  if (part.type === "input_image") {
    return extractUrlField(part.image_url) || stringValue(part.url);
  }
  return undefined;
}

function toCliUserPart(part: JsonRecord): unknown | null {
  if (isTextPartType(part.type)) {
    const text = stringValue(part.text);
    return text ? { type: "text", text } : null;
  }
  const imgUrl = extractImageUrl(part);
  return imgUrl ? { type: "image", image: imgUrl } : null;
}

export function convertUserContentParts(
  content: unknown,
  isVisionModel: boolean,
  model = ""
): string | unknown[] {
  if (!isVisionModel || typeof content === "string") {
    return normalizeCliTextContent(content, model);
  }

  const parts = asRecordArray(content)
    .map(toCliUserPart)
    .filter((part) => part !== null);
  return parts.length > 0 ? parts : [{ type: "text", text: "" }];
}
