type JsonRecord = Record<string, unknown>;

/**
 * Default models that support Anthropic Fast Mode (speed:"fast").
 *
 * Opus 5 support is public; the older entries mirror the binary-side gate
 * observed in claude-code v2.1.145 (KT() check).
 */
export const CLAUDE_FAST_MODE_DEFAULT_MODELS = [
  "claude-fable-5",
  "claude-opus-5-5",
  "claude-opus-5",
  "claude-opus-4-8",
  "claude-opus-4-7",
  "claude-opus-4-6",
] as const;

/**
 * Models that need their own entry in the supported list. The Claude API has no fast mode for
 * Opus 5.6 (https://platform.claude.com/docs/en/build-with-claude/fast-mode) and answers
 * `speed:"fast"` with an error, but its id also starts with `claude-opus-5-`.
 */
const NO_INHERITED_FAST_MODE = /^claude-opus-5-6(?!\d)/;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function asRecord(value: unknown): JsonRecord {
  return isRecord(value) ? value : {};
}

function asStringArray(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const items: unknown[] = value;
  const out: string[] = [];
  for (const item of items) {
    if (typeof item === "string" && item.trim().length > 0) out.push(item.trim());
  }
  return out;
}

/**
 * Returns true if the user has globally opted into Claude Fast Mode.
 *
 * This toggle is meaningful when paired with the CPA-side opt-in path that
 * rewrites the entrypoint for SDK-shaped traffic. The flag is forwarded to CPA
 * via the `X-CPA-Force-Fast-Mode` outbound header.
 */
export function isClaudeFastModeEnabled(settings: unknown): boolean {
  const record = asRecord(settings);
  const claudeFastMode = record.claudeFastMode;
  if (typeof claudeFastMode === "boolean") return claudeFastMode;
  const claudeFastModeRecord = asRecord(claudeFastMode);
  return claudeFastModeRecord.enabled === true;
}

/**
 * Returns the configured supported-model list, defaulting to the supported
 * flagship and Opus tiers.
 */
export function getClaudeFastModeSupportedModels(settings: unknown): string[] {
  const record = asRecord(settings);
  const claudeFastMode = asRecord(record.claudeFastMode);
  const fromSettings = asStringArray(claudeFastMode.supportedModels);
  if (fromSettings && fromSettings.length > 0) return fromSettings;
  return [...CLAUDE_FAST_MODE_DEFAULT_MODELS];
}

/**
 * True when the toggle is on AND the model id prefix-matches a supported model.
 * Prefix matching tolerates dated suffixes (e.g. claude-opus-4-8-20260528). A model in
 * NO_INHERITED_FAST_MODE only matches an entry that names it.
 */
export function shouldRequestClaudeFastMode(
  settings: unknown,
  modelId: string | null | undefined
): boolean {
  if (!isClaudeFastModeEnabled(settings)) return false;
  if (typeof modelId !== "string" || modelId.length === 0) return false;
  const supported = getClaudeFastModeSupportedModels(settings);
  const ownVersion = modelId.match(NO_INHERITED_FAST_MODE)?.[0];
  return supported.some(
    (m) =>
      modelId === m || (modelId.startsWith(`${m}-`) && (!ownVersion || m.startsWith(ownVersion)))
  );
}

/**
 * Header used by CPA (claude-fastmode-spoof branch) to opt SDK-shaped traffic
 * into Fast Mode entrypoint rewriting.
 */
export const CPA_FORCE_FAST_MODE_HEADER = "X-CPA-Force-Fast-Mode";
