import { createCompressionStats, estimateCompressionTokens } from "../../stats.ts";
import { DEFAULT_RTK_CONFIG, type CompressionResult, type RtkConfig } from "../../types.ts";
import type { CompressionEngine } from "../types.ts";
import { detectCommandType } from "./commandDetector.ts";
import { RTK_SCHEMA, validateRtkEngineConfig } from "./configSchema.ts";
import { deduplicateRepeatedLines } from "./deduplicator.ts";
import { groupSimilarLines } from "./grouper.ts";
import { filterMatchesCommand, matchRtkFilter } from "./filterLoader.ts";
import { applyLineFilter } from "./lineFilter.ts";
import { smartTruncate } from "./smartTruncate.ts";
import { normalizeCodeLanguage, stripCode } from "./codeStripper.ts";
import {
  maybePersistRtkRawOutput,
  scheduleRtkRawOutputPurge,
  type RtkRawOutputPointer,
} from "./rawOutput.ts";
import { applyRenderer } from "./renderers/index.ts";
import {
  tryStructuralRender,
  type RtkStructuralRuntimeOptions,
  type RtkTextOptions,
} from "./renderers/structural.ts";
import { effectiveMaxLines } from "./intensity.ts";
import { severityPattern } from "./severityVocabulary.ts";
import { isTextBlock } from "../../messageContent.ts";
import {
  adaptBodyForCompression,
  adaptGeminiToolResultsForCompression,
  CODEX_RESPONSE_ITEM_META,
  type CodexResponseItemMeta,
} from "../../bodyAdapter.ts";
import { isAnthropicToolResultBlock } from "../../toolResultCompressor.ts";

type Message = {
  role: string;
  content?: string | Array<{ type?: string; text?: string; [key: string]: unknown }>;
  [key: string]: unknown;
};

type ToolMeta = { toolName: string; command: string | null };

// Same terminal-tool pattern as grok-web.ts isTerminalTool(): RTK's command-aware filters
// only apply to bash/shell tool results. Non-shell tools (read, glob, grep, edit, write…)
// skip filter matching to avoid content-based false positives (e.g. a .ts file matching
// the build-typescript filter).
const SHELL_TOOL_NAME_RE = /\b(bash|shell|terminal|run_command|execute_command|exec|command)\b/;

/**
 * A content block (or text sub-block) carrying `cache_control` is an explicit upstream
 * prompt-cache breakpoint — the provider caches the prefix up to and INCLUDING it. Rewriting
 * such a block's text invalidates that cached prefix every turn (guaranteed cache miss), the
 * "provider cache broken" regression once RTK started compressing Anthropic tool_result blocks.
 * So we preserve any cache_control-marked block byte-for-byte. (#3936: under caching, only ever
 * preserve more of the prefix — never rewrite a client-declared breakpoint.)
 */
function hasCacheControlMarker(part: unknown): boolean {
  return (
    !!part &&
    typeof part === "object" &&
    (part as Record<string, unknown>).cache_control !== undefined &&
    (part as Record<string, unknown>).cache_control !== null
  );
}

/**
 * Resolve the shell command + whether to skip RTK filters for a tool result, given the
 * tool id (OpenAI `tool_call_id` / Anthropic `tool_use_id`) and the lookup built from the
 * preceding assistant tool calls. A missing entry runs filters with text-based command
 * detection; a non-shell tool name skips filters.
 */
function resolveToolMeta(
  toolId: string | null,
  lookup: Map<string, ToolMeta>
): { command: string | null; skipFilters: boolean; toolName: string | null } {
  const meta = toolId ? lookup.get(toolId) : null;
  if (!meta) return { command: null, skipFilters: false, toolName: null };
  if (SHELL_TOOL_NAME_RE.test(meta.toolName.toLowerCase())) {
    return { command: meta.command, skipFilters: false, toolName: meta.toolName };
  }
  return { command: null, skipFilters: true, toolName: meta.toolName };
}

/**
 * Whether a role:"tool" message may go through the structural renderers. Chat-shape tool
 * messages always may. A message synthesized from a Responses output item may only when it is
 * an eligible `local_shell_call_output`: every other Responses item type stays on the legacy path.
 */
function structuralToolResult(message: Message): boolean {
  if (message.role !== "tool") return false;
  const meta = (message as Record<symbol, unknown>)[CODEX_RESPONSE_ITEM_META] as
    CodexResponseItemMeta | undefined;
  return !meta || (meta.type === "local_shell_call_output" && meta.eligible === true);
}

