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

function lookupStaticCommandCodeVision(wireModel: string): boolean | null {
  const models = REGISTRY["command-code"]?.models;
  if (!Array.isArray(models) || models.length === 0) return null;

  const candidates = new Set<string>([wireModel]);
  const withoutFree = wireModel.replace(/:free$/i, "");
  if (withoutFree !== wireModel) candidates.add(withoutFree);
  const withoutEffort = wireModel.replace(EFFORT_SUFFIX_RE, "");
  if (withoutEffort !== wireModel) candidates.add(withoutEffort);
  const withoutBoth = withoutFree.replace(EFFORT_SUFFIX_RE, "");
  if (withoutBoth !== withoutFree) candidates.add(withoutBoth);

  for (const candidate of candidates) {
    const exact = models.find((m) => m.id === candidate);
    if (typeof exact?.supportsVision === "boolean") return exact.supportsVision;
  }

  for (const candidate of candidates) {
    const lower = candidate.toLowerCase();
    const ci = models.find((m) => m.id.toLowerCase() === lower);
    if (typeof ci?.supportsVision === "boolean") return ci.supportsVision;
  }

  return null;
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

  try {
    const caps = getResolvedModelCapabilities({
      provider: "command-code",
      model: normalized,
    });
    if (typeof caps.supportsVision === "boolean") {
      return caps.supportsVision;
    }
  } catch {
    // Fall back to static registry + conservative heuristics when DB/runtime
    // state is unavailable.
  }

  if (CC_TEXT_ONLY_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return false;
  }

  const staticVerdict = lookupStaticCommandCodeVision(normalized);
  if (typeof staticVerdict === "boolean") {
    return staticVerdict;
  }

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

export function extractImageUrl(part: JsonRecord): string | undefined {
  if (part.type === "image") {
    const direct = stringValue(part.image);
    if (direct) return direct;

    const source = isRecord(part.source) ? part.source : null;
    if (source) {
      if (source.type === "base64") {
        const mediaType = stringValue(source.media_type) || "image/png";
        const data = stringValue(source.data);
        if (data) return `data:${mediaType};base64,${data}`;
      }
      if (source.type === "url") {
        const url = stringValue(source.url);
        if (url) return url;
      }
    }
    return undefined;
  }
  if (part.type === "image_url") {
    if (isRecord(part.image_url)) return stringValue(part.image_url.url);
    return stringValue(part.image_url);
  }
  // OpenAI Responses API image blocks projected onto CLI messages
  // (`projectResponsesForCli` forwards Responses `item.content` verbatim).
  if (part.type === "input_image") {
    if (isRecord(part.image_url)) return stringValue(part.image_url.url);
    return stringValue(part.image_url) || stringValue(part.url);
  }
  return undefined;
}

export function convertUserContentParts(
  content: unknown,
  isVisionModel: boolean
): string | unknown[] {
  if (!isVisionModel || typeof content === "string") {
    return normalizeContentText(content);
  }

  const parts: unknown[] = [];
  for (const part of asRecordArray(content)) {
    if (isTextPartType(part.type)) {
      const text = stringValue(part.text);
      if (text) parts.push({ type: "text", text });
      continue;
    }
    const imgUrl = extractImageUrl(part);
    if (imgUrl) {
      parts.push({ type: "image", image: imgUrl });
      continue;
    }
  }

  if (parts.length === 0) parts.push({ type: "text", text: "" });
  return parts;
}
