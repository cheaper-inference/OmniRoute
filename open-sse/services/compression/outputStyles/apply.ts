import {
  applyOutputStyleInstruction,
  SHARED_BOUNDARIES,
  usesFirstPromptDecision,
  type OutputStyleCacheOptions,
} from "../outputMode.ts";
import { detectCompressionLanguage } from "../languageDetector.ts";
import { hasMediaBlocks } from "../mediaDetect.ts";
import { findHumanUserText, getOutputStylePromptMessages } from "../messageContent.ts";
import { OUTPUT_STYLE_IDS, outputStyleMeta, type OutputStyle } from "./catalog.ts";

export type OutputStyleLevel = "lite" | "full" | "ultra";

export interface OutputStyleSelectionEntry {
  id: string;
  level: OutputStyleLevel;
}

interface ChatMessage {
  role: string;
  content?: string | unknown[];
  [key: string]: unknown;
}

interface ChatRequestBody {
  messages?: ChatMessage[];
  instructions?: string;
  input?: unknown;
  [key: string]: unknown;
}

export interface OutputStylesResult {
  body: ChatRequestBody;
  applied: boolean;
  skippedReason?: string;
  /** The styles actually injected (after unknown/locale filtering), in catalog order. */
  appliedStyles?: OutputStyleSelectionEntry[];
}

interface OutputStyleLanguageConfig {
  enabled?: boolean;
  autoDetect?: boolean;
  defaultLanguage?: string;
}

/**
 * Resolve which language the output-style instructions inject in.
 * When auto-detect is enabled, sample the latest human prompt, or the first one when
 * cavemanOutputMode.cacheStableDecision is on and the request has a cacheable prefix.
 */
export function resolveOutputStyleLanguage(
  languageConfig: OutputStyleLanguageConfig | undefined,
  body: ChatRequestBody,
  cacheOptions: OutputStyleCacheOptions = {}
): string {
  if (languageConfig?.enabled !== true) return "en";
  if (languageConfig.autoDetect === true) {
    const text = findHumanUserText(
      getOutputStylePromptMessages(body),
      usesFirstPromptDecision(cacheOptions)
    );
    if (text) return detectCompressionLanguage(text);
  }
  return languageConfig.defaultLanguage || "en";
}

/** Single idempotency marker guarding the unified injection (D-A: one marker for all styles). */
export const OUTPUT_STYLE_MARKER = "[OmniRoute Output Styles]";

/**
 * Resolve the selection into the ordered, locale-gated, known styles in catalog order.
 * Pure: drops unknown ids and locale-mismatched styles; never throws (D-A6 forward-compat).
 */
function resolveStyles(
  selection: OutputStyleSelectionEntry[],
  language: string
): OutputStyleSelectionEntry[] {
  const byId = new Map(selection.map((entry) => [entry.id, entry]));
  const resolved: OutputStyleSelectionEntry[] = [];
  for (const id of OUTPUT_STYLE_IDS) {
    const entry = byId.get(id);
    if (!entry) continue;
    const meta = outputStyleMeta(id);
    if (!meta) continue;
    if (meta.locale && meta.locale !== language) continue;
    resolved.push({ id, level: entry.level });
  }
  return resolved;
}

/**
 * Build the combined instruction body (no marker, no boundary block), ending with one
 * space when the last style's own text puts whitespace (or nothing) before
 * SHARED_BOUNDARIES, and with none when a non-whitespace character directly precedes
 * it. Pure / deterministic.
 */
function buildStyleInstructions(resolved: OutputStyleSelectionEntry[], language: string): string {
  const parts: string[] = [];
  let separator = " ";
  for (const { id, level } of resolved) {
    const meta = outputStyleMeta(id);
    const localized = meta.i18n?.[language];
    const levels = localized ?? meta.levels;
    const text = levels[level];
    // Strip the per-style boundary so the combined boundary block is appended once below.
    parts.push(text.replace(SHARED_BOUNDARIES, "").trim());
    // The separator mirrors whatever spacing the style's own text puts before SHARED_BOUNDARIES.
    const at = text.indexOf(SHARED_BOUNDARIES);
    separator = at > 0 && !/\s/.test(text[at - 1]) ? "" : " ";
  }
  return `${parts.join("\n")}${separator}`;
}