export interface RtkProcessResult {
  text: string;
  compressed: boolean;
  originalTokens: number;
  compressedTokens: number;
  techniquesUsed: string[];
  rulesApplied: string[];
  rawOutputPointers?: RtkRawOutputPointer[];
}

function mergeRtkConfig(base?: Partial<RtkConfig>, override?: Record<string, unknown>): RtkConfig {
  const merged = { ...DEFAULT_RTK_CONFIG, ...(base ?? {}), ...(override ?? {}) };
  return {
    ...merged,
    intensity:
      merged.intensity === "minimal" ||
      merged.intensity === "standard" ||
      merged.intensity === "aggressive"
        ? merged.intensity
        : DEFAULT_RTK_CONFIG.intensity,
    enabledFilters: Array.isArray(merged.enabledFilters)
      ? merged.enabledFilters.filter((id): id is string => typeof id === "string")
      : [],
    disabledFilters: Array.isArray(merged.disabledFilters)
      ? merged.disabledFilters.filter((id): id is string => typeof id === "string")
      : [],
    // An allowlist read as `config.renderers.includes(...)`: anything but an array of names is empty.
    renderers: Array.isArray(merged.renderers)
      ? merged.renderers.filter((id): id is string => typeof id === "string")
      : [],
    maxLinesPerResult:
      typeof merged.maxLinesPerResult === "number" && Number.isFinite(merged.maxLinesPerResult)
        ? Math.max(0, Math.floor(merged.maxLinesPerResult))
        : DEFAULT_RTK_CONFIG.maxLinesPerResult,
    maxCharsPerResult:
      typeof merged.maxCharsPerResult === "number" && Number.isFinite(merged.maxCharsPerResult)
        ? Math.max(0, Math.floor(merged.maxCharsPerResult))
        : DEFAULT_RTK_CONFIG.maxCharsPerResult,
    deduplicateThreshold:
      typeof merged.deduplicateThreshold === "number" &&
      Number.isFinite(merged.deduplicateThreshold)
        ? Math.max(2, Math.floor(merged.deduplicateThreshold))
        : DEFAULT_RTK_CONFIG.deduplicateThreshold,
    customFiltersEnabled:
      typeof merged.customFiltersEnabled === "boolean"
        ? merged.customFiltersEnabled
        : DEFAULT_RTK_CONFIG.customFiltersEnabled,
    trustProjectFilters:
      typeof merged.trustProjectFilters === "boolean"
        ? merged.trustProjectFilters
        : DEFAULT_RTK_CONFIG.trustProjectFilters,
    rawOutputRetention:
      merged.rawOutputRetention === "never" ||
      merged.rawOutputRetention === "failures" ||
      merged.rawOutputRetention === "always"
        ? merged.rawOutputRetention
        : DEFAULT_RTK_CONFIG.rawOutputRetention,
    rawOutputMaxBytes:
      typeof merged.rawOutputMaxBytes === "number" && Number.isFinite(merged.rawOutputMaxBytes)
        ? Math.max(1024, Math.floor(merged.rawOutputMaxBytes))
        : DEFAULT_RTK_CONFIG.rawOutputMaxBytes,
    rawOutputMaxFiles:
      typeof merged.rawOutputMaxFiles === "number" && Number.isFinite(merged.rawOutputMaxFiles)
        ? Math.max(1, Math.floor(merged.rawOutputMaxFiles))
        : DEFAULT_RTK_CONFIG.rawOutputMaxFiles,
    rawOutputMaxAgeDays:
      typeof merged.rawOutputMaxAgeDays === "number" && Number.isFinite(merged.rawOutputMaxAgeDays)
        ? Math.max(1, Math.floor(merged.rawOutputMaxAgeDays))
        : DEFAULT_RTK_CONFIG.rawOutputMaxAgeDays,
  };
}

function shouldCompressMessage(message: Message, config: RtkConfig): boolean {
  // Anthropic-shape tool results live in (typically role:"user") messages as `tool_result`
  // content blocks — treat them like OpenAI tool messages (gated by applyToToolResults).
  if (
    config.applyToToolResults &&
    Array.isArray(message.content) &&
    message.content.some(isAnthropicToolResultBlock)
  )
    return true;
  if (message.role === "tool")
    return config.applyToToolResults || (config.applyToCodeBlocks && hasCodeFence(message.content));
  if (message.role === "assistant")
    return (
      config.applyToAssistantMessages || (config.applyToCodeBlocks && hasCodeFence(message.content))
    );
  return false;
}

function hasCodeFence(content: Message["content"]): boolean {
  if (!content) return false;
  if (typeof content === "string") return /```/.test(content);
  if (!Array.isArray(content)) return false;
  return content.some(
    (part) => isTextBlock(part) && typeof part.text === "string" && /```/.test(part.text)
  );
}

function codeOnlyConfig(config: RtkConfig): boolean {
  return config.applyToCodeBlocks && !config.applyToToolResults && !config.applyToAssistantMessages;
}

function processRtkCodeBlocksOnly(
  content: Message["content"],
  config: RtkConfig
): {
  content: Message["content"];
  compressed: boolean;
  techniquesUsed: string[];
  rulesApplied: string[];
  rawOutputPointers: RtkRawOutputPointer[];
} {
  const techniquesUsed: string[] = [];
  const rulesApplied: string[] = [];
  const rawOutputPointers: RtkRawOutputPointer[] = [];
  const processText = (text: string) => {
    let compressed = false;
    const nextText = text.replace(/```([\s\S]*?)```/g, (match) => {
      const processed = processRtkText(match, { config });
      techniquesUsed.push(...processed.techniquesUsed);
      rulesApplied.push(...processed.rulesApplied);
      if (processed.rawOutputPointers) rawOutputPointers.push(...processed.rawOutputPointers);
      if (!processed.compressed) return match;
      compressed = true;
      return processed.text;
    });
    return { text: compressed ? nextText : text, compressed };
  };

  if (typeof content === "string") {
    const processed = processText(content);
    return {
      content: processed.text,
      compressed: processed.compressed,
      techniquesUsed,
      rulesApplied,
      rawOutputPointers,
    };
  }
  if (!Array.isArray(content)) {
    return { content, compressed: false, techniquesUsed, rulesApplied, rawOutputPointers };
  }
  let compressed = false;
  const nextContent = content.map((part) => {
    if (!isTextBlock(part) || !part.text) return part;
    const processed = processText(part.text);
    if (!processed.compressed) return part;
    compressed = true;
    return { ...part, text: processed.text };
  });
  return {
    content: compressed ? nextContent : content,
    compressed,
    techniquesUsed,
    rulesApplied,
    rawOutputPointers,
  };
}

/**
 * Token accounting plus bounded raw-output retention, shared by the legacy pipeline and by an
 * accepted structural summary (which skips every filter, dedup and truncation step).
 */
function finishRtkText(
  original: string,
  result: string,
  config: RtkConfig,
  command: string | null,
  originalTokens: number,
  techniquesUsed: string[],
  rulesApplied: string[]
): RtkProcessResult {
  const rawOutputPointers: RtkRawOutputPointer[] = [];
  const compressedTokens = estimateCompressionTokens(result);
  if (compressedTokens < originalTokens) {
    const pointer = maybePersistRtkRawOutput(original, {
      retention: config.rawOutputRetention,
      command,
      maxBytes: config.rawOutputMaxBytes,
    });
    if (pointer) {
      rawOutputPointers.push(pointer);
      techniquesUsed.push("rtk-raw-output-retention");
      rulesApplied.push("rtk:raw-output-retention");
    }
    // #10659: bounded retention — schedule a throttled async purge whenever retention is
    // on so the store cannot grow unbounded again. Never blocks the hot path.
    if (config.rawOutputRetention !== "never") {
      scheduleRtkRawOutputPurge({
        maxFiles: config.rawOutputMaxFiles,
        maxAgeDays: config.rawOutputMaxAgeDays,
      });
    }
  }
  return {
    text: result,
    compressed: compressedTokens < originalTokens,
    originalTokens,
    compressedTokens,
    techniquesUsed: [...new Set(techniquesUsed)],
    rulesApplied: [...new Set(rulesApplied)],
    ...(rawOutputPointers.length > 0 ? { rawOutputPointers } : {}),
  };
}