/**
 * Resolve the combined boundary block for a resolved selection, in catalog
 * order. SHARED_BOUNDARIES is always the base clause — every style keeps it —
 * and a style that declares `boundaries` contributes its own clause on top
 * (localized via `boundariesI18n` when available). The two ADD rather than
 * replace, so a code-shaping style never loses the shared guarantee (e.g.
 * "keep code blocks, file paths, commands, errors, URLs exact") while gaining
 * its carve-out. Pure / deterministic (D-A4: static per (selection, language)
 * so the injected prefix stays prompt-cache-stable).
 */
function buildStyleBoundaries(resolved: OutputStyleSelectionEntry[], language: string): string {
  const clauses: string[] = [SHARED_BOUNDARIES];
  for (const { id } of resolved) {
    const meta: OutputStyle = outputStyleMeta(id);
    const localized = meta.boundariesI18n?.[language];
    clauses.push(localized ?? meta.boundaries ?? SHARED_BOUNDARIES);
  }
  // Deduplicate repeated clauses (e.g. two styles sharing the same carve-out)
  // while preserving catalog order — keeps the injection minimal and stable.
  return [...new Set(clauses)].join("\n");
}

/**
 * The block applyOutputStyles injects for a selection: marker line, style
 * instructions, then the boundary block. "" when no style in the selection
 * resolves. Pure / deterministic; exported so the dashboard preview renders
 * the same string a request carries.
 */
export function buildOutputStylesInstruction(
  selection: OutputStyleSelectionEntry[],
  language = "en"
): string {
  const resolved = resolveStyles(selection ?? [], language);
  if (resolved.length === 0) return "";

  // The boundary block follows the instruction body with the spacing the last style's own
  // text puts before SHARED_BOUNDARIES, so a legacy single-style (terse-prose) injection
  // matches the old caveman output mode below the marker line in every legacy language
  // (D-A5 back-compat): terse-prose declares no `boundaries`, so its block is exactly
  // SHARED_BOUNDARIES as before.
  // A style that declares one gets the shared clause AND its own, in catalog order.
  const combined = `${buildStyleInstructions(resolved, language)}${buildStyleBoundaries(resolved, language)}`;
  return `${OUTPUT_STYLE_MARKER}\n${combined}`;
}

/**
 * Inject one or more output styles deterministically and appended to the system prompt.
 * - Selection resolved in catalog order; unknown/locale-mismatched styles dropped.
 * - Boundary block appended once at the end: SHARED_BOUNDARIES plus the
 *   `boundaries` clause of every style that declares one (localized via
 *   `boundariesI18n`). Duplicates collapse; catalog order preserved.
 * - Single idempotency marker; re-applying is a no-op.
 * - Content bypass runs once across the whole turn (all-or-nothing); reason recorded.
 *   `options.autoClarity: false` (the Auto-Clarity Bypass toggle) skips it.
 *   With cacheStableDecision on, cacheable requests keep the first human prompt's decision.
 * - Media bypass (image/audio/file anywhere in the turn): style prompts degrade
 *   multimodal grounding on susceptible models, so skip. Not gated on Auto-Clarity.
 */
export function applyOutputStyles(
  body: ChatRequestBody,
  selection: OutputStyleSelectionEntry[],
  language = "en",
  options: OutputStyleCacheOptions & { autoClarity?: boolean } = {}
): OutputStylesResult {
  const resolved = resolveStyles(selection ?? [], language);
  if (resolved.length === 0) {
    return { body, applied: false, skippedReason: "no_styles" };
  }
  if (hasMediaBlocks(body)) {
    return { body, applied: false, skippedReason: "media_content" };
  }

  const instruction = buildOutputStylesInstruction(resolved, language);
  const result = applyOutputStyleInstruction(body, instruction, OUTPUT_STYLE_MARKER, options);
  return result.applied ? { ...result, appliedStyles: resolved } : result;
}