export function processRtkText(text: string, options: RtkTextOptions = {}): RtkProcessResult {
  const config = mergeRtkConfig(options.config);
  const originalTokens = estimateCompressionTokens(text);
  const techniquesUsed: string[] = [];
  const rulesApplied: string[] = [];
  let result = text;

  // Opt-in structural renderers see the original text, before any filter can cut lines.
  const structural = tryStructuralRender(text, config, options);
  if (structural.kind === "preserve") {
    return {
      text,
      compressed: false,
      originalTokens,
      compressedTokens: originalTokens,
      techniquesUsed: [],
      rulesApplied: [],
    };
  }
  if (structural.kind === "rendered") {
    return finishRtkText(
      text,
      structural.text,
      config,
      detectCommandType(text, options.command).command,
      originalTokens,
      [`rtk-render:${structural.renderer}`],
      [`rtk:render:${structural.renderer}`]
    );
  }
  // Inputs the structural parsers refused to analyse stay on this path, and are counted.
  if (structural.reason === "over-budget") rulesApplied.push("rtk:structural:over-budget");

  const detection = detectCommandType(text, options.command);
  // #4559: A document/file read (e.g. a Read tool returning a ~147-line code/prose
  // file) is NOT repetitive command output, but the generic-output *fallback* filter
  // and the final line/char hard-cap (designed for npm/make/docker logs) silently drop
  // its middle. Treat content as a document read when RTK recognized no command,
  // classified it "unknown", and it carries none of the generic error markers the
  // generic-output filter keys on — then skip the truncating fallbacks. Genuine logs
  // detect as a known command type (or carry a command / error markers), so RTK's
  // value on those is preserved.
  const hasGenericErrorMarkers = /Error:|Exception:|Traceback \(most recent call last\):/.test(
    text
  );
  // Non-shell tool results (read/grep/glob, i.e. `skipFilters`) only count as a real
  // classification when at least two content patterns agree (confidence >= 0.5): a single hit
  // (0.25) is how a file read whose content mentions `Error:` or a `* bullet` stopped looking
  // like a document and got its middle capped out by the generic line/char limit.
  const isDocumentLikeRead =
    detection.type === "unknown"
      ? !detection.command && !hasGenericErrorMarkers
      : Boolean(options.skipFilters) && detection.confidence < 0.5;
  let matchedFilterPatterns: string[] = [];
  if (!options.skipFilters && !isDocumentLikeRead) {
    const filter = matchRtkFilter(text, detection.command, {
      customFiltersEnabled: config.customFiltersEnabled,
      trustProjectFilters: config.trustProjectFilters,
    });
    if (filter && !config.disabledFilters.includes(filter.id)) {
      if (config.enabledFilters.length === 0 || config.enabledFilters.includes(filter.id)) {
        // A filter with `includePatterns` / `dropPatterns` / `collapsePatterns` DELETES lines.
        // Selection is not always that confident: `matchRtkFilter` also falls back to the
        // filter's own content regexes, and one content hit is confidence 0.25. That is how
        // `bash cat README.md` came back as the two markdown bullets that matched git-branch's
        // `^\*\s+\S+` probe, every other line deleted. A destructive stage therefore requires a
        // confirmation the command actually matched (>= 0.5: a command pattern, or two aligned
        // content patterns); on weaker evidence the filter still contributes its preserve /
        // priority patterns, it just cannot delete anything.
        const destructiveStagesAllowed =
          detection.confidence >= 0.5 ||
          filterMatchesCommand(filter, detection.command ?? options.command);
        const filtered = applyLineFilter(result, {
          ...filter,
          ...(destructiveStagesAllowed
            ? {}
            : { keepPatterns: [], stripPatterns: [], collapsePatterns: [] }),
          maxLines: effectiveMaxLines(
            filter.maxLines || config.maxLinesPerResult,
            config.intensity
          ),
        });
        result = filtered.text;
        if (filtered.appliedRules.length > 0) {
          techniquesUsed.push("rtk-filter");
          rulesApplied.push(...filtered.appliedRules);
        }
        matchedFilterPatterns = filter.priorityPatterns;
      }
    }
  }

  // #10: semantic renderers — opt-in via enableRenderers flag (default OFF), fail-open
  if (config.enableRenderers) {
    try {
      const rendered = applyRenderer(result, detection, config);
      if (rendered.changed) {
        result = rendered.text;
        techniquesUsed.push(`rtk-render:${rendered.renderer}`);
        rulesApplied.push(`rtk:render:${rendered.renderer}`);
      }
    } catch {
      // fail-open: renderer never brings down the request
    }
  }

  if (config.applyToCodeBlocks) {
    let strippedCodeBlocks = 0;
    result = result.replace(
      /```([A-Za-z0-9_+.-]*)\r?\n([\s\S]*?)```/g,
      (match, languageHint: string, code: string) => {
        const stripped = stripCode(code, normalizeCodeLanguage(languageHint), {
          // Opt-in comment removal (default off = no silent production change). Docstrings/JSDoc
          // are preserved unless explicitly disabled.
          removeComments: config.stripCodeComments === true,
          preserveDocstrings: config.preserveDocstrings !== false,
        });
        if (stripped.strippedLines <= 0 && stripped.text === code.trim()) return match;
        strippedCodeBlocks++;
        const fenceLanguage = languageHint?.trim() || stripped.language;
        return `\`\`\`${fenceLanguage}\n${stripped.text}\n\`\`\``;
      }
    );
    if (strippedCodeBlocks > 0) {
      techniquesUsed.push("rtk-code-strip");
      rulesApplied.push("rtk:code-strip");
    }
  }

  // #13388: skip dedup for non-shell tool results (file reads, grep, glob, etc.)
  // where repeated structural lines are semantically meaningful. Also skip when
  // the content is a document-like read to avoid false-positive dedup on code files.
  const shouldSkipDedup = Boolean(options.skipFilters);
  const deduped = shouldSkipDedup
    ? { text: result, collapsed: 0 }
    : deduplicateRepeatedLines(result, { threshold: config.deduplicateThreshold });
  if (deduped.collapsed > 0) {
    result = deduped.text;
    techniquesUsed.push("rtk-dedup");
    rulesApplied.push("rtk:dedup");
  }

  // R5: grouping — opt-in via enableGrouping flag (default OFF)
  if (config.enableGrouping) {
    const grouped = groupSimilarLines(result, {
      threshold: config.groupingThreshold,
    });
    if (grouped.grouped > 0) {
      result = grouped.text;
      techniquesUsed.push("rtk-grouping");
      rulesApplied.push("rtk:grouping");
    }
  }

  // One shared severity vocabulary (./severityVocabulary.ts). It used to be an inline regex
  // here, a separate array in filterSchema.ts and a THIRD list in rawOutput.ts — three
  // spellings of the same idea, so whether a diagnostic line survived depended on which
  // layer happened to run. Everything below now derives from that single file.
  const defaultPriorityPatterns: RegExp[] = [
    severityPattern(),
    // Markers this pipeline already emitted (`[rtk:dropped N repeated lines]`,
    // `[rtk:truncated N lines]`, `[dedup:ref sha=…]`, `[COMPRESSED:…]`) are the record of every
    // lossy pass that ran. The cap runs after dedup, so without this the count of the lines
    // dedup removed could itself be truncated out of the middle and the text would show no
    // trace of either loss.
    /^\s*\[(?:rtk|dedup|ccr|compressed)[:\]]/i,
  ];
  const filterPriorityPatterns: RegExp[] = matchedFilterPatterns.flatMap((pattern) => {
    try {
      return [new RegExp(pattern, "i")];
    } catch {
      return [];
    }
  });
  // #4559: skip the generic line/char hard-cap for document/file reads (see
  // isDocumentLikeRead above) so the middle of a code/prose read is not dropped.
  // Non-shell results that are NOT document-like (grep/glob/search output) still
  // get the generic cap — #13388 only exempted dedup, which is what corrupts
  // structured JSON; unlimited truncation-skip would reopen the problem #4559 fixed
  // for a different class of tools.
  const truncated = isDocumentLikeRead
    ? { text: result, truncated: false, droppedLines: 0 }
    : smartTruncate(result, {
        maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
        maxChars: config.maxCharsPerResult,
        preserveHead: config.intensity === "aggressive" ? 16 : 24,
        preserveTail: config.intensity === "aggressive" ? 16 : 24,
        priorityPatterns: [...defaultPriorityPatterns, ...filterPriorityPatterns],
      });
  if (truncated.truncated) {
    result = truncated.text;
    techniquesUsed.push("rtk-truncate");
    rulesApplied.push("rtk:truncate");
  }

  return finishRtkText(
    text,
    result,
    config,
    detection.command,
    originalTokens,
    techniquesUsed,
    rulesApplied
  );
}

/**
 * Compress the text inside Anthropic-shape `tool_result` content blocks (string or nested
 * text-block content), resolving the shell command per block from its `tool_use_id`. The
 * block type and `tool_use_id` are preserved exactly — only the inner text is rewritten.
 */
function processToolResultBlocks(
  content: Message["content"],
  config: RtkConfig,
  toolCallLookup: Map<string, ToolMeta>,
  structural: RtkStructuralRuntimeOptions
): {
  content: Message["content"];
  compressed: boolean;
  techniquesUsed: string[];
  rulesApplied: string[];
  rawOutputPointers: RtkRawOutputPointer[];
} {
  const techniquesUsed: string[] = [];
  const rulesApplied: string[] = [];
  const rawOutputPointers: RtkRawOutputPointer[] = [];

  if (!Array.isArray(content)) {
    return { content, compressed: false, techniquesUsed, rulesApplied, rawOutputPointers };
  }

  const collect = (processed: RtkProcessResult) => {
    techniquesUsed.push(...processed.techniquesUsed);
    rulesApplied.push(...processed.rulesApplied);
    if (processed.rawOutputPointers) rawOutputPointers.push(...processed.rawOutputPointers);
  };

  let compressed = false;
  const nextContent = content.map((part) => {
    if (!isAnthropicToolResultBlock(part)) return part;
    // A failed tool call keeps its full error trace: a trimmed trace makes the model retry blind.
    if (part.is_error === true) return part;
    // The block itself is a cache breakpoint — preserve it byte-for-byte.
    if (hasCacheControlMarker(part)) return part;
    const toolUseId = typeof part.tool_use_id === "string" ? part.tool_use_id : null;
    const { command, skipFilters, toolName } = resolveToolMeta(toolUseId, toolCallLookup);
    const textOptions: RtkTextOptions = {
      ...structural,
      config,
      command,
      skipFilters,
      toolName,
      toolResult: true,
    };
    const inner = part.content;

    if (typeof inner === "string") {
      if (!inner) return part;
      const processed = processRtkText(inner, textOptions);
      collect(processed);
      if (!processed.compressed) return part;
      compressed = true;
      return { ...part, content: processed.text };
    }

    if (Array.isArray(inner)) {
      let blockChanged = false;
      const nextInner = inner.map((sub) => {
        if (!isTextBlock(sub) || !sub.text) return sub;
        // A text sub-block can carry its own cache breakpoint — preserve it byte-for-byte.
        if (hasCacheControlMarker(sub)) return sub;
        const processed = processRtkText(sub.text, textOptions);
        collect(processed);
        if (!processed.compressed) return sub;
        blockChanged = true;
        compressed = true;
        return { ...sub, text: processed.text };
      });
      return blockChanged ? { ...part, content: nextInner } : part;
    }

    return part;
  });

  return {
    content: compressed ? nextContent : content,
    compressed,
    techniquesUsed,
    rulesApplied,
    rawOutputPointers,
  };
}

function processRtkContent(
  content: Message["content"],
  config: RtkConfig,
  options?: Omit<RtkTextOptions, "config">
): {
  content: Message["content"];
  compressed: boolean;
  techniquesUsed: string[];
  rulesApplied: string[];
  rawOutputPointers: RtkRawOutputPointer[];
} {
  if (codeOnlyConfig(config)) {
    return processRtkCodeBlocksOnly(content, config);
  }
  const techniquesUsed: string[] = [];
  const rulesApplied: string[] = [];
  const rawOutputPointers: RtkRawOutputPointer[] = [];

  const collect = (processed: RtkProcessResult) => {
    techniquesUsed.push(...processed.techniquesUsed);
    rulesApplied.push(...processed.rulesApplied);
    if (processed.rawOutputPointers) rawOutputPointers.push(...processed.rawOutputPointers);
  };

  if (typeof content === "string") {
    if (!content) {
      return { content, compressed: false, techniquesUsed, rulesApplied, rawOutputPointers };
    }
    const processed = processRtkText(content, { ...options, config });
    collect(processed);
    return {
      content: processed.compressed ? processed.text : content,
      compressed: processed.compressed,
      techniquesUsed,
      rulesApplied,
      rawOutputPointers,
    };
  }

  if (!Array.isArray(content)) {
    return { content, compressed: false, techniquesUsed, rulesApplied, rawOutputPointers };
  }

  let compressed = false;
  const nextContent = content.map((part) => {
    if (!isTextBlock(part) || !part.text) return part;
    const processed = processRtkText(part.text, { ...options, config });
    collect(processed);
    if (!processed.compressed) return part;
    compressed = true;
    return { ...part, text: processed.text };
  });

  return {
    content: compressed ? nextContent : content,
    compressed,
    techniquesUsed,
    rulesApplied,
    rawOutputPointers,
  };
}

export function applyRtkCompression(
  body: Record<string, unknown>,
  options: {
    config?: Partial<RtkConfig>;
    stepConfig?: Record<string, unknown>;
  } & RtkStructuralRuntimeOptions = {}
): CompressionResult {
  const start = performance.now();
  const stepConfig =
    options.stepConfig && options.stepConfig.enabled === undefined
      ? { enabled: true, ...options.stepConfig }
      : options.stepConfig;
  const explicitConfig = options.config && Object.keys(options.config).length > 0;
  const baseConfig = !explicitConfig && !stepConfig ? { enabled: true } : (options.config ?? {});
  const config = mergeRtkConfig(baseConfig, stepConfig);
  if (!config.enabled) return { body, compressed: false, stats: null };

  const chatAdapter = adaptBodyForCompression(body);
  const geminiAdapter = Array.isArray(chatAdapter.body.messages)
    ? null
    : adaptGeminiToolResultsForCompression(body);
  const adapter = geminiAdapter ?? chatAdapter;
  const messages = adapter.body.messages as Message[] | undefined;
  if (!Array.isArray(messages) || messages.length === 0) {
    return { body, compressed: false, stats: null };
  }

  const allTechniques: string[] = [];
  const allRules: string[] = [];
  const rawOutputPointers: RtkRawOutputPointer[] = [];
  const structural: RtkStructuralRuntimeOptions = {
    rtkStructuralRenderersEnabled: options.rtkStructuralRenderersEnabled === true,
  };

  // Build tool_call_id → tool metadata lookup from assistant messages.
  // This lets us distinguish bash tool results (which RTK filters are designed for)
  // from non-shell tool results (read, grep, glob, etc.) that should skip filters.
  const toolCallLookup = new Map<string, ToolMeta>();
  for (const msg of messages) {
    if (msg.role !== "assistant") continue;
    // OpenAI-shape: assistant.tool_calls[].function.{name, arguments(JSON).command}
    const toolCalls = msg.tool_calls;
    if (Array.isArray(toolCalls)) {
      for (const tc of toolCalls as Array<Record<string, unknown>>) {
        if (!tc || typeof tc !== "object") continue;
        const id = typeof tc.id === "string" ? tc.id : null;
        if (!id) continue;
        const fn = tc.function as Record<string, unknown> | undefined;
        if (!fn || typeof fn !== "object") continue;
        const toolName = typeof fn.name === "string" ? fn.name : "";
        let command: string | null = null;
        if (typeof fn.arguments === "string") {
          try {
            const args = JSON.parse(fn.arguments);
            command =
              typeof args.command === "string"
                ? args.command
                : typeof args.cmd === "string"
                  ? args.cmd
                  : null;
          } catch {
            // non-JSON arguments
          }
        }
        toolCallLookup.set(id, { toolName, command });
      }
    }
    // Anthropic-shape: assistant.content[] holds { type:"tool_use", id, name, input.command }.
    if (Array.isArray(msg.content)) {
      for (const part of msg.content as Array<Record<string, unknown>>) {
        if (!part || typeof part !== "object" || part.type !== "tool_use") continue;
        const id = typeof part.id === "string" ? part.id : null;
        if (!id) continue;
        const toolName = typeof part.name === "string" ? part.name : "";
        const input = part.input as Record<string, unknown> | undefined;
        let command: string | null = null;
        if (input && typeof input === "object") {
          command =
            typeof input.command === "string"
              ? input.command
              : typeof input.cmd === "string"
                ? input.cmd
                : null;
        }
        toolCallLookup.set(id, { toolName, command });
      }
    }
  }

  const compressedMessages = messages.map((message) => {
    if (!shouldCompressMessage(message, config)) return message;

    // Anthropic-shape tool results: `tool_result` content blocks inside a (typically
    // role:"user") message. Compress each block's inner text, resolving the shell command
    // per block from the matching assistant `tool_use` (mirrors the OpenAI tool path).
    if (Array.isArray(message.content) && message.content.some(isAnthropicToolResultBlock)) {
      const processed = processToolResultBlocks(
        message.content,
        config,
        toolCallLookup,
        structural
      );
      allTechniques.push(...processed.techniquesUsed);
      allRules.push(...processed.rulesApplied);
      rawOutputPointers.push(...processed.rawOutputPointers);
      if (!processed.compressed) return message;
      return { ...message, content: processed.content };
    }

    // OpenAI-shape tool message: resolve metadata from the preceding assistant tool_calls.
    let command: string | null = null;
    let skipFilters = false;
    let toolName: string | null = null;
    if (message.role === "tool") {
      const callId = typeof message.tool_call_id === "string" ? message.tool_call_id : null;
      ({ command, skipFilters, toolName } = resolveToolMeta(callId, toolCallLookup));
    }

    const processed = processRtkContent(message.content, config, {
      ...structural,
      command,
      skipFilters,
      toolName,
      toolResult: structuralToolResult(message),
    });
    allTechniques.push(...processed.techniquesUsed);
    allRules.push(...processed.rulesApplied);
    rawOutputPointers.push(...processed.rawOutputPointers);
    if (!processed.compressed) return message;
    return {
      ...message,
      content: processed.content,
    };
  });

  // Mirror the sibling stacked engines (headroom, session-dedup, ccr, relevance,
  // ionizer, readLifecycle): skip the expensive createCompressionStats() pass
  // (full JSON.stringify + tokenizer over the whole body, twice) when nothing
  // actually changed. Untouched messages keep their original reference above,
  // so a reference-identity scan is enough to detect the no-op case (#10765).
  const anyMessageChanged = compressedMessages.some(
    (message, index) => message !== messages[index]
  );
  if (!anyMessageChanged) {
    return { body, compressed: false, stats: null };
  }

  const compressedBody = { ...adapter.body, messages: compressedMessages };
  const restoredBody = adapter.restore(compressedBody);
  const stats = createCompressionStats(
    geminiAdapter ? body : adapter.body,
    geminiAdapter ? restoredBody : compressedBody,
    "rtk",
    [...new Set(allTechniques)],
    allRules.length > 0 ? [...new Set(allRules)] : undefined,
    Math.round((performance.now() - start) * 100) / 100
  );
  stats.engine = "rtk";
  if (rawOutputPointers.length > 0) {
    stats.rtkRawOutputPointers = rawOutputPointers;
  }
  return {
    body: restoredBody,
    compressed: stats.compressedTokens < stats.originalTokens,
    stats,
  };
}

export const rtkEngine: CompressionEngine = {
  id: "rtk",
  name: "RTK",
  description: "Command-aware tool output compression with declarative filters.",
  icon: "filter_alt",
  targets: ["tool_results", "code_blocks"],
  stackable: true,
  stackPriority: 10,
  metadata: {
    id: "rtk",
    name: "RTK",
    description: "Command-aware tool output compression with declarative filters.",
    inputScope: "tool-results",
    targetLatencyMs: 5,
    supportsPreview: true,
    stable: true,
  },
  apply(body, options) {
    return applyRtkCompression(body, {
      config: options?.config?.rtkConfig,
      stepConfig: options?.stepConfig,
      rtkStructuralRenderersEnabled: options?.rtkStructuralRenderersEnabled,
    });
  },
  compress(body, config) {
    return this.apply(body, { stepConfig: config });
  },
  getConfigSchema() {
    return RTK_SCHEMA;
  },
  validateConfig(config) {
    return validateRtkEngineConfig(config);
  },
};

export {
  detectCommandFromText,
  detectCommandOutput,
  detectCommandType,
} from "./commandDetector.ts";
export { effectiveMaxLines } from "./intensity.ts";
export {
  RTK_STRUCTURAL_RENDERERS_FLAG,
  resolveRtkStructuralFlag,
  rtkRenderersMayRun,
} from "./structuralFlag.ts";
export { runRtkFilterTests } from "./verify.ts";
export {
  maybePersistRtkRawOutput,
  readRtkRawOutput,
  redactRtkRawOutput,
  listRtkCommandSamples,
} from "./rawOutput.ts";
// RTK learn/discover: the sample-source adapter (rawOutput) feeds these pure miners.
export { discoverRepeatedNoise, type NoiseCandidate, type CommandSample } from "./discover.ts";
export { suggestFilter, commandToId, type SuggestedFilter } from "./learn.ts";
